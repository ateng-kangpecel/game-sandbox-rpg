/**
 * ============================================================================
 * TITIK MASUK UTAMA APLIKASI GAME DARK SOULS (MAIN APPLICATION ENTRY POINT)
 * ============================================================================
 * Menghubungkan logika permainan, controller antarmuka, dan sistem efek suara:
 * - Menangani siklus pertarungan dengan spanduk "YOU DIED" & "VICTORY ACHIEVED".
 * - Istirahat di penginapan dengan spanduk "BONFIRE LIT".
 * - Integrasi Web Audio API untuk efek suara taktil tanpa file eksternal.
 * - Auto-Save otomatis ke LocalStorage.
 */

import { GAME_CONFIG } from './config.js';
import { Character } from './logic/character.js';
import { Inventory } from './logic/inventory.js';
import { TimeSystem } from './logic/timeSystem.js';
import { QuestManager } from './logic/questManager.js';
import { CombatSession } from './logic/combat.js';
import { ExplorationEngine } from './logic/exploration.js';
import { SaveSystem } from './storage/saveSystem.js';
import { UIManager } from './ui/uiManager.js';
import { ModalView } from './ui/modalView.js';
import { CombatView } from './ui/combatView.js';
import {
  getNpcById,
  normalizeNpcShopStock,
  getNpcItemStock as getShopItemStock,
  decrementNpcItemStock as consumeShopItemStock
} from './data/npcs.js';
import { getLocationById } from './data/locations.js';
import { getQuestById } from './data/quests.js';
import { createEnemyInstance } from './data/enemies.js';
import { getItemById } from './data/items.js';
import { getBackgroundById } from './data/backgrounds.js';
import { gameAudio } from './utils/audioSystem.js';

/**
 * Kelas Pengendali Game Utama (Game Controller)
 */
class GameController {
  constructor() {
    // 1. Objek Kondisi Game (State)
    this.character = null;
    this.inventory = null;
    this.timeSystem = null;
    this.questManager = null;
    this.activeCombat = null;
    this.npcShopStock = normalizeNpcShopStock();

    // 2. Referensi Elemen DOM Antarmuka
    const getEl = (id) => (typeof document !== 'undefined' ? document.getElementById(id) : null);
    this.elements = {
      headerTime: getEl('header-time'),
      headerLocation: getEl('header-location'),
      headerGold: getEl('header-gold'),
      sidebar: getEl('sidebar-character'),
      mainStage: getEl('main-stage'),
      toastContainer: getEl('toast-container'),
      mobileTabs: getEl('mobile-nav-tabs')
    };

    // 3. Koordinator Tampilan UI
    this.ui = new UIManager(this.elements);

    // 4. Kumpulan Callback Event Handlers (dilemparkan ke modul UI)
    this.handlers = {
      onStartGame: this.handleStartGame.bind(this),
      onTravel: this.handleTravel.bind(this),
      onActivity: this.handleActivity.bind(this),
      onTalkNpc: this.handleTalkNpc.bind(this),
      onSelectDialogueOption: this.handleSelectDialogueOption.bind(this),
      onCloseDialogue: this.handleCloseDialogue.bind(this),
      onSwitchShopMode: this.handleSwitchShopMode.bind(this),
      onBuyItem: this.handleBuyItem.bind(this),
      onSellItem: this.handleSellItem.bind(this),
      onEquip: this.handleEquip.bind(this),
      onUnequip: this.handleUnequip.bind(this),
      onUseConsumable: this.handleUseConsumable.bind(this),
      onFilterChange: this.handleFilterChange.bind(this),
      onCombatAction: this.handleCombatAction.bind(this),
      onCombatFinish: this.handleCombatFinish.bind(this),
      onTurnInQuest: this.handleTurnInQuest.bind(this)
    };
  }

  /**
   * Menginisialisasi game saat halaman browser selesai dimuat.
   */
  init() {
    this.bindHeaderEvents();
    this.bindMobileTabEvents();
    this.updateSoundButtonLabel();

    if (SaveSystem.hasSaveGame()) {
      const loaded = SaveSystem.loadGame();
      if (loaded) {
        this.restoreFromSaveData(loaded);
        this.ui.showToast('Memuat jiwa & progres petualangan dari penyimpanan browser.', 'info');
        this.ui.setView('location', this.getState(), this.handlers);
        return;
      }
    }

    // Jika tidak ada save file valid, tampilkan layar pembuatan karakter
    this.ui.setView('creation', this.getState(), this.handlers);
  }

