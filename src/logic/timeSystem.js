/**
 * ============================================================================
 * SISTEM WAKTU BERBASIS AKTIVITAS (ACTIVITY-BASED TIME SYSTEM)
 * ============================================================================
 * Sesuai PRD Section 5.2:
 * "World time advances based on actions rather than real-time simulation.
 * Travel consumes time, hunting consumes time, rest consumes time."
 * 
 * Sistem membagi 1 hari kalender menjadi 4 periode waktu:
 * 0: Pagi (Morning)
 * 1: Siang (Afternoon)
 * 2: Sore (Evening)
 * 3: Malam (Night)
 */

import { GAME_CONFIG } from '../config.js';

export class TimeSystem {
  /**
   * Konstruktor inisialisasi status waktu permainan.
   * @param {number} [initialDay=1] - Nomor hari awal (default: Hari 1).
   * @param {number} [initialPeriodIndex=0] - Indeks periode hari (0: Pagi, 1: Siang, 2: Sore, 3: Malam).
   */
  constructor(initialDay = 1, initialPeriodIndex = 0) {
    this.day = Math.max(1, initialDay);
    this.periodIndex = Math.max(0, Math.min(GAME_CONFIG.TIME_PERIODS.length - 1, initialPeriodIndex));
  }

  /**
   * Memajukan waktu dunia sebanyak sejumlah unit waktu aktivitas.
   * Setiap 4 unit waktu akan mengakhiri satu hari dan berpindah ke hari berikutnya.
   * 
   * @param {number} [units=1] - Berapa unit waktu yang dihabiskan oleh aktivitas tersebut.
   * @returns {Object} Informasi perubahan waktu ({ daysAdvanced, newDay, newPeriodName }).
   */
  advanceTime(units = 1) {
    const validUnits = Math.max(1, Math.floor(units));
    const totalPeriodsPerDay = GAME_CONFIG.TIME_PERIODS.length;

    const previousDay = this.day;
    const totalPeriodsElapsed = this.periodIndex + validUnits;

    // Hitung berapa hari penuh yang terlewati
    const daysToAdd = Math.floor(totalPeriodsElapsed / totalPeriodsPerDay);
    this.day += daysToAdd;

    // Hitung sisa indeks periode di hari baru
    this.periodIndex = totalPeriodsElapsed % totalPeriodsPerDay;

    return {
      daysAdvanced: this.day - previousDay,
      newDay: this.day,
      newPeriodIndex: this.periodIndex,
      newPeriodName: this.getCurrentPeriodName()
    };
  }

  /**
   * Mengambil nama teks dari periode waktu saat ini (contoh: 'Pagi', 'Malam').
   * @returns {string} Nama periode waktu saat ini.
   */
  getCurrentPeriodName() {
    return GAME_CONFIG.TIME_PERIODS[this.periodIndex] || 'Pagi';
  }

  /**
   * Mengambil teks gabungan tanggal dan waktu yang siap ditampilkan di antarmuka (UI).
   * Contoh: "Hari 3 - Siang"
   * @returns {string} Teks ringkasan waktu saat ini.
   */
  getFormattedTime() {
    return `Hari ${this.day} - ${this.getCurrentPeriodName()}`;
  }

  /**
   * Mengecek apakah periode waktu saat ini sedang malam hari.
   * Berguna untuk aturan eksplorasi malam hari jika ada bahaya khusus.
   * @returns {boolean} True jika waktu saat ini adalah 'Malam'.
   */
  isNightTime() {
    return this.periodIndex === 3;
  }

  /**
   * Mengekspor data waktu ke bentuk objek mentah sederhana untuk disimpan (Save Data).
   * @returns {Object} Objek serialisasi waktu.
   */
  toJSON() {
    return {
      day: this.day,
      periodIndex: this.periodIndex
    };
  }

  /**
   * Memuat data waktu dari data tersimpan (Load Save).
   * @param {Object} rawData - Data waktu mentah dari LocalStorage.
   */
  fromJSON(rawData) {
    if (!rawData) return;
    this.day = typeof rawData.day === 'number' ? Math.max(1, rawData.day) : 1;
    this.periodIndex = typeof rawData.periodIndex === 'number' ? Math.max(0, Math.min(3, rawData.periodIndex)) : 0;
  }
}
