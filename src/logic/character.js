/**
 * ============================================================================
 * LOGIKA SISTEM KARAKTER LENGKAP (OVERHAULED CHARACTER SYSTEM)
 * ============================================================================
 * Mengintegrasikan:
 * - Ras Karakter (Race Baseline)
 * - Pekerjaan / Job Awal (termasuk opsi Bebas / Jobless)
 * - Latar Belakang Garis Keturunan (Background)
 * - 15 Poin Atribut Bebas yang dialokasikan oleh pemain
 * - Sistem Trait Ratusan Efek Baik & Buruk (3 Tiers)
 * - Tingkat Kesulitan Permainan (Difficulty: Easy, Normal, Hard, Nightmare)
 * - Perhitungan Stat Dasar & Stat Lanjutan (Crit, Dodge, Reduksi Kerusakan)
 */

import { getRaceById } from '../data/races.js';
import { getJobById } from '../data/jobs.js';
import { getBackgroundById } from '../data/backgrounds.js';
import { getItemById } from '../data/items.js';
import { calculateTraitModifiers } from '../data/traits.js';
import { calculateExpRequiredForLevel, calculateSkillExpRequired } from './formulas.js';

const DEFAULT_SKILL_KEYS = ['swordsmanship', 'archery', 'magic', 'gathering', 'trading', 'survival'];

export class Character {
  /**
   * Konstruktor inisialisasi pembuatan karakter lengkap.
   * Mendukung konfigurasi objek penuh maupun pemanggilan nama string legasi.
   * 
   * @param {Object|string} [config={}] - Opsi konfigurasi karakter baru atau string nama.
   * @param {string} [legacyBackgroundId=null] - Parameter pendukung alias background lama.
   */
  constructor(config = {}, legacyBackgroundId = null) {
    // 0. Kompatibilitas mundur jika dipanggil dengan format lama: new Character('Nama', 'soldier')
    if (typeof config === 'string') {
      const mappedJob = legacyBackgroundId === 'soldier' ? 'knight' : 
                        (legacyBackgroundId === 'hunter' ? 'ranger' : 
                        (legacyBackgroundId === 'merchant' ? 'merchant' : 'jobless'));
      config = {
        name: config,
        backgroundId: legacyBackgroundId || 'commoner_peasant',
        jobId: mappedJob
      };
    }

    // 1. Identitas Inti
    this.name = (config.name && config.name.trim()) || 'Pengelana';
    this.raceId = config.raceId || 'human';
    this.jobId = config.jobId || 'jobless';
    this.backgroundId = config.backgroundId || 'commoner_peasant';
    this.difficulty = config.difficulty || 'normal';

    // 2. Trait Aktif
    this.traits = Array.isArray(config.traits) ? [...config.traits] : [];

    // 3. 15 Poin Atribut Bebas yang Dialokasikan Pemain
    const defaultAlloc = { strength: 4, defense: 4, agility: 4, intelligence: 3 }; // Total = 15 poin
    this.allocatedStats = config.allocatedStats ? { ...config.allocatedStats } : defaultAlloc;

    // 4. Level & Progresi Pengalaman (EXP)
    this.level = 1;
    this.exp = 0;
    this.expToNextLevel = calculateExpRequiredForLevel(1);

    // 5. Atribut Tambahan dari Kenaikan Level (Level Up Growth)
    this.levelUpBonus = {
      strength: 0,
      defense: 0,
      agility: 0,
      intelligence: 0,
      maxHp: 0,
      maxMp: 0
    };

    // 6. Slot Perlengkapan Tubuh Terpasang
    const jobDef = getJobById(this.jobId);
    this.equipment = {
      weaponId: jobDef?.startingEquipment?.weaponId || 'bronze_dagger',
      armorId: jobDef?.startingEquipment?.armorId || 'cloth_tunic',
      accessoryId: jobDef?.startingEquipment?.accessoryId || null
    };

    // 7. Keping Emas Modal Awal (Dihitung dari Background)
    const bgDef = getBackgroundById(this.backgroundId);
    this.gold = bgDef ? bgDef.startingGold : 35;

    // 8. Kemahiran Awal (Skills) & Progresi EXP Kemahiran
    this.skills = {};
    this.skillExp = {};
    for (const skillKey of DEFAULT_SKILL_KEYS) {
      this.skills[skillKey] = typeof jobDef?.skills?.[skillKey] === 'number' ? jobDef.skills[skillKey] : 5;
      this.skillExp[skillKey] = 0;
    }

    // 9. Lokasi Awal Karakter
    this.currentLocationId = 'town_oakhaven';

    // 10. Inisialisasi Darah (HP) dan Energi (MP) Awal
    const initialStats = this.getEffectiveStats();
    this.currentHp = initialStats.maxHp;
    this.currentMp = initialStats.maxMp;
  }

