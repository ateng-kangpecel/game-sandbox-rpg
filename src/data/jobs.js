/**
 * ============================================================================
 * DATA KELAS / PROFESI AWAL (JOBS & CLASSES DATA)
 * ============================================================================
 * Sesuai permintaan pengguna:
 * - Menyediakan beberapa job awal dengan spesialisasi senjata dan stat.
 * - Menyediakan opsi "Pengelana Bebas / Tanpa Job (Jobless / Deprived)" di mana
 *   karakter tidak memiliki ikatan kelas awal dan dapat dibentuk bebas.
 */

export const JOBS = {
  jobless: {
    id: 'jobless',
    name: 'Pengelana Bebas / Tanpa Job (Deprived / Vagrant)',
    description: 'Jiwa merdeka tanpa profesi maupun gelar kehormatan. Memulai dengan perlengkapan paling minim, namun memberikan kebebasan mutlak dalam membentuk takdir.',
    lore: 'Tidak terikat oleh sumpah ordo kesatria maupun akademi sihir. Hanya berbekal raga dan kehendak murni untuk bertahan hidup.',
    isJobless: true,
    stats: {
      strength: 0,
      defense: 0,
      agility: 0,
      intelligence: 0,
      maxHp: 0,
      maxMp: 0
    },
    advancedStats: {
      critRate: 2,
      dodgeRate: 2,
      damageReduction: 0,
      tradingBonus: 0
    },
    startingEquipment: {
      weaponId: 'bronze_dagger',
      armorId: 'cloth_tunic',
      accessoryId: null
    },
    skills: {
      swordsmanship: 5,
      archery: 5,
      magic: 5,
      gathering: 5,
      trading: 5,
      survival: 5
    }
  },

  knight: {
    id: 'knight',
    name: 'Kesatria Benteng (Knight of the Bastion)',
    description: 'Petarung garis depan yang mengutamakan ketahanan zirah, kekuatan tebasan pedang, dan pertahanan baja.',
    lore: 'Disumpah untuk menahan barisan hingga napas penghabisan. Baja mereka melindungi rekan di belakang dari keganasan musuh.',
    isJobless: false,
    stats: {
      strength: 4,
      defense: 4,
      agility: -1,
      intelligence: -1,
      maxHp: 20,
      maxMp: 0
    },
    advancedStats: {
      critRate: 2,
      dodgeRate: -2,
      damageReduction: 5,
      tradingBonus: 0
    },
    startingEquipment: {
      weaponId: 'iron_sword',
      armorId: 'leather_armor',
      accessoryId: null
    },
    skills: {
      swordsmanship: 15,
      archery: 2,
      magic: 0,
      gathering: 3,
      trading: 2,
      survival: 8
    }
  },

  sorcerer: {
    id: 'sorcerer',
    name: 'Penyihir Ruang Gelap (Sorcerer of the Void)',
    description: 'Ahli manipulasi energi gaib yang mampu meremukkan musuh dari kejauhan dengan sambaran sihir api dan rune mistis.',
    lore: 'Mengorbankan latihan fisik demi mengintip lembaran terlarang yang membakar akal pikiran biasa.',
    isJobless: false,
    stats: {
      strength: -2,
      defense: -1,
      agility: 1,
      intelligence: 6,
      maxHp: -10,
      maxMp: 25
    },
    advancedStats: {
      critRate: 4,
      dodgeRate: 3,
      damageReduction: -2,
      tradingBonus: 2
    },
    startingEquipment: {
      weaponId: 'apprentice_staff',
      armorId: 'scholar_robe',
      accessoryId: 'silver_ring'
    },
    skills: {
      swordsmanship: 2,
      archery: 0,
      magic: 18,
      gathering: 5,
      trading: 6,
      survival: 3
    }
  },

  ranger: {
    id: 'ranger',
    name: 'Pemanah Rimba Gelap (Shadow Ranger)',
    description: 'Penembak jitu yang menguasai seni berburu dalam sunyi, meluncurkan anak panah menembus titik lemah lawan.',
    lore: 'Mata mereka mampu membedakan getaran dedaunan dari langkah kaki serigala yang mengintai di balik kabut malam.',
    isJobless: false,
    stats: {
      strength: 1,
      defense: 0,
      agility: 5,
      intelligence: 0,
      maxHp: 5,
      maxMp: 5
    },
    advancedStats: {
      critRate: 8,
      dodgeRate: 7,
      damageReduction: 0,
      tradingBonus: 0
    },
    startingEquipment: {
      weaponId: 'hunting_bow',
      armorId: 'leather_armor',
      accessoryId: null
    },
    skills: {
      swordsmanship: 3,
      archery: 16,
      magic: 0,
      gathering: 10,
      trading: 3,
      survival: 14
    }
  },

  thief: {
    id: 'thief',
    name: 'Penyamun Bayangan (Shadow Thief)',
    description: 'Ahli menyusup yang mengandalkan serangan mematikan mendadak, kecepatan tangan, dan peluang serangan kritis tinggi.',
    lore: 'Bagi mereka, kehormatan tidak ada artinya jika tubuh terbujur kaku. Tusukan dari belakang selalu lebih efektif daripada tantangan terbuka.',
    isJobless: false,
    stats: {
      strength: 1,
      defense: -1,
      agility: 6,
      intelligence: 1,
      maxHp: 0,
      maxMp: 5
    },
    advancedStats: {
      critRate: 12,
      dodgeRate: 9,
      damageReduction: -3,
      tradingBonus: 4
    },
    startingEquipment: {
      weaponId: 'bronze_dagger',
      armorId: 'cloth_tunic',
      accessoryId: 'copper_ring'
    },
    skills: {
      swordsmanship: 8,
      archery: 6,
      magic: 2,
      gathering: 6,
      trading: 8,
      survival: 10
    }
  },

  cleric: {
    id: 'cleric',
    name: 'Tabib Suci Pengelana (Wandering Cleric)',
    description: 'Pelayan cahaya yang dibekali mantra penyembuh luka serta pertahanan tubuh yang tangguh terhadap pukulan iblis.',
    lore: 'Membawa doa penghiburan di medan pembantaian. Cahaya suci yang mereka panjatkan membakar daging para makhluk kutukan.',
    isJobless: false,
    stats: {
      strength: 1,
      defense: 3,
      agility: 0,
      intelligence: 4,
      maxHp: 10,
      maxMp: 20
    },
    advancedStats: {
      critRate: 3,
      dodgeRate: 1,
      damageReduction: 3,
      tradingBonus: 2
    },
    startingEquipment: {
      weaponId: 'smith_hammer',
      armorId: 'leather_armor',
      accessoryId: null
    },
    skills: {
      swordsmanship: 8,
      archery: 0,
      magic: 12,
      gathering: 6,
      trading: 5,
      survival: 10
    }
  },

  merchant: {
    id: 'merchant',
    name: 'Saudagar Kelana (Caravan Merchant)',
    description: 'Pakar perdagangan yang mengawali perjalanan dengan pundi emas tebal dan kepiawaian menawar harga.',
    lore: 'Percaya bahwa tidak ada pedang yang lebih tajam daripada keping emas yang dijatuhkan di meja yang tepat.',
    isJobless: false,
    stats: {
      strength: 0,
      defense: 1,
      agility: 2,
      intelligence: 3,
      maxHp: 5,
      maxMp: 15
    },
    advancedStats: {
      critRate: 3,
      dodgeRate: 3,
      damageReduction: 1,
      tradingBonus: 15     // Diskon besar toko
    },
    startingEquipment: {
      weaponId: 'bronze_dagger',
      armorId: 'cloth_tunic',
      accessoryId: 'copper_ring'
    },
    skills: {
      swordsmanship: 4,
      archery: 2,
      magic: 3,
      gathering: 8,
      trading: 20,
      survival: 7
    }
  }
};

/**
 * Mengambil daftar seluruh pekerjaan (Job) yang tersedia.
 * @returns {Array<Object>} Daftar objek job.
 */
export function getAllJobs() {
  return Object.values(JOBS);
}

/**
 * Mencari data job berdasarkan ID uniknya.
 * @param {string} jobId - ID pekerjaan (contoh: 'knight', 'jobless', 'sorcerer').
 * @returns {Object|null} Objek job atau null jika tidak ditemukan.
 */
export function getJobById(jobId) {
  return JOBS[jobId] || null;
}
