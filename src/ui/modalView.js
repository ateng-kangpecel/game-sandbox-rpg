/**
 * ============================================================================
 * VIEW CONTROLLER: DIALOG MODAL & POPUP (MODAL VIEW)
 * ============================================================================
 * Mengelola tampilan modal interaktif di atas layar:
 * - Dialog Konfirmasi Mulai Game Baru / Hapus Data Save.
 * - Dialog Ekspor & Impor Save Data JSON.
 * - Dialog Pemilihan Jurus (Skill) atau Pemilihan Ramuan (Item) saat bertarung.
 */

import { getItemById } from '../data/items.js';

export class ModalView {
  /**
   * Menampilkan modal kustom di layar.
   * 
   * @param {Object} options - Opsi modal:
   *   - title: Judul modal
   *   - bodyHtml: Konten HTML di dalam modal
   *   - confirmText: Teks tombol konfirmasi (opsional)
   *   - confirmClass: Kelas warna tombol konfirmasi (default: 'btn-primary')
   *   - onConfirm: Callback saat tombol konfirmasi diklik
   *   - cancelText: Teks tombol batal/tutup
   *   - onCancel: Callback saat dibatalkan
   */
  static show({ title, bodyHtml, confirmText = 'Konfirmasi', confirmClass = 'btn-primary', onConfirm = null, cancelText = 'Batal', onCancel = null }) {
    const modalBackdrop = document.getElementById('app-modal');
    if (!modalBackdrop) return;

    const modalBox = modalBackdrop.querySelector('.modal-box');
    if (!modalBox) return;

    modalBox.innerHTML = `
      <div class="modal-header">
        <h3 style="font-size: 1.15rem; color: var(--text-gold);">${title}</h3>
        <button class="btn btn-sm modal-close-x" style="font-size: 1.2rem; color: var(--text-muted);">&times;</button>
      </div>
      <div class="modal-body">
        ${bodyHtml}
      </div>
      <div class="modal-actions">
        ${cancelText ? `<button class="btn btn-secondary modal-cancel-btn">${cancelText}</button>` : ''}
        ${onConfirm ? `<button class="btn ${confirmClass} modal-confirm-btn">${confirmText}</button>` : ''}
      </div>
    `;

    modalBackdrop.classList.remove('hidden');

    const closeModal = () => {
      modalBackdrop.classList.add('hidden');
      modalBox.innerHTML = '';
      if (onCancel) onCancel();
    };

    // Tombol close X
    const closeX = modalBox.querySelector('.modal-close-x');
    if (closeX) closeX.addEventListener('click', closeModal);

    // Tombol cancel
    const cancelBtn = modalBox.querySelector('.modal-cancel-btn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    // Tombol confirm
    const confirmBtn = modalBox.querySelector('.modal-confirm-btn');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        modalBackdrop.classList.add('hidden');
        if (onConfirm) onConfirm();
      });
    }

    // Klik di luar kotak modal untuk menutup
    modalBackdrop.onclick = (e) => {
      if (e.target === modalBackdrop) closeModal();
    };
  }

  /**
   * Menutup modal yang sedang terbuka secara paksa.
   */
  static hide() {
    const modalBackdrop = document.getElementById('app-modal');
    if (modalBackdrop) {
      modalBackdrop.classList.add('hidden');
    }
  }

  /**
   * Menyusun template HTML untuk dialog opsi sistem & ekspor/impor save.
   * Elemen textarea dirender kosong agar pengisian dilakukan aman melalui properti DOM `.value`.
   *
   * @returns {string} HTML body modal opsi.
   */
  static buildOptionsModalHTML() {
    return `
      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        <div>
          <h4 style="color: var(--text-gold); margin-bottom: 0.35rem; font-family: var(--font-family-heading);">💾 Cadangan Prasasti Jiwa (Export / Import)</h4>
          <p style="font-size: 0.825rem; color: var(--text-secondary); margin-bottom: 0.5rem; line-height: 1.4;">
            Salin teks mantra JSON di bawah untuk mencadangkan progres karakter Anda, atau tempelkan teks lama untuk memulihkan:
          </p>
          <textarea id="save-data-textarea" rows="4" style="width: 100%; font-size: 0.75rem; font-family: monospace;"></textarea>
          <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
            <button class="btn btn-sm btn-secondary" id="btn-copy-save">Salin Teks Save</button>
            <button class="btn btn-sm btn-gold" id="btn-import-save">Impor Teks Save</button>
          </div>
        </div>

        <div style="border-top: 1px solid #1f2532; padding-top: 1rem;">
          <h4 style="color: var(--color-danger); margin-bottom: 0.35rem; font-family: var(--font-family-heading);">⚠️ Memulai Reinkarnasi Baru</h4>
          <p style="font-size: 0.825rem; color: var(--text-secondary); margin-bottom: 0.6rem; line-height: 1.4;">
            Membuat karakter baru akan menghapus progres jiwa yang saat ini tersimpan.
          </p>
          <button class="btn btn-sm btn-danger" id="btn-reset-new-game">
            Buat Karakter Baru (New Game)
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Menyusun template HTML ringkasan hasil aktivitas explore, gather, atau hunt.
   *
   * @param {Object} result - Hasil standar Fase 2 `{ outcomeType, title, narrative, rewards }`.
   * @returns {string} HTML body modal ringkasan hasil aktivitas.
   */
  static buildExplorationResultHTML(result) {
    const rewards = result?.rewards || {};
    const rewardLines = [];

    if (Array.isArray(rewards.items) && rewards.items.length > 0) {
      for (const entry of rewards.items) {
        const itemDef = getItemById(entry.itemId);
        const itemName = itemDef ? itemDef.name : entry.itemId;
        rewardLines.push(`<strong style="color: var(--text-gold);">+${entry.quantity}x ${itemName}</strong>`);
      }
    }

    if (rewards.gold > 0) {
      rewardLines.push(`<strong style="color: var(--text-gold);">+${rewards.gold} Koin Emas</strong>`);
    }

    if (rewards.exp > 0) {
      rewardLines.push(`<strong style="color: #93c5fd;">+${rewards.exp} EXP Jiwa</strong>`);
    }

    if (rewards.skillExp && rewards.skillExp.amount > 0) {
      const levelUpNotice = rewards.skillExp.leveledUp
        ? ` (Naik ke Level ${rewards.skillExp.newLevel}!)`
        : '';
      rewardLines.push(`<strong style="color: #4ade80;">+${rewards.skillExp.amount} EXP Kemahiran ${rewards.skillExp.skill}${levelUpNotice}</strong>`);
    }

    const rewardsSection = rewardLines.length > 0
      ? `<div style="background-color: var(--bg-card-subtle); padding: 0.85rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-top: 0.75rem; line-height: 1.6;">
          ${rewardLines.join('<br>')}
        </div>`
      : '';

    return `
      <p style="line-height: 1.7; font-family: var(--font-family-lore); font-style: italic;">"${result?.narrative || ''}"</p>
      ${rewardsSection}
    `;
  }
}