  /**
   * Getter statistik efektif karakter untuk memudahkan akses langsung ke atribut.
   * @returns {Object} Atribut dasar dan lanjutan karakter.
   */
  get baseStats() {
    return this.getEffectiveStats();
  }

  /**
   * Menghitung seluruh atribut efektif karakter secara komprehensif:
   * Ras + Job + 15 Poin Alokasi + Background + Trait Modifiers + Equipment + Kenaikan Level.
   * 
   * @returns {Object} Seluruh atribut dasar dan lanjutan lengkap.
   */
  getEffectiveStats() {
    const race = getRaceById(this.raceId) || getRaceById('human');
    const job = getJobById(this.jobId) || getJobById('jobless');
    const jobStats = job.stats || job.bonusStats || {};
    const bg = getBackgroundById(this.backgroundId) || getBackgroundById('commoner_peasant');
    const traitMods = calculateTraitModifiers(this.traits);

    // 1. STAT DASAR (BASIC ATTRIBUTES)
    let strength = race.stats.strength + (jobStats.strength || 0) + (this.allocatedStats.strength || 0) + (bg.stats?.strength || 0) + traitMods.strength + this.levelUpBonus.strength;
    let defense = race.stats.defense + (jobStats.defense || 0) + (this.allocatedStats.defense || 0) + (bg.stats?.defense || 0) + traitMods.defense + this.levelUpBonus.defense;
    let agility = race.stats.agility + (jobStats.agility || 0) + (this.allocatedStats.agility || 0) + (bg.stats?.agility || 0) + traitMods.agility + this.levelUpBonus.agility;
    let intelligence = race.stats.intelligence + (jobStats.intelligence || 0) + (this.allocatedStats.intelligence || 0) + (bg.stats?.intelligence || 0) + traitMods.intelligence + this.levelUpBonus.intelligence;

    let maxHp = race.stats.maxHp + (jobStats.maxHp || 0) + (bg.stats?.maxHp || 0) + traitMods.maxHp + this.levelUpBonus.maxHp;
    let maxMp = race.stats.maxMp + (jobStats.maxMp || 0) + (bg.stats?.maxMp || 0) + traitMods.maxMp + this.levelUpBonus.maxMp;

    // 2. STAT LANJUTAN (ADVANCED ATTRIBUTES)
    let critRate = (race.advancedStats?.critRate || 5) + (job.advancedStats?.critRate || 0) + (bg.advancedStats?.critRate || 0) + traitMods.critRate;
    let critMultiplier = (race.advancedStats?.critMultiplier || 1.5);
    let dodgeRate = (race.advancedStats?.dodgeRate || 5) + (job.advancedStats?.dodgeRate || 0) + (bg.advancedStats?.dodgeRate || 0) + traitMods.dodgeRate;
    let damageReduction = (race.advancedStats?.damageReduction || 0) + (job.advancedStats?.damageReduction || 0) + (bg.advancedStats?.damageReduction || 0) + traitMods.damageReduction;
    let tradingBonus = (race.advancedStats?.tradingBonus || 0) + (job.advancedStats?.tradingBonus || 0) + (bg.advancedStats?.tradingBonus || 0) + traitMods.tradingBonus;

    // 3. TAMBAHKAN MODIFIKASI DARI PERLENGKAPAN TUBUH (EQUIPMENT)
    if (this.equipment.weaponId) {
      const w = getItemById(this.equipment.weaponId);
      if (w && w.stats) {
        if (w.stats.strength) strength += w.stats.strength;
        if (w.stats.agility) agility += w.stats.agility;
        if (w.stats.intelligence) intelligence += w.stats.intelligence;
        if (w.stats.maxMp) maxMp += w.stats.maxMp;
      }
    }

    if (this.equipment.armorId) {
      const a = getItemById(this.equipment.armorId);
      if (a && a.stats) {
        if (a.stats.defense) defense += a.stats.defense;
        if (a.stats.agility) agility += a.stats.agility;
        if (a.stats.intelligence) intelligence += a.stats.intelligence;
        if (a.stats.maxHp) maxHp += a.stats.maxHp;
        if (a.stats.maxMp) maxMp += a.stats.maxMp;
      }
    }

    if (this.equipment.accessoryId) {
      const acc = getItemById(this.equipment.accessoryId);
      if (acc && acc.stats) {
        if (acc.stats.attack) strength += acc.stats.attack;
        if (acc.stats.defense) defense += acc.stats.defense;
        if (acc.stats.agility) agility += acc.stats.agility;
        if (acc.stats.intelligence) intelligence += acc.stats.intelligence;
        if (acc.stats.maxHp) maxHp += acc.stats.maxHp;
        if (acc.stats.maxMp) maxMp += acc.stats.maxMp;
        if (acc.stats.tradingBonus) tradingBonus += acc.stats.tradingBonus;
      }
    }

    // 4. BATAS KEAMANAN (CLAMPING) STAT
    strength = Math.max(1, strength);
    defense = Math.max(1, defense);
    agility = Math.max(1, agility);
    intelligence = Math.max(1, intelligence);
    maxHp = Math.max(30, maxHp);
    maxMp = Math.max(10, maxMp);
    critRate = Math.max(1, Math.min(75, critRate));
    dodgeRate = Math.max(0, Math.min(60, dodgeRate));
    damageReduction = Math.max(0, Math.min(50, damageReduction));

    // 5. DAYA SERANG TOTAL (ATK POWER)
    let attack = Math.floor(strength * 0.8) + 2;
    if (this.equipment.weaponId) {
      const w = getItemById(this.equipment.weaponId);
      if (w && w.stats && w.stats.attack) {
        attack += w.stats.attack;
      }
    }

    let magicAttack = Math.floor(intelligence * 1.2) + 5;

    return {
      strength,
      defense,
      agility,
      intelligence,
      maxHp,
      maxMp,
      attack,
      magicAttack,
      critRate,
      critMultiplier,
      dodgeRate,
      damageReduction,
      tradingBonus
    };
  }

