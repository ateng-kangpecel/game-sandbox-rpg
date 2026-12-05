/**
 * ============================================================================
 * VIEW CONTROLLER: ARENA PERTEMPURAN DARK SOULS (COMBAT VIEW)
 * ============================================================================
 * Menghadirkan arena duel sinematik dengan nuansa Dark Souls:
 * - Bar HP Boss megah di atas layar saat menghadapi monster tangguh (Crypt Warden).
 * - Efek getar layar (Screen Shake) dan angka damage melayang saat serangan mendarat.
 * - Indikator kuda-kuda bertahan (Parry/Block stance) dengan aura perisai.
 * - Log pertarungan bernuansa tebasan pedang dan kutukan kuno.
 */

import { gameAudio } from '../utils/audioSystem.js';

export class CombatView {
  /**
   * Menggambar antarmuka arena pertempuran bergaya Dark Souls.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM panggung utama.
   * @param {import('../logic/combat.js').CombatSession} combatSession - Sesi pertarungan aktif.
   * @param {Object} handlers - Kumpulan fungsi callback untuk aksi pertarungan.
   */
  static render(containerEl, combatSession, handlers) {
    if (!containerEl || !combatSession) return;

    const status = combatSession.getStatus();

    // Hitung persentase HP dan MP pemain
    const playerHpPercent = Math.max(0, Math.min(100, Math.round((status.player.currentHp / status.player.maxHp) * 100)));
    const playerMpPercent = Math.max(0, Math.min(100, Math.round((status.player.currentMp / status.player.maxMp) * 100)));

    // Hitung persentase HP musuh
    const enemyHpPercent = Math.max(0, Math.min(100, Math.round((status.enemy.currentHp / status.enemy.maxHp) * 100)));

    // Cek apakah musuh adalah Boss berdasarkan flag isBoss dari CombatSession
    const isBoss = Boolean(status.enemy.isBoss);

    // Susun elemen daftar log pertempuran
    const logItemsHtml = status.log.map(item => `
      <div class="log-entry ${item.type}">
        <span style="opacity: 0.6; font-size: 0.725rem; font-family: var(--font-family-heading);">[${item.timestamp}]</span> ${item.message}
      </div>
    `).join('');

    // Rangkai tombol aksi berdasarkan kondisi sesi pertarungan
    let actionControlsHtml = '';

    if (status.state === 'player_turn') {
      actionControlsHtml = `
        <button class="btn btn-primary combat-action-btn" data-action="attack" title="Serang musuh dengan senjata utama">
          ⚔️ Serang (Attack)
        </button>
        <button class="btn btn-gold combat-action-btn" data-action="open_skills" title="Lancarkan jurus atau sihir tempur">
          ✨ Jurus (Skill)
        </button>
        <button class="btn btn-secondary combat-action-btn" data-action="open_items" title="Gunakan ramuan dari tas">
          🧪 Pakai Item
        </button>
        <button class="btn btn-secondary combat-action-btn" data-action="defend" title="Ambil kuda-kuda bertahan untuk mereduksi 50% damage">
          🛡️ Bertahan (Defend)
        </button>
        <button class="btn btn-secondary combat-action-btn" data-action="flee" title="Mencoba meloloskan diri dari duel">
          🏃 Kabur (Flee)
        </button>
      `;
    } else if (status.state === 'enemy_turn') {
      actionControlsHtml = `
        <div style="grid-column: 1 / -1; text-align: center; color: var(--text-gold); font-family: var(--font-family-heading); font-size: 0.95rem; letter-spacing: 2px;">
          ⚔️ MUSUH SEDANG MEMBALAS SERANGAN...
        </div>
      `;
    } else if (status.state === 'victory') {
      actionControlsHtml = `
        <div style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 0.75rem; align-items: center;">
          <button class="btn btn-gold btn-block combat-finish-btn" data-result="victory" style="padding: 0.9rem; font-size: 1rem;">
            ✦ AMBIL RAMPASAN & KEMBALI JELAJAH ✦
          </button>
        </div>
      `;
    } else if (status.state === 'defeat') {
      actionControlsHtml = `
        <div style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 0.75rem; align-items: center;">
          <button class="btn btn-danger btn-block combat-finish-btn" data-result="defeat" style="padding: 0.9rem; font-size: 1rem;">
            💀 BANGKIT KEMBALI DI OAKHAVEN 💀
          </button>
        </div>
      `;
    } else if (status.state === 'fled') {
      actionControlsHtml = `
        <div style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 0.75rem; align-items: center;">
          <button class="btn btn-primary btn-block combat-finish-btn" data-result="fled" style="padding: 0.9rem;">
            🏃 KEMBALI KE JALUR WILAYAH
          </button>
        </div>
      `;
    }

    containerEl.innerHTML = `
      <div class="combat-arena" id="combat-arena-container">
        <!-- Bilah HP Boss Megah (Jika Bertarung dengan Boss Makam) -->
        ${isBoss ? `
          <div class="boss-health-bar-container">
            <div class="boss-title-row">
              <h3>💀 ${status.enemy.name}</h3>
              <span class="badge badge-danger">BOSS • LVL ${status.enemy.level}</span>
            </div>
            <div class="progress-track" style="height: 16px;">
              <div class="progress-fill hp" style="width: ${enemyHpPercent}%;"></div>
            </div>
          </div>
        ` : ''}

        <!-- Baris Duel Petarung -->
        <div class="combatants-row">
          <!-- Petarung 1: Karakter Pemain (The Ashen Vessel) -->
          <div class="combatant-card ${status.isPlayerTurn ? 'active-turn' : ''}">
            <div class="combatant-header">
              <span style="font-family: var(--font-family-heading); font-weight: 700; color: #93c5fd; letter-spacing: 1px;">
                🛡️ ${status.player.name}
              </span>
              ${status.player.isDefending ? '<span class="badge badge-primary">KUDA-KUDA BERTAHAN</span>' : ''}
            </div>

            <!-- Bar HP Pemain -->
            <div class="stat-bar-group">
              <div class="stat-bar-header">
                <span style="color: #f87171;">HP</span>
                <span>${status.player.currentHp} / ${status.player.maxHp}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill hp" style="width: ${playerHpPercent}%;"></div>
              </div>
            </div>

            <!-- Bar MP Pemain -->
            <div class="stat-bar-group">
              <div class="stat-bar-header">
                <span style="color: #60a5fa;">MP (FOCUS)</span>
                <span>${status.player.currentMp} / ${status.player.maxMp}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill mp" style="width: ${playerMpPercent}%;"></div>
              </div>
            </div>
          </div>

          <!-- Petarung 2: Musuh (The Foe) -->
          <div class="combatant-card ${!status.isPlayerTurn && !status.isOver ? 'active-turn' : ''}">
            <div class="combatant-header">
              <span style="font-family: var(--font-family-heading); font-weight: 700; color: #f87171; letter-spacing: 1px;">
                ⚔️ ${status.enemy.name}
              </span>
              <span class="badge badge-gold">LVL ${status.enemy.level}</span>
            </div>

            <!-- Bar HP Musuh -->
            <div class="stat-bar-group">
              <div class="stat-bar-header">
                <span style="color: #f87171;">HP MUSUH</span>
                <span>${status.enemy.currentHp} / ${status.enemy.maxHp}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill hp" style="width: ${enemyHpPercent}%;"></div>
              </div>
            </div>

            <div style="font-size: 0.8rem; color: var(--text-muted); font-style: italic; margin-top: 0.25rem;">
              "Dunia yang kejam tidak mengenal rasa iba."
            </div>
          </div>
        </div>

        <!-- Kotak Catatan Histori Pertempuran (Log Box) -->
        <div class="combat-log-box" id="combat-log-scroll">
          ${logItemsHtml}
        </div>

        <!-- Bilah Tombol Aksi Pertarungan -->
        <div class="combat-actions-bar">
          ${actionControlsHtml}
        </div>
      </div>
    `;

    // Otomatis gulir (scroll) ke pesan pertempuran paling akhir
    const logBox = containerEl.querySelector('#combat-log-scroll');
    if (logBox) {
      logBox.scrollTop = logBox.scrollHeight;
    }

    // Pasang Event Listeners ke tombol aksi bertarung
    containerEl.querySelectorAll('.combat-action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.currentTarget.getAttribute('data-action');
        if (handlers.onCombatAction) handlers.onCombatAction(action);
      });
    });

    // Pasang Event Listeners ke tombol penyelesaian duel
    containerEl.querySelectorAll('.combat-finish-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playButtonClick();
        const result = e.currentTarget.getAttribute('data-result');
        if (handlers.onCombatFinish) handlers.onCombatFinish(result);
      });
    });
  }

  /**
   * Menampilkan efek getaran layar saat terkena hantaman telak.
   */
  static triggerScreenShake() {
    const arena = document.getElementById('combat-arena-container');
    if (arena) {
      arena.classList.remove('screen-shake');
      void arena.offsetWidth; // Memicu reflow browser
      arena.classList.add('screen-shake');
      setTimeout(() => arena.classList.remove('screen-shake'), 400);
    }
  }

  /**
   * Menyusun template HTML daftar pilihan jurus (Skill) pada modal pertempuran.
   *
   * @param {import('../logic/character.js').Character|null} character - Karakter pemain.
   * @returns {string} HTML body modal pilihan skill.
   */
  static buildCombatSkillModalHTML(character) {
    const currentMp = character?.currentMp ?? Infinity;
    const skills = [
      {
        id: 'power_strike',
        label: '⚔️ Tebasan Kuat (Power Strike) - Butuh 8 MP (1.55x Kerusakan)',
        mpCost: 8,
        btnClass: 'btn-gold'
      },
      {
        id: 'fire_spark',
        label: '🔥 Percikan Api Magis (Fire Spark) - Butuh 10 MP (Sihir Api Kuno)',
        mpCost: 10,
        btnClass: 'btn-primary'
      },
      {
        id: 'first_aid',
        label: '🩹 Pertolongan Pertama (First Aid) - Butuh 8 MP (Balut Luka)',
        mpCost: 8,
        btnClass: 'btn-success'
      }
    ];

    const buttonsHtml = skills.map(skill => {
      const disabledAttr = currentMp < skill.mpCost ? 'disabled' : '';
      return `
        <button class="btn ${skill.btnClass} select-skill-btn" data-skill-id="${skill.id}" ${disabledAttr}>
          ${skill.label}
        </button>
      `;
    }).join('');

    return `<div style="display: flex; flex-direction: column; gap: 0.75rem;">${buttonsHtml}</div>`;
  }

  /**
   * Menyusun template HTML daftar barang konsumsi pada modal pertempuran.
   *
   * @param {import('../logic/inventory.js').Inventory|null} inventory - Inventaris pemain.
   * @returns {string} HTML body modal pilihan item tempur.
   */
  static buildCombatItemModalHTML(inventory) {
    const consumables = inventory
      ? inventory.getAllSlots().filter(s => s.item.type === 'consumable')
      : [];

    const itemsHtml = consumables.length > 0
      ? consumables.map(s => `
        <button class="btn btn-secondary select-combat-item-btn" data-item-id="${s.itemId}" style="justify-content: space-between; padding: 0.75rem 1rem;">
          <span>${s.item.name} (${s.quantity}x)</span>
          <span style="font-size: 0.8rem; color: #4ade80;">Gunakan</span>
        </button>
      `).join('')
      : '<p style="color: var(--text-muted); font-style: italic;">Tidak ada barang konsumsi yang tersisa di dalam tas.</p>';

    return `<div style="display: flex; flex-direction: column; gap: 0.6rem;">${itemsHtml}</div>`;
  }
}
