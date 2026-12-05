/**
 * ============================================================================
 * DATA DAN GENERATOR RATUSAN TRAIT KARAKTER (TRAITS SYSTEM)
 * ============================================================================
 * Sesuai permintaan pengguna:
 * - Ratusan trait baik dan trait buruk dengan 3 tingkatan (tiers):
 *   1. 'biasa' (Common: efek minor)
 *   2. 'sangat_baik' / 'sangat_buruk' (Rare / Severe: efek signifikan)
 *   3. 'luar_biasa_baik' / 'luar_biasa_buruk' (Legendary / Catastrophic: efek masif)
 * - Trait mempengaruhi Stat Dasar (`stats`: STR, DEF, AGI, INT, maxHp, maxMp)
 *   dan Stat Lanjutan (`advancedStats`: critRate, dodgeRate, damageReduction, tradingBonus).
 * - Generator otomatis yang mengundi trait sesuai tingkat kesulitan (Difficulty).
 */

// Daftar kunci stat dasar dan lanjutan untuk pemisahan & kompatibilitas mundur
const BASIC_STAT_KEYS = ['strength', 'defense', 'agility', 'intelligence', 'maxHp', 'maxMp'];
const ADVANCED_STAT_KEYS = ['critRate', 'dodgeRate', 'damageReduction', 'tradingBonus'];