  /**
   * Menambahkan poin pengalaman (EXP) ke karakter pemain.
   * Kenaikan level meningkatkan atribut dasar secara bertahap.
   * 
   * @param {number} amount - Jumlah EXP yang didapatkan.
   * @returns {Object} Laporan hasil kenaikan level.
   */
  gainExp(amount) {
    if (amount <= 0) return { leveledUp: false, oldLevel: this.level, newLevel: this.level, expGained: 0 };

    this.exp += amount;
    const oldLevel = this.level;
    let leveledUp = false;

    while (this.exp >= this.expToNextLevel) {
      this.exp -= this.expToNextLevel;
      this.level += 1;
      leveledUp = true;

      // Peningkatan atribut setiap naik level
      this.levelUpBonus.maxHp += 12;
      this.levelUpBonus.maxMp += 6;
      this.levelUpBonus.strength += 1;
      this.levelUpBonus.defense += 1;
      this.levelUpBonus.agility += 1;
      this.levelUpBonus.intelligence += 1;

      // Pemulihan penuh HP dan MP sebagai hadiah pencapaian level
      const currentStats = this.getEffectiveStats();
      this.currentHp = currentStats.maxHp;
      this.currentMp = currentStats.maxMp;

      this.expToNextLevel = calculateExpRequiredForLevel(this.level);
    }

    return {
      leveledUp,
      oldLevel,
      newLevel: this.level,
      expGained: amount
    };
  }

