/**
 * ============================================================================
 * VIEW CONTROLLER: STUDIO PEMBUATAN KARAKTER DARK SOULS (CREATION VIEW)
 * ============================================================================
 * Merombak total layar pembuatan karakter menjadi studio kustomisasi mendalam:
 * 1. Pemilihan Tingkat Kesulitan (Easy, Normal, Hard, Nightmare) yang menentukan
 *    distribusi dan keganasan Trait Acak.
 * 2. Pemilihan Ras (Human, Elf, Dwarf, Beastkin, Dragonkin, Hollow).
 * 3. Pemilihan Job Awal ATAU opsi "Pengelana Bebas / Tanpa Job (Jobless)".
 * 4. Pemilihan Latar Belakang Garis Keturunan (Bangsawan, Kesatria, Pedagang, dll).
 * 5. Alokasi 15 Poin Stat Bebas (STR, DEF, AGI, INT) dengan tombol [ - ] dan [ + ].
 * 6. Generator & Gulir Ulang Trait (Reroll Traits) dengan ratusan variasi baik & buruk.
 * 7. Live Preview Sheet yang mengkalkulasi seluruh stat dasar dan lanjutan secara real-time.
 */

import { getAllRaces, getRaceById } from '../data/races.js';
import { getAllJobs, getJobById } from '../data/jobs.js';
import { getAllBackgrounds, getBackgroundById } from '../data/backgrounds.js';
import { generateTraitsByDifficulty } from '../data/traits.js';
import { Character } from '../logic/character.js';
import { gameAudio } from '../utils/audioSystem.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class CreationView {
  /**
   * Menggambar studio pembuatan karakter lengkap.
   * 
   * @param {HTMLElement} containerEl - Elemen DOM panggung.
   * @param {Object} handlers - Event callbacks { onStartGame: Function }.
   */
  static render(containerEl, handlers) {
    if (!containerEl) return;

    // State internal studio kustomisasi karakter
    let charName = 'Valen';
    let selectedDifficulty = 'normal';
    let selectedRaceId = 'human';
    let selectedJobId = 'jobless'; // Default tanpa job
    let selectedBgId = 'commoner_peasant';

    // 15 Poin Atribut Bebas
    let allocatedPoints = {
      strength: 4,
      defense: 4,
      agility: 4,
      intelligence: 3
    }; // Total = 15 poin

    // Trait Acak yang Terundi untuk kesulitan saat ini
    let currentTraits = generateTraitsByDifficulty(selectedDifficulty);

    // Fungsi pembantu untuk menghitung sisa poin
    const getRemainingPoints = () => {
      const spent = allocatedPoints.strength + allocatedPoints.defense + allocatedPoints.agility + allocatedPoints.intelligence;
      return 15 - spent;
    };

    // Fungsi Render DOM Utama Studio
    const updateStudioDOM = () => {
      const prevContainerScroll = containerEl.scrollTop;
      const prevWindowScroll = typeof window !== 'undefined' ? window.scrollY : 0;

      const remainingPoints = getRemainingPoints();
      const previewChar = new Character({
        name: charName.trim() || 'Pengelana',
        raceId: selectedRaceId,
        jobId: selectedJobId,
        backgroundId: selectedBgId,
        allocatedStats: { ...allocatedPoints },
        difficulty: selectedDifficulty,
        traits: [...currentTraits]
      });
      const preview = previewChar.getEffectiveStats();
      const allRaces = getAllRaces();
      const allJobs = getAllJobs();
      const allBgs = getAllBackgrounds();

      // HTML Pilihan Kesulitan
      const difficulties = [
        { id: 'easy', name: 'Pengelana Baru (Easy)', desc: '3 Trait Baik Unggul, 1 Trait Buruk Ringan' },
        { id: 'normal', name: 'Kesatria Takdir (Normal)', desc: '2 Trait Baik, 2 Trait Buruk Seimbang' },
        { id: 'hard', name: 'Jiwa Terkutuk (Hard)', desc: '1 Trait Baik Biasa, 3 Trait Buruk Parah' },
        { id: 'nightmare', name: 'Kutukan Abadi (Nightmare)', desc: 'Kutukan Ekstrem: 4–5 Trait Mematikan' }
      ];

      const diffHtml = difficulties.map(d => `
        <div class="background-card diff-card ${selectedDifficulty === d.id ? 'selected' : ''}" data-diff="${d.id}" style="padding: 0.75rem;">
          <h4 style="font-size: 0.85rem;">❖ ${d.name}</h4>
          <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.2rem;">${d.desc}</p>
        </div>
      `).join('');

      // HTML Pilihan Ras
      const raceCardsHtml = allRaces.map(r => `
        <div class="background-card race-card ${selectedRaceId === r.id ? 'selected' : ''}" data-race="${r.id}" style="padding: 0.85rem;">
          <h4>${r.name}</h4>
          <p style="font-size: 0.775rem;">${r.description}</p>
          <div class="stat-preview">
            STR ${r.stats.strength} | DEF ${r.stats.defense} | AGI ${r.stats.agility} | INT ${r.stats.intelligence} | HP ${r.stats.maxHp}
          </div>
        </div>
      `).join('');

      // HTML Pilihan Job
      const jobCardsHtml = allJobs.map(j => `
        <div class="background-card job-card ${selectedJobId === j.id ? 'selected' : ''}" data-job="${j.id}" style="padding: 0.85rem; ${j.isJobless ? 'border-color: #c5a059; background: rgba(197,160,89,0.08);' : ''}">
          <h4 style="${j.isJobless ? 'color: #facc15;' : ''}">${j.name}</h4>
          <p style="font-size: 0.775rem;">${j.description}</p>
          <div class="stat-preview">
            ${j.isJobless ? '✦ Bebas menentukan arah perkembangan' : `STR ${j.bonusStats.strength >= 0 ? '+' : ''}${j.bonusStats.strength} | DEF ${j.bonusStats.defense >= 0 ? '+' : ''}${j.bonusStats.defense} | INT ${j.bonusStats.intelligence >= 0 ? '+' : ''}${j.bonusStats.intelligence}`}
          </div>
        </div>
      `).join('');

      // HTML Pilihan Background
      const bgCardsHtml = allBgs.map(b => `
        <div class="background-card bg-card ${selectedBgId === b.id ? 'selected' : ''}" data-bg="${b.id}" style="padding: 0.85rem;">
          <h4>${b.name}</h4>
          <p style="font-size: 0.775rem;">${b.description}</p>
          <div class="stat-preview">
            Modal: 🪙 ${b.startingGold} Emas | HP +${b.stats.maxHp}
          </div>
        </div>
      `).join('');

      // HTML Daftar Trait Terundi
      const traitsBadgesHtml = currentTraits.map(t => {
        const isPos = t.type === 'positive';
        let col = isPos ? '#4ade80' : '#f87171';
        if (t.tier === 'sangat_baik') col = '#60a5fa';
        if (t.tier === 'luar_biasa_baik') col = '#facc15';
        if (t.tier === 'luar_biasa_buruk') col = '#ef4444';

        return `
          <div style="background: rgba(15, 18, 24, 0.85); border: 1px solid ${col}; padding: 0.45rem 0.75rem; border-radius: var(--radius-sm); font-size: 0.775rem;">
            <div style="display: flex; justify-content: space-between;">
              <strong style="color: ${col}; font-family: var(--font-family-heading);">${isPos ? '✦' : '💀'} ${t.name}</strong>
              <span style="font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase;">[${t.tier.replace('_', ' ')}]</span>
            </div>
            <div style="color: var(--text-secondary); font-size: 0.725rem; margin-top: 0.15rem;">${t.desc}</div>
          </div>
        `;
      }).join('');

      containerEl.innerHTML = `
        <div class="creation-container" style="max-width: 1100px;">
          <!-- Header Judul Studio -->
          <div class="creation-header">
            <h2>⚔️ CERMIN JIWA PENGELANA (THE ASHEN MIRROR) ⚔️</h2>
            <p>"Dunia tidak berputar di sekitar pemain. Rancanglah asal usul, raga, dan takdir jiwamu."</p>
          </div>

          <!-- Grid 2 Kolom Responsif: Pengaturan Studio (Kiri) & Live Preview Sheet (Kanan) -->
          <div class="creation-studio-grid">
            <!-- KOLOM KIRI: FORM KUSTOMISASI LENGKAP -->
            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
              
              <!-- 1. Nama Karakter -->
              <div class="creation-form-group">
                <label for="char-name-input">✦ 1. Nama Jiwa Pengembara:</label>
                <input type="text" id="char-name-input" value="${escapeHtml(charName)}" placeholder="Ketik nama karakter..." maxlength="24">
              </div>

              <!-- 2. Tingkat Kesulitan Permainan -->
              <div class="creation-form-group">
                <label>✦ 2. Tingkat Kesulitan Permainan (Menentukan Keganasan Trait):</label>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem;" id="diff-selector-container">
                  ${diffHtml}
                </div>
              </div>

              <!-- 3. Pemilihan Ras -->
              <div class="creation-form-group">
                <label>✦ 3. Pilih Ras Jiwa (Races):</label>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.75rem;" id="race-selector-container">
                  ${raceCardsHtml}
                </div>
              </div>

              <!-- 4. Pemilihan Kelas / Job -->
              <div class="creation-form-group">
                <label>✦ 4. Pilih Disiplin / Job Awal (Atau Pilih Bebas Tanpa Job):</label>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.75rem;" id="job-selector-container">
                  ${jobCardsHtml}
                </div>
              </div>

              <!-- 5. Pemilihan Latar Belakang Garis Keturunan -->
              <div class="creation-form-group">
                <label>✦ 5. Pilih Garis Keturunan / Asal Usul (Background):</label>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.75rem;" id="bg-selector-container">
                  ${bgCardsHtml}
                </div>
              </div>

              <!-- 6. Alokasi 15 Poin Atribut Bebas -->
              <div class="creation-form-group" style="background: rgba(14, 17, 23, 0.85); border: 1px solid var(--border-gold); padding: 1.15rem; border-radius: var(--radius-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                  <label style="color: var(--text-gold-bright); margin: 0;">✦ 6. Alokasi 15 Poin Atribut Bebas:</label>
                  <span class="badge ${remainingPoints === 0 ? 'badge-success' : 'badge-gold'}" style="font-size: 0.85rem;">
                    Sisa Poin: ${remainingPoints} / 15
                  </span>
                </div>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem;">
                  <!-- STR Control -->
                  <div class="attribute-box" style="padding: 0.5rem 0.85rem;">
                    <span class="attr-name">Kekuatan (STR)</span>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                      <button class="btn btn-sm btn-secondary point-btn" data-stat="strength" data-op="sub" ${allocatedPoints.strength <= 0 ? 'disabled' : ''}>-</button>
                      <span style="font-family: var(--font-family-heading); font-weight: 700; width: 24px; text-align: center;">+${allocatedPoints.strength}</span>
                      <button class="btn btn-sm btn-gold point-btn" data-stat="strength" data-op="add" ${remainingPoints <= 0 ? 'disabled' : ''}>+</button>
                    </div>
                  </div>

                  <!-- DEF Control -->
                  <div class="attribute-box" style="padding: 0.5rem 0.85rem;">
                    <span class="attr-name">Pertahanan (DEF)</span>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                      <button class="btn btn-sm btn-secondary point-btn" data-stat="defense" data-op="sub" ${allocatedPoints.defense <= 0 ? 'disabled' : ''}>-</button>
                      <span style="font-family: var(--font-family-heading); font-weight: 700; width: 24px; text-align: center;">+${allocatedPoints.defense}</span>
                      <button class="btn btn-sm btn-gold point-btn" data-stat="defense" data-op="add" ${remainingPoints <= 0 ? 'disabled' : ''}>+</button>
                    </div>
                  </div>

                  <!-- AGI Control -->
                  <div class="attribute-box" style="padding: 0.5rem 0.85rem;">
                    <span class="attr-name">Kelincahan (AGI)</span>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                      <button class="btn btn-sm btn-secondary point-btn" data-stat="agility" data-op="sub" ${allocatedPoints.agility <= 0 ? 'disabled' : ''}>-</button>
                      <span style="font-family: var(--font-family-heading); font-weight: 700; width: 24px; text-align: center;">+${allocatedPoints.agility}</span>
                      <button class="btn btn-sm btn-gold point-btn" data-stat="agility" data-op="add" ${remainingPoints <= 0 ? 'disabled' : ''}>+</button>
                    </div>
                  </div>

                  <!-- INT Control -->
                  <div class="attribute-box" style="padding: 0.5rem 0.85rem;">
                    <span class="attr-name">Kecerdasan (INT)</span>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                      <button class="btn btn-sm btn-secondary point-btn" data-stat="intelligence" data-op="sub" ${allocatedPoints.intelligence <= 0 ? 'disabled' : ''}>-</button>
                      <span style="font-family: var(--font-family-heading); font-weight: 700; width: 24px; text-align: center;">+${allocatedPoints.intelligence}</span>
                      <button class="btn btn-sm btn-gold point-btn" data-stat="intelligence" data-op="add" ${remainingPoints <= 0 ? 'disabled' : ''}>+</button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 7. Trait Takdir Acak -->
              <div class="creation-form-group" style="background: rgba(14, 17, 23, 0.85); border: 1px solid var(--border-color); padding: 1.15rem; border-radius: var(--radius-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                  <label style="color: var(--text-gold); margin: 0;">✦ 7. Garis Takdir (Ratusan Trait Baik & Buruk):</label>
                  <button class="btn btn-gold btn-sm" id="btn-reroll-traits">
                    🎲 Gulir Ulang Takdir (Reroll)
                  </button>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.6rem;">
                  ${traitsBadgesHtml}
                </div>
              </div>

              <!-- Tombol Mulai Petualangan (Bawah Form) -->
              <button type="button" class="btn btn-gold btn-block submit-character-btn" style="padding: 0.95rem; font-size: 0.95rem;">
                🔥 BANGKITKAN KARAKTER & MULAI BERMAIN 🔥
              </button>
            </div>

            <!-- KOLOM KANAN: LIVE PREVIEW SHEET REAL-TIME -->
            <div class="creation-preview-col">
              <div class="card" style="border-color: var(--border-gold); box-shadow: 0 0 20px rgba(197, 160, 89, 0.25);">
                <div class="card-header">
                  <span class="card-title" style="font-size: 0.95rem;">📜 LEMBAR STATUS JIWA</span>
                </div>

                <div style="font-size: 0.825rem; color: var(--text-secondary); line-height: 1.5; border-bottom: 1px solid #1f2532; padding-bottom: 0.5rem;">
                  <strong id="preview-char-name" style="color: var(--text-gold-bright); font-size: 1rem;">${escapeHtml(charName.trim() || 'Pengelana')}</strong><br>
                  ${getRaceById(selectedRaceId)?.name.split(' (')[0]} &bull; ${getJobById(selectedJobId)?.name.split(' (')[0]}<br>
                  <em>${getBackgroundById(selectedBgId)?.name.split(' (')[0]}</em>
                </div>

                <!-- Preview Vitalitas -->
                <div style="display: flex; justify-content: space-between; font-family: var(--font-family-heading); font-size: 0.85rem;">
                  <span style="color: #f87171;">HP: ${preview.maxHp}</span>
                  <span style="color: #60a5fa;">MP: ${preview.maxMp}</span>
                </div>

                <!-- Preview Stat Dasar -->
                <div class="attributes-grid" style="grid-template-columns: repeat(2, 1fr); gap: 0.4rem;">
                  <div class="attribute-box" style="padding: 0.35rem 0.6rem;">
                    <span class="attr-name">STR</span>
                    <span class="attr-val">${preview.strength}</span>
                  </div>
                  <div class="attribute-box" style="padding: 0.35rem 0.6rem;">
                    <span class="attr-name">DEF</span>
                    <span class="attr-val">${preview.defense}</span>
                  </div>
                  <div class="attribute-box" style="padding: 0.35rem 0.6rem;">
                    <span class="attr-name">AGI</span>
                    <span class="attr-val">${preview.agility}</span>
                  </div>
                  <div class="attribute-box" style="padding: 0.35rem 0.6rem;">
                    <span class="attr-name">INT</span>
                    <span class="attr-val">${preview.intelligence}</span>
                  </div>
                </div>

                <!-- Preview Stat Lanjutan -->
                <div style="border-top: 1px solid #1f2532; padding-top: 0.5rem; display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.775rem;">
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--text-muted);">ATK Fisik / Magis:</span>
                    <span style="font-weight: 700; color: #f87171;">⚔️ ${preview.attack} / 🔮 ${preview.magicAttack}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--text-muted);">Crit Rate:</span>
                    <span style="font-weight: 700; color: #facc15;">⚡ ${preview.critRate}%</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--text-muted);">Dodge Rate:</span>
                    <span style="font-weight: 700; color: #38bdf8;">💨 ${preview.dodgeRate}%</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--text-muted);">Reduksi Kerusakan:</span>
                    <span style="font-weight: 700; color: #4ade80;">🛡️ ${preview.damageReduction}%</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--text-muted);">Modal Koin Emas:</span>
                    <span style="font-weight: 700; color: var(--color-gold);">🪙 ${getBackgroundById(selectedBgId)?.startingGold || 35} Emas</span>
                  </div>
                </div>

                <!-- Tombol Mulai Petualangan -->
                <button type="button" class="btn btn-gold btn-block submit-character-btn" id="btn-submit-character" style="margin-top: 0.5rem; padding: 0.9rem; font-size: 0.95rem;">
                  🔥 BANGKITKAN KARAKTER 🔥
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      // Event listener input nama
      const nameInput = containerEl.querySelector('#char-name-input');
      if (nameInput) {
        nameInput.addEventListener('input', (e) => {
          charName = e.target.value;
          const previewNameEl = containerEl.querySelector('#preview-char-name');
          if (previewNameEl) {
            previewNameEl.textContent = charName.trim() || 'Pengelana';
          }
        });
      }

      // Event listener kesulitan
      containerEl.querySelector('#diff-selector-container')?.addEventListener('click', (e) => {
        const card = e.target.closest('.diff-card');
        if (card) {
          gameAudio.playButtonClick();
          selectedDifficulty = card.getAttribute('data-diff');
          currentTraits = generateTraitsByDifficulty(selectedDifficulty);
          updateStudioDOM();
        }
      });

      // Event listener ras
      containerEl.querySelector('#race-selector-container')?.addEventListener('click', (e) => {
        const card = e.target.closest('.race-card');
        if (card) {
          gameAudio.playButtonClick();
          selectedRaceId = card.getAttribute('data-race');
          updateStudioDOM();
        }
      });

      // Event listener job
      containerEl.querySelector('#job-selector-container')?.addEventListener('click', (e) => {
        const card = e.target.closest('.job-card');
        if (card) {
          gameAudio.playButtonClick();
          selectedJobId = card.getAttribute('data-job');
          updateStudioDOM();
        }
      });

      // Event listener background
      containerEl.querySelector('#bg-selector-container')?.addEventListener('click', (e) => {
        const card = e.target.closest('.bg-card');
        if (card) {
          gameAudio.playButtonClick();
          selectedBgId = card.getAttribute('data-bg');
          updateStudioDOM();
        }
      });

      // Event listener alokasi poin atribut [ - ] dan [ + ]
      containerEl.querySelectorAll('.point-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const stat = e.currentTarget.getAttribute('data-stat');
          const op = e.currentTarget.getAttribute('data-op');

          if (op === 'add' && getRemainingPoints() > 0) {
            gameAudio.playButtonClick();
            allocatedPoints[stat]++;
            updateStudioDOM();
          } else if (op === 'sub' && allocatedPoints[stat] > 0) {
            gameAudio.playButtonClick();
            allocatedPoints[stat]--;
            updateStudioDOM();
          }
        });
      });

      // Event listener gulir ulang trait (Reroll Traits)
      containerEl.querySelector('#btn-reroll-traits')?.addEventListener('click', () => {
        gameAudio.playMagic();
        currentTraits = generateTraitsByDifficulty(selectedDifficulty);
        updateStudioDOM();
      });

      // Event listener submit buat karakter (berlaku untuk tombol di form bawah dan panel pratinjau)
      containerEl.querySelectorAll('.submit-character-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          gameAudio.playBonfireRest();
          if (handlers.onStartGame) {
            handlers.onStartGame({
              name: charName.trim() || 'Pengelana',
              raceId: selectedRaceId,
              jobId: selectedJobId,
              backgroundId: selectedBgId,
              allocatedStats: { ...allocatedPoints },
              difficulty: selectedDifficulty,
              traits: [...currentTraits]
            });
          }
        });
      });

      containerEl.scrollTop = prevContainerScroll;
      if (typeof window !== 'undefined') {
        window.scrollTo(window.scrollX, prevWindowScroll);
      }
    };

    // Render awal
    updateStudioDOM();
  }
}
