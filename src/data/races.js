/**
 * ============================================================================
 * DATA RAS KARAKTER (RACES DATA)
 * ============================================================================
 * Sesuai permintaan pengguna:
 * - Menyediakan berbagai ras dengan kelebihan, kelemahan, dan stat awal berbeda.
 * - Setiap ras memiliki karakteristik fisik dan bonus stat dasar serta lanjutan.
 */

export const RACES = {
  human: {
    id: 'human',
    name: 'Manusia (Human)',
    description: 'Ras yang paling adaptif dan gigih. Memiliki fleksibilitas tinggi dalam mempelajari segala disiplin ilmu dan ilmu pedang.',
    lore: 'Meskipun berumur pendek dibanding ras kuno, kehendak manusia yang tak kenal padam mampu menaklukkan kegelapan terdalam.',
    stats: {
      strength: 10,
      defense: 10,
      agility: 10,
      intelligence: 10,
      maxHp: 100,
      maxMp: 30
    },
    advancedStats: {
      critRate: 5,        // 5% peluang serangan kritis
      critMultiplier: 1.5,
      dodgeRate: 5,       // 5% peluang menghindar
      damageReduction: 0,
      tradingBonus: 5     // 5% bonus diplomasi
    }
  },

  elf: {
    id: 'elf',
    name: 'Peri Hutan Kuno (High Elf)',
    description: 'Makhluk anggun berumur panjang dengan kepekaan indra tajam dan afinitas alami terhadap energi sihir.',
    lore: 'Melihat runtuhnya peradaban demi peradaban. Gerakan mereka seringan daun gugur, namun raga mereka rentan terhadap hantaman gada tumpul.',
    stats: {
      strength: 7,
      defense: 8,
      agility: 13,
      intelligence: 14,
      maxHp: 85,
      maxMp: 45
    },
    advancedStats: {
      critRate: 8,
      critMultiplier: 1.6,
      dodgeRate: 10,      // Kecepatan gerak tinggi
      damageReduction: 0,
      tradingBonus: 0
    }
  },

  dwarf: {
    id: 'dwarf',
    name: 'Kurcaci Batu Karang (Mountain Dwarf)',
    description: 'Penduduk gunung berbahu lebar dengan daya tahan tubuh luar biasa terhadap luka dan racun.',
    lore: 'Dilahirkan di bawah lindungan batu granit. Tulang mereka sekeras logam tempa, pantang mundur selangkah pun dalam duel.',
    stats: {
      strength: 13,
      defense: 14,
      agility: 7,
      intelligence: 8,
      maxHp: 125,
      maxMp: 20
    },
    advancedStats: {
      critRate: 4,
      critMultiplier: 1.4,
      dodgeRate: 2,
      damageReduction: 6, // 6% reduksi kerusakan bawaan
      tradingBonus: 4
    }
  },

  beastkin: {
    id: 'beastkin',
    name: 'Bangsa Manusia Serigala/Buas (Beastkin)',
    description: 'Keturunan manusia setengah binatang dengan naluri pemangsa buas dan kekuatan cakar mematikan.',
    lore: 'Darah binatang buas mendidih di pembuluh nadi mereka. Bau ketakutan musuh memicu keganasan bertarung yang mengerikan.',
    stats: {
      strength: 14,
      defense: 9,
      agility: 12,
      intelligence: 7,
      maxHp: 110,
      maxMp: 20
    },
    advancedStats: {
      critRate: 10,       // Insting predator menghasilkan banyak serangan kritis
      critMultiplier: 1.7,
      dodgeRate: 7,
      damageReduction: 2,
      tradingBonus: -2
    }
  },

  dragonkin: {
    id: 'dragonkin',
    name: 'Darah Naga Purba (Dragonkin)',
    description: 'Pewaris silsilah naga purba dengan sisik keras penahan serangan dan aura kepemimpinan yang mengintimidasi.',
    lore: 'Meski api naga telah lama meredup dari dunia, bara panasnya masih mengalir abadi di dalam sumsum tulang keturunan naga.',
    stats: {
      strength: 12,
      defense: 13,
      agility: 8,
      intelligence: 11,
      maxHp: 115,
      maxMp: 30
    },
    advancedStats: {
      critRate: 6,
      critMultiplier: 1.5,
      dodgeRate: 3,
      damageReduction: 8, // Sisik naga tebal
      tradingBonus: 0
    }
  },

  undead_hollow: {
    id: 'undead_hollow',
    name: 'Jiwa Hampa Terkutuk (The Hollow)',
    description: 'Sosok yang telah mati berkali-kali namun menolak lenyap. Dingin, kebal rasa gentar, dan menyerap energi musuh.',
    lore: 'Kematian hanyalah jeda singkat bagi mereka. Mereka telah melupakan rasa sakit dan menatap kekosongan dengan tenang.',
    stats: {
      strength: 9,
      defense: 11,
      agility: 9,
      intelligence: 13,
      maxHp: 95,
      maxMp: 40
    },
    advancedStats: {
      critRate: 7,
      critMultiplier: 1.5,
      dodgeRate: 4,
      damageReduction: 5,
      tradingBonus: -5
    }
  }
};

/**
 * Mengambil daftar seluruh ras karakter yang tersedia.
 * @returns {Array<Object>} Kumpulan data objek ras.
 */
export function getAllRaces() {
  return Object.values(RACES);
}

/**
 * Mencari data ras berdasarkan ID uniknya.
 * @param {string} raceId - ID ras (contoh: 'human', 'elf', 'dwarf').
 * @returns {Object|null} Objek ras atau null jika tidak ditemukan.
 */
export function getRaceById(raceId) {
  return RACES[raceId] || null;
}
