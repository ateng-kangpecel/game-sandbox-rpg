/**
 * ============================================================================
 * GRAND SANDBOX TEXT RPG - KONFIGURASI GAME
 * ============================================================================
 * File ini menyimpan semua parameter konfigurasi dasar game seperti versi save,
 * penamaan default, durasi waktu aktivitas, dan pengaturan awal dunia.
 */

export const GAME_CONFIG = {
  // Versi skema save data saat ini (berguna untuk migrasi jika save format berubah di masa depan)
  SAVE_VERSION: 1,

  // Kunci penyimpanan pada browser LocalStorage
  STORAGE_KEY: 'grand_sandbox_rpg_save_v1',

  // Nama game resmi
  GAME_TITLE: 'Grand Sandbox Text RPG',

  // Nama lokasi awal ketika pemain memulai petualangan
  STARTING_LOCATION_ID: 'town_oakhaven',

  // Aturan waktu berbasis aktivitas (dalam satuan time unit)
  // 1 hari dibagi menjadi 4 periode waktu:
  // 0: Pagi (Morning), 1: Siang (Afternoon), 2: Sore (Evening), 3: Malam (Night)
  TIME_PERIODS: ['Pagi', 'Siang', 'Sore', 'Malam'],
  
  // Biaya penalti kekalahan (Defeat Penalty)
  // Filosofi PRD: "Dunia tidak berputar di sekitar pemain. Kekalahan memulangkan pemain ke tempat aman,
  // mengurangi sedikit emas, memajukan waktu, namun tidak menghancurkan inventaris/peralatan."
  DEFEAT_PENALTY: {
    GOLD_PERCENT_LOSS: 0.15, // Kehilangan 15% dari total emas saat ini
    MIN_GOLD_LOSS: 10,       // Minimum emas yang hilang (jika punya emas)
    TIME_UNITS_ADVANCE: 4,   // Waktu maju setara 1 hari penuh untuk pemulihan di klinik/penginapan
    RESPAWN_LOCATION_ID: 'town_oakhaven' // Lokasi aman tempat pemain bangun setelah pingsan
  },

  // Konfigurasi Biaya Istirahat di Penginapan (Inn)
  INN_REST_COST: 10, // Biaya emas untuk tidur memulihkan seluruh HP dan MP
  INN_TIME_UNITS: 2   // Durasi waktu tidur hingga periode waktu berikutnya
};
