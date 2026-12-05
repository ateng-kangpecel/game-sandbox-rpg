/**
 * ============================================================================
 * VIEW CONTROLLER: LOKASI & AKTIVITAS DARK SOULS (ACTIVITY VIEW)
 * ============================================================================
 * Menampilkan wilayah kekuasaan dan aktivitas bernuansa Dark Souls:
 * - Spanduk wilayah berhias tipografi kuil kuno dengan tingkat bahaya.
 * - Pilihan istirahat di Penginapan yang dikemas bagai beristirahat di Api Unggun (Bonfire Rest).
 * - Tokoh-tokoh misterius dan jalur penjelajahan berkabut.
 */

import { getLocationById } from '../data/locations.js';
import { getNpcsByLocation } from '../data/npcs.js';
import { getItemById } from '../data/items.js';
import { gameAudio } from '../utils/audioSystem.js';

export class ActivityView {
  /**
   * Menggambar tampilan panggung lokasi dan aktivitas.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM kontainer panggung utama.
   * @param {Object} state - Kondisi game { character, inventory, timeSystem, questManager }.
   * @param {Object} handlers - Kumpulan fungsi callback untuk interaksi tombol.
   */
  static render(containerEl, state, handlers) {
    if (!containerEl) return;

    const loc = getLocationById(state.character.currentLocationId);
    if (!loc) {
      containerEl.innerHTML = `<div class="card"><p>Wilayah tidak ditemukan di peta dunia.</p></div>`;
      return;
    }

    const npcs = getNpcsByLocation(loc.id);

    // Subtitle lokasi dari data lokasi
    const locSubtitle = loc.subtitle || 'Wilayah Berkabut yang Tak Berpenghuni';

    // 1. Kartu Jalur Bepergian Antar Wilayah
    const connectionsHtml = loc.connections.map(conn => `
      <div class="activity-card" style="border-left: 3px solid #38bdf8;">
        <div>
          <h4>🚶 ${conn.name}</h4>
          <p>${conn.description}</p>
        </div>
        <div class="activity-footer">
          <span class="time-cost-badge">⏳ Waktu: +${conn.timeCost} Periode</span>
          <button type="button" class="btn btn-primary btn-sm travel-btn" data-target="${conn.targetLocationId}" data-cost="${conn.timeCost}">
            🚶 Berangkat
          </button>
        </div>
      </div>
    `).join('');

    // 2. Kartu Aktivitas di Lokasi
    const activitiesHtml = loc.availableActivities.map(act => {
      const isRest = act.type === 'rest';
      const isBoss = act.type === 'boss_encounter';
      const reqItemName = act.requiredItemId ? (getItemById(act.requiredItemId)?.name || act.requiredItemId) : null;
      const hasReqItem = act.requiredItemId ? Boolean(state.inventory?.hasItem(act.requiredItemId)) : true;
      const reqBadgeHtml = act.requiredItemId ? `
        <div style="margin-top: 0.4rem;">
          <span class="badge ${hasReqItem ? 'badge-gold' : ''}" style="${hasReqItem ? '' : 'background: rgba(220, 38, 38, 0.15); border: 1px solid #ef4444; color: #fca5a5;'}">
            ${hasReqItem ? '🗝️' : '🔒'} Syarat: ${reqItemName} (${hasReqItem ? 'Dimiliki' : 'Belum Dimiliki'})
          </span>
        </div>
      ` : '';

      return `
        <div class="activity-card" style="${isRest ? 'border-color: #f59e0b; box-shadow: 0 0 15px rgba(245, 158, 11, 0.15);' : ''} ${isBoss ? 'border-color: #dc2626; box-shadow: 0 0 15px rgba(220, 38, 38, 0.2);' : ''}">
          <div>
            <h4 style="${isRest ? 'color: #fbbf24;' : ''} ${isBoss ? 'color: #f87171;' : ''}">
              ${isRest ? '🔥' : isBoss ? '💀' : '⚡'} ${act.name}
            </h4>
            <p>${act.description}</p>
            ${reqBadgeHtml}
          </div>
          <div class="activity-footer">
            <span class="time-cost-badge">⏳ ${act.timeCost ? `+${act.timeCost} Periode` : 'Instan'}</span>
            <button class="btn ${isRest ? 'btn-gold' : isBoss ? 'btn-danger' : 'btn-secondary'} btn-sm action-btn" data-act-id="${act.id}" data-act-type="${act.type}">
              ${isRest ? 'Duduk di Perapian' : isBoss ? 'Tantang Maut' : 'Jalankan Aksi'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    // 3. Kartu Tokoh NPC
    const npcsHtml = npcs.length > 0 ? npcs.map(npc => `
      <div class="activity-card" style="border-left: 3px solid var(--border-gold);">
        <div>
          <h4>👤 ${npc.name}</h4>
          <p style="color: var(--text-gold); font-size: 0.8rem; margin-bottom: 0.3rem; font-family: var(--font-family-heading); letter-spacing: 0.5px;">
            ${npc.title}
          </p>
          <p style="font-family: var(--font-family-lore); font-style: italic;">${npc.description}</p>
        </div>
        <div class="activity-footer">
          <span class="badge badge-gold">${npc.role}</span>
          <button class="btn btn-gold btn-sm talk-npc-btn" data-npc-id="${npc.id}">
            💬 Dekati & Bicara
          </button>
        </div>
      </div>
    `).join('') : '<p style="color: var(--text-muted); font-size: 0.85rem; font-style: italic;">Hanya kesunyian dan embusan angin dingin yang menjawab di tempat ini.</p>';

    containerEl.innerHTML = `
      <!-- Hero Banner Wilayah Bergaya Dark Souls -->
      <div class="location-hero">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
          <div>
            <h2>📍 ${loc.name}</h2>
            <div style="font-family: var(--font-family-lore); font-style: italic; font-size: 0.875rem; color: var(--text-gold); margin-top: 0.2rem;">
              ${locSubtitle}
            </div>
          </div>
          ${loc.isSafeZone ? '<span class="badge badge-success">🛡️ Suaka Aman</span>' : `<span class="badge badge-danger">⚠️ Bahaya Tingkat ${loc.dangerLevel || 1}</span>`}
        </div>
        <p class="location-description">${loc.description}</p>
      </div>

      <!-- Bagian Aktivitas Terbuka -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">⚒️ Aksi & Eksplorasi di Wilayah Ini</span>
        </div>
        <div class="activity-grid">
          ${activitiesHtml}
        </div>
      </div>

      <!-- Bagian Jalur Perjalanan Antar Wilayah -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">🗺️ Jalur Pengembaraan (Travel)</span>
        </div>
        <div class="activity-grid">
          ${connectionsHtml}
        </div>
      </div>

      <!-- Bagian Tokoh yang Berada di Lokasi -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">👥 Jiwa-Jiwa yang Bertahan Hidup</span>
        </div>
        <div class="activity-grid">
          ${npcsHtml}
        </div>
      </div>
    `;

    // Pasang Event Listeners tombol perjalanan
    containerEl.querySelectorAll('.travel-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = e.currentTarget.getAttribute('data-target');
        const cost = parseInt(e.currentTarget.getAttribute('data-cost'), 10) || 1;
        if (handlers.onTravel) handlers.onTravel(targetId, cost);
      });
    });

    // Pasang Event Listeners tombol aktivitas
    containerEl.querySelectorAll('.action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const actId = e.currentTarget.getAttribute('data-act-id');
        const actType = e.currentTarget.getAttribute('data-act-type');
        if (handlers.onActivity) handlers.onActivity(actId, actType);
      });
    });

    // Pasang Event Listeners tombol bicara NPC
    containerEl.querySelectorAll('.talk-npc-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        gameAudio.playButtonClick();
        const npcId = e.currentTarget.getAttribute('data-npc-id');
        if (handlers.onTalkNpc) handlers.onTalkNpc(npcId);
      });
    });
  }
}
