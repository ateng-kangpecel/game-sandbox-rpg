/**
 * ============================================================================
 * DATA MISI DAN TUGAS (QUESTS DATA)
 * ============================================================================
 * Sesuai PRD Section 8.3:
 * - Quest dibuat secara authored (bukan prosedural).
 * - Berisi pemberi misi (quest giver), objektif, reward (EXP, Gold, Items),
 *   status ('available', 'active', 'completed'), dan syarat penyerahan.
 */

export const QUESTS = {
  quest_herbalist_herbs: {
    id: 'quest_herbalist_herbs',
    title: 'Pesanan Herba Segar Herbalis Elena',
    giverNpcId: 'herbalist_elena',
    description: 'Elena sang peracik obat membutuhkan 2 kuntum Bunga Embun Matahari (Sunbloom Flower) dari Hutan Whispering Woods untuk menyeduh ramuan pemulih darurat bagi para penjaga kota.',
    objectiveType: 'collect_item',
    targetItemId: 'sunbloom_flower',
    requiredQuantity: 2,
    objectiveDescription: 'Kumpulkan 2 Bunga Embun Matahari (Sunbloom Flower) di Hutan Whispering Woods.',
    rewards: {
      exp: 60,
      gold: 30,
      items: [
        { itemId: 'potion_health', quantity: 2 },
        { itemId: 'potion_mana', quantity: 1 }
      ]
    },
    dialogue: {
      offer: 'Salam, pengelana. Persediaan ramuan di klinik kami menipis setelah rombongan pedagang terluka kemarin. Maukah kau mencarikan 2 tangkai Bunga Embun Matahari dari Hutan Whispering Woods? Bunga itu mekar di celah semak yang terkena sinar fajar.',
      inProgress: 'Bagaimana pencarianmu di hutan? Apakah kau sudah menemukan 2 tangkai Bunga Embun Matahari yang dibutuhkan?',
      completed: 'Luar biasa! Kelopaknya masih sangat segar dan harum semerbak. Terimalah ramuan racikanku dan sedikit keping emas ini sebagai rasa terima kasih kami.'
    }
  },

  quest_blacksmith_ore: {
    id: 'quest_blacksmith_ore',
    title: 'Pasokan Bijih Besi Pandai Besi Barris',
    giverNpcId: 'smith_barris',
    description: 'Tungku tempa Barris kekurangan bahan mentah untuk memperbaiki persenjataan garnisun kota. Ia membutuhkan 3 bongkah Bijih Besi Mentah (Iron Ore).',
    objectiveType: 'collect_item',
    targetItemId: 'iron_ore',
    requiredQuantity: 3,
    objectiveDescription: 'Bawa 3 bongkah Bijih Besi Mentah (Iron Ore) kepada Barris sang Pandai Besi.',
    rewards: {
      exp: 80,
      gold: 45,
      items: [
        { itemId: 'iron_sword', quantity: 1 }
      ]
    },
    dialogue: {
      offer: 'Hei, Sobat! Ototmu terlihat cukup kokoh untuk membantu pekerjaan kasar. Kiriman karavan bijih besi dari bukit terputus oleh gerombolan penyamun. Jika kau menjelajahi bebatuan atau makam kuno dan menemukan 3 bongkah bijih besi, bawakan padaku. Akan kuberi imbalan pedang tempaan terbaik!',
      inProgress: 'Tungku apiku sudah menyala panas, tapi belum ada bijih besi yang masuk. Sudah dapat 3 bongkah itu?',
      completed: 'Ha! Kualitas besi yang sangat padat! Dengan ini aku bisa menempa pelindung baru untuk gerbang kota. Ini pedang besi buatanku, gunakan dengan bijak di luar sana!'
    }
  },

  quest_bounty_bandit: {
    id: 'quest_bounty_bandit',
    title: 'Sayembara Menumpas Pengintai Bandit',
    giverNpcId: 'captain_valerie',
    description: 'Kapten Valerie menawarkan hadiah bagi siapa saja yang dapat menundukkan Pengintai Bandit di jalan setapak hutan untuk mengamankan jalur pasokan kota.',
    objectiveType: 'defeat_enemy',
    targetEnemyId: 'bandit_scout',
    requiredQuantity: 1,
    objectiveDescription: 'Kalahkan setidaknya 1 Pengintai Bandit (Bandit Scout) di Hutan atau Makam.',
    rewards: {
      exp: 100,
      gold: 50,
      items: [
        { itemId: 'leather_armor', quantity: 1 }
      ]
    },
    dialogue: {
      offer: 'Perhatian, petualang! Gerombolan penyamun mulai berani berkeliaran di dekat perbatasan Oakhaven. Tumpas salah satu pengintai mereka untuk memberi peringatan keras. Keselamatan warga bergantung pada ketegasan kita.',
      inProgress: 'Para pedagang masih merasa cemas di jalan setapak. Sudahkah kau menumbangkan pengintai bandit itu?',
      completed: 'Laporan patroli mengonfirmasi bahwa jalur setapak kembali tenang. Kerja yang sangat memuaskan, prajurit! Ini bayaran dan zirah kulit dari perbekalan garnisun.'
    }
  }
};

/**
 * Mengambil data definisi quest berdasarkan ID uniknya.
 * @param {string} questId - ID unik quest.
 * @returns {Object|null} Objek definisi quest atau null jika tidak ada.
 */
export function getQuestById(questId) {
  return QUESTS[questId] || null;
}

/**
 * Mengambil daftar seluruh quest yang tersedia di game.
 * @returns {Array<Object>} Array dari seluruh objek quest.
 */
export function getAllQuests() {
  return Object.values(QUESTS);
}
