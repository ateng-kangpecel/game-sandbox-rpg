/**
 * ============================================================================
 * LOGIKA SISTEM EKSPLORASI DAN AKTIVITAS (EXPLORATION SYSTEM)
 * ============================================================================
 * Sesuai PRD Section 5.3:
 * - Hybrid Exploration: Pemain memilih lokasi dan aksi aktivitas.
 * - Mengambil hasil dari tabel event authored yang telah ditentukan.
 * - Memajukan waktu dunia dan memberikan imbalan (EXP, Skill EXP, Material) atau
 *   memicu pertempuran turn-based.
 */

import { getExplorationTable } from '../data/explorationEvents.js';
import { createEnemyInstance } from '../data/enemies.js';

export class ExplorationEngine {
  /**
   * Mengundi satu event dari tabel event lokasi berdasarkan bobot (weight) probabilitas.
   * 
   * @param {string} locationId - ID lokasi yang sedang dieksplorasi.
   * @returns {Object|null} Objek event yang terpilih atau null jika tidak ada event.
   */
  static rollEvent(locationId) {
    const table = getExplorationTable(locationId);
    if (!table || table.length === 0) return null;

    // Hitung total bobot seluruh event di tabel
    const totalWeight = table.reduce((sum, evt) => sum + (evt.weight || 10), 0);
    let randomNum = Math.random() * totalWeight;

    for (const evt of table) {
      const weight = evt.weight || 10;
      if (randomNum <= weight) {
        return { ...evt };
      }
      randomNum -= weight;
    }

    return { ...table[0] };
  }

  /**
   * Menjalankan aksi EKSPLORASI UMUM di suatu wilayah.
   * 
   * @param {string} locationId - ID wilayah tempat eksplorasi dilakukan.
   * @param {import('./character.js').Character} character - Objek karakter penjelajah.
   * @param {import('./inventory.js').Inventory} inventory - Objek tas inventaris.
   * @param {import('./timeSystem.js').TimeSystem} timeSystem - Sistem waktu dunia.
   * @returns {Object} Hasil evaluasi penjelajahan.
   */
  static performExplore(locationId, character, inventory, timeSystem) {
    // Menghabiskan 1 unit waktu
    timeSystem.advanceTime(1);

    const event = this.rollEvent(locationId);
    if (!event) {
      return {
        outcomeType: 'peaceful',
        title: 'Jalur yang Tenang',
        narrative: 'Anda menyusuri jalan setapak tanpa menemui rintangan yang berarti.',
        enemyInstance: null,
        rewards: {
          items: [],
          gold: 0,
          exp: 0,
          skillExp: null
        }
      };
    }

    let skillExpResult = null;
    if (event.skillExpGain && event.skillExpGain.skill && event.skillExpGain.amount) {
      skillExpResult = character.gainSkillExp(event.skillExpGain.skill, event.skillExpGain.amount);
    }

    // Jika event berupa pertarungan (Combat)
    if (event.type === 'combat') {
      const enemy = createEnemyInstance(event.enemyId);
      return {
        outcomeType: 'combat',
        title: event.title,
        narrative: event.narrative,
        enemyInstance: enemy,
        rewards: {
          items: [],
          gold: 0,
          exp: 0,
          skillExp: skillExpResult
        }
      };
    }

    // Jika event berupa penemuan sumber daya (Resource)
    if (event.type === 'resource') {
      const rewardItems = Array.isArray(event.rewardItems)
        ? event.rewardItems.map(item => ({ itemId: item.itemId, quantity: item.quantity }))
        : [];

      for (const item of rewardItems) {
        inventory.addItem(item.itemId, item.quantity);
      }

      const goldReward = event.goldReward || 0;
      if (goldReward) {
        character.addGold(goldReward);
      }

      const expReward = event.expReward || 0;
      if (expReward) {
        character.gainExp(expReward);
      }

      return {
        outcomeType: 'resource',
        title: event.title,
        narrative: event.narrative,
        enemyInstance: null,
        rewards: {
          items: rewardItems,
          gold: goldReward,
          exp: expReward,
          skillExp: skillExpResult
        }
      };
    }

    // Jika event berupa kisah/berkah kuil (Story)
    if (event.type === 'story') {
      if (event.healPercent) {
        const stats = character.getEffectiveStats();
        character.healHp(Math.floor(stats.maxHp * event.healPercent));
        character.restoreMp(Math.floor(stats.maxMp * event.healPercent));
      }

      const goldReward = event.goldReward || 0;
      if (goldReward) {
        character.addGold(goldReward);
      }

      const expReward = event.expReward || 0;
      if (expReward) {
        character.gainExp(expReward);
      }

      return {
        outcomeType: 'story',
        title: event.title,
        narrative: event.narrative,
        enemyInstance: null,
        rewards: {
          items: [],
          gold: goldReward,
          exp: expReward,
          skillExp: skillExpResult
        }
      };
    }

    return {
      outcomeType: 'peaceful',
      title: event.title,
      narrative: event.narrative,
      enemyInstance: null,
      rewards: {
        items: [],
        gold: 0,
        exp: 0,
        skillExp: skillExpResult
      }
    };
  }

