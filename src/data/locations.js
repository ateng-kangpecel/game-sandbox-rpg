/**
 * ============================================================================
 * DATA WILAYAH DAN LOKASI DUNIA (WORLD LOCATIONS)
 * ============================================================================
 * Sesuai PRD Section 5.3 & 9.1:
 * - Struktur dunia hibrida: pondasi statis dengan aktivitas dinamis.
 * - Perjalanan antar wilayah memakan satuan waktu (Time Units).
 * - Setiap lokasi memiliki daftar aktivitas yang tersedia dan jalur perjalanan yang terhubung.
 */

export const LOCATIONS = {
  town_oakhaven: {
    id: 'town_oakhaven',
    name: 'Kota Oakhaven (Oakhaven Settlement)',
    subtitle: 'Sanctuary of the Weary • Perlindungan Para Jiwa Lelah',
    isSafeZone: true,
    description: 'Pemukiman berpagar kayu kokoh yang dikelilingi perbukitan hijau dan pohon oak raksasa. Pusat perdagangan dan tempat berlindung para penjelajah.',
    connections: [
      {
        targetLocationId: 'whispering_woods',
        name: 'Jalan Menuju Hutan Whispering Woods',
        timeCost: 1, // Memerlukan 1 satuan waktu (contoh: Pagi ke Siang)
        description: 'Jalur setapak berbatu yang mengarah ke pintu gerbang timur menuju hutan belantara.'
      }
    ],
    availableActivities: [
      {
        id: 'rest_at_inn',
        name: 'Istirahat di Penginapan "The Sturdy Oak"',
        type: 'rest',
        timeCost: 2, // Sesuai GAME_CONFIG.INN_TIME_UNITS
        description: 'Tidur di ranjang jerami empuk untuk memulihkan seluruh HP dan MP (Biaya: 10 Emas, memajukan 2 periode waktu).'
      }
    ]
  },

  whispering_woods: {
    id: 'whispering_woods',
    name: 'Hutan Bisikan (Whispering Woods)',
    subtitle: 'Haunt of the Feral Packs • Domain Taring dan Kabut Pekat',
    isSafeZone: false,
    description: 'Hutan lebat dengan kanopi rimbun yang menutupi sinar matahari. Angin berdesau di sela dahan bagaikan suara bisikan gaib.',
    dangerLevel: 1,
    connections: [
      {
        targetLocationId: 'town_oakhaven',
        name: 'Kembali ke Gerbang Kota Oakhaven',
        timeCost: 1,
        description: 'Jalur kembali menuju pos penjaga kota yang aman.'
      },
      {
        targetLocationId: 'forgotten_crypt',
        name: 'Mendaki Menuju Makam Purba (Forgotten Crypt)',
        timeCost: 2,
        description: 'Trek menanjak melintasi bukit berbatu menuju pintu reruntuhan makam kuno.'
      }
    ],
    availableActivities: [
      {
        id: 'explore_woods',
        name: 'Menjelajahi Semak & Lembah Hutan',
        type: 'explore',
        timeCost: 1,
        description: 'Menyusuri jalan tak bertuan untuk mencari rahasia, petunjuk, atau kemungkinan bahaya.'
      },
      {
        id: 'gather_herbs',
        name: 'Mencari Tumbuhan Herba & Kayu',
        type: 'gather',
        timeCost: 1,
        description: 'Mengumpulkan tanaman obat liar dan herba langka untuk bahan ramuan.'
      },
      {
        id: 'hunt_wildlife',
        name: 'Berburu Satwa Liar',
        type: 'hunt',
        timeCost: 1,
        description: 'Memasang perangkap atau mengintai hewan hutan untuk daging dan kulit binatang.'
      }
    ]
  },

  forgotten_crypt: {
    id: 'forgotten_crypt',
    name: 'Makam Purba Terlupakan (Forgotten Crypt)',
    subtitle: 'Tomb of the Sunken Knights • Makam Kesatria Kuno Terlupakan',
    isSafeZone: false,
    description: 'Reruntuhan bawah tanah dari dinasti kuno. Bau lumut basah dan udara dingin menusuk menyelimuti lorong-lorong batu berlumut.',
    dangerLevel: 3,
    connections: [
      {
        targetLocationId: 'whispering_woods',
        name: 'Keluar Menuju Lembah Hutan',
        timeCost: 2,
        description: 'Jalan setapak curam menurun kembali menuju batas pepohonan hutan.'
      }
    ],
    availableActivities: [
      {
        id: 'explore_crypt',
        name: 'Menelusuri Lorong Makam Bawah Tanah',
        type: 'explore',
        timeCost: 1,
        description: 'Mencari peti peninggalan kuno di antara sarang prajurit kerangka yang berderak.'
      },
      {
        id: 'challenge_warden',
        name: 'Mendobrak Ruang Harta Karun (Hadapi Boss)',
        type: 'boss_encounter',
        enemyId: 'crypt_warden',
        requiredItemId: 'crypt_key',
        timeCost: 1,
        description: 'Menantang Panglima Makam Purba yang menjaga pusaka kuno tak ternilai.'
      }
    ]
  }
};

/**
 * Mengambil data lokasi berdasarkan ID uniknya.
 * @param {string} locationId - ID lokasi (contoh: 'town_oakhaven').
 * @returns {Object|null} Objek lokasi atau null jika tidak ditemukan.
 */
export function getLocationById(locationId) {
  return LOCATIONS[locationId] || null;
}

/**
 * Mengambil daftar seluruh lokasi yang terdaftar di dalam dunia.
 * @returns {Array<Object>} Kumpulan data seluruh lokasi.
 */
export function getAllLocations() {
  return Object.values(LOCATIONS);
}