  /**
   * Menambahkan poin pengalaman kemahiran (Skill EXP) dan menaikkan level skill secara beruntun.
   * @param {string} skillId - ID kemahiran ('swordsmanship', 'archery', 'magic', 'gathering', 'trading', 'survival').
   * @param {number} amount - Jumlah Skill EXP yang diperoleh.
   * @returns {Object} Informasi hasil penambahan Skill EXP dan kenaikan level.
   */
  gainSkillExp(skillId, amount) {
    const validAmount = Math.floor(Number(amount) || 0);
    if (!skillId || typeof this.skills?.[skillId] !== 'number' || validAmount <= 0) {
      const currentLevel = typeof this.skills?.[skillId] === 'number' ? this.skills[skillId] : 0;
      return {
        skill: skillId,
        amount: 0,
        leveledUp: false,
        oldLevel: currentLevel,
        newLevel: currentLevel
      };
    }

    this.skillExp[skillId] = (this.skillExp[skillId] || 0) + validAmount;
    const oldLevel = this.skills[skillId];
    let leveledUp = false;

    let required = calculateSkillExpRequired(this.skills[skillId]);
    while (this.skillExp[skillId] >= required) {
      this.skillExp[skillId] -= required;
      this.skills[skillId] += 1;
      leveledUp = true;
      required = calculateSkillExpRequired(this.skills[skillId]);
    }

    return {
      skill: skillId,
      amount: validAmount,
      leveledUp,
      oldLevel,
      newLevel: this.skills[skillId]
    };
  }

  /**
   * Mengurangi HP karakter akibat menerima luka.
   * @param {number} damage - Besaran damage.
   * @returns {number} HP aktual saat ini.
   */
  takeDamage(damage) {
    const validDamage = Math.max(0, Math.floor(damage));
    this.currentHp = Math.max(0, this.currentHp - validDamage);
    return this.currentHp;
  }

  /**
   * Memulihkan sejumlah HP tanpa melebihi batas Max HP.
   * @param {number} healAmount - Besaran poin darah.
   * @returns {number} Jumlah HP yang berhasil dipulihkan.
   */
  healHp(healAmount) {
    const maxHp = this.getEffectiveStats().maxHp;
    const previousHp = this.currentHp;
    const validHeal = Math.max(0, Math.floor(Number(healAmount) || 0));
    this.currentHp = Math.min(maxHp, this.currentHp + validHeal);
    return this.currentHp - previousHp;
  }

  /**
   * Memulihkan sejumlah MP tanpa melebihi batas Max MP.
   * @param {number} amount - Besaran poin MP.
   * @returns {number} Jumlah MP yang berhasil dipulihkan.
   */
  restoreMp(amount) {
    const maxMp = this.getEffectiveStats().maxMp;
    const previousMp = this.currentMp;
    const validRestore = Math.max(0, Math.floor(Number(amount) || 0));
    this.currentMp = Math.min(maxMp, this.currentMp + validRestore);
    return this.currentMp - previousMp;
  }

  /**
   * Mengurangi konsumsi MP saat menggunakan sihir/jurus.
   * @param {number} cost - Jumlah MP yang dibutuhkan.
   * @returns {boolean} True jika MP cukup dan berhasil dikurangi.
   */
  spendMp(cost) {
    if (this.currentMp >= cost) {
      this.currentMp -= cost;
      return true;
    }
    return false;
  }

  /**
   * Mengecek apakah karakter masih hidup.
   * @returns {boolean} True jika HP lebih dari 0.
   */
  isAlive() {
    return this.currentHp > 0;
  }

  /**
   * Menambah koin emas karakter.
   * @param {number} amount - Jumlah emas.
   */
  addGold(amount) {
    if (amount > 0) this.gold += Math.floor(amount);
  }

  /**
   * Mengurangi koin emas karakter.
   * @param {number} amount - Jumlah emas yang dibelanjakan.
   * @returns {boolean} True jika uang mencukupi.
   */
  spendGold(amount) {
    if (amount > 0 && this.gold >= amount) {
      this.gold -= Math.floor(amount);
      return true;
    }
    return false;
  }