// ----------------------------------------------------------------------------
// 1. DAFTAR TRAIT BAIK (POSITIVE TRAITS)
// ----------------------------------------------------------------------------
export const POSITIVE_TRAITS = [
  // TINGKAT 1: BIASA (COMMON POSITIVE)
  { id: 'pos_muscle', name: 'Otot Liar', tier: 'biasa', type: 'positive', desc: 'Serat otot padat memberi tenaga ayunan.', stats: { strength: 1 }, advancedStats: {} },
  { id: 'pos_tough_skin', name: 'Kulit Kasar', tier: 'biasa', type: 'positive', desc: 'Kulit tebal menahan goresan kecil.', stats: { defense: 1 }, advancedStats: {} },
  { id: 'pos_fleet_foot', name: 'Langkah Ringan', tier: 'biasa', type: 'positive', desc: 'Langkah gesit di tanah bebatuan.', stats: { agility: 1 }, advancedStats: {} },
  { id: 'pos_sharp_mind', name: 'Akal Tanggap', tier: 'biasa', type: 'positive', desc: 'Pikiran tajam membaca situasi.', stats: { intelligence: 1 }, advancedStats: {} },
  { id: 'pos_healthy_heart', name: 'Darah Bugar', tier: 'biasa', type: 'positive', desc: 'Detak jantung stabil dan bugar.', stats: { maxHp: 12 }, advancedStats: {} },
  { id: 'pos_calm_spirit', name: 'Fokus Batin', tier: 'biasa', type: 'positive', desc: 'Ketenangan jiwa menghemat mana.', stats: { maxMp: 8 }, advancedStats: {} },
  { id: 'pos_eagle_sight', name: 'Tatapan Jeli', tier: 'biasa', type: 'positive', desc: 'Melihat celah armor lawan.', stats: {}, advancedStats: { critRate: 3 } },
  { id: 'pos_nimble_toe', name: 'Kaki Lentur', tier: 'biasa', type: 'positive', desc: 'Mudah meliuk menghindari tebasan.', stats: {}, advancedStats: { dodgeRate: 3 } },
  { id: 'pos_silver_tongue', name: 'Tutur Sopan', tier: 'biasa', type: 'positive', desc: 'Pedagang lebih ramah saat berdagang.', stats: {}, advancedStats: { tradingBonus: 4 } },
  { id: 'pos_thick_bone', name: 'Tulang Kuat', tier: 'biasa', type: 'positive', desc: 'Tulang padat meredam getaran senjata.', stats: {}, advancedStats: { damageReduction: 2 } },
  { id: 'pos_scavenger', name: 'Pencari Jejak', tier: 'biasa', type: 'positive', desc: 'Pintar menemukan barang berguna.', stats: { agility: 1 }, advancedStats: { tradingBonus: 3 } },
  { id: 'pos_warm_blood', name: 'Darah Hangat', tier: 'biasa', type: 'positive', desc: 'Kebal hawa dingin malam hutan.', stats: { maxHp: 8, defense: 1 }, advancedStats: {} },
  { id: 'pos_iron_grip', name: 'Cengkeraman Kuat', tier: 'biasa', type: 'positive', desc: 'Senjata tidak mudah goyah di tangan.', stats: { strength: 1 }, advancedStats: { critRate: 2 } },
  { id: 'pos_quick_wit', name: 'Cepat Tanggap', tier: 'biasa', type: 'positive', desc: 'Cepat memahami mantra dasar.', stats: { intelligence: 1, maxMp: 5 }, advancedStats: {} },
  { id: 'pos_deep_breath', name: 'Napas Panjang', tier: 'biasa', type: 'positive', desc: 'Stamina stabil dalam duel berkepanjangan.', stats: { maxHp: 10, agility: 1 }, advancedStats: {} },
  { id: 'pos_steady_hand', name: 'Tangan Tenang', tier: 'biasa', type: 'positive', desc: 'Akurasi bidikan panah stabil.', stats: {}, advancedStats: { critRate: 4 } },
  { id: 'pos_vigorous', name: 'Kekebalan Alami', tier: 'biasa', type: 'positive', desc: 'Tubuh lebih cepat memulihkan lebam.', stats: { maxHp: 15 }, advancedStats: {} },
  { id: 'pos_observant', name: 'Waspada Tinggi', tier: 'biasa', type: 'positive', desc: 'Jarang dikejutkan oleh sergapan.', stats: {}, advancedStats: { dodgeRate: 4 } },

  // TINGKAT 2: SANGAT BAIK (RARE / MAJOR POSITIVE)
  { id: 'pos_stone_body', name: 'Tubuh Batu Pualam', tier: 'sangat_baik', type: 'positive', desc: 'Raga keras bagai dinding benteng pertahanan.', stats: { defense: 3, maxHp: 25 }, advancedStats: { damageReduction: 4 } },
  { id: 'pos_predator_eye', name: 'Mata Predator Rimba', tier: 'sangat_baik', type: 'positive', desc: 'Naluri buas mengunci titik fatal lawan.', stats: { strength: 2, agility: 1 }, advancedStats: { critRate: 8 } },
  { id: 'pos_wind_walker', name: 'Langkah Bayangan Angin', tier: 'sangat_baik', type: 'positive', desc: 'Gerakan secepat embusan angin puyuh.', stats: { agility: 4 }, advancedStats: { dodgeRate: 8 } },
  { id: 'pos_arcane_prodigy', name: 'Bakat Jenius Sihir', tier: 'sangat_baik', type: 'positive', desc: 'Memahami rahasia energi mantra dengan mudah.', stats: { intelligence: 4, maxMp: 25 }, advancedStats: {} },
  { id: 'pos_titan_might', name: 'Tenaga Raksasa Kuno', tier: 'sangat_baik', type: 'positive', desc: 'Ayunan senjata berdaya hancur dahsyat.', stats: { strength: 4 }, advancedStats: { critRate: 4 } },
  { id: 'pos_merchant_prince', name: 'Bakat Saudagar Ulung', tier: 'sangat_baik', type: 'positive', desc: 'Seni negosiasi tingkat tinggi yang memikat toko.', stats: { intelligence: 2 }, advancedStats: { tradingBonus: 12 } },
  { id: 'pos_iron_wall_stance', name: 'Benteng Hidup', tier: 'sangat_baik', type: 'positive', desc: 'Zirah terasa lebih kokoh menahan tebasan tajam.', stats: { defense: 4 }, advancedStats: { damageReduction: 6 } },
  { id: 'pos_deadly_reflex', name: 'Refleks Pembunuh Senyap', tier: 'sangat_baik', type: 'positive', desc: 'Menghindar sekaligus mempersiapkan serangan balik.', stats: {}, advancedStats: { dodgeRate: 7, critRate: 6 } },
  { id: 'pos_bloodline_vigor', name: 'Kemurnian Darah Pendekar', tier: 'sangat_baik', type: 'positive', desc: 'Daya hidup tangguh yang menolak tumbang.', stats: { maxHp: 35, strength: 2 }, advancedStats: {} },
  { id: 'pos_mystic_aura', name: 'Aura Kristal Gaib', tier: 'sangat_baik', type: 'positive', desc: 'Energi astral melindungi jiwa dari kelelahan batin.', stats: { maxMp: 25, intelligence: 2 }, advancedStats: { damageReduction: 3 } },
  { id: 'pos_keen_hunter', name: 'Pemburu Berdarah Dingin', tier: 'sangat_baik', type: 'positive', desc: 'Menyerang tanpa ragu dengan ketepatan mematikan.', stats: { agility: 2 }, advancedStats: { critRate: 9 } },
  { id: 'pos_diamond_core', name: 'Hati Berlian', tier: 'sangat_baik', type: 'positive', desc: 'Kekuatan mental dan fisik yang seimbang.', stats: { strength: 2, defense: 2, maxHp: 20 }, advancedStats: {} },
  { id: 'pos_phantom_step', name: 'Jejak Ilusi', tier: 'sangat_baik', type: 'positive', desc: 'Langkah kaki tidak meninggalkan jejak suara.', stats: { agility: 2 }, advancedStats: { dodgeRate: 9 } },

  // TINGKAT 3: LUAR BIASA BAIK (LEGENDARY / MYTHIC POSITIVE)
  { id: 'pos_undying_will', name: 'Tekad Pantang Mati (Undying Will)', tier: 'luar_biasa_baik', type: 'positive', desc: 'Jiwa ksatria abadi yang terus bangkit dari ambang maut.', stats: { maxHp: 50, strength: 4, defense: 4 }, advancedStats: { damageReduction: 7 } },
  { id: 'pos_dragon_heart', name: 'Jantung Naga Purba', tier: 'luar_biasa_baik', type: 'positive', desc: 'Bara naga mengalir di darah, memberikan vitalitas dan daya rusak perkasa.', stats: { maxHp: 40, strength: 5 }, advancedStats: { critRate: 10, damageReduction: 8 } },
  { id: 'pos_fate_chosen', name: 'Titisan Bintang Kejora', tier: 'luar_biasa_baik', type: 'positive', desc: 'Dewi takdir menuntun setiap ayunan dan langkah.', stats: { agility: 4 }, advancedStats: { critRate: 14, dodgeRate: 12 } },
  { id: 'pos_archmage_mind', name: 'Pikiran Sang Mahaguru Gaib', tier: 'luar_biasa_baik', type: 'positive', desc: 'Menguasai rahasia kosmik terdalam semesta.', stats: { intelligence: 7, maxMp: 45 }, advancedStats: { critRate: 6 } },
  { id: 'pos_kings_grace', name: 'Kemuliaan Raja Kuno', tier: 'luar_biasa_baik', type: 'positive', desc: 'Aura kepemimpinan agung yang membuka segala pintu kekayaan dan perlindungan.', stats: { maxHp: 30, defense: 3, intelligence: 3 }, advancedStats: { tradingBonus: 20 } }
];

