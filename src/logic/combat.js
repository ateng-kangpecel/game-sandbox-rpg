/**
 * ============================================================================
 * LOGIKA SISTEM PERTEMPURAN BERGILIR DARK SOULS (TURN-BASED COMBAT SYSTEM)
 * ============================================================================
 * Mengintegrasikan Stat Lanjutan:
 * - Pengecekan Serangan Kritis (Critical Hit)
 * - Pengecekan Menghindar (Dodge / Evasion)
 * - Pengecekan Reduksi Kerusakan (Damage Reduction)
 * - Log pertarungan bernuansa epik dan penalti kekalahan Souls-like.
 */

import {
  calculateDamage,
  calculateFleeSuccess,
  calculateDefeatGoldPenalty,
  rollCriticalHit,
  rollDodge,
  getDifficultyMultipliers
} from './formulas.js';
import { GAME_CONFIG } from '../config.js';

export class CombatSession {
  /**
   * Konstruktor inisialisasi sesi pertempuran aktif.
   * 
   * @param {import('./character.js').Character} character - Objek karakter pemain.
   * @param {import('./inventory.js').Inventory} inventory - Objek inventaris pemain.
   * @param {import('./timeSystem.js').TimeSystem} timeSystem - Objek waktu dunia.
   * @param {Object} enemyInstance - Objek musuh hasil kloning dari `createEnemyInstance()`.
   */
  constructor(character, inventory, timeSystem, enemyInstance) {
    this.character = character;
    this.inventory = inventory;
    this.timeSystem = timeSystem;

    // Terapkan pengali tingkat kesulitan terhadap stat musuh tanpa memutasi objek asli
    const mult = getDifficultyMultipliers(character?.difficulty);
    const scaledMaxHp = Math.max(1, Math.round((enemyInstance.maxHp || 1) * mult.enemyHp));
    const rawCurrentHp = typeof enemyInstance.currentHp === 'number' ? enemyInstance.currentHp : scaledMaxHp;
    const scaledCurrentHp = rawCurrentHp > 0
      ? Math.min(scaledMaxHp, Math.max(1, Math.round(rawCurrentHp * mult.enemyHp)))
      : 0;

    this.enemy = {
      ...enemyInstance,
      maxHp: scaledMaxHp,
      currentHp: scaledCurrentHp,
      attack: Math.max(1, Math.round((enemyInstance.attack || 1) * mult.enemyAttack)),
      defense: Math.max(0, Math.round((enemyInstance.defense || 0) * mult.enemyDefense)),
      expReward: Math.max(1, Math.round((enemyInstance.expReward || 20) * mult.expReward)),
      goldReward: enemyInstance.goldReward
        ? {
            min: Math.max(1, Math.round((enemyInstance.goldReward.min || 1) * mult.goldReward)),
            max: Math.max(
              Math.max(1, Math.round((enemyInstance.goldReward.min || 1) * mult.goldReward)),
              Math.round((enemyInstance.goldReward.max || 5) * mult.goldReward)
            )
          }
        : undefined
    };

    // Status giliran pertempuran ('player_turn', 'enemy_turn', 'victory', 'defeat', 'fled')
    this.state = 'player_turn';

    // Status kuda-kuda bertahan ronde ini
    this.isPlayerDefending = false;
    this.isEnemyDefending = false;

    // Catatan histori jalannya pertarungan untuk log
    this.combatLog = [];

    // Hadiah kemenangan & laporan kekalahan
    this.rewards = null;
    this.defeatReport = null;

    this.addLog(`Pertarungan dimulai! ${this.character.name} berhadapan dengan ${this.enemy.name}.`, 'system');
  }

  /**
   * Menambahkan pesan ke dalam log pertempuran.
   * @param {string} message - Isi pesan kejadian pertempuran.
   * @param {'player'|'enemy'|'system'|'reward'|'danger'} [type='system'] - Gaya visual pesan.
   */
  addLog(message, type = 'system') {
    this.combatLog.push({
      id: Date.now() + Math.random(),
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    });
  }

  /**
   * Menghitung peluang menghindar musuh dari agility.
   * @returns {number} Persentase dodge musuh.
   */
  getEnemyDodgeRate() {
    return Math.min(30, Math.max(3, Math.floor((this.enemy.agility || 0) * 0.4)));
  }

  /**
   * Menghitung reduksi kerusakan pasif musuh berdasarkan arketipe.
   * @returns {number} Persentase damage reduction musuh.
   */
  getEnemyDamageReduction() {
    if (this.enemy.archetype === 'boss') return 8;
    if (this.enemy.archetype === 'defensive') return 5;
    return 0;
  }

