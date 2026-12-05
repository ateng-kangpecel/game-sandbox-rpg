/**
 * ============================================================================
 * DATA EVENT EKSPLORASI (EXPLORATION EVENT TABLES)
 * ============================================================================
 * Sesuai PRD Section 5.3:
 * - Menghindari generator prosedural yang berlebihan untuk prototipe.
 * - Menggunakan tabel event authored yang jelas, terstruktur, dan dapat diuji.
 * - Tipe event:
 *   1. 'combat': Memicu pertempuran turn-based dengan musuh.
 *   2. 'resource': Menemukan bahan alam / item / emas.
 *   3. 'story': Peristiwa narasi, berkah tempat suci, atau interaksi khusus.
 *   4. 'peaceful': Suasana tenang yang memberi sedikit pengalaman (EXP).
 */

export const EXPLORATION_TABLES = {
  whispering_woods: [
    {
      id: 'woods_wolf_pack',
      title: 'Sergapan Serigala Rimba',
      type: 'combat',
      enemyId: 'wolf',
      weight: 35, // Peluang relatif kemunculan
      narrative: 'Suara gemerisik daun kering terdengar dari balik semak berduri. Sepasang mata kuning berkilau menatap Anda dengan lapar!',
      skillExpGain: { skill: 'survival', amount: 5 }
    },
    {
      id: 'woods_bandit_ambush',
      title: 'Jebakan Pengintai Bandit',
      type: 'combat',
      enemyId: 'bandit_scout',
      weight: 25,
      narrative: 'Tali jerat terinjak! Seorang bandit bersenjata belati melompat turun dari dahan pohon sambil menuntut pundi-pundi emas Anda.',
      skillExpGain: { skill: 'survival', amount: 5 }
    },
    {
      id: 'woods_sunbloom_glade',
      title: 'Padang Rumput Embun Matahari',
      type: 'resource',
      weight: 20,
      rewardItems: [{ itemId: 'sunbloom_flower', quantity: 2 }, { itemId: 'herb_green', quantity: 1 }],
      goldReward: 5,
      expReward: 15,
      skillExpGain: { skill: 'gathering', amount: 15 },
      narrative: 'Di sebuah celah pepohonan yang tersorot cahaya fajar, Anda menemukan hamparan Bunga Embun Matahari yang langka tumbuh subur!'
    },
    {
      id: 'woods_abandoned_camp',
      title: 'Bekas Perkemahan Pedagang',
      type: 'resource',
      weight: 10,
      rewardItems: [{ itemId: 'potion_health', quantity: 1 }, { itemId: 'dried_meat', quantity: 2 }],
      goldReward: 12,
      expReward: 20,
      skillExpGain: { skill: 'survival', amount: 10 },
      narrative: 'Anda menemukan sisa api unggun padam dan peti kayu lapuk yang tertinggal oleh rombongan karavan. Masih ada perbekalan yang layak diselamatkan.'
    },
    {
      id: 'woods_ancient_shrine',
      title: 'Kuil Batu Penjaga Hutan',
      type: 'story',
      weight: 10,
      expReward: 30,
      healPercent: 0.3, // Menyembuhkan 30% HP dan MP
      skillExpGain: { skill: 'survival', amount: 12 },
      narrative: 'Anda beristirahat sejenak di depan patung batu purba yang ditumbuhi lumut. Udara sejuk mengalirkan kembali ketenangan ke dalam jiwa Anda.'
    }
  ],

  forgotten_crypt: [
    {
      id: 'crypt_skeleton_patrol',
      title: 'Patroli Kerangka Bersenjata',
      type: 'combat',
      enemyId: 'skeleton_warrior',
      weight: 45,
      narrative: 'Derak tulang terdengar dari kegelapan lorong. Kerangka prajurit bertameng karat mengangkat pedangnya yang berlumur debu waktu!',
      skillExpGain: { skill: 'swordsmanship', amount: 6 }
    },
    {
      id: 'crypt_bandit_grave_robber',
      title: 'Penjarah Makam Liar',
      type: 'combat',
      enemyId: 'bandit_scout',
      weight: 25,
      narrative: 'Anda memergoki seorang bandit yang sedang berusaha mencongkel tutup sarkofagus batu. Begitu melihat Anda, ia langsung mencabut pisaunya!',
      skillExpGain: { skill: 'survival', amount: 6 }
    },
    {
      id: 'crypt_iron_vein',
      title: 'Urat Mineral Besi Kuno',
      type: 'resource',
      weight: 15,
      rewardItems: [{ itemId: 'iron_ore', quantity: 3 }, { itemId: 'ancient_bone', quantity: 1 }],
      goldReward: 15,
      expReward: 25,
      skillExpGain: { skill: 'gathering', amount: 20 },
      narrative: 'Di dinding batu yang retak, Anda mendapati urat bijih besi berkualitas tinggi yang tertanam kuat di antara fondasi makam purba.'
    },
    {
      id: 'crypt_secret_niche',
      title: 'Ruang Rahasia Dinding Makam',
      type: 'resource',
      weight: 15,
      rewardItems: [{ itemId: 'silver_ring', quantity: 1 }, { itemId: 'potion_mana', quantity: 2 }],
      goldReward: 25,
      expReward: 40,
      skillExpGain: { skill: 'survival', amount: 15 },
      narrative: 'Dorongan pada batu dinding yang ganjil membuka rongga tersembunyi! Di dalamnya terdapat kotak kayu cendana berukir indah.'
    }
  ]
};

/**
 * Mengambil tabel event untuk suatu lokasi tertentu.
 * @param {string} locationId - ID lokasi yang dicari tabel eventnya.
 * @returns {Array<Object>} Kumpulan event yang tersedia di lokasi tersebut.
 */
export function getExplorationTable(locationId) {
  return EXPLORATION_TABLES[locationId] || [];
}
