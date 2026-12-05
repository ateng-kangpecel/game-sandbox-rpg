/**
 * ============================================================================
 * DATA ITEM, PERLENGKAPAN, DAN BARANG (ITEMS & EQUIPMENT)
 * ============================================================================
 * Sesuai PRD Section 7:
 * - Kategori: 'weapon', 'armor', 'accessory', 'consumable', 'material', 'quest'
 * - Statistik perlengkapan bersifat FIXED.
 * - Dilengkapi kutipan cerita (Lore) puitis bergaya Dark Souls untuk imersi.
 */

export const ITEMS = {
  // --------------------------------------------------------------------------
  // SENJATA (WEAPONS)
  // --------------------------------------------------------------------------
  bronze_dagger: {
    id: 'bronze_dagger',
    name: 'Belati Perunggu (Bronze Dagger)',
    type: 'weapon',
    description: 'Belati sederhana bergagang kayu. Ringan dan cepat diayunkan.',
    lore: 'Senjata darurat yang sering kali menjadi pemisah tipis antara nyawa dan kehancuran di lorong-lorong gelap.',
    price: 15,
    stats: { attack: 4, agility: 2 }
  },

  iron_sword: {
    id: 'iron_sword',
    name: 'Pedang Besi (Iron Sword)',
    type: 'weapon',
    description: 'Pedang baja standar infanteri dengan ketajaman seimbang.',
    lore: 'Ditempa tanpa hiasan muluk. Dalam dunia yang keras ini, kepraktisan baja lebih berharga daripada janji para dewa.',
    price: 40,
    stats: { attack: 8, strength: 1 }
  },

  hunting_bow: {
    id: 'hunting_bow',
    name: 'Busur Pemburu (Hunting Bow)',
    type: 'weapon',
    description: 'Busur kayu fleksibel yang dibuat dari pohon cemara hutan.',
    lore: 'Hutan tidak memberi ampun kepada pemburu yang tergesa-gesa. Tarikan tali busur ini menuntut ketenangan di hadapan maut.',
    price: 38,
    stats: { attack: 7, agility: 3 }
  },

  smith_hammer: {
    id: 'smith_hammer',
    name: 'Palu Tempa Besi (Smith Hammer)',
    type: 'weapon',
    description: 'Palu berbobot berat yang mampu meremukkan armor lawan.',
    lore: 'Palu yang telah melahirkan ribuan bilah tajam. Namun ketika diayunkan dalam amarah, bobotnya meremukkan tulang musuh.',
    price: 35,
    stats: { attack: 9, strength: 2, agility: -1 }
  },

  apprentice_staff: {
    id: 'apprentice_staff',
    name: 'Tongkat Magis Pemula (Apprentice Staff)',
    type: 'weapon',
    description: 'Tongkat kayu yang diukir rune fokus untuk menyalurkan energi sihir.',
    lore: 'Kayu tua yang menyerap sisa-sisa energi mistis zaman lampau. Membisikkan rahasia kuno kepada mereka yang sabar mendengar.',
    price: 45,
    stats: { attack: 5, intelligence: 4, maxMp: 15 }
  },

  silver_rapier: {
    id: 'silver_rapier',
    name: 'Rapier Berlapis Perak (Silver Rapier)',
    type: 'weapon',
    description: 'Pedang anggar tajam yang sangat efektif menembus pertahanan musuh.',
    lore: 'Pernah digenggam oleh kesatria bangsawan sebelum kastil kerajaannya luluh lantak ditelan kabut kepunahan.',
    price: 90,
    stats: { attack: 14, agility: 4 }
  },

  // --------------------------------------------------------------------------
  // PERISAI & ARMOR
  // --------------------------------------------------------------------------
  cloth_tunic: {
    id: 'cloth_tunic',
    name: 'Tunika Kain Kasar (Cloth Tunic)',
    type: 'armor',
    description: 'Pakaian berbahan linen biasa yang memberi perlindungan minimal.',
    lore: 'Hanya secarik kain kasar. Mengingatkan penggunanya betapa rapuhnya raga manusia di bawah langit yang dingin membisu.',
    price: 8,
    stats: { defense: 2 }
  },

  leather_armor: {
    id: 'leather_armor',
    name: 'Zirah Kulit Tebal (Leather Armor)',
    type: 'armor',
    description: 'Baju pelindung dari kulit binatang kering yang disamak kokoh.',
    lore: 'Kulit binatang buas yang disamak dengan getah pohon purba. Masih tercium sisa aroma tanah basah dan darah pertarungan.',
    price: 35,
    stats: { defense: 6, agility: 1 }
  },

  scholar_robe: {
    id: 'scholar_robe',
    name: 'Jubah Peneliti (Scholar Robe)',
    type: 'armor',
    description: 'Jubah berjahit rapi dengan kantong dalam untuk buku mantra.',
    lore: 'Kain tenun yang dijahit dengan benang penyerap mana. Bau debu arsip kuno masih melekat pekat di setiap lipatannya.',
    price: 40,
    stats: { defense: 4, intelligence: 3, maxMp: 20 }
  },

  chainmail_vest: {
    id: 'chainmail_vest',
    name: 'Rompi Rantai Besi (Chainmail Vest)',
    type: 'armor',
    description: 'Jalinan cincin besi baja yang tahan terhadap tebasan senjata tajam.',
    lore: 'Jalinan cincin baja yang telah menahan ratusan tebasan. Karat di tepinya menjadi saksi bisu darah yang pernah tercurah.',
    price: 85,
    stats: { defense: 12, agility: -1 }
  },

  // --------------------------------------------------------------------------
  // AKSESORI (ACCESSORIES)
  // --------------------------------------------------------------------------
  copper_ring: {
    id: 'copper_ring',
    name: 'Cincin Tembaga (Copper Ring)',
    type: 'accessory',
    description: 'Cincin sederhana yang melambangkan keberuntungan pedagang.',
    lore: 'Cincin kusam dari pedagang keliling. Membawa keyakinan semu bahwa koin emas mampu menunda kedatangan maut.',
    price: 20,
    stats: { maxHp: 10, tradingBonus: 5 }
  },

  silver_ring: {
    id: 'silver_ring',
    name: 'Cincin Perak Kuno (Silver Ring)',
    type: 'accessory',
    description: 'Pusaka keluarga bertatahkan batu safir pudar yang memperkuat daya fokus jiwa.',
    lore: 'Batu safirnya telah retak di sudut, namun sisa pancaran cahayanya menenangkan jiwa yang nyaris gila oleh rasa cemas.',
    price: 55,
    stats: { intelligence: 2, maxMp: 15 }
  },

  wolf_fang_amulet: {
    id: 'wolf_fang_amulet',
    name: 'Jimat Taring Serigala (Wolf Fang Amulet)',
    type: 'accessory',
    description: 'Untaian taring serigala rimba yang meningkatkan naluri bertarung.',
    lore: 'Taring dari pemangsa yang mati mempertahankan sarangnya. Naluri liarnya merasuk ke aliran darah pemakainya.',
    price: 45,
    stats: { attack: 2, agility: 2 }
  },

  // --------------------------------------------------------------------------
  // KONSUMSI (CONSUMABLES)
  // --------------------------------------------------------------------------
  potion_health: {
    id: 'potion_health',
    name: 'Ramuan Pemulih Darah (Health Potion)',
    type: 'consumable',
    description: 'Cairan merah kental hasil seduhan daun obat. Memulihkan 50 poin HP.',
    lore: 'Cairan kental berwarna merah darah. Rasanya pahit bagai empedu, namun mampu menyatukan kembali daging yang terkoyak senjata.',
    price: 15,
    effect: { type: 'heal_hp', value: 50 }
  },

  potion_mana: {
    id: 'potion_mana',
    name: 'Ramuan Pemulih Mana (Mana Potion)',
    type: 'consumable',
    description: 'Ekstrak kristal biru cair yang mengalirkan kembali energi sihir. Memulihkan 30 poin MP.',
    lore: 'Cairan biru dingin yang membakar tenggorokan. Mengalirkan kembali percikan api jiwa yang sempat padam oleh keputusasaan.',
    price: 18,
    effect: { type: 'restore_mp', value: 30 }
  },

  dried_meat: {
    id: 'dried_meat',
    name: 'Daging Kering Asap (Dried Meat)',
    type: 'consumable',
    description: 'Ransum bekal penjelajah. Memulihkan 25 poin HP ketika dimakan.',
    lore: 'Daging asap keras dan asin yang mengganjal perut lapar di tengah malam hutan yang dingin membekukan.',
    price: 6,
    effect: { type: 'heal_hp', value: 25 }
  },

  herb_green: {
    id: 'herb_green',
    name: 'Herba Hijau Segar (Green Herb)',
    type: 'consumable',
    description: 'Tanaman obat liar. Dapat dimakan mentah untuk memulihkan 15 poin HP.',
    lore: 'Tumbuh liar di sela bebatuan makam. Daunnya menyerap embun fajar yang membawa sedikit kehangatan kehidupan.',
    price: 4,
    effect: { type: 'heal_hp', value: 15 }
  },

  // --------------------------------------------------------------------------
  // MATERIAL & HASIL ALAM (MATERIALS)
  // --------------------------------------------------------------------------
  iron_ore: {
    id: 'iron_ore',
    name: 'Bijih Besi Mentah (Iron Ore)',
    type: 'material',
    description: 'Batu tambang berkadar besi tinggi yang dicari oleh pandai besi.',
    lore: 'Mineral padat yang digali dari perut bumi yang gelap gulita. Menanti sentuhan api peleburan untuk dijadikan bilah atau belenggu.',
    price: 12
  },

  wolf_pelt: {
    id: 'wolf_pelt',
    name: 'Kulit Serigala (Wolf Pelt)',
    type: 'material',
    description: 'Bulu tebal dari serigala rimba, bernilai tinggi bagi penjahit dan pedagang.',
    lore: 'Bulu tebal penahan angin beku pegunungan. Bukti nyata bahwa sang pemburu berhasil unggul atas buasnya rimba.',
    price: 18
  },

  sunbloom_flower: {
    id: 'sunbloom_flower',
    name: 'Bunga Embun Matahari (Sunbloom Flower)',
    type: 'material',
    description: 'Kelopak bunga langka yang bersinar lembut di bawah kanopi hutan belantara.',
    lore: 'Kelopak bercahaya yang hanya mekar sesaat ketika secercah sinar fajar menembus pekatnya kabut hutan.',
    price: 14
  },

  ancient_bone: {
    id: 'ancient_bone',
    name: 'Tulang Purba (Ancient Bone)',
    type: 'material',
    description: 'Fragmen kerangka keras dari penghuni makam kuno yang memancarkan sisa energi gaib.',
    lore: 'Sisa tulang belulang prajurit yang telah ratusan tahun terkubur. Masih memancarkan getaran kutukan yang menolak beristirahat.',
    price: 16
  },

  crypt_key: {
    id: 'crypt_key',
    name: 'Kunci Makam Kuno (Crypt Key)',
    type: 'quest',
    description: 'Kunci besi berkarat dengan ukiran lambang keluarga bangsawan yang terlupakan.',
    lore: 'Besi berkarat pengunci ruang terdalam makam terlarang. Beberapa pintu rahasia semestinya dibiarkan tertutup selamanya.',
    price: 30
  }
};

/**
 * Mencari data item spesifik berdasarkan ID uniknya.
 * @param {string} itemId - ID item yang dicari (contoh: 'iron_sword').
 * @returns {Object|null} Objek item atau null jika tidak ditemukan.
 */
export function getItemById(itemId) {
  return ITEMS[itemId] || null;
}

/**
 * Mengambil daftar seluruh item yang ada di dalam database.
 * @returns {Array<Object>} Daftar seluruh objek item.
 */
export function getAllItems() {
  return Object.values(ITEMS);
}

/**
 * Mengambil daftar item berdasarkan kategori tertentu (misal: 'weapon', 'consumable').
 * @param {string} itemType - Kategori item.
 * @returns {Array<Object>} Kumpulan item yang sesuai dengan kategori.
 */
export function getItemsByType(itemType) {
  return Object.values(ITEMS).filter(item => item.type === itemType);
}