  /**
   * Eksekusi aksi SERANGAN BIASA (Attack) oleh pemain ke musuh.
   * Mendukung pengecekan Dodge musuh dan Critical Hit pemain!
   * 
   * @returns {Object} Hasil evaluasi ronde pertempuran.
   */
  playerAttack() {
    if (this.state !== 'player_turn') return this.getStatus();

    this.isPlayerDefending = false;
    const playerStats = this.character.getEffectiveStats();

    // 1. Cek apakah musuh berhasil menghindar (Dodge)
    const isDodged = rollDodge(this.getEnemyDodgeRate());

    if (isDodged) {
      this.addLog(`${this.enemy.name} melompat lincah ke samping dan berhasil mengelak dari tebasan Anda!`, 'system');
    } else {
      // 2. Cek apakah serangan pemain mengenai titik kritis (Critical Hit)
      const isCrit = rollCriticalHit(playerStats.critRate);
      const enemyDmgRed = this.getEnemyDamageReduction();

      const damage = calculateDamage(
        playerStats.attack,
        this.enemy.defense,
        this.isEnemyDefending,
        1.0,
        enemyDmgRed,
        isCrit,
        playerStats.critMultiplier
      );

      this.enemy.currentHp = Math.max(0, this.enemy.currentHp - damage);

      if (isCrit) {
        this.addLog(`⚡ SERANGAN KRITIS! ${this.character.name} menebas tepat di titik fatal dan menimbulkan ${damage} kerusakan dahsyat!`, 'player');
      } else {
        this.addLog(`${this.character.name} menyerang ${this.enemy.name} dan menimbulkan ${damage} damage.`, 'player');
      }
    }

    // Cek apakah musuh gugur
    if (this.enemy.currentHp <= 0) {
      this.resolveVictory();
      return this.getStatus();
    }

    // Lanjutkan ke giliran musuh
    this.state = 'enemy_turn';
    this.processEnemyTurn();
    return this.getStatus();
  }

  /**
   * Eksekusi aksi PENGGUNAAN SKILL/JURUS oleh pemain.
   * @param {string} skillId - ID jurus ('power_strike', 'fire_spark', 'first_aid').
   * @returns {Object} Hasil evaluasi ronde pertempuran.
   */
  playerSkill(skillId) {
    if (this.state !== 'player_turn') return this.getStatus();

    this.isPlayerDefending = false;
    const playerStats = this.character.getEffectiveStats();

    if (skillId === 'power_strike') {
      const mpCost = 8;
      if (!this.character.spendMp(mpCost)) {
        this.addLog(`Mana tidak mencukupi untuk menggunakan Tebasan Kuat (butuh ${mpCost} MP)!`, 'danger');
        return this.getStatus();
      }

      if (rollDodge(this.getEnemyDodgeRate())) {
        this.addLog(`${this.enemy.name} meliuk cepat dan berhasil menghindari [Tebasan Kuat] Anda!`, 'system');
      } else {
        const isCrit = rollCriticalHit(playerStats.critRate + 5);
        const enemyDmgRed = this.getEnemyDamageReduction();
        const damage = calculateDamage(
          playerStats.attack,
          this.enemy.defense,
          this.isEnemyDefending,
          1.55,
          enemyDmgRed,
          isCrit,
          playerStats.critMultiplier
        );
        this.enemy.currentHp = Math.max(0, this.enemy.currentHp - damage);

        this.addLog(`${this.character.name} melancarkan [Tebasan Kuat]${isCrit ? ' (KRITIS!)' : ''} menghantam ${this.enemy.name} sebesar ${damage} damage!`, 'player');
      }
    } else if (skillId === 'fire_spark') {
      const mpCost = 10;
      if (!this.character.spendMp(mpCost)) {
        this.addLog(`Mana tidak mencukupi untuk Percikan Api Magis (butuh ${mpCost} MP)!`, 'danger');
        return this.getStatus();
      }

      if (rollDodge(this.getEnemyDodgeRate())) {
        this.addLog(`${this.enemy.name} melompat menjauh sehingga [Percikan Api Magis] Anda meleset!`, 'system');
      } else {
        const isCrit = rollCriticalHit(playerStats.critRate + 3);
        const enemyDmgRed = this.getEnemyDamageReduction();
        const damage = calculateDamage(
          playerStats.magicAttack,
          Math.floor(this.enemy.defense * 0.4),
          this.isEnemyDefending,
          1.45,
          enemyDmgRed,
          isCrit,
          playerStats.critMultiplier
        );
        this.enemy.currentHp = Math.max(0, this.enemy.currentHp - damage);

        this.addLog(`${this.character.name} memancarkan [Percikan Api Magis]${isCrit ? ' (KRITIS!)' : ''} membakar ${this.enemy.name} sebesar ${damage} damage!`, 'player');
      }
    } else if (skillId === 'first_aid') {
      const mpCost = 8;
      if (!this.character.spendMp(mpCost)) {
        this.addLog(`Mana tidak mencukupi untuk Pertolongan Pertama (butuh ${mpCost} MP)!`, 'danger');
        return this.getStatus();
      }

      const healAmount = 35 + Math.floor(playerStats.intelligence * 0.6);
      const actualHeal = this.character.healHp(healAmount);
      this.addLog(`${this.character.name} membalut luka darurat dengan [Pertolongan Pertama] dan memulihkan ${actualHeal} HP!`, 'player');
    } else {
      this.addLog('Jurus tidak dikenali.', 'danger');
      return this.getStatus();
    }

    // Cek kemenangan
    if (this.enemy.currentHp <= 0) {
      this.resolveVictory();
      return this.getStatus();
    }

    // Lanjut ke giliran musuh
    this.state = 'enemy_turn';
    this.processEnemyTurn();
    return this.getStatus();
  }