  /**
   * Mengambil paket kondisi game lengkap saat ini.
   * @returns {Object} Objek gabungan seluruh data game aktif.
   */
  getState() {
    return {
      character: this.character,
      inventory: this.inventory,
      timeSystem: this.timeSystem,
      questManager: this.questManager,
      activeCombat: this.activeCombat,
      npcShopStock: this.npcShopStock
    };
  }

  /**
   * Memulihkan objek game dari data save tersimpan di LocalStorage.
   * @param {Object} rawData - Data hasil JSON parse dari SaveSystem.
   */
  restoreFromSaveData(rawData) {
    this.character = new Character();
    this.character.fromJSON(rawData.character);

    this.inventory = new Inventory();
    this.inventory.fromJSON(rawData.inventory);

    this.timeSystem = new TimeSystem();
    this.timeSystem.fromJSON(rawData.timeSystem);

    this.questManager = new QuestManager();
    this.questManager.fromJSON(rawData.questManager);

    this.npcShopStock = normalizeNpcShopStock(rawData?.npcShopStock);
    this.activeCombat = null;
  }

  /**
   * Melakukan penyimpanan otomatis (Auto-Save) ke LocalStorage browser.
   */
  autoSave() {
    if (!this.character) return;
    SaveSystem.saveGame(this.getState());
  }

  /**
   * Memperbarui label teks tombol suara di header (Mute / Unmute).
   */
  updateSoundButtonLabel() {
    const btn = document.getElementById('btn-sound-toggle');
    if (btn) {
      btn.innerHTML = gameAudio.isMuted ? '🔇 Bisu' : '🔊 Suara';
      btn.style.color = gameAudio.isMuted ? 'var(--text-muted)' : 'var(--text-gold)';
    }
  }