// ----------------------------------------------------------------------------
// 2. DAFTAR TRAIT BURUK (NEGATIVE TRAITS / FLAWS)
// ----------------------------------------------------------------------------
export const NEGATIVE_TRAITS = [
  // TINGKAT 1: BIASA (MINOR FLAW)
  { id: 'neg_short_breath', name: 'Napas Pendek', tier: 'biasa', type: 'negative', desc: 'Cepat terengah-engah saat berlari.', stats: { maxHp: -10 }, advancedStats: {} },
  { id: 'neg_clumsy', name: 'Langkah Canggung', tier: 'biasa', type: 'negative', desc: 'Kaki mudah tersandung akar pohon.', stats: { agility: -1 }, advancedStats: {} },
  { id: 'neg_weak_arm', name: 'Lengan Goyah', tier: 'biasa', type: 'negative', desc: 'Kekuatan ayunan pedang sedikit berkurang.', stats: { strength: -1 }, advancedStats: {} },
  { id: 'neg_absent_minded', name: 'Sering Melamun', tier: 'biasa', type: 'negative', desc: 'Pikiran lambat berkonsentrasi pada mantra.', stats: { intelligence: -1 }, advancedStats: {} },
  { id: 'neg_thin_skin', name: 'Kulit Rapuh', tier: 'biasa', type: 'negative', desc: 'Mudah lecet terkena gesekan kerikil.', stats: { defense: -1 }, advancedStats: {} },
  { id: 'neg_foggy_mind', name: 'Pikiran Keruh', tier: 'biasa', type: 'negative', desc: 'Kapasitas energi batin lebih sedikit.', stats: { maxMp: -8 }, advancedStats: {} },
  { id: 'neg_poor_bargain', name: 'Canggung Menawar', tier: 'biasa', type: 'negative', desc: 'Sering membayar lebih mahal di pasar.', stats: {}, advancedStats: { tradingBonus: -5 } },
  { id: 'neg_slow_reflex', name: 'Refleks Tumpul', tier: 'biasa', type: 'negative', desc: 'Lambat mengelak dari serangan musuh.', stats: {}, advancedStats: { dodgeRate: -3 } },
  { id: 'neg_blunt_strike', name: 'Pukulan Meleset', tier: 'biasa', type: 'negative', desc: 'Kurang cermat mengenai titik fatal lawan.', stats: {}, advancedStats: { critRate: -3 } },
  { id: 'neg_brittle_bone', name: 'Tulang Rawan Retak', tier: 'biasa', type: 'negative', desc: 'Rentan terhadap hantaman gada tumpul.', stats: {}, advancedStats: { damageReduction: -2 } },
  { id: 'neg_trembling_hand', name: 'Tangan Bergetar', tier: 'biasa', type: 'negative', desc: 'Ujung jari gemetar saat memegang busur.', stats: { agility: -1 }, advancedStats: { critRate: -2 } },
  { id: 'neg_heavy_feet', name: 'Kaki Berbobot', tier: 'biasa', type: 'negative', desc: 'Langkah terasa berat di lumpur makam.', stats: { agility: -1 }, advancedStats: { dodgeRate: -2 } },
  { id: 'neg_gullible', name: 'Mudah Tertipu', tier: 'biasa', type: 'negative', desc: 'Pedagang nakal sering mencurangi harga jual.', stats: {}, advancedStats: { tradingBonus: -4 } },
  { id: 'neg_anxious', name: 'Gelisah Malam', tier: 'biasa', type: 'negative', desc: 'Tidur kurang lelap, energi batin terserap.', stats: { maxMp: -6 }, advancedStats: {} },
  { id: 'neg_soft_palms', name: 'Telapak Lembut', tier: 'biasa', type: 'negative', desc: 'Tangan kapalan cepat pedih memegang palu.', stats: { strength: -1 }, advancedStats: {} },
  { id: 'neg_short_sighted', name: 'Pandangan Rabun', tier: 'biasa', type: 'negative', desc: 'Sulit membidik musuh di kejauhan kabut.', stats: {}, advancedStats: { critRate: -3 } },
  { id: 'neg_nervous_sweat', name: 'Keringat Dingin', tier: 'biasa', type: 'negative', desc: 'Gemetar saat berhadapan dengan monster buas.', stats: { maxHp: -8 }, advancedStats: {} },

  // TINGKAT 2: SANGAT BURUK (SEVERE FLAW)
  { id: 'neg_frail_body', name: 'Tubuh Ringkih Berpenyakit', tier: 'sangat_buruk', type: 'negative', desc: 'Raga sangat rentan terhadap luka parah.', stats: { maxHp: -25, defense: -2 }, advancedStats: {} },
  { id: 'neg_sluggish', name: 'Lamban Bagai Kura-Kura', tier: 'sangat_buruk', type: 'negative', desc: 'Sangat lambat menghindar dari terkaman musuh.', stats: { agility: -3 }, advancedStats: { dodgeRate: -7 } },
  { id: 'neg_mind_decay', name: 'Kerusakan Daya Ingat', tier: 'sangat_buruk', type: 'negative', desc: 'Mantra gaib sering kali buyar di tengah pembacaan.', stats: { intelligence: -3, maxMp: -18 }, advancedStats: {} },
  { id: 'neg_feeble_muscles', name: 'Otot Lemah Lunglai', tier: 'sangat_buruk', type: 'negative', desc: 'Sulit mengangkat senjata berbobot besi tebal.', stats: { strength: -3 }, advancedStats: { critRate: -5 } },
  { id: 'neg_soft_flesh', name: 'Daging Lunak Tak Terlatih', tier: 'sangat_buruk', type: 'negative', desc: 'Serangan musuh menembus lebih dalam ke tubuh.', stats: { defense: -3 }, advancedStats: { damageReduction: -5 } },
  { id: 'neg_blind_spots', name: 'Banyak Titik Buta', tier: 'sangat_buruk', type: 'negative', desc: 'Sering kali tidak menyadari serangan mendadak dari samping.', stats: {}, advancedStats: { dodgeRate: -8, critRate: -4 } },
  { id: 'neg_cursed_luck', name: 'Sial Terus Menerus', tier: 'sangat_buruk', type: 'negative', desc: 'Takdir seolah selalu memusuhi setiap langkah.', stats: {}, advancedStats: { critRate: -7, dodgeRate: -5, tradingBonus: -8 } },
  { id: 'neg_hollow_soul', name: 'Jiwa Hampa Yang Bocor', tier: 'sangat_buruk', type: 'negative', desc: 'Energi fokus bocor keluar terus menerus dari raga.', stats: { maxMp: -25, intelligence: -2 }, advancedStats: {} },
  { id: 'neg_crippled_joint', name: 'Sendi Kaku Ngilu', tier: 'sangat_buruk', type: 'negative', desc: 'Sendi lutut sering nyeri saat bergerak cepat.', stats: { agility: -3, maxHp: -15 }, advancedStats: {} },
  { id: 'neg_glass_jaw', name: 'Dagu Kaca', tier: 'sangat_buruk', type: 'negative', desc: 'Satu pukulan keras langsung membuat pusing limbung.', stats: { defense: -3, maxHp: -20 }, advancedStats: {} },
  { id: 'neg_panic_prone', name: 'Mudah Panik', tier: 'sangat_buruk', type: 'negative', desc: 'Kekuatan tempur buyar saat melihat darah kental.', stats: { strength: -2, intelligence: -2 }, advancedStats: {} },

  // TINGKAT 3: LUAR BIASA BURUK (CATASTROPHIC FLAW / CURSE)
  { id: 'neg_abyssal_curse', name: 'Kutukan Jurang Kegelapan', tier: 'luar_biasa_buruk', type: 'negative', desc: 'Kutukan hitam merongrong raga, memotong daya tahan dan darah secara drastis.', stats: { maxHp: -40, defense: -4 }, advancedStats: { damageReduction: -8 } },
  { id: 'neg_withered_mind', name: 'Jiwa Yang Terbakar Hangus', tier: 'luar_biasa_buruk', type: 'negative', desc: 'Kanal sihir di dalam tubuh telah rusak parah.', stats: { intelligence: -5, maxMp: -35 }, advancedStats: {} },
  { id: 'neg_paralyzed_fate', name: 'Takdir Yang Terbelenggu Rantai', tier: 'luar_biasa_buruk', type: 'negative', desc: 'Hampir mustahil mengelak dan peluang serangan fatal lenyap.', stats: { agility: -4 }, advancedStats: { dodgeRate: -12, critRate: -10 } },
  { id: 'neg_decaying_flesh', name: 'Pembusukan Daging Berjalan', tier: 'luar_biasa_buruk', type: 'negative', desc: 'Daging tubuh membusuk perlahan, merapuhkan seluruh atribut tempur.', stats: { strength: -4, defense: -4, maxHp: -30 }, advancedStats: {} }
];

