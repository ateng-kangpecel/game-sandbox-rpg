/**
 * ============================================================================
 * MANAJER PELACAKAN MISI (QUEST MANAGER)
 * ============================================================================
 * Sesuai PRD Section 8.3:
 * - Menyimpan dan memperbarui status seluruh quest permainan.
 * - Status quest: 'available' (belum diambil), 'active' (sedang dijalankan), 'completed' (selesai).
 * - Mendukung objektif: 'collect_item' (mengumpulkan barang) & 'defeat_enemy' (mengalahkan musuh).
 * - Memberikan reward EXP, Gold, dan item ketika quest diserahkan.
 */

import { getQuestById, getAllQuests } from '../data/quests.js';

export class QuestManager {
  /**
   * Konstruktor inisialisasi manajer quest.
   */
  constructor() {
    // Record status per quest: { [questId]: { status: 'available'|'active'|'completed', progress: number } }
    this.questStates = {};

    // Inisialisasi status awal untuk setiap quest yang terdaftar
    const all = getAllQuests();
    for (const q of all) {
      this.questStates[q.id] = {
        status: 'available',
        progress: 0
      };
    }
  }

  /**
   * Mengambil status saat ini dari suatu quest.
   * @param {string} questId - ID unik quest.
   * @returns {{status: string, progress: number}} Objek status quest.
   */
  getQuestState(questId) {
    if (!this.questStates[questId]) {
      this.questStates[questId] = { status: 'available', progress: 0 };
    }
    return this.questStates[questId];
  }

  /**
   * Menerima sebuah quest baru dari NPC pemberi misi.
   * 
   * @param {string} questId - ID unik quest yang diterima.
   * @returns {boolean} True jika berhasil diterima.
   */
  acceptQuest(questId) {
    const qDef = getQuestById(questId);
    if (!qDef) return false;

    const state = this.getQuestState(questId);
    if (state.status === 'available') {
      state.status = 'active';
      state.progress = 0;
      return true;
    }
    return false;
  }

  /**
   * Memperbarui progress quest ketika pemain berhasil menumbangkan musuh tertentu.
   * 
   * @param {string} enemyId - ID musuh yang baru saja dikalahkan.
   */
  onEnemyDefeated(enemyId) {
    for (const [questId, state] of Object.entries(this.questStates)) {
      if (state.status === 'active') {
        const qDef = getQuestById(questId);
        if (qDef && qDef.objectiveType === 'defeat_enemy' && qDef.targetEnemyId === enemyId) {
          state.progress = Math.min(qDef.requiredQuantity, state.progress + 1);
        }
      }
    }
  }

  /**
   * Memeriksa apakah objektif dari suatu quest aktif telah terpenuhi dan siap diserahkan.
   * 
   * @param {string} questId - ID unik quest yang dicek.
   * @param {import('./inventory.js').Inventory} inventory - Objek inventaris pemain.
   * @returns {boolean} True jika seluruh syarat quest sudah selesai.
   */
  canCompleteQuest(questId, inventory) {
    const qDef = getQuestById(questId);
    if (!qDef) return false;

    const state = this.getQuestState(questId);
    if (state.status !== 'active') return false;

    if (qDef.objectiveType === 'collect_item') {
      const currentItemCount = inventory.getItemCount(qDef.targetItemId);
      return currentItemCount >= qDef.requiredQuantity;
    } else if (qDef.objectiveType === 'defeat_enemy') {
      return state.progress >= qDef.requiredQuantity;
    }

    return false;
  }

  /**
   * Menyerahkan quest yang telah selesai kepada NPC pemberi misi untuk mengambil imbalan hadiah.
   * 
   * @param {string} questId - ID quest yang diserahkan.
   * @param {import('./character.js').Character} character - Objek karakter penerima hadiah.
   * @param {import('./inventory.js').Inventory} inventory - Objek inventaris pemain.
   * @returns {Object} Laporan hasil penyerahan quest ({ success: boolean, message: string, rewards: Object|null }).
   */
  completeQuest(questId, character, inventory) {
    const qDef = getQuestById(questId);
    if (!qDef) return { success: false, message: 'Quest tidak valid.', rewards: null };

    if (!this.canCompleteQuest(questId, inventory)) {
      return { success: false, message: 'Syarat tugas belum terpenuhi.', rewards: null };
    }

    // Jika quest berupa pengumpulan item, ambil item dari tas pemain
    if (qDef.objectiveType === 'collect_item') {
      inventory.removeItem(qDef.targetItemId, qDef.requiredQuantity);
    }

    // Berikan reward EXP
    const expReport = character.gainExp(qDef.rewards.exp || 0);

    // Berikan reward Gold
    character.addGold(qDef.rewards.gold || 0);

    // Berikan reward Item jika ada
    if (qDef.rewards.items && Array.isArray(qDef.rewards.items)) {
      for (const rewardItem of qDef.rewards.items) {
        inventory.addItem(rewardItem.itemId, rewardItem.quantity);
      }
    }

    // Tandai status quest telah selesai permanen
    this.questStates[questId].status = 'completed';

    return {
      success: true,
      message: `Quest "${qDef.title}" berhasil diselesaikan!`,
      rewards: {
        ...qDef.rewards,
        levelUpReport: expReport
      }
    };
  }

  /**
   * Mengambil daftar quest aktif beserta detail progresnya untuk tampilan Jurnal Quest.
   * 
   * @param {import('./inventory.js').Inventory} inventory - Objek inventaris untuk menghitung item.
   * @returns {Array<Object>} Kumpulan data quest aktif.
   */
  getActiveQuestsList(inventory) {
    const active = [];
    for (const [questId, state] of Object.entries(this.questStates)) {
      if (state.status === 'active') {
        const def = getQuestById(questId);
        if (def) {
          let currentProgress = state.progress;
          if (def.objectiveType === 'collect_item') {
            currentProgress = inventory.getItemCount(def.targetItemId);
          }
          active.push({
            id: def.id,
            title: def.title,
            description: def.description,
            giverNpcId: def.giverNpcId,
            objectiveDescription: def.objectiveDescription,
            currentProgress,
            requiredQuantity: def.requiredQuantity,
            isReady: currentProgress >= def.requiredQuantity,
            rewards: def.rewards
          });
        }
      }
    }
    return active;
  }

  /**
   * Serialisasi status quest untuk disimpan (Save Game).
   * @returns {Object} Data mentah status quest.
   */
  toJSON() {
    return JSON.parse(JSON.stringify(this.questStates));
  }

  /**
   * Memulihkan data quest dari save file (Load Game).
   * @param {Object} rawData - Data mentah quest dari LocalStorage.
   */
  fromJSON(rawData) {
    // Reset seluruh entri quest ke kondisi awal sebelum memuat save data baru
    this.questStates = {};
    for (const q of getAllQuests()) {
      this.questStates[q.id] = {
        status: 'available',
        progress: 0
      };
    }

    if (!rawData || typeof rawData !== 'object') return;
    for (const [questId, state] of Object.entries(rawData)) {
      if (!state || typeof state !== 'object') continue;
      this.questStates[questId] = {
        status: state.status || 'available',
        progress: typeof state.progress === 'number' ? state.progress : 0
      };
    }
  }
}