  /**
   * Memasang event listener pada tombol-tombol menu header atas.
   */
  bindHeaderEvents() {
    // Tombol Toggle Audio Efek Suara
    document.getElementById('btn-sound-toggle')?.addEventListener('click', () => {
      gameAudio.initContext();
      gameAudio.toggleMute();
      this.updateSoundButtonLabel();
      this.ui.showToast(gameAudio.isMuted ? 'Efek suara dimatikan.' : 'Efek suara diaktifkan.', 'info', 2000);
    });

    // Tombol Navigasi Cepat: Lokasi
    document.getElementById('nav-btn-location')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      if (!this.character || this.ui.currentView === 'combat') return;
      this.ui.setView('location', this.getState(), this.handlers);
    });

    // Tombol Navigasi Cepat: Tas Inventaris
    document.getElementById('nav-btn-inventory')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      if (!this.character || this.ui.currentView === 'combat') return;
      this.ui.setView('inventory', this.getState(), this.handlers);
    });

    // Tombol Navigasi Cepat: Jurnal Misi
    document.getElementById('nav-btn-quests')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      if (!this.character || this.ui.currentView === 'combat') return;
      this.ui.setView('quests', this.getState(), this.handlers);
    });

    // Tombol Quick Save Manual
    document.getElementById('btn-quick-save')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      if (!this.character) return;
      const success = SaveSystem.saveGame(this.getState());
      if (success) {
        this.ui.showToast('Jiwa & progres berhasil disimpan ke batu prasasti browser!', 'gold');
      } else {
        this.ui.showToast('Gagal menyimpan ke penyimpanan lokal browser.', 'danger');
      }
    });

    // Tombol Menu Opsi Sistem
    document.getElementById('btn-game-options')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      this.showOptionsMenu();
    });
  }

  /**
   * Memasang event listener untuk navigasi tab ponsel (Mobile).
   */
  bindMobileTabEvents() {
    const tabStage = document.getElementById('tab-btn-stage');
    const tabChar = document.getElementById('tab-btn-character');
    const sidebar = this.elements.sidebar;
    const stage = this.elements.mainStage;

    if (tabStage && tabChar && sidebar && stage) {
      tabStage.addEventListener('click', () => {
        gameAudio.playButtonClick();
        tabStage.classList.add('active');
        tabChar.classList.remove('active');
        stage.classList.remove('hidden-mobile');
        sidebar.classList.add('hidden-mobile');
      });

      tabChar.addEventListener('click', () => {
        gameAudio.playButtonClick();
        tabChar.classList.add('active');
        tabStage.classList.remove('active');
        sidebar.classList.remove('hidden-mobile');
        stage.classList.add('hidden-mobile');
      });
    }
  }

  // ==========================================================================
  // HANDLERS ALUR PERMAINAN (GAMEPLAY FLOW HANDLERS)
  // ==========================================================================

  /**
   * Memulai game baru dari layar studio pembuatan karakter.
   * @param {Object|string} configOrName - Konfigurasi karakter baru atau nama string.
   * @param {string} [legacyBgId] - ID background lama jika dipanggil dengan format parameter lama.
   */
  handleStartGame(configOrName, legacyBgId) {
    let config = {};
    if (typeof configOrName === 'string') {
      config = { name: configOrName, backgroundId: legacyBgId || 'commoner_peasant' };
    } else {
      config = configOrName || {};
    }

    gameAudio.playBonfireRest();
    this.character = new Character(config);
    this.inventory = new Inventory();

    // Isi barang bawaan awal dari data background yang dipilih
    const bgDef = getBackgroundById(this.character.backgroundId);
    if (bgDef && Array.isArray(bgDef.startingItems)) {
      for (const item of bgDef.startingItems) {
        this.inventory.addItem(item.itemId, item.quantity);
      }
    } else {
      this.inventory.addItem('potion_health', 2);
      this.inventory.addItem('dried_meat', 3);
    }

    this.timeSystem = new TimeSystem(1, 0); // Hari 1, Pagi
    this.questManager = new QuestManager();
    this.npcShopStock = normalizeNpcShopStock();
    this.activeCombat = null;

    this.autoSave();
    this.ui.showToast(`Jiwa terbangun di Oakhaven, ${this.character.name}. Mulailah pengembaraanmu!`, 'gold', 5000);
    this.ui.setView('location', this.getState(), this.handlers);
  }

  /**
   * Menangani perjalanan karakter antar wilayah.
   * Memastikan tampilan segera berpindah ke lokasi tujuan dan menggulir ke atas.
   * @param {string} targetLocationId - ID lokasi tujuan.
   * @param {number} timeCost - Unit waktu yang dihabiskan dalam perjalanan.
   */
  handleTravel(targetLocationId, timeCost) {
    const targetLocation = getLocationById(targetLocationId);
    if (!targetLocation) {
      this.ui.showToast('Jalur tujuan tidak ditemukan di peta dunia!', 'danger');
      return;
    }

    this.timeSystem.advanceTime(timeCost);
    this.character.currentLocationId = targetLocationId;
    this.autoSave();
    this.ui.showToast(`Melintasi kabut tebal menuju ${targetLocation.name} (+${timeCost} periode)...`, 'info');
    this.ui.setView('location', this.getState(), this.handlers);
  }

  /**
   * Menangani aktivasi fitur atau aksi di lokasi tertentu.
   * @param {string} actId - ID aktivitas.
   * @param {string} actType - Tipe aktivitas ('rest', 'explore', 'gather', 'hunt', 'boss_encounter').
   */
  handleActivity(actId, actType) {
    const location = getLocationById(this.character.currentLocationId);
    const act = location?.availableActivities?.find(a => a.id === actId) || null;

    // 1. Aktivitas Istirahat di Penginapan / Perapian (Bonfire Rest)
    if (actType === 'rest') {
      const cost = GAME_CONFIG.INN_REST_COST;
      if (!this.character.spendGold(cost)) {
        this.ui.showToast(`Koin emas tidak mencukupi untuk menyewa perapian (butuh ${cost} koin emas)!`, 'danger');
        return;
      }

      const timeCost = act?.timeCost || GAME_CONFIG.INN_TIME_UNITS;
      const locationName = location?.name || 'perapian penginapan';

      this.character.healHp(9999);
      this.character.restoreMp(9999);
      this.timeSystem.advanceTime(timeCost);
      this.autoSave();

      // Tampilkan spanduk sinematik "BONFIRE LIT"
      this.ui.showSoulsBanner({
        title: '🔥 BONFIRE RESTORED 🔥',
        subtitle: `Duduk di dekat kehangatan perapian di ${locationName}. Seluruh luka raga dan energi fokus terisi penuh (-${cost} Emas).`,
        type: 'bonfire',
        onDismiss: () => {
          this.ui.render(this.getState(), this.handlers);
        }
      });
      return;
    }

    // 2. Aktivitas Eksplorasi Wilayah (Explore)
    if (actType === 'explore') {
      const result = ExplorationEngine.performExplore(
        this.character.currentLocationId,
        this.character,
        this.inventory,
        this.timeSystem
      );

      if (result.outcomeType === 'combat' && result.enemyInstance) {
        this.startCombat(result.enemyInstance);
        return;
      }

      this.autoSave();
      gameAudio.playButtonClick();
      ModalView.show({
        title: `🗺️ ${result.title}`,
        bodyHtml: ModalView.buildExplorationResultHTML(result),
        cancelText: null,
        confirmText: 'Lanjutkan Melangkah',
        onConfirm: () => {
          this.ui.render(this.getState(), this.handlers);
        }
      });
      return;
    }

    // 3. Aktivitas Memanen Herba (Gather)
    if (actType === 'gather') {
      const result = ExplorationEngine.performGathering(this.character, this.inventory, this.timeSystem);
      this.autoSave();
      gameAudio.playButtonClick();
      ModalView.show({
        title: `🌿 ${result.title}`,
        bodyHtml: ModalView.buildExplorationResultHTML(result),
        cancelText: null,
        confirmText: 'Simpan ke Tas Ransel',
        onConfirm: () => {
          this.ui.render(this.getState(), this.handlers);
        }
      });
      return;
    }

    // 4. Aktivitas Berburu Satwa Liar (Hunt)
    if (actType === 'hunt') {
      const result = ExplorationEngine.performHunting(this.character, this.inventory, this.timeSystem);
      if (result.outcomeType === 'combat' && result.enemyInstance) {
        this.startCombat(result.enemyInstance);
        return;
      }

      this.autoSave();
      gameAudio.playButtonClick();
      ModalView.show({
        title: `🏹 ${result.title}`,
        bodyHtml: ModalView.buildExplorationResultHTML(result),
        cancelText: null,
        confirmText: 'Bawa Hasil Buruan',
        onConfirm: () => {
          this.ui.render(this.getState(), this.handlers);
        }
      });
      return;
    }

    // 5. Tantang Boss Makam Purba (Boss Encounter)
    if (actType === 'boss_encounter') {
      const requiredItemId = act?.requiredItemId;
      if (requiredItemId && !this.inventory.hasItem(requiredItemId, 1)) {
        const reqItem = getItemById(requiredItemId);
        const itemName = reqItem ? reqItem.name : requiredItemId;
        gameAudio.playButtonClick();
        this.ui.showToast(`Pintu ruang harta terkunci! Anda membutuhkan "${itemName}" untuk masuk.`, 'danger', 4500);
        ModalView.show({
          title: '🔒 Akses Terkunci',
          bodyHtml: `<p style="line-height: 1.6;">Gerbang menuju ruang harta karun tersegel rapat. Anda memerlukan <strong style="color: var(--text-gold);">${itemName}</strong> di dalam tas untuk membukanya.</p>`,
          cancelText: null,
          confirmText: 'Mengerti',
          onConfirm: null
        });
        return;
      }

      gameAudio.playHeavyHit();
      const boss = createEnemyInstance(act?.enemyId || 'crypt_warden');
      this.startCombat(boss);
    }
  }

  /**
   * Memulai pertempuran turn-based dengan monster/musuh.
   * @param {Object} enemyInstance - Objek musuh hasil kloning data.
   */
  startCombat(enemyInstance) {
    this.activeCombat = new CombatSession(
      this.character,
      this.inventory,
      this.timeSystem,
      enemyInstance
    );
    this.ui.setView('combat', this.getState(), this.handlers);
  }

  /**
   * Menangani interaksi membuka dialog dengan NPC tertentu.
   * @param {string} npcId - ID unik NPC yang diajak bicara.
   */
  handleTalkNpc(npcId) {
    this.ui.activeNpcId = npcId;
    this.ui.currentDialogueNodeId = 'greeting';
    this.ui.dialogueSubView = 'dialogue';
    this.ui.setView('dialogue', this.getState(), this.handlers);
  }

  /**
   * Menangani pemilihan opsi respons dialog NPC.
   * @param {string} npcId - ID NPC.
   * @param {string} nextNode - ID node percakapan selanjutnya.
   * @param {string} action - Aksi khusus ('open_shop', 'check_quest').
   */
  handleSelectDialogueOption(npcId, nextNode, action) {
    const npc = getNpcById(npcId);

    if (action === 'open_shop') {
      this.ui.dialogueSubView = 'shop_buy';
      this.ui.render(this.getState(), this.handlers);
      return;
    }

    if (action === 'check_quest') {
      if (npc && Array.isArray(npc.questIds) && npc.questIds.length > 0) {
        // 1. Prioritas pertama: quest 'active' yang siap diserahkan
        for (const questId of npc.questIds) {
          const questDef = getQuestById(questId);
          const questState = this.questManager.getQuestState(questId);
          if (questDef && questState.status === 'active' && this.questManager.canCompleteQuest(questId, this.inventory)) {
            const res = this.questManager.completeQuest(questId, this.character, this.inventory);
            this.autoSave();
            gameAudio.playVictory();
            const rewardItemsText = Array.isArray(res.rewards?.items) && res.rewards.items.length > 0
              ? res.rewards.items.map(ri => `+${ri.quantity}x ${getItemById(ri.itemId)?.name || ri.itemId}`).join(', ')
              : '';
            ModalView.show({
              title: `🏆 Tugas Tuntas: ${questDef.title}`,
              bodyHtml: `
                <p style="line-height: 1.6; font-family: var(--font-family-lore); font-style: italic;">"${questDef.dialogue.completed}"</p>
                <div style="background-color: var(--bg-card-subtle); padding: 0.85rem; border: 1px solid var(--border-gold); border-radius: var(--radius-sm); margin-top: 0.75rem; color: var(--text-gold);">
                  Hadiah Diterima: +${res.rewards.exp} EXP Jiwa, +${res.rewards.gold} Koin Emas${rewardItemsText ? `, ${rewardItemsText}` : ''}
                </div>
              `,
              cancelText: null,
              confirmText: 'Terima Kasih',
              onConfirm: () => {
                this.ui.render(this.getState(), this.handlers);
              }
            });
            return;
          }
        }

        // 2. Prioritas kedua: quest pertama berstatus 'available'
        for (const questId of npc.questIds) {
          const questDef = getQuestById(questId);
          const questState = this.questManager.getQuestState(questId);
          if (questDef && questState.status === 'available') {
            ModalView.show({
              title: `📜 Amanat Tugas: ${questDef.title}`,
              bodyHtml: `
                <p style="line-height: 1.6; font-family: var(--font-family-lore); font-style: italic;">"${questDef.dialogue.offer}"</p>
                <div style="background-color: var(--bg-card-subtle); padding: 0.85rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-top: 0.75rem;">
                  <strong>Objektif:</strong> ${questDef.objectiveDescription}<br>
                  <strong>Imbalan:</strong> +${questDef.rewards.exp} EXP Jiwa, +${questDef.rewards.gold} Koin Emas
                </div>
              `,
              confirmText: 'Terima Ikrar Ini',
              confirmClass: 'btn-gold',
              cancelText: 'Belum Saatnya',
              onConfirm: () => {
                this.questManager.acceptQuest(questId);
                this.autoSave();
                this.ui.showToast(`Mengambil ikrar tugas: "${questDef.title}"!`, 'gold');
                this.ui.render(this.getState(), this.handlers);
              }
            });
            return;
          }
        }

        // 3. Prioritas ketiga: quest pertama berstatus 'active' (belum selesai)
        for (const questId of npc.questIds) {
          const questDef = getQuestById(questId);
          const questState = this.questManager.getQuestState(questId);
          if (questDef && questState.status === 'active') {
            const currentProgress = questDef.objectiveType === 'collect_item'
              ? this.inventory.getItemCount(questDef.targetItemId)
              : questState.progress;
            this.ui.showToast(
              `${questDef.dialogue.inProgress} (${currentProgress}/${questDef.requiredQuantity})`,
              'info',
              4500
            );
            return;
          }
        }

        // 4. Seluruh quest NPC sudah 'completed'
        this.ui.showToast('Seluruh amanat tugas dariku telah tuntas kau selesaikan. Jasa dan pengorbananmu selalu kami ingat.', 'info');
        return;
      }
    }

    if (nextNode) {
      this.ui.currentDialogueNodeId = nextNode;
      this.ui.render(this.getState(), this.handlers);
    }
  }

  /**
   * Menutup tampilan percakapan NPC dan kembali ke tampilan lokasi.
   */
  handleCloseDialogue() {
    this.ui.setView('location', this.getState(), this.handlers);
  }

  /**
   * Berpindah mode di antarmuka toko pedagang (Beli / Jual / Obrolan).
   * @param {string} npcId - ID NPC toko.
   * @param {string} mode - Mode baru ('dialogue', 'shop_buy', 'shop_sell').
   */
  handleSwitchShopMode(npcId, mode) {
    this.ui.dialogueSubView = mode;
    this.ui.render(this.getState(), this.handlers);
  }

  /**
   * Membeli barang dari toko pedagang dengan validasi stok toko NPC.
   * @param {string} itemId - ID barang yang dibeli.
   * @param {number} price - Biaya koin emas.
   * @param {number} [quantity=1] - Jumlah barang yang dibeli.
   */
  handleBuyItem(itemId, price, quantity = 1) {
    const npcId = this.ui?.activeNpcId;
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));

    if (npcId && getShopItemStock(this.npcShopStock, npcId, itemId) < qty) {
      this.ui.showToast('Stok barang di toko ini sudah habis!', 'danger');
      return;
    }

    if (!this.character.spendGold(price)) {
      this.ui.showToast('Emas tidak mencukupi untuk menebus barang ini!', 'danger');
      return;
    }

    if (npcId) {
      consumeShopItemStock(this.npcShopStock, npcId, itemId, qty);
    }

    gameAudio.playBlock();
    this.inventory.addItem(itemId, qty);
    this.autoSave();

    const item = getItemById(itemId);
    this.ui.showToast(`Menebus ${qty}x ${item ? item.name : 'barang'} (-${price} Emas).`, 'gold');
    this.ui.render(this.getState(), this.handlers);
  }

  /**
   * Menjual barang bawaan ke toko pedagang.
   * @param {string} itemId - ID barang yang dijual.
   * @param {number} price - Koin emas yang didapatkan.
   */
  handleSellItem(itemId, price) {
    if (!this.inventory.hasItem(itemId, 1)) return;

    gameAudio.playButtonClick();
    this.inventory.removeItem(itemId, 1);
    this.character.addGold(price);
    this.autoSave();

    const item = getItemById(itemId);
    this.ui.showToast(`Menyerahkan 1x ${item ? item.name : 'barang'} (+${price} Emas).`, 'gold');
    this.ui.render(this.getState(), this.handlers);
  }

  /**
   * Memasang perlengkapan ke tubuh karakter.
   * @param {string} itemId - ID perlengkapan.
   */
  handleEquip(itemId) {
    const res = this.inventory.equipItem(itemId, this.character);
    if (res.success) {
      this.autoSave();
      this.ui.showToast(res.message, 'success');
      this.ui.render(this.getState(), this.handlers);
    }
  }

  /**
   * Melepas perlengkapan dari tubuh karakter dan mengembalikan ke tas.
   * @param {'weapon'|'armor'|'accessory'} slot - Jenis slot.
   */
  handleUnequip(slot) {
    const res = this.inventory.unequipItem(slot, this.character);
    if (res.success) {
      this.autoSave();
      this.ui.showToast(res.message, 'info');
      this.ui.render(this.getState(), this.handlers);
    }
  }

  /**
   * Mengonsumsi barang pemulih (ramuan atau bekal makanan).
   * @param {string} itemId - ID barang konsumsi.
   */
  handleUseConsumable(itemId) {
    const res = this.inventory.useConsumable(itemId, this.character);
    if (res.success) {
      gameAudio.playBonfireRest();
      this.autoSave();
      this.ui.showToast(res.message, 'success');
      this.ui.render(this.getState(), this.handlers);
    } else {
      this.ui.showToast(res.message, 'danger');
    }
  }

  /**
   * Mengubah filter tab di layar inventaris.
   * @param {string} filter - Filter kategori ('all', 'equipment', 'consumable', 'material').
   */
  handleFilterChange(filter) {
    this.ui.inventoryFilter = filter;
    this.ui.render(this.getState(), this.handlers);
  }

  /**
   * Menangani eksekusi aksi giliran bertarung dalam pertempuran.
   * @param {string} action - Aksi yang ditekan ('attack', 'open_skills', 'open_items', 'defend', 'flee').
   */
  handleCombatAction(action) {
    if (!this.activeCombat) return;

    if (action === 'attack') {
      const prevLogCount = this.activeCombat.combatLog.length;
      this.activeCombat.playerAttack();
      const newLogs = this.activeCombat.combatLog.slice(prevLogCount);
      this.checkCombatProgress();
      this.ui.render(this.getState(), this.handlers);
      this.showCombatTurnFeedback(newLogs, 'attack');
      return;
    }

    if (action === 'defend') {
      gameAudio.playBlock();
      const prevLogCount = this.activeCombat.combatLog.length;
      this.activeCombat.playerDefend();
      const newLogs = this.activeCombat.combatLog.slice(prevLogCount);
      this.checkCombatProgress();
      this.ui.render(this.getState(), this.handlers);
      this.ui.showFloatingCombatNumber('PARRY', 'block');
      this.showCombatTurnFeedback(newLogs, 'defend');
      return;
    }

    if (action === 'flee') {
      gameAudio.playButtonClick();
      const prevLogCount = this.activeCombat.combatLog.length;
      this.activeCombat.playerFlee();
      const newLogs = this.activeCombat.combatLog.slice(prevLogCount);
      this.checkCombatProgress();
      this.ui.render(this.getState(), this.handlers);
      this.showCombatTurnFeedback(newLogs, 'flee');
      return;
    }

    // Membuka pilihan jurus (Skill Drawer Modal)
    if (action === 'open_skills') {
      ModalView.show({
        title: '✨ Pilih Jurus Jiwa (Skill)',
        bodyHtml: CombatView.buildCombatSkillModalHTML(this.character),
        cancelText: 'Tutup',
        onConfirm: null
      });

      document.querySelectorAll('.select-skill-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const sId = e.currentTarget.getAttribute('data-skill-id');
          ModalView.hide();
          const prevLogCount = this.activeCombat.combatLog.length;
          this.activeCombat.playerSkill(sId);
          const newLogs = this.activeCombat.combatLog.slice(prevLogCount);
          this.checkCombatProgress();
          this.ui.render(this.getState(), this.handlers);
          this.showCombatTurnFeedback(newLogs, sId);
        });
      });
      return;
    }

    // Membuka pilihan barang konsumsi saat bertarung
    if (action === 'open_items') {
      ModalView.show({
        title: '🧪 Pilih Ramuan Darurat',
        bodyHtml: CombatView.buildCombatItemModalHTML(this.inventory),
        cancelText: 'Tutup',
        onConfirm: null
      });

      document.querySelectorAll('.select-combat-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const iId = e.currentTarget.getAttribute('data-item-id');
          ModalView.hide();
          gameAudio.playBonfireRest();
          const prevLogCount = this.activeCombat.combatLog.length;
          this.activeCombat.playerUseItem(iId);
          const newLogs = this.activeCombat.combatLog.slice(prevLogCount);
          this.checkCombatProgress();
          this.ui.render(this.getState(), this.handlers);
          this.showCombatTurnFeedback(newLogs, 'item');
        });
      });
    }
  }

  /**
   * Menampilkan angka melayang, getaran layar, dan efek suara berdasarkan log aktual ronde tempur.
   *
   * @param {Array<Object>} newLogs - Entri log baru yang dihasilkan pada ronde ini.
   * @param {string} actionType - Jenis aksi ('attack', 'defend', 'flee', 'item', atau skillId).
   */
  showCombatTurnFeedback(newLogs, actionType) {
    if (!Array.isArray(newLogs) || newLogs.length === 0) return;

    const dangerLog = newLogs.find(log => log.type === 'danger' && log.message.includes('Mana tidak mencukupi'));
    if (dangerLog) {
      gameAudio.playButtonClick();
      this.ui.showToast(dangerLog.message, 'danger');
      return;
    }

    for (const log of newLogs) {
      // Musuh menghindar dari serangan/jurus pemain
      if (
        log.type === 'system' &&
        (log.message.includes('mengelak') || log.message.includes('menghindari') || log.message.includes('meleset'))
      ) {
        gameAudio.playButtonClick();
        this.ui.showFloatingCombatNumber('DODGE!', 'block');
        continue;
      }

      // Pemain berhasil mengelak serangan musuh
      if (log.type === 'player' && log.message.includes('ANDA MENGELAK')) {
        this.ui.showFloatingCombatNumber('MENGELAK!', 'block');
        continue;
      }

      // Pemulihan HP dari First Aid
      if (log.type === 'player' && log.message.includes('memulihkan')) {
        const healMatch = log.message.match(/memulihkan\s+(\d+)\s+HP/i);
        const healAmount = healMatch ? healMatch[1] : '';
        gameAudio.playBonfireRest();
        this.ui.showFloatingCombatNumber(healAmount ? `+${healAmount} HP` : '+HEAL', 'heal');
        continue;
      }

      // Serangan atau jurus pemain mengenai musuh
      if (log.type === 'player' && (log.message.includes('damage') || log.message.includes('kerusakan'))) {
        const dmgMatch = log.message.match(/(\d+)\s*(?:damage|kerusakan)/i);
        const dmgVal = dmgMatch ? dmgMatch[1] : '0';
        const isCrit = log.message.includes('KRITIS');

        if (actionType === 'fire_spark') {
          gameAudio.playMagic();
        } else if (isCrit) {
          gameAudio.playHeavyHit();
        } else {
          gameAudio.playHit();
        }

        CombatView.triggerScreenShake();
        this.ui.showFloatingCombatNumber(isCrit ? `-${dmgVal} CRIT!` : `-${dmgVal}`, 'damage');
        continue;
      }

      // Serangan balik musuh mengenai pemain
      if (log.type === 'enemy') {
        const enemyDmgMatch = log.message.match(/(\d+)\s*(?:damage|kerusakan)/i);
        if (enemyDmgMatch) {
          this.ui.showFloatingCombatNumber(`-${enemyDmgMatch[1]}`, 'damage');
        }
      }
    }
  }

  /**
   * Memeriksa kondisi pasca giliran duel:
   * Jika menang, memicu spanduk "VICTORY ACHIEVED"
   * Jika kalah, memicu spanduk "YOU DIED"
   */
  checkCombatProgress() {
    if (!this.activeCombat) return;
    const status = this.activeCombat.getStatus();

    if (status.state === 'victory') {
      this.questManager.onEnemyDefeated(this.activeCombat.enemy.id);
      this.autoSave();

      // Tampilkan spanduk sinematik "VICTORY ACHIEVED"
      this.ui.showSoulsBanner({
        title: 'VICTORY ACHIEVED',
        subtitle: `${status.enemy.name} telah binasa. Jiwa dan rampasan diperoleh.`,
        type: 'victory'
      });
    } else if (status.state === 'defeat') {
      this.autoSave();

      // Tampilkan spanduk sinematik "YOU DIED"
      this.ui.showSoulsBanner({
        title: 'YOU DIED',
        subtitle: `Raga Anda roboh tak bernyawa di tanah dingin. Dievakuasi kembali ke Oakhaven (-${status.defeatReport?.goldLost || 0} Emas).`,
        type: 'you-died'
      });
    }
  }

  /**
   * Menangani penutupan layar pertempuran setelah duel selesai.
   * @param {'victory'|'defeat'|'fled'} result - Hasil akhir duel.
   */
  handleCombatFinish(result) {
    this.activeCombat = null;
    this.autoSave();
    this.ui.setView('location', this.getState(), this.handlers);
  }

  /**
   * Menyerahkan quest yang siap dari layar Jurnal Quest.
   * @param {string} questId - ID quest.
   * @param {string} giverId - ID NPC pemberi quest.
   */
  handleTurnInQuest(questId, giverId) {
    const res = this.questManager.completeQuest(questId, this.character, this.inventory);
    if (res.success) {
      gameAudio.playVictory();
      this.autoSave();
      this.ui.showToast(`🎉 ${res.message} Menerima +${res.rewards.exp} EXP & +${res.rewards.gold} Emas!`, 'gold', 4500);
      this.ui.render(this.getState(), this.handlers);
    } else {
      this.ui.showToast(res.message, 'danger');
    }
  }

  /**
   * Menampilkan dialog menu opsi sistem (Game Baru, Backup Save, Reset).
   */
  showOptionsMenu() {
    const currentSaveJson = SaveSystem.exportSaveString() || '';

    ModalView.show({
      title: '⚙️ Opsi Pengaturan & Prasasti',
      bodyHtml: ModalView.buildOptionsModalHTML(),
      cancelText: 'Tutup',
      onConfirm: null
    });

    // Isi nilai textarea secara aman melalui properti DOM (mencegah injeksi HTML)
    const textareaEl = document.getElementById('save-data-textarea');
    if (textareaEl) {
      textareaEl.value = currentSaveJson;
    }

    // Listener Salin Save
    document.getElementById('btn-copy-save')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      const area = document.getElementById('save-data-textarea');
      if (area) {
        area.select();
        navigator.clipboard?.writeText(area.value);
        this.ui.showToast('Teks prasasti berhasil disalin ke clipboard!', 'gold');
      }
    });

    // Listener Impor Save (tanpa memanggil this.init() agar event header tidak ganda)
    document.getElementById('btn-import-save')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      const area = document.getElementById('save-data-textarea');
      const rawText = area?.value?.trim();
      if (!rawText) return;

      const ok = SaveSystem.importSaveString(rawText);
      if (!ok) {
        this.ui.showToast('Format teks prasasti tidak valid!', 'danger');
        return;
      }

      const loaded = SaveSystem.loadGame();
      if (!loaded) {
        this.ui.showToast('Gagal membaca data prasasti yang diimpor!', 'danger');
        return;
      }

      gameAudio.playBonfireRest();
      this.restoreFromSaveData(loaded);
      ModalView.hide();
      this.ui.setView('location', this.getState(), this.handlers);
      this.ui.showToast('Prasasti jiwa berhasil dimuat kembali!', 'gold');
    });

    // Listener Mulai Karakter Baru
    document.getElementById('btn-reset-new-game')?.addEventListener('click', () => {
      gameAudio.playButtonClick();
      ModalView.show({
        title: 'Konfirmasi Reinkarnasi',
        bodyHtml: '<p style="font-family: var(--font-family-lore); font-style: italic;">"Apakah Anda yakin ingin memadamkan api jiwa saat ini dan memulai kembali dari awal?"</p>',
        confirmText: 'Ya, Padamkan & Mulai Baru',
        confirmClass: 'btn-danger',
        cancelText: 'Batal',
        onConfirm: () => {
          gameAudio.playYouDied();
          SaveSystem.deleteSaveGame();
          this.character = null;
          this.activeCombat = null;
          this.ui.setView('creation', this.getState(), this.handlers);
          this.ui.showToast('Jiwa kembali ke ketiadaan. Silakan buat karakter baru.', 'info');
        }
      });
    });
  }
}

export { GameController };

// Inisialisasi Game Controller ketika dokumen web siap
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    const game = new GameController();
    game.init();
  });
}
