/**
 * ============================================================================
 * VIEW CONTROLLER: INVENTARIS & LORE PERLENGKAPAN (INVENTORY VIEW)
 * ============================================================================
 * Menampilkan manajemen tas ransel dan peralatan tempur dengan nuansa Dark Souls:
 * - Bingkai slot gotik untuk Senjata (Weapon), Zirah (Armor), dan Aksesori (Accessory).
 * - Tampilan deskripsi barang dilengkapi cerita latar belakang puitis (*Item Lore*).
 * - Tombol aksi taktil dengan efek suara benturan peralatan.
 */

import { getItemById } from '../data/items.js';
import { gameAudio } from '../utils/audioSystem.js';

export class InventoryView {
  /**
   * Menggambar antarmuka inventaris dan perlengkapan.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM panggung utama.
   * @param {Object} state - Kondisi game { character, inventory }.
   * @param {string} filterType - Kategori filter aktif ('all', 'equipment', 'consumable', 'material').
   * @param {Object} handlers - Kumpulan event handlers interaksi tombol.
   */
  static render(containerEl, state, filterType = 'all', handlers) {
    if (!containerEl) return;

    const char = state.character;
    const inv = state.inventory;

    // Ambil data barang yang sedang terpasang di tubuh
    const weapon = char.equipment.weaponId ? getItemById(char.equipment.weaponId) : null;
    const armor = char.equipment.armorId ? getItemById(char.equipment.armorId) : null;
    const accessory = char.equipment.accessoryId ? getItemById(char.equipment.accessoryId) : null;

    // Helper untuk merender card slot peralatan tubuh bergaya Souls
    const renderSlotCard = (slotLabel, slotKey, item) => `
      <div class="equipment-slot-card ${item ? 'equipped' : ''}">
        <span style="font-family: var(--font-family-heading); font-size: 0.725rem; color: var(--text-gold); font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">
          ❖ ${slotLabel}
        </span>
        ${item ? `
          <div style="font-family: var(--font-family-heading); font-weight: 700; font-size: 0.95rem; color: var(--text-gold-bright); letter-spacing: 0.5px;">
            ${item.name}
          </div>
          <div style="font-size: 0.8rem; color: #38bdf8;">
            ${item.stats.attack ? `⚔️ ATK +${item.stats.attack} ` : ''}
            ${item.stats.defense ? `🛡️ DEF +${item.stats.defense} ` : ''}
            ${item.stats.agility ? `💨 AGI +${item.stats.agility} ` : ''}
            ${item.stats.intelligence ? `🔮 INT +${item.stats.intelligence} ` : ''}
            ${item.stats.maxHp ? `❤️ HP +${item.stats.maxHp} ` : ''}
            ${item.stats.maxMp ? `🔷 MP +${item.stats.maxMp} ` : ''}
          </div>
          ${item.lore ? `<div class="item-lore-text">"${item.lore}"</div>` : ''}
          <button class="btn btn-secondary btn-sm unequip-btn" data-slot="${slotKey}" style="margin-top: 0.5rem;">
            Lepas Perlengkapan
          </button>
        ` : `
          <div style="color: var(--text-muted); font-size: 0.825rem; font-style: italic; font-family: var(--font-family-lore);">
            (Kosong - Tidak Terpasang)
          </div>
        `}
      </div>
    `;

    // Ambil seluruh slot barang di dalam tas
    const allSlots = inv.getAllSlots();

    // Saring berdasarkan kategori aktif
    const filteredSlots = allSlots.filter(s => {
      if (filterType === 'all') return true;
      if (filterType === 'equipment') return ['weapon', 'armor', 'accessory'].includes(s.item.type);
      return s.item.type === filterType;
    });

    const itemsGridHtml = filteredSlots.length > 0 ? filteredSlots.map(s => {
      const isEquippable = ['weapon', 'armor', 'accessory'].includes(s.item.type);
      const isConsumable = s.item.type === 'consumable';

      let statSummary = '';
      if (s.item.stats) {
        if (s.item.stats.attack) statSummary += `⚔️ ATK +${s.item.stats.attack} `;
        if (s.item.stats.defense) statSummary += `🛡️ DEF +${s.item.stats.defense} `;
        if (s.item.stats.agility) statSummary += `💨 AGI +${s.item.stats.agility} `;
        if (s.item.stats.intelligence) statSummary += `🔮 INT +${s.item.stats.intelligence} `;
        if (s.item.stats.maxHp) statSummary += `❤️ HP +${s.item.stats.maxHp} `;
        if (s.item.stats.maxMp) statSummary += `🔷 MP +${s.item.stats.maxMp} `;
        if (s.item.stats.critRate) statSummary += `⚡ Crit +${s.item.stats.critRate}% `;
        if (s.item.stats.dodgeRate) statSummary += `🌀 Dodge +${s.item.stats.dodgeRate}% `;
        if (s.item.stats.damageReduction) statSummary += `🧱 Reduksi +${s.item.stats.damageReduction}% `;
        if (s.item.stats.tradingBonus) statSummary += `⚖️ Dagang +${s.item.stats.tradingBonus}% `;
      } else if (s.item.effect) {
        if (s.item.effect.type === 'heal_hp') statSummary = `❤️ Pulihkan +${s.item.effect.value} HP`;
        if (s.item.effect.type === 'restore_mp') statSummary = `🔷 Pulihkan +${s.item.effect.value} MP`;
      }

      return `
        <div class="item-card">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
              <span class="item-name">${s.item.name}</span>
              <span class="badge badge-gold">x${s.quantity}</span>
            </div>
            <div style="font-size: 0.725rem; color: var(--text-muted); text-transform: uppercase; margin-top: 0.2rem; letter-spacing: 1px;">
              [${s.item.type}]
            </div>
            <p style="font-size: 0.825rem; color: var(--text-secondary); margin: 0.45rem 0; line-height: 1.4;">${s.item.description}</p>
            ${statSummary ? `<div style="font-size: 0.8rem; color: #38bdf8; font-weight: 600;">${statSummary}</div>` : ''}
            ${s.item.lore ? `<div class="item-lore-text">"${s.item.lore}"</div>` : ''}
          </div>
          <div style="margin-top: 0.65rem; display: flex; gap: 0.4rem;">
            ${isConsumable ? `
              <button class="btn btn-primary btn-sm use-item-btn" data-item-id="${s.itemId}" style="flex: 1;">
                Konsumsi (Pakai)
              </button>
            ` : ''}
            ${isEquippable ? `
              <button class="btn btn-gold btn-sm equip-item-btn" data-item-id="${s.itemId}" style="flex: 1;">
                Pasang ke Tubuh
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('') : `<p style="color: var(--text-muted); font-size: 0.85rem; padding: 1.25rem; font-style: italic;">Tidak ada barang yang sesuai di dalam tas.</p>`;

    containerEl.innerHTML = `
      <!-- Panel Perlengkapan Tubuh Terpasang -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">⚔️ Perlengkapan yang Terpasang di Raga</span>
        </div>
        <div class="equipment-slots-row">
          ${renderSlotCard('Senjata (Weapon)', 'weapon', weapon)}
          ${renderSlotCard('Zirah (Armor)', 'armor', armor)}
          ${renderSlotCard('Aksesori (Accessory)', 'accessory', accessory)}
        </div>
      </div>

      <!-- Panel Tas Ransel Pemain -->
      <div class="card">
        <div class="card-header" style="flex-wrap: wrap; gap: 0.6rem;">
          <span class="card-title">🎒 Perbekalan di Tas Ransel (${allSlots.length} Macam Barang)</span>
          <!-- Tombol Filter Kategori -->
          <div style="display: flex; gap: 0.35rem;">
            <button class="btn btn-sm ${filterType === 'all' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="all">Semua</button>
            <button class="btn btn-sm ${filterType === 'equipment' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="equipment">Peralatan</button>
            <button class="btn btn-sm ${filterType === 'consumable' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="consumable">Konsumsi</button>
            <button class="btn btn-sm ${filterType === 'material' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="material">Material</button>
          </div>
        </div>
        <div class="inventory-grid">
          ${itemsGridHtml}
        </div>
      </div>
    `;

    // Pasang listeners unequip
    containerEl.querySelectorAll('.unequip-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playBlock();
        const slot = e.currentTarget.getAttribute('data-slot');
        if (handlers.onUnequip) handlers.onUnequip(slot);
      });
    });

    // Pasang listeners equip
    containerEl.querySelectorAll('.equip-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playBlock();
        const itemId = e.currentTarget.getAttribute('data-item-id');
        if (handlers.onEquip) handlers.onEquip(itemId);
      });
    });

    // Pasang listeners use consumable
    containerEl.querySelectorAll('.use-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playButtonClick();
        const itemId = e.currentTarget.getAttribute('data-item-id');
        if (handlers.onUseConsumable) handlers.onUseConsumable(itemId);
      });
    });

    // Pasang listeners filter kategori
    containerEl.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playButtonClick();
        const filter = e.currentTarget.getAttribute('data-filter');
        if (handlers.onFilterChange) handlers.onFilterChange(filter);
      });
    });
  }
}
