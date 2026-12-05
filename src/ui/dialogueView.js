/**
 * ============================================================================
 * VIEW CONTROLLER: PERCAKAPAN NPC & TOKO DARK SOULS (DIALOGUE & SHOP VIEW)
 * ============================================================================
 * Menampilkan interaksi dialog bercabang dengan NPC dan sistem transaksi toko:
 * - Percakapan bersuara teks dengan gelembung dialog bergaris emas kuno.
 * - Pembelian barang dari katalog toko dengan tinjauan efek dan kisah lore.
 * - Penjualan hasil jarahan/panen pemain.
 */

import { getNpcById, getNpcItemStock } from '../data/npcs.js';
import { getItemById } from '../data/items.js';
import { calculateBuyPrice, calculateSellPrice } from '../logic/formulas.js';
import { gameAudio } from '../utils/audioSystem.js';

export class DialogueView {
  /**
   * Menggambar antarmuka percakapan dan toko NPC.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM panggung utama.
   * @param {string} npcId - ID unik NPC yang sedang diajak berinteraksi.
   * @param {string} currentNodeId - ID node dialog aktif.
   * @param {string} subView - Mode tampilan aktif ('dialogue', 'shop_buy', 'shop_sell').
   * @param {Object} state - Kondisi game { character, inventory, questManager }.
   * @param {Object} handlers - Kumpulan event handlers interaksi tombol.
   */
  static render(containerEl, npcId, currentNodeId, subView = 'dialogue', state, handlers) {
    if (!containerEl) return;

    const npc = getNpcById(npcId);
    if (!npc) {
      containerEl.innerHTML = `<div class="card"><p>NPC tidak ditemukan.</p></div>`;
      return;
    }

    const effStats = state.character.getEffectiveStats();
    const tradingBonus = effStats.tradingBonus || 0; // Bonus tawar-menawar dari Ras/Job/Latar Belakang/Trait

    // Header kartu profil NPC
    const npcHeaderHtml = `
      <div class="dialogue-speaker">
        <div class="character-avatar" style="border-color: var(--border-gold);">👤</div>
        <div>
          <h3>${npc.name}</h3>
          <p style="color: var(--text-gold); font-size: 0.85rem; font-family: var(--font-family-heading); letter-spacing: 0.5px;">
            ${npc.title}
          </p>
          <span class="badge badge-gold">${npc.role}</span>
        </div>
      </div>
    `;

    // MODE 1: PERCAKAPAN BERCABANG (BRANCHING DIALOGUE)
    if (subView === 'dialogue') {
      const node = npc.dialogueTree.nodes[currentNodeId] || npc.dialogueTree.nodes.greeting;

      const optionsHtml = node.options.map((opt, idx) => `
        <button class="dialogue-choice-btn dialogue-opt-btn" data-index="${idx}" data-next="${opt.nextNode || ''}" data-action="${opt.action || ''}">
          ❖ ${opt.text}
        </button>
      `).join('');

      containerEl.innerHTML = `
        <div class="card">
          ${npcHeaderHtml}
          <div class="dialogue-bubble">
            "${node.text}"
          </div>
          <div class="dialogue-options">
            ${optionsHtml}
            <button class="btn btn-secondary btn-sm close-dialogue-btn" style="margin-top: 0.5rem;">
              🚶 Tinggalkan Percakapan (Kembali ke Wilayah)
            </button>
          </div>
        </div>
      `;

      // Pasang event ke tombol opsi percakapan
      containerEl.querySelectorAll('.dialogue-opt-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          gameAudio.playButtonClick();
          const nextNode = e.currentTarget.getAttribute('data-next');
          const action = e.currentTarget.getAttribute('data-action');
          if (handlers.onSelectDialogueOption) {
            handlers.onSelectDialogueOption(npcId, nextNode, action);
          }
        });
      });

      // Pasang event tutup dialog
      const closeBtn = containerEl.querySelector('.close-dialogue-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          gameAudio.playButtonClick();
          if (handlers.onCloseDialogue) handlers.onCloseDialogue();
        });
      }
      return;
    }

    // MODE 2: TOKO PEMBELIAN (SHOP BUY)
    if (subView === 'shop_buy') {
      const itemsHtml = npc.shopInventory.map(slot => {
        const itemDef = getItemById(slot.itemId);
        if (!itemDef) return '';
        const finalPrice = calculateBuyPrice(slot.price, 0, tradingBonus);
        const canAfford = state.character.gold >= finalPrice;
        const stock = getNpcItemStock(state.npcShopStock, npc.id, slot.itemId);
        const isOutOfStock = stock <= 0;
        const canBuy = canAfford && !isOutOfStock;

        return `
          <div class="shop-item-card">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: start; gap: 0.5rem;">
                <span class="item-name">${itemDef.name}</span>
                <span class="badge ${canAfford ? 'badge-gold' : 'badge-danger'}">🪙 ${finalPrice} Emas</span>
              </div>
              <div style="font-size: 0.75rem; color: ${isOutOfStock ? '#f87171' : 'var(--text-muted)'}; margin-top: 0.2rem;">
                Stok: ${stock}
              </div>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.35rem; line-height: 1.4;">${itemDef.description}</p>
              ${itemDef.lore ? `<div class="item-lore-text">"${itemDef.lore}"</div>` : ''}
            </div>
            <button class="btn btn-sm ${canBuy ? 'btn-gold' : 'btn-secondary'} buy-item-btn" data-item-id="${itemDef.id}" data-price="${finalPrice}" ${!canBuy ? 'disabled' : ''} style="margin-top: 0.5rem;">
              ${isOutOfStock ? 'Stok Habis' : (canAfford ? 'Tebus Barang' : 'Emas Tidak Cukup')}
            </button>
          </div>
        `;
      }).join('');

      containerEl.innerHTML = `
        <div class="card">
          ${npcHeaderHtml}
          <!-- Tab Navigasi Toko -->
          <div class="shop-tabs">
            <button class="btn btn-sm btn-gold active">🛒 Beli dari Toko</button>
            <button class="btn btn-sm btn-secondary switch-shop-mode-btn" data-mode="shop_sell">💰 Jual ke Toko</button>
            <button class="btn btn-sm btn-secondary switch-shop-mode-btn" data-mode="dialogue" style="margin-left: auto;">💬 Kembali Bicara</button>
          </div>
          <div style="font-size: 0.85rem; color: var(--text-muted); font-family: var(--font-family-heading);">
            Pundi Koin Anda: <strong style="color: var(--color-gold);">🪙 ${state.character.gold} Emas</strong> (Bonus Dagang: ${tradingBonus >= 0 ? '+' : ''}${tradingBonus}%)
          </div>
          <div class="shop-items-grid">
            ${itemsHtml || '<p style="color: var(--text-muted); font-style: italic;">Toko tidak memiliki barang dagangan saat ini.</p>'}
          </div>
        </div>
      `;

      // Event listeners beli
      containerEl.querySelectorAll('.buy-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const itemId = e.currentTarget.getAttribute('data-item-id');
          const price = parseInt(e.currentTarget.getAttribute('data-price'), 10);
          if (handlers.onBuyItem) handlers.onBuyItem(itemId, price);
        });
      });

      // Event ganti mode tab
      containerEl.querySelectorAll('.switch-shop-mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          gameAudio.playButtonClick();
          const mode = e.currentTarget.getAttribute('data-mode');
          if (handlers.onSwitchShopMode) handlers.onSwitchShopMode(npcId, mode);
        });
      });
      return;
    }

    // MODE 3: TOKO PENJUALAN (SHOP SELL)
    if (subView === 'shop_sell') {
      const playerSlots = state.inventory.getAllSlots();
      const sellableSlots = playerSlots.filter(s => s.item.type !== 'quest');

      const itemsHtml = sellableSlots.length > 0 ? sellableSlots.map(slot => {
        const sellPrice = calculateSellPrice(slot.item.price, 0, tradingBonus);
        return `
          <div class="shop-item-card">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: start; gap: 0.5rem;">
                <span class="item-name">${slot.item.name}</span>
                <span class="badge badge-gold">🪙 +${sellPrice} Emas/buah</span>
              </div>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem;">Jumlah di tas: <strong>${slot.quantity}x</strong></p>
              ${slot.item.lore ? `<div class="item-lore-text">"${slot.item.lore}"</div>` : ''}
            </div>
            <button class="btn btn-sm btn-success sell-item-btn" data-item-id="${slot.itemId}" data-price="${sellPrice}" style="margin-top: 0.5rem;">
              Jual 1x (Terima +${sellPrice} Emas)
            </button>
          </div>
        `;
      }).join('') : '<p style="color: var(--text-muted); font-size: 0.85rem; font-style: italic;">Tidak ada barang yang dapat dilepas di dalam tas ransel Anda.</p>';

      containerEl.innerHTML = `
        <div class="card">
          ${npcHeaderHtml}
          <!-- Tab Navigasi Toko -->
          <div class="shop-tabs">
            <button class="btn btn-sm btn-secondary switch-shop-mode-btn" data-mode="shop_buy">🛒 Beli dari Toko</button>
            <button class="btn btn-sm btn-gold active">💰 Jual ke Toko</button>
            <button class="btn btn-sm btn-secondary switch-shop-mode-btn" data-mode="dialogue" style="margin-left: auto;">💬 Kembali Bicara</button>
          </div>
          <div style="font-size: 0.85rem; color: var(--text-muted); font-family: var(--font-family-heading);">
            Pundi Koin Anda: <strong style="color: var(--color-gold);">🪙 ${state.character.gold} Emas</strong>
          </div>
          <div class="shop-items-grid">
            ${itemsHtml}
          </div>
        </div>
      `;

      // Event listeners jual
      containerEl.querySelectorAll('.sell-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const itemId = e.currentTarget.getAttribute('data-item-id');
          const price = parseInt(e.currentTarget.getAttribute('data-price'), 10);
          if (handlers.onSellItem) handlers.onSellItem(itemId, price);
        });
      });

      // Event ganti mode tab
      containerEl.querySelectorAll('.switch-shop-mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          gameAudio.playButtonClick();
          const mode = e.currentTarget.getAttribute('data-mode');
          if (handlers.onSwitchShopMode) handlers.onSwitchShopMode(npcId, mode);
        });
      });
    }
  }
}
