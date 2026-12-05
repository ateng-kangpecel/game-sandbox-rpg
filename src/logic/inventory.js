/**
 * ============================================================================
 * MANAJEMEN INVENTARIS DAN BARANG (INVENTORY MANAGEMENT)
 * ============================================================================
 * Sesuai PRD Section 7:
 * - Mengelola tas barang bawaan pemain.
 * - Mendukung operasi penambahan barang (stacking item), pengurangan, dan konsumsi.
 * - Memfasilitasi pemasangan (equip) dan pelepasan (unequip) perlengkapan tubuh.
 */

import { getItemById } from '../data/items.js';

export class Inventory {
  /**
   * Konstruktor inisialisasi tas inventaris.
   * @param {Array<{itemId: string, quantity: number}>} [initialItems=[]] - Daftar item awal bawaan background.
   */
  constructor(initialItems = []) {
    // Array penyimpanan item dalam format { itemId: string, quantity: number }
    this.items = [];

    if (Array.isArray(initialItems)) {
      for (const item of initialItems) {
        this.addItem(item.itemId, item.quantity);
      }
    }
  }

  /**
   * Menambahkan item ke dalam tas inventaris.
   * Jika item sejenis sudah ada di dalam tas, jumlahnya akan ditumpuk (stacked).
   * 
   * @param {string} itemId - ID unik item yang akan ditambahkan.
   * @param {number} [quantity=1] - Jumlah item yang dimasukkan.
   * @returns {boolean} True jika item valid dan berhasil ditambahkan.
   */
  addItem(itemId, quantity = 1) {
    const itemDef = getItemById(itemId);
    if (!itemDef) {
      console.warn(`[Inventory] Gagal menambah item: ID "${itemId}" tidak ditemukan.`);
      return false;
    }

    const validQty = Math.max(1, Math.floor(quantity));
    const existingSlot = this.items.find(slot => slot.itemId === itemId);

    if (existingSlot) {
      existingSlot.quantity += validQty;
    } else {
      this.items.push({ itemId, quantity: validQty });
    }

    return true;
  }

  /**
   * Mengurangi sejumlah kuantitas item dari dalam tas.
   * Jika jumlah item habis menjadi 0 atau kurang, slot item akan dihapus dari tas.
   * 
   * @param {string} itemId - ID unik item yang akan dikurangi.
   * @param {number} [quantity=1] - Jumlah yang akan dibuang/digunakan.
   * @returns {boolean} True jika jumlah mencukupi dan berhasil dikurangi.
   */
  removeItem(itemId, quantity = 1) {
    const validQty = Math.max(1, Math.floor(quantity));
    const existingIndex = this.items.findIndex(slot => slot.itemId === itemId);

    if (existingIndex === -1) return false;

    if (this.items[existingIndex].quantity > validQty) {
      this.items[existingIndex].quantity -= validQty;
      return true;
    } else if (this.items[existingIndex].quantity === validQty) {
      this.items.splice(existingIndex, 1);
      return true;
    }

    return false; // Kuantitas di tas lebih sedikit dari yang diminta
  }

  /**
   * Menghitung berapa banyak jumlah item tertentu yang saat ini dimiliki di dalam tas.
   * 
   * @param {string} itemId - ID item yang dicari.
   * @returns {number} Jumlah total item di dalam tas.
   */
  getItemCount(itemId) {
    const slot = this.items.find(s => s.itemId === itemId);
    return slot ? slot.quantity : 0;
  }

  /**
   * Memeriksa apakah pemain memiliki setidaknya jumlah item yang ditentukan.
   * 
   * @param {string} itemId - ID item.
   * @param {number} [quantity=1] - Jumlah minimum yang dicek.
   * @returns {boolean} True jika jumlah mencukupi.
   */
  hasItem(itemId, quantity = 1) {
    return this.getItemCount(itemId) >= quantity;
  }

