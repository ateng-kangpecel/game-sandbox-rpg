/**
 * ============================================================================
 * SENTRALISASI RUMUS DAN FORMULA GAME (GAMEPLAY FORMULAS)
 * ============================================================================
 * Sesuai PRD Section 4.2 & Engineering Principle 4:
 * Semua perhitungan matematis game diletakkan di file ini agar terpusat.
 * 
 * Mendukung perhitungan:
 * - Kebutuhan EXP Level dan Skill
 * - Kerusakan Tempur (Damage) dengan Reduksi Kerusakan (Damage Reduction)
 * - Pengecekan Peluang Serangan Kritis (Crit Rate & Multiplier)
 * - Pengecekan Peluang Menghindar (Dodge / Evasion)
 * - Peluang Kabur (Flee)
 * - Kalkulasi Harga Toko dengan Pengaruh Skill Dagang
 * - Penalti Emas Kekalahan
 */

/**
 * Menghitung batas EXP yang dibutuhkan untuk naik ke level berikutnya.
 * @param {number} currentLevel - Level karakter saat ini.
 * @returns {number} Jumlah akumulasi EXP yang dibutuhkan.
 */
export function calculateExpRequiredForLevel(currentLevel) {
  if (currentLevel < 1) return 100;
  return Math.floor(100 * Math.pow(1.5, currentLevel - 1));
}

/**
 * Menghitung batas EXP yang dibutuhkan untuk menaikkan skill tertentu.
 * @param {number} currentSkillLevel - Level skill saat ini.
 * @returns {number} EXP skill yang dibutuhkan untuk level skill berikutnya.
 */
export function calculateSkillExpRequired(currentSkillLevel) {
  return Math.max(20, Math.floor(25 * Math.pow(1.2, currentSkillLevel)));
}

/**
 * Mengecek apakah sebuah serangan berhasil mengenai titik fatal (Critical Hit).
 * @param {number} critRate - Peluang kritis dalam persentase (contoh: 10 untuk 10%).
 * @returns {boolean} True jika serangan kritis terjadi.
 */
export function rollCriticalHit(critRate = 5) {
  const chance = Math.max(0, Math.min(100, critRate)) / 100;
  return Math.random() < chance;
}

/**
 * Mengecek apakah target berhasil meliuk dan mengelak dari serangan (Dodge / Evade).
 * @param {number} dodgeRate - Peluang menghindar target dalam persentase (contoh: 8 untuk 8%).
 * @returns {boolean} True jika serangan berhasil dihindari sepenuhnya.
 */
export function rollDodge(dodgeRate = 5) {
  const chance = Math.max(0, Math.min(100, dodgeRate)) / 100;
  return Math.random() < chance;
}

/**
 * Menghitung damage serangan fisik atau magis dalam pertarungan.
 * Mempertimbangkan:
 * - Attack penyerang
 * - Defense target yang diserang
 * - Posisi bertahan (isTargetDefending: memotong damage sebesar 50%)
 * - Pengali skill (skillMultiplier)
 * - Persentase reduksi kerusakan target (damageReduction: 0 - 50%)
 * - Pengali serangan kritis (isCrit: true/false, critMultiplier: default 1.5x)
 * 
 * @param {number} attackPower - Total kekuatan serang penyerang.
 * @param {number} defensePower - Total pertahanan target.
 * @param {boolean} isTargetDefending - Apakah target sedang dalam posisi kuda-kuda bertahan.
 * @param {number} [skillMultiplier=1.0] - Pengali kekuatan skill.
 * @param {number} [damageReduction=0] - Persentase reduksi kerusakan pasif (contoh: 5 untuk 5%).
 * @param {boolean} [isCrit=false] - Apakah serangan ini merupakan critical hit.
 * @param {number} [critMultiplier=1.5] - Pengali damage jika critical hit.
 * @returns {number} Nilai damage bersih yang mengurangi HP target (minimal 1 damage).
 */
export function calculateDamage(
  attackPower,
  defensePower,
  isTargetDefending = false,
  skillMultiplier = 1.0,
  damageReduction = 0,
  isCrit = false,
  critMultiplier = 1.5
) {
  // Kekuatan serang kotor setelah dikalikan pengali skill
  let rawAttack = attackPower * skillMultiplier;

  // Jika terjadi critical hit, lipatgandakan daya serang
  if (isCrit) {
    rawAttack *= Math.max(1.2, critMultiplier);
  }

  // Pertahanan efektif mereduksi sebagian nilai serangan
  const effectiveDefense = Math.max(0, defensePower * 0.6);

  // Selisih serangan dasar (minimal 2 sebelum mitigasi)
  let baseDamage = Math.max(2, rawAttack - effectiveDefense);

  // Jika target sedang bersiap bertahan (Defend), potong damage 50%
  if (isTargetDefending) {
    baseDamage *= 0.5;
  }

  // Terapkan pasif reduksi kerusakan (%) dari ras, job, atau trait
  if (damageReduction > 0) {
    const redPercent = Math.min(50, Math.max(0, damageReduction)) / 100;
    baseDamage *= (1 - redPercent);
  }

  // Variasi acak kecil (+-10%)
  const variance = 0.9 + Math.random() * 0.2;
  const finalDamage = Math.round(baseDamage * variance);

  // Pastikan selalu ada minimal 1 poin damage yang masuk
  return Math.max(1, finalDamage);
}