  /**
   * Eksekusi aksi BERTAHAN (Defend) oleh pemain.
   * @returns {Object} Hasil evaluasi ronde pertempuran.
   */
  playerDefend() {
    if (this.state !== 'player_turn') return this.getStatus();

    this.isPlayerDefending = true;
    this.character.restoreMp(5);

    this.addLog(`${this.character.name} memasang kuda-kuda bertahan kokoh dan memulihkan 5 poin energi fokus!`, 'player');

    // Giliran musuh
    this.state = 'enemy_turn';
    this.processEnemyTurn();
    return this.getStatus();
  }

  /**
   * Eksekusi aksi PENGGUNAAN BARANG KONSUMSI saat pertarungan.
   * @param {string} itemId - ID item yang diminum/dimakan.
   * @returns {Object} Hasil evaluasi ronde pertempuran.
   */
  playerUseItem(itemId) {
    if (this.state !== 'player_turn') return this.getStatus();

    const result = this.inventory.useConsumable(itemId, this.character);
    if (!result.success) {
      this.addLog(result.message, 'danger');
      return this.getStatus();
    }

    this.addLog(result.message, 'player');

    // Memakan giliran
    this.state = 'enemy_turn';
    this.processEnemyTurn();
    return this.getStatus();
  }

  /**
   * Eksekusi aksi KABUR (Flee) dari pertempuran.
   * @returns {Object} Hasil evaluasi ronde pertempuran.
   */
  playerFlee() {
    if (this.state !== 'player_turn') return this.getStatus();

    const playerStats = this.character.getEffectiveStats();
    const isEscaped = calculateFleeSuccess(playerStats.agility, this.enemy.agility);

    if (isEscaped) {
      this.state = 'fled';
      this.addLog(`${this.character.name} berhasil meloloskan diri dari duel ke tempat aman!`, 'system');
      return this.getStatus();
    }

    this.addLog(`${this.character.name} berusaha kabur, namun ${this.enemy.name} menghalangi jalur keluar!`, 'danger');

    // Gagal kabur berarti giliran musuh membalas
    this.state = 'enemy_turn';
    this.processEnemyTurn();
    return this.getStatus();
  }

  /**
   * Logika AI musuh untuk menjalankan giliran serangannya.
   * Mendukung pengecekan Dodge pemain dan Damage Reduction pasif!
   */
  processEnemyTurn() {
    if (this.state !== 'enemy_turn' || !this.enemy || this.enemy.currentHp <= 0) return;

    this.isEnemyDefending = false;
    const playerStats = this.character.getEffectiveStats();

    // 1. Cek apakah pemain berhasil mengelak (Dodge)
    const isPlayerDodged = rollDodge(playerStats.dodgeRate);

    if (isPlayerDodged) {
      this.addLog(`💨 ANDA MENGELAK! Dengan refleks kilat, Anda meliuk menghindari serangan ${this.enemy.name}!`, 'player');
    } else {
      // 2. Cek apakah musuh menggunakan skill khusus
      let usedSkill = null;
      if (this.enemy.skills && this.enemy.skills.length > 0) {
        for (const skill of this.enemy.skills) {
          if (Math.random() < skill.chance) {
            usedSkill = skill;
            break;
          }
        }
      }

      const multiplier = usedSkill ? usedSkill.damageMultiplier : 1.0;
      const damage = calculateDamage(
        this.enemy.attack,
        playerStats.defense,
        this.isPlayerDefending,
        multiplier,
        playerStats.damageReduction
      );

      this.character.takeDamage(damage);

      if (usedSkill) {
        this.addLog(`${this.enemy.name} melancarkan jurus [${usedSkill.name}] dan memberikan ${damage} kerusakan pada raga Anda!`, 'enemy');
      } else {
        this.addLog(`${this.enemy.name} menyerang balik dan memberikan ${damage} damage.`, 'enemy');
      }
    }

    // Reset posisi bertahan pemain
    this.isPlayerDefending = false;

    // Cek apakah pemain gugur
    if (!this.character.isAlive()) {
      this.resolveDefeat();
      return;
    }

    // Kembalikan giliran ke pemain
    this.state = 'player_turn';
  }

