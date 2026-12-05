/**
 * ============================================================================
 * VIEW CONTROLLER: JURNAL IKRAR MISI DARK SOULS (QUEST VIEW)
 * ============================================================================
 * Menampilkan catatan ikrar tugas dan misi yang sedang aktif maupun yang telah tuntas:
 * - Daftar Ikrar Aktif beserta pelacakan progres pengorbanan / perburuan.
 * - Indikator "Siap Diserahkan" dengan aksen emas yang bersinar.
 * - Riwayat Ikrar yang telah diselesaikan.
 */

import { getNpcById } from '../data/npcs.js';
import { getQuestById } from '../data/quests.js';
import { getItemById } from '../data/items.js';
import { getLocationById } from '../data/locations.js';
import { gameAudio } from '../utils/audioSystem.js';

export class QuestView {
  /**
   * Menggambar tampilan jurnal misi.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM panggung utama.
   * @param {Object} state - Kondisi game { character, inventory, questManager }.
   * @param {Object} handlers - Kumpulan event handlers interaksi tombol.
   */
  static render(containerEl, state, handlers) {
    if (!containerEl) return;

    const qManager = state.questManager;
    const inv = state.inventory;
    const activeQuests = qManager.getActiveQuestsList(inv);

    // Filter daftar quest yang telah diselesaikan
    const completedQuests = [];
    for (const [qId, qState] of Object.entries(qManager.questStates)) {
      if (qState.status === 'completed') {
        const def = getQuestById(qId);
        if (def) completedQuests.push(def);
      }
    }

    // HTML untuk Quest Aktif
    const activeListHtml = activeQuests.length > 0 ? activeQuests.map(q => {
      const giver = getNpcById(q.giverNpcId);
      const giverName = giver ? giver.name : 'Pemberi Tugas';
      const percent = Math.min(100, Math.round((q.currentProgress / q.requiredQuantity) * 100));

      return `
        <div class="quest-card ${q.isReady ? 'ready' : ''}">
          <div style="display: flex; justify-content: space-between; align-items: start; gap: 0.5rem;">
            <div>
              <h4 style="font-size: 1.05rem; color: var(--text-gold-bright); font-family: var(--font-family-heading); letter-spacing: 1px;">
                ❖ ${q.title}
              </h4>
              <span style="font-size: 0.8rem; color: var(--text-secondary); font-family: var(--font-family-heading);">
                Pemberi Amanat: ${giverName}
              </span>
            </div>
            ${q.isReady ? '<span class="badge badge-success">✦ SIAP DITUNTASKAN ✦</span>' : '<span class="badge badge-gold">SEDANG DILAKUKAN</span>'}
          </div>

          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; font-family: var(--font-family-lore); font-style: italic;">
            "${q.description}"
          </p>

          <!-- Bar Progres Objektif Misi -->
          <div class="stat-bar-group" style="margin-top: 0.35rem;">
            <div class="stat-bar-header">
              <span style="color: var(--text-secondary);">${q.objectiveDescription}</span>
              <span style="color: var(--text-gold); font-weight: 700;">${q.currentProgress} / ${q.requiredQuantity}</span>
            </div>
            <div class="progress-track" style="height: 10px;">
              <div class="progress-fill exp" style="width: ${percent}%;"></div>
            </div>
          </div>

          <!-- Rincian Hadiah (Rewards) -->
          <div style="font-size: 0.8rem; color: var(--text-muted); border-top: 1px solid #1f2532; padding-top: 0.5rem; margin-top: 0.35rem; font-family: var(--font-family-heading);">
            🎁 Imbalan Jiwa: +${q.rewards.exp} EXP Jiwa, +${q.rewards.gold} Koin Emas
            ${q.rewards.items ? `, ${q.rewards.items.map(i => `${i.quantity}x ${getItemById(i.itemId)?.name || i.itemId}`).join(', ')}` : ''}
          </div>

          ${q.isReady ? (() => {
            const isAtGiverLocation = !giver || giver.locationId === state.character.currentLocationId;
            if (isAtGiverLocation) {
              return `
                <button class="btn btn-gold btn-sm turnin-quest-btn" data-quest-id="${q.id}" data-giver-id="${q.giverNpcId}" style="margin-top: 0.6rem; padding: 0.75rem;">
                  ✦ Temui ${giverName} & Tuntaskan Amanat ✦
                </button>
              `;
            }
            const giverLocName = getLocationById(giver.locationId)?.name || giver.locationId;
            return `
              <button class="btn btn-secondary btn-sm" disabled style="margin-top: 0.6rem; padding: 0.75rem; opacity: 0.65; cursor: not-allowed;">
                📍 Temui ${giverName} di ${giverLocName}
              </button>
            `;
          })() : ''}
        </div>
      `;
    }).join('') : '<p style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem; font-style: italic;">Belum ada ikrar misi yang Anda emban. Temui jiwa-jiwa di kota untuk memikul tugas baru.</p>';

    // HTML untuk Riwayat Quest Selesai
    const completedListHtml = completedQuests.length > 0 ? completedQuests.map(q => `
      <div style="background: linear-gradient(180deg, #101319 0%, #07080b 100%); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 0.85rem;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <strong style="font-size: 0.9rem; color: #4ade80; font-family: var(--font-family-heading); letter-spacing: 0.5px;">
            ✔ ${q.title}
          </strong>
          <span class="badge badge-success">TUNTAS</span>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
          Imbalan Diterima: +${q.rewards.exp} EXP Jiwa, +${q.rewards.gold} Emas
        </div>
      </div>
    `).join('') : '<p style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem; font-style: italic;">Belum ada ikrar yang diselesaikan.</p>';

    containerEl.innerHTML = `
      <!-- Panel Quest yang Sedang Berjalan -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">📜 Ikrar Tugas yang Sedang Aktif (${activeQuests.length})</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.85rem;">
          ${activeListHtml}
        </div>
      </div>

      <!-- Panel Riwayat Quest Selesai -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">🏆 Riwayat Amanat yang Selesai (${completedQuests.length})</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.6rem;">
          ${completedListHtml}
        </div>
      </div>
    `;

    // Pasang listeners serahkan quest
    containerEl.querySelectorAll('.turnin-quest-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playVictory();
        const questId = e.currentTarget.getAttribute('data-quest-id');
        const giverId = e.currentTarget.getAttribute('data-giver-id');
        if (handlers.onTurnInQuest) handlers.onTurnInQuest(questId, giverId);
      });
    });
  }
}