  /**
   * Menjalankan aksi MENGUMPULKAN HERBA DAN BAHAN ALAM (Gathering).
   * 
   * @param {import('./character.js').Character} character - Objek karakter.
   * @param {import('./inventory.js').Inventory} inventory - Objek inventaris.
   * @param {import('./timeSystem.js').TimeSystem} timeSystem - Sistem waktu dunia.
   * @returns {Object} Laporan hasil panen bahan alam.
   */
  static performGathering(character, inventory, timeSystem) {
    timeSystem.advanceTime(1);

    // Berikan imbalan EXP karakter & kemahiran gathering
    const expReward = 15;
    character.gainExp(expReward);
    const skillExpResult = character.gainSkillExp('gathering', 12);

    // Tentukan item apa yang berhasil dipanen
    const isRare = Math.random() < 0.35;
    const harvested = [];

    if (isRare) {
      inventory.addItem('sunbloom_flower', 1);
      harvested.push({ itemId: 'sunbloom_flower', quantity: 1 });
    }

    const regularQty = Math.floor(1 + Math.random() * 2);
    inventory.addItem('herb_green', regularQty);
    harvested.push({ itemId: 'herb_green', quantity: regularQty });

    return {
      outcomeType: 'resource',
      title: 'Hasil Panen Herba Hutan',
      narrative: 'Dengan teliti Anda memilah daun dan kelopak bunga obat yang tumbuh di sela akar pohon tua.',
      enemyInstance: null,
      rewards: {
        items: harvested,
        gold: 0,
        exp: expReward,
        skillExp: skillExpResult
      }
    };
  }

  /**
   * Menjalankan aksi BERBURU SATWA LIAR (Hunting).
   * Berpeluang memicu pertarungan serigala atau langsung mendapatkan daging buruan.
   * 
   * @param {import('./character.js').Character} character - Objek karakter.
   * @param {import('./inventory.js').Inventory} inventory - Objek inventaris.
   * @param {import('./timeSystem.js').TimeSystem} timeSystem - Sistem waktu dunia.
   * @returns {Object} Hasil perburuan.
   */
  static performHunting(character, inventory, timeSystem) {
    timeSystem.advanceTime(1);

    const expReward = 15;
    character.gainExp(expReward);
    const skillExpResult = character.gainSkillExp('survival', 12);

    const triggersFight = Math.random() < 0.40;

    if (triggersFight) {
      const wolf = createEnemyInstance('wolf');
      return {
        outcomeType: 'combat',
        title: 'Mangsa yang Melawan!',
        narrative: 'Jejak buruan yang Anda ikuti ternyata menuntun langsung ke sarang Serigala Hutan yang buas!',
        enemyInstance: wolf,
        rewards: {
          items: [],
          gold: 0,
          exp: expReward,
          skillExp: skillExpResult
        }
      };
    }

    // Berhasil berburu dengan selamat
    const meatQty = Math.floor(1 + Math.random() * 3);
    inventory.addItem('dried_meat', meatQty);

    const harvested = [{ itemId: 'dried_meat', quantity: meatQty }];
    const gotPelt = Math.random() < 0.50;
    if (gotPelt) {
      inventory.addItem('wolf_pelt', 1);
      harvested.push({ itemId: 'wolf_pelt', quantity: 1 });
    }

    return {
      outcomeType: 'resource',
      title: 'Perburuan Berhasil',
      narrative: 'Panah atau perangkap Anda mengenai sasaran seekor rusa kecil hutan. Anda memperoleh daging segar dan bahan kulit.',
      enemyInstance: null,
      rewards: {
        items: harvested,
        gold: 0,
        exp: expReward,
        skillExp: skillExpResult
      }
    };
  }
}