  /**
   * Menggunakan item konsumsi (consumable) pada karakter pemain.
   * 
   * @param {string} itemId - ID item yang akan dikonsumsi.
   * @param {import('./character.js').Character} character - Objek karakter yang mengonsumsi.
   * @returns {Object} Laporan efek konsumsi ({ success: boolean, message: string }).
   */
  useConsumable(itemId, character) {
    const itemDef = getItemById(itemId);
    if (!itemDef) {
      return { success: false, message: 'Item tidak dikenal.' };
    }

    if (itemDef.type !== 'consumable') {
      return { success: false, message: `${itemDef.name} bukan barang konsumsi yang bisa digunakan.` };
    }

    if (!this.hasItem(itemId, 1)) {
      return { success: false, message: `Anda tidak memiliki ${itemDef.name}.` };
    }

    // Terapkan efek konsumsi pada karakter
    let effectApplied = false;
    let message = '';

    if (itemDef.effect) {
      if (itemDef.effect.type === 'heal_hp') {
        const healed = character.healHp(itemDef.effect.value);
        effectApplied = true;
        message = `${character.name} mengonsumsi ${itemDef.name} dan memulihkan ${healed} poin HP.`;
      } else if (itemDef.effect.type === 'restore_mp') {
        const restored = character.restoreMp(itemDef.effect.value);
        effectApplied = true;
        message = `${character.name} meminum ${itemDef.name} dan memulihkan ${restored} poin MP.`;
      }
    }

    if (effectApplied) {
      this.removeItem(itemId, 1);
      return { success: true, message };
    }

    return { success: false, message: 'Item tidak memiliki efek yang dapat diterapkan saat ini.' };
  }

  /**
   * Memasang peralatan dari tas ke tubuh karakter.
   * Jika pada slot tersebut sudah ada barang yang terpasang, barang lama akan otomatis
   * dilepas dan dikembalikan ke dalam tas inventaris pemain.
   * 
   * @param {string} itemId - ID item perlengkapan.
   * @param {import('./character.js').Character} character - Objek karakter yang memasang.
   * @returns {Object} Laporan status pemasangan ({ success: boolean, message: string }).
   */
  equipItem(itemId, character) {
    const itemDef = getItemById(itemId);
    if (!itemDef) return { success: false, message: 'Item tidak ditemukan.' };

    const validSlots = ['weapon', 'armor', 'accessory'];
    if (!validSlots.includes(itemDef.type)) {
      return { success: false, message: `${itemDef.name} bukan perlengkapan tubuh.` };
    }

    if (!this.hasItem(itemId, 1)) {
      return { success: false, message: `Anda tidak memiliki ${itemDef.name} di dalam tas.` };
    }

    // Lepas barang dari tas terlebih dahulu
    this.removeItem(itemId, 1);

    // Pasang ke tubuh karakter dan ambil barang lama jika ada
    const unequippedItemId = character.equipItem(itemDef.type, itemId);

    // Kembalikan barang lama ke dalam tas jika ada
    if (unequippedItemId) {
      this.addItem(unequippedItemId, 1);
    }

    return {
      success: true,
      message: `Berhasil memasang ${itemDef.name}.`
    };
  }

  /**
   * Melepas perlengkapan dari tubuh karakter dan mengembalikannya ke dalam tas.
   * 
   * @param {'weapon'|'armor'|'accessory'} slotType - Jenis slot tubuh yang ingin dilepas.
   * @param {import('./character.js').Character} character - Objek karakter.
   * @returns {Object} Laporan status pelepasan ({ success: boolean, message: string }).
   */
  unequipItem(slotType, character) {
    let currentEquippedId = null;
    if (slotType === 'weapon') currentEquippedId = character.equipment.weaponId;
    if (slotType === 'armor') currentEquippedId = character.equipment.armorId;
    if (slotType === 'accessory') currentEquippedId = character.equipment.accessoryId;

    if (!currentEquippedId) {
      return { success: false, message: 'Slot ini sedang tidak memakai apapun.' };
    }

    const itemDef = getItemById(currentEquippedId);
    character.equipItem(slotType, null);
    this.addItem(currentEquippedId, 1);

    return {
      success: true,
      message: `Melepas ${itemDef ? itemDef.name : 'perlengkapan'} dan menyimpannya di tas.`
    };
  }

  /**
   * Mengambil daftar isi tas lengkap dengan objek definisi item untuk kebutuhan tampilan UI.
   * @returns {Array<{itemId: string, quantity: number, item: Object}>} Kumpulan slot item tas.
   */
  getAllSlots() {
    return this.items.map(slot => ({
      itemId: slot.itemId,
      quantity: slot.quantity,
      item: getItemById(slot.itemId)
    })).filter(slot => slot.item !== null);
  }

  /**
   * Serialisasi inventaris untuk disimpan ke LocalStorage.
   * @returns {Array<Object>} Daftar mentah item di tas.
   */
  toJSON() {
    return this.items.map(slot => ({
      itemId: slot.itemId,
      quantity: slot.quantity
    }));
  }

  /**
   * Memulihkan inventaris dari data tersimpan.
   * @param {Array<Object>} rawList - Data mentah inventaris.
   */
  fromJSON(rawList) {
    this.items = [];
    if (Array.isArray(rawList)) {
      for (const slot of rawList) {
        if (slot && typeof slot.itemId === 'string' && typeof slot.quantity === 'number') {
          this.addItem(slot.itemId, slot.quantity);
        }
      }
    }
  }
}
