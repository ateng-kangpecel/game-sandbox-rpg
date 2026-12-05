/**
 * ============================================================================
 * VIEW CONTROLLER: STATS WINDOW LENGKAP DARK SOULS (CHARACTER VIEW)
 * ============================================================================
 * Desain ulang jendela status karakter komprehensif yang mengakomodir:
 * - Identitas: Nama, Ras, Job/Kelas (atau Jobless), Latar Belakang Garis Keturunan.
 * - Tingkat Kesulitan Permainan (Difficulty Badge).
 * - Stat Dasar: STR, DEF, AGI, INT, HP, MP.
 * - Stat Lanjutan: Serangan Fisik (ATK), Serangan Magis, Peluang Kritis (Crit Rate),
 *   Peluang Menghindar (Dodge Rate), Reduksi Kerusakan (Damage Reduction), Bonus Dagang.
 * - Daftar Trait Baik & Buruk Terundi (Lengkap dengan Tier dan Deskripsi Efek).
 * - Kemahiran Skill Progresi Hibrida.
 */

import { getRaceById } from '../data/races.js';
import { getJobById } from '../data/jobs.js';
import { getBackgroundById } from '../data/backgrounds.js';
import { calculateSkillExpRequired } from '../logic/formulas.js';

export class CharacterView {
  /**
   * Menggambar seluruh data karakter ke dalam elemen DOM sidebar.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM tempat panel karakter dirender.
   * @param {import('../logic/character.js').Character} character - Objek data karakter.
   */
  static render(containerEl, character) {
    if (!containerEl || !character) return;

    const effStats = character.getEffectiveStats();
    const raceDef = getRaceById(character.raceId);
    const jobDef = getJobById(character.jobId);
    const bgDef = getBackgroundById(character.backgroundId);

    const raceName = raceDef ? raceDef.name.split(' (')[0] : 'Manusia';
    const jobName = jobDef ? jobDef.name.split(' (')[0] : 'Tanpa Job';
    const bgName = bgDef ? bgDef.name.split(' (')[0] : 'Rakyat Jelata';

    // Label tingkat kesulitan
    let diffBadge = '<span class="badge badge-gold">NORMAL</span>';
    if (character.difficulty === 'easy') diffBadge = '<span class="badge badge-success">MUDAH</span>';
    if (character.difficulty === 'hard') diffBadge = '<span class="badge badge-danger">SULIT</span>';
    if (character.difficulty === 'nightmare') diffBadge = '<span class="badge badge-danger" style="background: #450a0a; border-color: #ef4444; color: #fca5a5;">NERAKA</span>';

    // Hitung persentase bar HP, MP, EXP
    const hpPercent = Math.max(0, Math.min(100, Math.round((character.currentHp / effStats.maxHp) * 100)));
    const mpPercent = Math.max(0, Math.min(100, Math.round((character.currentMp / effStats.maxMp) * 100)));
    const expPercent = Math.max(0, Math.min(100, Math.round((character.exp / character.expToNextLevel) * 100)));

    // Rangkai Badge Trait Baik & Buruk
    const traitsHtml = character.traits && character.traits.length > 0 ? character.traits.map(t => {
      const isPos = t.type === 'positive';
      let tierColor = isPos ? '#4ade80' : '#f87171';
      let bgGrad = isPos ? 'rgba(21, 128, 61, 0.18)' : 'rgba(153, 27, 27, 0.18)';
      let borderCol = isPos ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)';

      if (t.tier === 'sangat_baik') {
        tierColor = '#60a5fa';
        borderCol = 'rgba(96, 165, 250, 0.6)';
      } else if (t.tier === 'luar_biasa_baik') {
        tierColor = '#facc15';
        borderCol = 'rgba(250, 204, 21, 0.7)';
        bgGrad = 'rgba(161, 98, 7, 0.25)';
      } else if (t.tier === 'luar_biasa_buruk') {
        tierColor = '#ef4444';
        borderCol = 'rgba(239, 68, 68, 0.8)';
        bgGrad = 'rgba(69, 10, 10, 0.4)';
      }

      return `
        <div class="trait-badge-item" style="background: ${bgGrad}; border: 1px solid ${borderCol}; padding: 0.35rem 0.55rem; border-radius: var(--radius-sm); font-size: 0.75rem;" title="${t.desc}">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.3rem;">
            <span style="font-family: var(--font-family-heading); font-weight: 700; color: ${tierColor};">
              ${isPos ? '✦' : '💀'} ${t.name}
            </span>
            <span style="font-size: 0.65rem; opacity: 0.7; text-transform: uppercase;">[${t.tier.replace('_', ' ')}]</span>
          </div>
          <div style="font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.15rem; line-height: 1.3;">
            ${t.desc}
          </div>
        </div>
      `;
    }).join('') : '<p style="font-size: 0.8rem; color: var(--text-muted); font-style: italic;">Tidak ada takdir trait khusus.</p>';

