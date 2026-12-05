/**
 * ============================================================================
 * DATA MUSUH DAN MONSTER (ENEMIES DATA)
 * ============================================================================
 * Sesuai PRD Section 6.2:
 * - Menggunakan arketipe sederhana ('aggressive', 'defensive', 'caster')
 * - Menyimpan HP, Damage, Defense, Level, EXP reward, Gold reward, dan Loot Table.
 * - Logika perhitungan pertarungan dipisah di `src/logic/combat.js`.
 */

export const ENEMIES = {
  wolf: {
    id: 'wolf',
    name: 'Serigala Hutan Liar (Timber Wolf)',
    description: 'Predator lincah dengan taring tajam yang berburu mangsa di tepi Hutan Whispering Woods.',
    archetype: 'aggressive', // Menyerang terus menerus, sesekali gigitan ganas
    level: 1,
    maxHp: 45,
    attack: 7,
    defense: 3,
    agility: 12,
    expReward: 25,
    goldReward: { min: 4, max: 10 },
    skills: [
      {
        id: 'ferocious_bite',
        name: 'Gigitan Ganas (Ferocious Bite)',
        damageMultiplier: 1.35,
        chance: 0.35,
        description: 'Menerkam musuh secara mendadak dengan taring berdarah.'
      }
    ],
    lootTable: [
      { itemId: 'wolf_pelt', chance: 0.70, maxQuantity: 1 },
      { itemId: 'dried_meat', chance: 0.50, maxQuantity: 2 },
      { itemId: 'wolf_fang_amulet', chance: 0.15, maxQuantity: 1 }
    ]
  },

  bandit_scout: {
    id: 'bandit_scout',
    name: 'Pengintai Bandit (Bandit Scout)',
    description: 'Penyamun jalanan bersenjatakan belati berkarat yang mengintai pedagang yang lengah.',
    archetype: 'defensive', // Suka bersiap bertahan lalu melakukan serangan balik
    level: 2,
    maxHp: 65,
    attack: 9,
    defense: 5,
    agility: 10,
    expReward: 40,
    goldReward: { min: 12, max: 24 },
    skills: [
      {
        id: 'dirty_trick',
        name: 'Trik Curang (Dirty Trick)',
        damageMultiplier: 1.25,
        chance: 0.30,
        description: 'Melempar debu ke mata lawan lalu menusuk rusuk yang terbuka.'
      }
    ],
    lootTable: [
      { itemId: 'potion_health', chance: 0.40, maxQuantity: 1 },
      { itemId: 'bronze_dagger', chance: 0.25, maxQuantity: 1 },
      { itemId: 'dried_meat', chance: 0.60, maxQuantity: 1 }
    ]
  },

  skeleton_warrior: {
    id: 'skeleton_warrior',
    name: 'Prajurit Kerangka Kuno (Skeleton Warrior)',
    description: 'Sisa jasad prajurit zaman lampau yang bangkit kembali karena aura mistis Makam Purba.',
    archetype: 'defensive',
    level: 3,
    maxHp: 90,
    attack: 13,
    defense: 8,
    agility: 6,
    expReward: 65,
    goldReward: { min: 18, max: 35 },
    skills: [
      {
        id: 'bone_slash',
        name: 'Tebasan Tulang (Bone Slash)',
        damageMultiplier: 1.4,
        chance: 0.40,
        description: 'Ayunan pedang berkarat dengan tenaga kutukan yang mengerikan.'
      }
    ],
    lootTable: [
      { itemId: 'ancient_bone', chance: 0.85, maxQuantity: 2 },
      { itemId: 'iron_ore', chance: 0.45, maxQuantity: 1 },
      { itemId: 'iron_sword', chance: 0.20, maxQuantity: 1 },
      { itemId: 'crypt_key', chance: 0.30, maxQuantity: 1 }
    ]
  },

  crypt_warden: {
    id: 'crypt_warden',
    name: 'Panglima Makam Purba (Crypt Warden)',
    description: 'Sosok kesatria hitam raksasa berbaju zirah tebal yang menjaga peti harta karun ruang bawah tanah.',
    archetype: 'boss',
    level: 4,
    maxHp: 150,
    attack: 16,
    defense: 11,
    agility: 7,
    expReward: 120,
    goldReward: { min: 45, max: 80 },
    skills: [
      {
        id: 'death_crush',
        name: 'Pukulan Maut (Death Crush)',
        damageMultiplier: 1.6,
        chance: 0.45,
        description: 'Menghantamkan palu gada raksasa yang mengguncang lantai batu makam.'
      }
    ],
    lootTable: [
      { itemId: 'silver_rapier', chance: 0.50, maxQuantity: 1 },
      { itemId: 'chainmail_vest', chance: 0.40, maxQuantity: 1 },
      { itemId: 'potion_health', chance: 0.90, maxQuantity: 2 },
      { itemId: 'ancient_bone', chance: 1.00, maxQuantity: 3 }
    ]
  }
};

/**
 * Mencari data musuh berdasarkan ID uniknya.
 * Mengembalikan salinan data agar status HP musuh di arena pertarungan independen.
 * @param {string} enemyId - ID musuh (misal: 'wolf', 'bandit_scout').
 * @returns {Object|null} Salinan objek musuh siap bertarung.
 */
export function createEnemyInstance(enemyId) {
  const template = ENEMIES[enemyId];
  if (!template) return null;

  return {
    ...template,
    currentHp: template.maxHp,
    // Deep clone daftar skill dan loot
    skills: template.skills.map(skill => ({ ...skill })),
    lootTable: template.lootTable.map(loot => ({ ...loot }))
  };
}