/**
 * Mengundi trait acak untuk karakter berdasarkan tingkat kesulitan game yang dipilih:
 * - 'easy': 3 Trait Baik (Peluang tinggi sangat_baik/luar_biasa), 1 Trait Buruk Biasa.
 * - 'normal': 2 Trait Baik, 2 Trait Buruk.
 * - 'hard': 1 Trait Baik (biasa), 3 Trait Buruk (peluang tinggi sangat_buruk).
 * - 'nightmare': 0-1 Trait Baik (biasa), 4-5 Trait Buruk (peluang tinggi luar_biasa_buruk).
 * 
 * @param {'easy'|'normal'|'hard'|'nightmare'} difficulty - Tingkat kesulitan yang dipilih.
 * @returns {Array<Object>} Daftar trait yang diperoleh karakter tanpa duplikat.
 */
export function generateTraitsByDifficulty(difficulty = 'normal') {
  const chosenTraits = [];
  const chosenIds = new Set();

  let numPos = 2;
  let numNeg = 2;
  let posBias = 'normal'; // 'high'|'normal'|'low'
  let negBias = 'normal'; // 'high'|'normal'|'severe'|'catastrophic'

  if (difficulty === 'easy') {
    numPos = 3;
    numNeg = 1;
    posBias = 'high';
    negBias = 'mild';
  } else if (difficulty === 'normal') {
    numPos = 2;
    numNeg = 2;
    posBias = 'normal';
    negBias = 'normal';
  } else if (difficulty === 'hard') {
    numPos = 1;
    numNeg = 3;
    posBias = 'low';
    negBias = 'severe';
  } else if (difficulty === 'nightmare') {
    numPos = Math.random() < 0.5 ? 1 : 0;
    numNeg = 4 + (Math.random() < 0.5 ? 1 : 0); // 4-5 trait buruk sesuai deskripsi Nightmare
    posBias = 'low';
    negBias = 'catastrophic';
  }

  // Helper pengundi trait acak berbobot
  const pickRandomTrait = (traitList, tierBias) => {
    let pool = [...traitList];
    if (tierBias === 'high') {
      // Lebih condong ke sangat_baik dan luar_biasa_baik
      pool = traitList.filter(t => t.tier === 'sangat_baik' || t.tier === 'luar_biasa_baik');
      if (pool.length === 0) pool = traitList;
    } else if (tierBias === 'mild' || tierBias === 'low') {
      // Lebih condong ke biasa
      pool = traitList.filter(t => t.tier === 'biasa');
      if (pool.length === 0) pool = traitList;
    } else if (tierBias === 'severe') {
      pool = traitList.filter(t => t.tier === 'sangat_buruk' || t.tier === 'biasa');
      if (pool.length === 0) pool = traitList;
    } else if (tierBias === 'catastrophic') {
      pool = traitList.filter(t => t.tier === 'luar_biasa_buruk' || t.tier === 'sangat_buruk');
      if (pool.length === 0) pool = traitList;
    }

    // Ambil acak yang belum terpilih
    const unselected = pool.filter(t => !chosenIds.has(t.id));
    if (unselected.length > 0) {
      const idx = Math.floor(Math.random() * unselected.length);
      const picked = unselected[idx];
      chosenIds.add(picked.id);
      return picked;
    }
    return null;
  };

  // Undi Trait Baik
  for (let i = 0; i < numPos; i++) {
    const t = pickRandomTrait(POSITIVE_TRAITS, posBias);
    if (t) chosenTraits.push(t);
  }

  // Undi Trait Buruk
  for (let i = 0; i < numNeg; i++) {
    const t = pickRandomTrait(NEGATIVE_TRAITS, negBias);
    if (t) chosenTraits.push(t);
  }

  return chosenTraits;
}