    containerEl.innerHTML = `
      <div class="card" style="gap: 1rem;">
        <!-- Profil Singkat Karakter -->
        <div class="character-profile">
          <div class="character-avatar" title="${bgName}">⚔️</div>
          <div class="character-info" style="flex: 1;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <h3>${character.name}</h3>
              ${diffBadge}
            </div>
            <div style="font-size: 0.8rem; color: var(--text-gold); font-family: var(--font-family-heading); margin-top: 0.2rem;">
              ${raceName} &bull; ${jobName}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-family-lore); font-style: italic;">
              ${bgName}
            </div>
            <div style="margin-top: 0.3rem;">
              <span class="badge badge-gold">✦ LEVEL ${character.level} ✦</span>
            </div>
          </div>
        </div>

        <!-- Bar Darah (HP - Vigor) -->
        <div class="stat-bar-group">
          <div class="stat-bar-header">
            <span style="color: #f87171;">HP (VIGOR)</span>
            <span>${character.currentHp} / ${effStats.maxHp}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill hp" style="width: ${hpPercent}%;"></div>
          </div>
        </div>

        <!-- Bar Energi Sihir (MP/FP - Mind) -->
        <div class="stat-bar-group">
          <div class="stat-bar-header">
            <span style="color: #60a5fa;">FP (FOCUS / MANA)</span>
            <span>${character.currentMp} / ${effStats.maxMp}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill mp" style="width: ${mpPercent}%;"></div>
          </div>
        </div>

        <!-- Bar Pengalaman (EXP - Souls) -->
        <div class="stat-bar-group">
          <div class="stat-bar-header">
            <span style="color: var(--text-gold);">EXP JIWA (SOULS)</span>
            <span>${character.exp} / ${character.expToNextLevel}</span>
          </div>
          <div class="progress-track" style="height: 8px;">
            <div class="progress-fill exp" style="width: ${expPercent}%;"></div>
          </div>
        </div>

        <!-- Grid Stat Dasar (Basic Stats) -->
        <div>
          <div style="font-family: var(--font-family-heading); font-size: 0.775rem; color: var(--text-gold); letter-spacing: 1px; margin-bottom: 0.35rem;">
            ❖ ATRIBUT DASAR (BASE ATTRIBUTES)
          </div>
          <div class="attributes-grid">
            <div class="attribute-box" title="Kekuatan Fisik">
              <span class="attr-name">STR</span>
              <span class="attr-val">${effStats.strength}</span>
            </div>
            <div class="attribute-box" title="Ketahanan Fisik">
              <span class="attr-name">DEF</span>
              <span class="attr-val">${effStats.defense}</span>
            </div>
            <div class="attribute-box" title="Kelincahan & Refleks">
              <span class="attr-name">AGI</span>
              <span class="attr-val">${effStats.agility}</span>
            </div>
            <div class="attribute-box" title="Kecerdasan & Daya Sihir">
              <span class="attr-name">INT</span>
              <span class="attr-val">${effStats.intelligence}</span>
            </div>
          </div>
        </div>

        <!-- Grid Stat Lanjutan (Advanced Stats) -->
        <div>
          <div style="font-family: var(--font-family-heading); font-size: 0.775rem; color: var(--text-gold); letter-spacing: 1px; margin-bottom: 0.35rem;">
            ❖ ATRIBUT LANJUTAN (COMBAT PARAMETERS)
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; font-size: 0.775rem;">
            <div class="attribute-box" title="Total Daya Serang Fisik">
              <span class="attr-name">ATK FISIK</span>
              <span class="attr-val" style="color: #f87171;">⚔️ ${effStats.attack}</span>
            </div>
            <div class="attribute-box" title="Total Daya Serang Magis">
              <span class="attr-name">ATK MAGIS</span>
              <span class="attr-val" style="color: #60a5fa;">🔮 ${effStats.magicAttack}</span>
            </div>
            <div class="attribute-box" title="Peluang Serangan Fatal Kritis">
              <span class="attr-name">CRIT RATE</span>
              <span class="attr-val" style="color: #facc15;">⚡ ${effStats.critRate}%</span>
            </div>
            <div class="attribute-box" title="Peluang Mengelak Dari Serangan Musuh">
              <span class="attr-name">DODGE</span>
              <span class="attr-val" style="color: #38bdf8;">💨 ${effStats.dodgeRate}%</span>
            </div>
            <div class="attribute-box" title="Persentase Kerusakan Musuh Yang Dimatikan">
              <span class="attr-name">REDUKSI LUKA</span>
              <span class="attr-val" style="color: #4ade80;">🛡️ ${effStats.damageReduction}%</span>
            </div>
            <div class="attribute-box" title="Kemampuan Tawar-Menawar Harga Toko">
              <span class="attr-name">BONUS DAGANG</span>
              <span class="attr-val" style="color: var(--color-gold);">🪙 ${effStats.tradingBonus}%</span>
            </div>
          </div>
        </div>

        <!-- Daftar Trait Jiwa Aktif (Traits List) -->
        <div>
          <div class="card-header" style="margin-bottom: 0.5rem; padding-bottom: 0.4rem;">
            <span class="card-title" style="font-size: 0.85rem;">🔮 GARIS TAKDIR (ACTIVE TRAITS)</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.45rem;">
            ${traitsHtml}
          </div>
        </div>

        <!-- Kemahiran Skill Progresi Hibrida -->
        <div>
          <div class="card-header" style="margin-bottom: 0.5rem; padding-bottom: 0.4rem;">
            <span class="card-title" style="font-size: 0.85rem;">⚒️ KEMAHIRAN (SKILLS)</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${Object.entries(character.skills || {}).map(([skillId, level]) => {
              const exp = character.skillExp?.[skillId] || 0;
              const reqExp = calculateSkillExpRequired(level);
              const pct = Math.min(100, Math.round((exp / reqExp) * 100));
              const label = skillId.charAt(0).toUpperCase() + skillId.slice(1);
              return `
                <div style="padding: 0.45rem 0.65rem; background: rgba(18, 21, 28, 0.8); border: 1px solid #1f2532; border-radius: var(--radius-sm);">
                  <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 0.25rem;">
                    <span style="color: var(--text-primary); font-weight: 600;">${label} (Lv.${level})</span>
                    <span style="color: var(--text-muted);">${exp} / ${reqExp} EXP</span>
                  </div>
                  <div class="progress-bar" style="height: 5px;">
                    <div class="progress-fill exp" style="width: ${pct}%;"></div>
                  </div>
                </div>
              `;
            }).join('') || '<p style="color: var(--text-muted); font-size: 0.8rem; font-style: italic;">Belum ada kemahiran tercatat.</p>'}
          </div>
        </div>

      </div>
    `;
  }
}