/**
 * Menghitung peluang berhasil kabur (Flee) dari pertempuran.
 * @param {number} playerAgility - Agility karakter pemain.
 * @param {number} enemyAgility - Agility musuh.
 * @returns {boolean} True jika berhasil melarikan diri, false jika gagal.
 */
export function calculateFleeSuccess(playerAgility, enemyAgility) {
  let chance = 0.50 + ((playerAgility - enemyAgility) * 0.04);
  chance = Math.max(0.20, Math.min(0.90, chance));
  return Math.random() < chance;
}

/**
 * Menghitung harga jual barang dari pemain ke toko NPC.
 * @param {number} basePrice - Harga dasar item.
 * @param {number} [tradingSkill=0] - Nilai level skill perdagangan pemain.
 * @param {number} [tradingBonus=0] - Bonus stat lanjutan perdagangan dari trait/ras/job.
 * @returns {number} Nilai koin emas yang diterima pemain saat menjual item.
 */
export function calculateSellPrice(basePrice, tradingSkill = 0, tradingBonus = 0) {
  const skillRatio = Math.min(0.25, (tradingSkill / 10) * 0.05);
  const bonusRatio = Math.min(0.35, Math.max(-0.35, tradingBonus / 100));
  const finalRatio = Math.min(0.85, Math.max(0.30, 0.50 + skillRatio + bonusRatio));
  return Math.max(1, Math.floor(basePrice * finalRatio));
}

/**
 * Menghitung harga beli barang dari toko NPC oleh pemain.
 * @param {number} basePrice - Harga dasar item.
 * @param {number} [tradingSkill=0] - Nilai skill perdagangan pemain.
 * @param {number} [tradingBonus=0] - Bonus stat lanjutan perdagangan.
 * @returns {number} Biaya emas yang harus dibayar pemain.
 */
export function calculateBuyPrice(basePrice, tradingSkill = 0, tradingBonus = 0) {
  const skillDiscount = Math.min(0.20, (tradingSkill / 5) * 0.01);
  const bonusDiscount = Math.min(0.35, Math.max(-0.35, tradingBonus / 100));
  const totalDiscount = Math.min(0.40, Math.max(-0.20, skillDiscount + bonusDiscount));
  return Math.max(1, Math.round(basePrice * (1 - totalDiscount)));
}

/**
 * Menghitung penalti koin emas yang hilang ketika pemain kalah pingsan dalam pertempuran.
 * @param {number} currentGold - Jumlah emas yang dimiliki pemain saat kalah.
 * @param {number} [percentLoss=0.15] - Persentase potongan (default 15%).
 * @param {number} [minLoss=10] - Potongan minimum jika pemain memiliki emas.
 * @returns {number} Jumlah emas yang hilang.
 */
export function calculateDefeatGoldPenalty(currentGold, percentLoss = 0.15, minLoss = 10) {
  if (currentGold <= 0) return 0;
  const calculatedLoss = Math.floor(currentGold * percentLoss);
  const actualLoss = Math.max(calculatedLoss, minLoss);
  return Math.min(currentGold, actualLoss);
}

const DIFFICULTY_MULTIPLIERS = {
  easy: {
    enemyHp: 0.8,
    enemyAttack: 0.8,
    enemyDefense: 0.8,
    expReward: 1.0,
    goldReward: 1.1
  },
  normal: {
    enemyHp: 1.0,
    enemyAttack: 1.0,
    enemyDefense: 1.0,
    expReward: 1.0,
    goldReward: 1.0
  },
  hard: {
    enemyHp: 1.25,
    enemyAttack: 1.2,
    enemyDefense: 1.15,
    expReward: 1.2,
    goldReward: 1.15
  },
  nightmare: {
    enemyHp: 1.5,
    enemyAttack: 1.4,
    enemyDefense: 1.3,
    expReward: 1.4,
    goldReward: 1.3
  }
};

/**
 * Mengambil pengali stat musuh dan imbalan berdasarkan tingkat kesulitan permainan.
 * @param {'easy'|'normal'|'hard'|'nightmare'} [difficulty='normal'] - Tingkat kesulitan.
 * @returns {{enemyHp: number, enemyAttack: number, enemyDefense: number, expReward: number, goldReward: number}}
 */
export function getDifficultyMultipliers(difficulty = 'normal') {
  const mult = DIFFICULTY_MULTIPLIERS[difficulty] || DIFFICULTY_MULTIPLIERS.normal;
  return { ...mult };
}
