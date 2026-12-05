/**
 * ============================================================================
 * SISTEM PENYIMPANAN DAN PEMUATAN DATA LOKAL (SAVE SYSTEM)
 * ============================================================================
 * Sesuai PRD Section 11 & Engineering Principles:
 * - Single-player, browser LocalStorage.
 * - Menyertakan skema dan nomor versi (SAVE_VERSION) untuk kompatibilitas masa depan.
 * - Memvalidasi data yang dimuat, menangani kesalahan data korup dengan aman.
 * - Menyediakan fungsi ekspor dan impor file JSON untuk backup pemain.
 */

import { GAME_CONFIG } from '../config.js';
import { normalizeNpcShopStock } from '../data/npcs.js';

export class SaveSystem {
  /**
   * Menyimpan kondisi permainan saat ini ke dalam LocalStorage browser.
   * 
   * @param {Object} fullGameState - Objek gabungan { character, inventory, timeSystem, questManager, npcShopStock }.
   * @returns {boolean} True jika penyimpanan berhasil tanpa galat.
   */
  static saveGame(fullGameState) {
    try {
      const payload = {
        version: GAME_CONFIG.SAVE_VERSION,
        timestamp: new Date().toISOString(),
        character: fullGameState.character.toJSON(),
        inventory: fullGameState.inventory.toJSON(),
        timeSystem: fullGameState.timeSystem.toJSON(),
        questManager: fullGameState.questManager.toJSON(),
        npcShopStock: normalizeNpcShopStock(fullGameState.npcShopStock)
      };

      const serialized = JSON.stringify(payload);
      localStorage.setItem(GAME_CONFIG.STORAGE_KEY, serialized);
      return true;
    } catch (err) {
      console.error('[SaveSystem] Gagal menyimpan data game ke LocalStorage:', err);
      return false;
    }
  }

  /**
   * Memeriksa apakah ada file save tersimpan yang valid di LocalStorage.
   * @returns {boolean} True jika ada save data.
   */
  static hasSaveGame() {
    try {
      const data = localStorage.getItem(GAME_CONFIG.STORAGE_KEY);
      return data !== null && data.length > 10;
    } catch (err) {
      return false;
    }
  }

  /**
   * Membaca dan memvalidasi save data dari LocalStorage.
   * Mengembalikan objek mentah jika data valid, atau null jika tidak ada/korup.
   * 
   * @returns {Object|null} Payload data tersimpan atau null jika gagal.
   */
  static loadGame() {
    try {
      const rawString = localStorage.getItem(GAME_CONFIG.STORAGE_KEY);
      if (!rawString) return null;

      const parsed = JSON.parse(rawString);

      // Validasi struktur mendasar
      if (!parsed || typeof parsed !== 'object') {
        console.warn('[SaveSystem] Format save data tidak berupa objek JSON yang valid.');
        return null;
      }

      if (!parsed.character || !parsed.inventory) {
        console.warn('[SaveSystem] File save tidak memiliki komponen karakter atau inventaris dasar.');
        return null;
      }

      // Normalisasi stok toko NPC agar kompatibel dengan save lama
      parsed.npcShopStock = normalizeNpcShopStock(parsed.npcShopStock);

      return parsed;
    } catch (err) {
      console.error('[SaveSystem] Terjadi kesalahan saat memparsing save data:', err);
      return null;
    }
  }

  /**
   * Menghapus file save data permainan dari LocalStorage (Reset Game).
   * @returns {boolean} True jika berhasil dihapus.
   */
  static deleteSaveGame() {
    try {
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEY);
      return true;
    } catch (err) {
      console.error('[SaveSystem] Gagal menghapus save data:', err);
      return false;
    }
  }

  /**
   * Mengekspor save data aktif menjadi string JSON (dapat di-copy oleh pemain untuk backup).
   * @returns {string|null} String JSON save game.
   */
  static exportSaveString() {
    try {
      return localStorage.getItem(GAME_CONFIG.STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  /**
   * Mengimpor save data dari string JSON yang di-paste oleh pemain.
   * 
   * @param {string} jsonString - Teks JSON save game yang dimasukkan pemain.
   * @returns {boolean} True jika string valid dan berhasil disimpan ke LocalStorage.
   */
  static importSaveString(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.character && parsed.inventory) {
        localStorage.setItem(GAME_CONFIG.STORAGE_KEY, JSON.stringify(parsed));
        return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  }
}