  /**
   * Menangani penyelesaian kondisi KEMENANGAN (Victory).
   */
  resolveVictory() {
    this.state = 'victory';

    const expGained = this.enemy.expReward || 20;
    const expReport = this.character.gainExp(expGained);

    let goldGained = 0;
    if (this.enemy.goldReward) {
      const min = this.enemy.goldReward.min || 1;
      const max = this.enemy.goldReward.max || 5;
      goldGained = Math.floor(min + Math.random() * (max - min + 1));
      this.character.addGold(goldGained);
    }

    const droppedItems = [];
    if (this.enemy.lootTable && Array.isArray(this.enemy.lootTable)) {
      for (const loot of this.enemy.lootTable) {
        if (Math.random() <= loot.chance) {
          const qty = loot.maxQuantity ? Math.floor(1 + Math.random() * loot.maxQuantity) : 1;
          this.inventory.addItem(loot.itemId, qty);
          droppedItems.push({ itemId: loot.itemId, quantity: qty });
        }
      }
    }

    this.rewards = {
      enemyId: this.enemy.id,
      isBoss: this.enemy.archetype === 'boss',
      exp: expGained,
      gold: goldGained,
      items: droppedItems,
      levelUpReport: expReport
    };

    this.addLog(`✦ KEMENANGAN TELAK! ${this.enemy.name} telah binasa!`, 'reward');
    this.addLog(`Memperoleh ${expGained} EXP Jiwa dan ${goldGained} Koin Emas.`, 'reward');

    if (droppedItems.length > 0) {
      for (const item of droppedItems) {
        this.addLog(`Mendapatkan rampasan: ${item.quantity}x ${item.itemId}`, 'reward');
      }
    }

    if (expReport.leveledUp) {
      this.addLog(`SELAMAT! Jiwa ${this.character.name} telah naik ke Level ${expReport.newLevel}!`, 'reward');
    }
  }

  /**
   * Menangani penyelesaian kondisi KEKALAHAN (Defeat Recovery).
   */
  resolveDefeat() {
    this.state = 'defeat';

    const goldLoss = calculateDefeatGoldPenalty(
      this.character.gold,
      GAME_CONFIG.DEFEAT_PENALTY.GOLD_PERCENT_LOSS,
      GAME_CONFIG.DEFEAT_PENALTY.MIN_GOLD_LOSS
    );

    this.character.spendGold(goldLoss);
    this.timeSystem.advanceTime(GAME_CONFIG.DEFEAT_PENALTY.TIME_UNITS_ADVANCE);
    this.character.currentLocationId = GAME_CONFIG.DEFEAT_PENALTY.RESPAWN_LOCATION_ID;

    const stats = this.character.getEffectiveStats();
    this.character.currentHp = Math.floor(stats.maxHp * 0.5);
    this.character.currentMp = Math.floor(stats.maxMp * 0.5);

    this.defeatReport = {
      goldLost: goldLoss,
      respawnLocationId: GAME_CONFIG.DEFEAT_PENALTY.RESPAWN_LOCATION_ID,
      recoveredHp: this.character.currentHp
    };

    this.addLog(`💀 ANDA GUGUR... Tubuh Anda roboh di tanah dingin.`, 'danger');
    this.addLog(`Penyelamat membawa Anda kembali ke Oakhaven. Biaya perawatan: ${goldLoss} Emas.`, 'danger');
  }

  /**
   * Mengambil snapshot status pertarungan saat ini.
   * @returns {Object} Data status sesi duel lengkap.
   */
  getStatus() {
    const isBoss = this.enemy.archetype === 'boss';
    return {
      state: this.state,
      isPlayerTurn: this.state === 'player_turn',
      isOver: ['victory', 'defeat', 'fled'].includes(this.state),
      enemyId: this.enemy.id,
      isBoss,
      player: {
        name: this.character.name,
        currentHp: this.character.currentHp,
        maxHp: this.character.getEffectiveStats().maxHp,
        currentMp: this.character.currentMp,
        maxMp: this.character.getEffectiveStats().maxMp,
        isDefending: this.isPlayerDefending
      },
      enemy: {
        enemyId: this.enemy.id,
        name: this.enemy.name,
        level: this.enemy.level,
        currentHp: this.enemy.currentHp,
        maxHp: this.enemy.maxHp,
        isDefending: this.isEnemyDefending,
        isBoss
      },
      log: [...this.combatLog],
      rewards: this.rewards,
      defeatReport: this.defeatReport
    };
  }
}
