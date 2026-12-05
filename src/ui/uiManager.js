/**
 * ============================================================================
 * KOORDINATOR UTAMA TAMPILAN DARK SOULS (UI MANAGER)
 * ============================================================================
 * Mengorkestrasi pergantian view dan efek sinematik Dark Souls:
 * - Spanduk epik "YOU DIED", "VICTORY ACHIEVED", dan "BONFIRE LIT"
 * - Notifikasi toast dengan efek suara taktil
 * - Angka damage melayang (Floating Combat Numbers)
 * - Pembaruan status bar header (Waktu, Lokasi, Koin Emas)
 */

import { CharacterView } from './characterView.js';
import { ActivityView } from './activityView.js';
import { CombatView } from './combatView.js';
import { DialogueView } from './dialogueView.js';
import { InventoryView } from './inventoryView.js';
import { QuestView } from './questView.js';
import { CreationView } from './creationView.js';
import { ModalView } from './modalView.js';
import { getLocationById } from '../data/locations.js';
import { gameAudio } from '../utils/audioSystem.js';

export class UIManager {
  /**
   * Konstruktor inisialisasi manajer UI.
   * @param {Object} appElements - Referensi ke elemen DOM inti aplikasi.
   */
  constructor(appElements) {
    this.elements = appElements;
    this.currentView = 'location'; // 'location'|'combat'|'dialogue'|'inventory'|'quests'|'creation'
    this.activeNpcId = null;
    this.currentDialogueNodeId = 'greeting';
    this.dialogueSubView = 'dialogue'; // 'dialogue'|'shop_buy'|'shop_sell'
    this.inventoryFilter = 'all';
  }

  /**
   * Menampilkan spanduk sinematik layar penuh khas Dark Souls:
   * - 'you-died': Lonceng kematian + "YOU DIED" font merah darah pekat
   * - 'victory': Akord kemenangan + "VICTORY ACHIEVED" font emas menyala
   * - 'bonfire': Nada hangat + "BONFIRE LIT" api unggun menyala
   * 
   * @param {Object} options - { title, subtitle, type: 'you-died'|'victory'|'bonfire', onDismiss }
   */
  showSoulsBanner({ title, subtitle, type = 'victory', onDismiss = null }) {
    // Mainkan efek suara sesuai spanduk
    if (type === 'you-died') {
      gameAudio.playYouDied();
    } else if (type === 'victory') {
      gameAudio.playVictory();
    } else if (type === 'bonfire') {
      gameAudio.playBonfireRest();
    }

    const bannerOverlay = document.createElement('div');
    bannerOverlay.className = 'souls-banner-backdrop';

    bannerOverlay.innerHTML = `
      <div class="souls-banner-title ${type}">
        ${title}
      </div>
      <div class="souls-banner-subtitle">
        ${subtitle || ''}
      </div>
      <button class="btn btn-gold btn-sm" id="btn-dismiss-souls-banner" style="letter-spacing: 2px;">
        ✦ Lanjutkan Perjalanan (Klik Layar) ✦
      </button>
    `;

    document.body.appendChild(bannerOverlay);

    const dismiss = () => {
      bannerOverlay.style.opacity = '0';
      bannerOverlay.style.transition = 'opacity 0.5s ease';
      setTimeout(() => {
        bannerOverlay.remove();
        if (onDismiss) onDismiss();
      }, 500);
    };

    bannerOverlay.addEventListener('click', dismiss);
  }

  /**
   * Menampilkan angka damage atau penyembuhan melayang di atas arena tempur.
   * 
   * @param {string|number} text - Angka atau teks (contoh: "-14", "+35", "BLOCKED").
   * @param {'damage'|'heal'|'block'} type - Jenis status.
   * @param {HTMLElement} parentElement - Elemen tempat angka melayang dimunculkan.
   */
  showFloatingCombatNumber(text, type = 'damage', parentElement = null) {
    const parent = parentElement || this.elements.mainStage;
    if (!parent) return;

    const floatEl = document.createElement('div');
    floatEl.className = `floating-combat-number ${type}`;
    floatEl.textContent = text;

    // Posisi acak sedikit di tengah panggung
    const randomOffset = (Math.random() - 0.5) * 60;
    floatEl.style.left = `calc(50% + ${randomOffset}px)`;
    floatEl.style.top = '40%';

    parent.appendChild(floatEl);

    setTimeout(() => {
      floatEl.remove();
    }, 1200);
  }

