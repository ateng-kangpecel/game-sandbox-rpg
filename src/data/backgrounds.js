/**
 * ============================================================================
 * DATA LATAR BELAKANG / GARIS KETURUNAN (BACKGROUNDS & LINEAGES)
 * ============================================================================
 * Sesuai permintaan pengguna:
 * - Latar belakang garis keturunan: Orang Kerajaan, Bangsawan, Keluarga Kesatria,
 *   Keluarga Pedagang, Yatim Piatu, Keluarga Pemburu, Pengrajin Besi, dan Petani Jelata.
 * - Memberikan modal awal, perlengkapan awal, stat dasar, serta stat lanjutan
 *   (Crit Rate, Dodge Rate, Damage Reduction, Trading Bonus).
 */

export const BACKGROUNDS = {
  royal_scion: {
    id: 'royal_scion',
    name: 'Keturunan Darah Kerajaan (Royal Scion)',
    description: 'Mengalir darah para raja di nadinya. Memiliki wawasan tata negara, martabat tak terpatahkan, serta bekal pundi emas kerajaan yang melimpah.',
    lore: 'Mahkota mereka mungkin telah runtuh oleh intrik takhta, namun keanggunan dan kewibawaan darah biru takkan pernah bisa dihapus.',
    stats: {
      strength: 1,
      defense: 1,
      agility: 1,
      intelligence: 3,
      maxHp: 15,
      maxMp: 20
    },
    advancedStats: {
      critRate: 3,
      dodgeRate: 2,
      damageReduction: 2,
      tradingBonus: 10
    },
    startingGold: 90,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'potion_mana', quantity: 3 }
    ]
  },

  noble_house: {
    id: 'noble_house',
    name: 'Bangsawan Terasing (Fallen Noble)',
    description: 'Keluarga bangsawan yang tanah kekuasaannya direbut lawan politik. Mewarisi pendidikan tinggi, taktik perang, dan relik pusaka tersisa.',
    lore: 'Kastil mereka kini dihuni oleh lumut dan burung hantu. Yang tersisa hanyalah nama besar dan dendam yang menunggu saatnya meletup.',
    stats: {
      strength: 1,
      defense: 1,
      agility: 1,
      intelligence: 3,
      maxHp: 10,
      maxMp: 15
    },
    advancedStats: {
      critRate: 2,
      dodgeRate: 3,
      damageReduction: 1,
      tradingBonus: 8
    },
    startingGold: 60,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'potion_mana', quantity: 2 }
    ]
  },

  knight_lineage: {
    id: 'knight_lineage',
    name: 'Keluarga Kesatria Pedang (Knight Lineage)',
    description: 'Dibesarkan di barak militer keluarga kesatria. Sejak kecil diajarkan etika disiplin tempur, ketahanan fisik, dan ketajaman bilah pedang.',
    lore: 'Dilahirkan dengan suara dentang paron dan pedang. Rasa sakit adalah guru pertama yang menyambut mereka ke dunia.',
    stats: {
      strength: 3,
      defense: 2,
      agility: 0,
      intelligence: 0,
      maxHp: 20,
      maxMp: 5
    },
    advancedStats: {
      critRate: 3,
      dodgeRate: 1,
      damageReduction: 5,
      tradingBonus: 0
    },
    startingGold: 35,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'dried_meat', quantity: 3 }
    ]
  },

  merchant_family: {
    id: 'merchant_family',
    name: 'Keluarga Pedagang Karavan (Merchant Dynasty)',
    description: 'Tumbuh besar di jalur dagang antar-negeri. Memahami nilai setiap komoditas, lihai menawar, dan mengawali petualangan dengan kantong tebal.',
    lore: 'Bagi mereka, dunia adalah pasar raksasa di mana nyawa dan senjata dapat dibeli jika harga yang ditawarkan cocok.',
    stats: {
      strength: 0,
      defense: 1,
      agility: 1,
      intelligence: 3,
      maxHp: 10,
      maxMp: 15
    },
    advancedStats: {
      critRate: 2,
      dodgeRate: 2,
      damageReduction: 0,
      tradingBonus: 15     // Diskon besar saat bertransaksi
    },
    startingGold: 130,
    startingItems: [
      { itemId: 'potion_health', quantity: 3 },
      { itemId: 'potion_mana', quantity: 2 },
      { itemId: 'herb_green', quantity: 3 }
    ]
  },

  street_orphan: {
    id: 'street_orphan',
    name: 'Yatim Piatu Jalanan (Street Orphan)',
    description: 'Tumbuh liar tanpa orang tua di lorong kumuh kota. Terbiasa lari dari kejaran penjaga gerbang dan memiliki insting bertahan hidup luar biasa.',
    lore: 'Makan dari sisa roti basi dan tidur di bawah atap bocor. Mereka bertahan hidup bukan karena beruntung, melainkan karena terlalu lincah untuk ditangkap maut.',
    stats: {
      strength: 0,
      defense: 0,
      agility: 4,
      intelligence: 1,
      maxHp: 10,
      maxMp: 10
    },
    advancedStats: {
      critRate: 6,
      dodgeRate: 10,      // Kemampuan mengelak sangat tinggi
      damageReduction: -1,
      tradingBonus: 2
    },
    startingGold: 15,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'dried_meat', quantity: 4 }
    ]
  },

  hunter_kin: {
    id: 'hunter_kin',
    name: 'Keluarga Pemburu Rimba (Hunter Kin)',
    description: 'Dilahirkan di pondok terpencil tepi hutan belantara. Terbiasa membaca jejak kaki predator dan mengintai mangsa di bawah temaram rembulan.',
    lore: 'Hutan adalah ibu kandung mereka, sedangkan dinginnya malam adalah selimut mereka. Mereka menembak sebelum musuh menyadari keberadaan mereka.',
    stats: {
      strength: 1,
      defense: 0,
      agility: 3,
      intelligence: 1,
      maxHp: 15,
      maxMp: 10
    },
    advancedStats: {
      critRate: 7,
      dodgeRate: 5,
      damageReduction: 1,
      tradingBonus: 0
    },
    startingGold: 30,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'wolf_pelt', quantity: 1 },
      { itemId: 'dried_meat', quantity: 3 }
    ]
  },

  blacksmith_kin: {
    id: 'blacksmith_kin',
    name: 'Keluarga Pengrajin Besi (Artisan Kin)',
    description: 'Bertangan kapalan dan bertubuh liat karena terbiasa mengangkat palu tempa dan mengaduk bara tungku sejak usia dini.',
    lore: 'Tahu persis di mana titik retak setiap lempengan baja. Tubuh mereka telah kebal terhadap percikan bunga api panas.',
    stats: {
      strength: 3,
      defense: 3,
      agility: -1,
      intelligence: 0,
      maxHp: 25,
      maxMp: 0
    },
    advancedStats: {
      critRate: 2,
      dodgeRate: 0,
      damageReduction: 5,
      tradingBonus: 4
    },
    startingGold: 40,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'iron_ore', quantity: 4 },
      { itemId: 'dried_meat', quantity: 2 }
    ]
  },

  commoner_peasant: {
    id: 'commoner_peasant',
    name: 'Rakyat Jelata / Petani (Common Folk)',
    description: 'Orang biasa yang terbiasa mencangkul ladang dan bekerja keras tanpa mengeluh. Memiliki fisik tahan banting dan fleksibilitas murni.',
    lore: 'Tanpa darah dewa maupun warisan pusaka emas. Namun ketekunan orang biasa sering kali melampaui keangkuhan para bangsawan.',
    stats: {
      strength: 2,
      defense: 2,
      agility: 1,
      intelligence: 0,
      maxHp: 20,
      maxMp: 10
    },
    advancedStats: {
      critRate: 3,
      dodgeRate: 3,
      damageReduction: 2,
      tradingBonus: 2
    },
    startingGold: 35,
    startingItems: [
      { itemId: 'potion_health', quantity: 2 },
      { itemId: 'dried_meat', quantity: 4 }
    ]
  }
};

// Pemetaan alias mundur (backward-compatibility) untuk kode/pengujian lama
const LEGACY_BG_MAP = {
  soldier: 'knight_lineage',
  hunter: 'hunter_kin',
  merchant: 'merchant_family',
  commoner: 'commoner_peasant'
};

/**
 * Mengambil daftar seluruh latar belakang yang tersedia.
 * @returns {Array<Object>} Daftar objek latar belakang.
 */
export function getAllBackgrounds() {
  return Object.values(BACKGROUNDS);
}

/**
 * Mencari data latar belakang berdasarkan ID uniknya.
 * Mendukung alias lama untuk menjaga stabilitas backward-compatibility.
 * @param {string} bgId - ID latar belakang (contoh: 'royal_scion', 'knight_lineage', atau legacy 'soldier').
 * @returns {Object|null} Objek latar belakang atau null jika tidak ditemukan.
 */
export function getBackgroundById(bgId) {
  if (!bgId) return null;
  const mappedId = LEGACY_BG_MAP[bgId] || bgId;
  return BACKGROUNDS[mappedId] || null;
}