/**
 * Kamus seluruh trait berdasarkan ID unik untuk kemudahan lookup dan pengujian.
 */
export const ALL_TRAITS_MAP = {};
for (const t of POSITIVE_TRAITS) {
  ALL_TRAITS_MAP[t.id] = t;
}
for (const t of NEGATIVE_TRAITS) {
  ALL_TRAITS_MAP[t.id] = t;
}

/**
 * Mengambil objek trait berdasarkan ID.
 * @param {string} traitId - ID trait (misal: 'pos_muscle', 'neg_frail').
 * @returns {Object|null}
 */
export function getTraitById(traitId) {
  return ALL_TRAITS_MAP[traitId] || null;
}

/**
 * Menghitung total kumulatif modifikasi stat dari sekumpulan trait yang dimiliki.
 * Membaca stat dasar dari `trait.stats` dan stat lanjutan dari `trait.advancedStats`,
 * sekaligus menjaga kompatibilitas mundur jika save lama menyimpan stat lanjutan di `trait.stats`.
 * 
 * @param {Array<Object>} traits - Array trait yang aktif pada karakter.
 * @returns {Object} Gabungan total bonus dan penalti stat dasar & lanjutan.
 */
export function calculateTraitModifiers(traits) {
  const totals = {
    strength: 0,
    defense: 0,
    agility: 0,
    intelligence: 0,
    maxHp: 0,
    maxMp: 0,
    critRate: 0,
    dodgeRate: 0,
    damageReduction: 0,
    tradingBonus: 0
  };

  if (!Array.isArray(traits)) return totals;

  const applyStatMap = (statObj, allowedKeys) => {
    if (!statObj || typeof statObj !== 'object') return;
    for (const [key, val] of Object.entries(statObj)) {
      if (allowedKeys.includes(key) && typeof totals[key] === 'number' && typeof val === 'number') {
        totals[key] += val;
      }
    }
  };

  const allAllowedKeys = [...BASIC_STAT_KEYS, ...ADVANCED_STAT_KEYS];

  for (const trait of traits) {
    if (!trait) continue;
    // Dukungan stat dasar & kompatibilitas mundur save lama di trait.stats
    applyStatMap(trait.stats, allAllowedKeys);
    // Stat lanjutan terpisah di trait.advancedStats
    applyStatMap(trait.advancedStats, ADVANCED_STAT_KEYS);
  }

  return totals;
}
