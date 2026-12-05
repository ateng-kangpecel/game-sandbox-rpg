/**
 * ============================================================================
 * SISTEM EFEK SUARA PROSEDURAL (PROCEDURAL AUDIO SYNTHESIZER)
 * ============================================================================
 * Menggunakan Web Audio API bawaan browser untuk menghasilkan efek suara bertema
 * Dark Souls secara prosedural tanpa perlu mengunduh file MP3/WAV eksternal:
 * - Suara tebasan pedang tajam & hantaman berat
 * - Suara pantulan perisai (Parry/Block)
 * - Suara sihir mistis
 * - Lonceng kematian "YOU DIED" bernada rendah & menakutkan
 * - Akord kemenangan "VICTORY ACHIEVED" bernada megah
 * - Gemerisik api unggun (Bonfire Rest)
 * - Efek klik tombol batu yang taktil
 */

export class AudioSystem {
  constructor() {
    this.ctx = null;
    this.isMuted = false;

    // Baca preferensi suara pemain dari LocalStorage
    try {
      const savedMute = localStorage.getItem('grand_rpg_audio_muted');
      if (savedMute !== null) {
        this.isMuted = savedMute === 'true';
      }
    } catch (e) {
      this.isMuted = false;
    }
  }

  /**
   * Menginisialisasi AudioContext browser saat ada interaksi pertama dari pengguna.
   * Browser modern membatasi audio agar tidak berbunyi sebelum pengguna mengklik layar.
   */
  initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /**
   * Menyalakan atau mematikan seluruh suara game.
   * @returns {boolean} Status baru apakah audio sedang di-mute.
   */
  toggleMute() {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('grand_rpg_audio_muted', String(this.isMuted));
    } catch (e) {}
    return this.isMuted;
  }

  /**
   * Efek Suara: Klik tombol menu yang renyah seperti batu kuno ditekan.
   */
  playButtonClick() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  /**
   * Efek Suara: Tebasan senjata tajam (Hit Slash) saat menyerang musuh.
   */
  playHit() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    // Buffer noise putih untuk efek desau tebasan
    const bufferSize = this.ctx.sampleRate * 0.12;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(200, this.ctx.currentTime + 0.12);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
    noise.stop(this.ctx.currentTime + 0.12);
  }

  /**
   * Efek Suara: Hantaman berat atau serangan kritis (Heavy Smash).
   */
  playHeavyHit() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  /**
   * Efek Suara: Benturan perisai / posisi bertahan (Shield Block).
   */
  playBlock() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, this.ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  /**
   * Efek Suara: Penyaluran energi sihir (Magic Spell).
   */
  playMagic() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.2);

    gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  /**
   * Efek Suara: Istirahat di penginapan / menyalakan api unggun (Bonfire Restored).
   */
  playBonfireRest() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    // Akord lembut nada hangat
    const freqs = [196, 247, 293, 392]; // G major
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0, this.ctx.currentTime + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + idx * 0.08 + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.08 + 0.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + idx * 0.08);
      osc.stop(this.ctx.currentTime + idx * 0.08 + 0.8);
    });
  }

  /**
   * Efek Suara: Lonceng kematian khas Dark Souls saat pemain tewas (YOU DIED Bell).
   */
  playYouDied() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    // Lonceng katedral bernada suram (D minor low chime)
    const bellFreqs = [73.42, 110.0, 146.83];
    bellFreqs.forEach(freq => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 2.5);
    });
  }

  /**
   * Efek Suara: Akord emas kemenangan saat musuh dikalahkan (VICTORY ACHIEVED).
   */
  playVictory() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const chords = [220, 277.18, 329.63, 440]; // A major
    chords.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.06);

      gain.gain.setValueAtTime(0, this.ctx.currentTime + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + idx * 0.06 + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.06 + 1.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + idx * 0.06);
      osc.stop(this.ctx.currentTime + idx * 0.06 + 1.8);
    });
  }
}

// Ekspor instance singleton audio game
export const gameAudio = new AudioSystem();