  /**
   * Menampilkan pesan notifikasi mengapung (Toast).
   * 
   * @param {string} message - Teks notifikasi.
   * @param {'info'|'success'|'danger'|'gold'} [type='info'] - Gaya warna notifikasi.
   * @param {number} [durationMs=3200] - Durasi tampil.
   */
  showToast(message, type = 'info', durationMs = 3200) {
    const container = this.elements.toastContainer;
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'ℹ️';
    if (type === 'success') icon = '⚔️';
    if (type === 'danger') icon = '💀';
    if (type === 'gold') icon = '🪙';

    toast.innerHTML = `<span style="font-size: 1.1rem;">${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, durationMs);
  }

  /**
   * Memperbarui informasi di bilah header atas (Waktu, Lokasi, Emas).
   * 
   * @param {Object} state - Kondisi game { character, timeSystem }.
   */
  updateHeader(state) {
    if (!state.character || !state.timeSystem) return;

    if (this.elements.headerTime) {
      this.elements.headerTime.textContent = state.timeSystem.getFormattedTime();
    }

    if (this.elements.headerLocation) {
      const loc = getLocationById(state.character.currentLocationId);
      this.elements.headerLocation.textContent = loc ? loc.name : 'Dunia Luas';
    }

    if (this.elements.headerGold) {
      this.elements.headerGold.textContent = `${state.character.gold} Emas (Souls)`;
    }
  }

  /**
   * Memastikan tab panggung utama aktif pada tampilan ponsel (Mobile) agar panel status
   * karakter tidak menutupi layar aksi saat berpindah halaman atau membuat karakter.
   */
  activateMobileStageTab() {
    const tabStage = document.getElementById('tab-btn-stage');
    const tabChar = document.getElementById('tab-btn-character');
    if (tabStage && tabChar) {
      tabStage.classList.add('active');
      tabChar.classList.remove('active');
    }
    if (this.elements.mainStage) this.elements.mainStage.classList.remove('hidden-mobile');
    if (this.elements.sidebar) this.elements.sidebar.classList.add('hidden-mobile');
  }

  /**
   * Mengatur tampilan layar aktif dan memicu re-render serta menggulir layar ke atas.
   * 
   * @param {string} viewName - Nama view yang ingin dibuka.
   * @param {Object} state - Kondisi game lengkap.
   * @param {Object} handlers - Kumpulan event callbacks.
   */
  setView(viewName, state, handlers) {
    this.currentView = viewName;
    if (viewName !== 'creation') {
      this.activateMobileStageTab();
    }
    this.render(state, handlers);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Menggambar ulang seluruh elemen antarmuka sesuai kondisi state saat ini.
   * 
   * @param {Object} state - Kondisi game lengkap.
   * @param {Object} handlers - Kumpulan event callbacks.
   */
  render(state, handlers) {
    // Jika dalam mode pembuatan karakter awal
    if (this.currentView === 'creation' || !state.character) {
      if (this.elements.sidebar) this.elements.sidebar.style.display = 'none';
      if (this.elements.mobileTabs) this.elements.mobileTabs.style.display = 'none';
      if (this.elements.mainStage) {
        this.elements.mainStage.classList.remove('hidden-mobile');
        this.elements.mainStage.style.gridColumn = '1 / -1';
        CreationView.render(this.elements.mainStage, handlers);
      }
      return;
    }

    // Kembalikan kontrol tampilan ke aturan CSS responsif (desktop vs mobile)
    if (this.elements.sidebar) this.elements.sidebar.style.display = '';
    if (this.elements.mobileTabs) this.elements.mobileTabs.style.display = '';
    if (this.elements.mainStage) this.elements.mainStage.style.gridColumn = '';

    // Perbarui header dan bilah status karakter di sidebar
    this.updateHeader(state);
    if (this.elements.sidebar) {
      CharacterView.render(this.elements.sidebar, state.character);
    }

    // Render panggung utama berdasarkan view yang sedang aktif
    const stage = this.elements.mainStage;
    if (!stage) return;

    if (this.currentView === 'combat' && state.activeCombat) {
      CombatView.render(stage, state.activeCombat, handlers);
    } else if (this.currentView === 'dialogue' && this.activeNpcId) {
      DialogueView.render(stage, this.activeNpcId, this.currentDialogueNodeId, this.dialogueSubView, state, handlers);
    } else if (this.currentView === 'inventory') {
      InventoryView.render(stage, state, this.inventoryFilter, handlers);
    } else if (this.currentView === 'quests') {
      QuestView.render(stage, state, handlers);
    } else {
      // Default: Tampilan Lokasi & Aktivitas
      this.currentView = 'location';
      ActivityView.render(stage, state, handlers);
    }
  }
}