  /**
   * Memasang perlengkapan ke tubuh karakter.
   * @param {'weapon'|'armor'|'accessory'} slotType - Jenis slot.
   * @param {string|null} itemId - ID item yang dipasang.
   * @returns {string|null} ID item lama yang terlepas.
   */
  equipItem(slotType, itemId) {
    let slotKey = 'weaponId';
    if (slotType === 'armor') slotKey = 'armorId';
    if (slotType === 'accessory') slotKey = 'accessoryId';

    const previousEquippedId = this.equipment[slotKey];
    this.equipment[slotKey] = itemId;

    // Pastikan HP dan MP saat ini tidak melebihi batas maksimum baru
    const currentMax = this.getEffectiveStats();
    if (this.currentHp > currentMax.maxHp) this.currentHp = currentMax.maxHp;
    if (this.currentMp > currentMax.maxMp) this.currentMp = currentMax.maxMp;

    return previousEquippedId;
  }

  /**
   * Mengekspor seluruh data karakter ke bentuk JSON murni untuk disimpan (Save Game).
   * @returns {Object} Objek mentah status karakter.
   */
  toJSON() {
    return {
      name: this.name,
      raceId: this.raceId,
      jobId: this.jobId,
      backgroundId: this.backgroundId,
      difficulty: this.difficulty,
      traits: JSON.parse(JSON.stringify(this.traits)),
      allocatedStats: { ...this.allocatedStats },
      levelUpBonus: { ...this.levelUpBonus },
      level: this.level,
      exp: this.exp,
      expToNextLevel: this.expToNextLevel,
      currentHp: this.currentHp,
      currentMp: this.currentMp,
      gold: this.gold,
      equipment: { ...this.equipment },
      skills: { ...this.skills },
      skillExp: { ...this.skillExp },
      currentLocationId: this.currentLocationId
    };
  }

  /**
   * Memulihkan data karakter dari objek mentah (Load Save).
   * @param {Object} data - Objek mentah dari LocalStorage.
   */
  fromJSON(data) {
    if (!data) return;
    this.name = data.name || 'Pengelana';
    this.raceId = data.raceId || 'human';
    this.jobId = data.jobId || 'jobless';
    this.backgroundId = data.backgroundId || 'commoner_peasant';
    this.difficulty = data.difficulty || 'normal';

    this.traits = Array.isArray(data.traits) ? JSON.parse(JSON.stringify(data.traits)) : [];
    this.allocatedStats = data.allocatedStats ? { ...data.allocatedStats } : { strength: 4, defense: 4, agility: 4, intelligence: 3 };
    this.levelUpBonus = data.levelUpBonus ? { ...data.levelUpBonus } : { strength: 0, defense: 0, agility: 0, intelligence: 0, maxHp: 0, maxMp: 0 };

    this.level = Number.isInteger(data.level) ? Math.max(1, data.level) : 1;
    this.exp = Number.isInteger(data.exp) ? Math.max(0, data.exp) : 0;
    this.expToNextLevel = data.expToNextLevel || calculateExpRequiredForLevel(this.level);

    const effStats = this.getEffectiveStats();
    this.currentHp = Number.isInteger(data.currentHp) ? Math.min(effStats.maxHp, Math.max(0, data.currentHp)) : effStats.maxHp;
    this.currentMp = Number.isInteger(data.currentMp) ? Math.min(effStats.maxMp, Math.max(0, data.currentMp)) : effStats.maxMp;
    this.gold = Number.isInteger(data.gold) ? Math.max(0, data.gold) : 35;

    if (data.equipment) {
      this.equipment = { ...data.equipment };
    }

    const jobDef = getJobById(this.jobId);
    this.skills = {};
    this.skillExp = {};
    for (const skillKey of DEFAULT_SKILL_KEYS) {
      const savedSkill = data.skills?.[skillKey];
      if (typeof savedSkill === 'number' && Number.isFinite(savedSkill)) {
        this.skills[skillKey] = Math.max(0, Math.floor(savedSkill));
      } else {
        this.skills[skillKey] = typeof jobDef?.skills?.[skillKey] === 'number' ? jobDef.skills[skillKey] : 5;
      }

      const savedExp = data.skillExp?.[skillKey];
      this.skillExp[skillKey] = (typeof savedExp === 'number' && Number.isFinite(savedExp))
        ? Math.max(0, Math.floor(savedExp))
        : 0;
    }

    this.currentLocationId = data.currentLocationId || 'town_oakhaven';
  }
}
