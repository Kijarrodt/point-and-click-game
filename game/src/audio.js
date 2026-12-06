// audio.js — tiny synthesised sounds, made with the Web Audio API at run time.
// No sound files are shipped, so the game stays offline and self-contained.
// Everything is guarded: if audio is unavailable the game simply plays silent.

export class SoundBoard {
  constructor() {
    this.ctx = null;
  }

  unlock() {
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') void this.ctx.resume();
    } catch {
      this.ctx = null;
    }
  }

  tone(freq, start, dur, type = 'sine', gain = 0.12) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(gain, this.ctx.currentTime + start);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + start + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + start);
      osc.stop(this.ctx.currentTime + start + dur + 0.02);
    } catch {
      // Silence is fine; never let a sound break the game.
    }
  }

  play(name) {
    if (!this.ctx) return;
    switch (name) {
      case 'click':
        this.tone(660, 0, 0.07, 'triangle', 0.06);
        break;
      case 'pickup':
        this.tone(523, 0, 0.12, 'sine');
        this.tone(784, 0.09, 0.16, 'sine');
        break;
      case 'talk':
        this.tone(392, 0, 0.08, 'triangle', 0.05);
        this.tone(330, 0.08, 0.1, 'triangle', 0.05);
        break;
      case 'pour':
        this.tone(220, 0, 0.3, 'sine', 0.07);
        this.tone(180, 0.1, 0.3, 'sine', 0.06);
        break;
      case 'open':
        this.tone(196, 0, 0.18, 'triangle', 0.08);
        this.tone(294, 0.14, 0.2, 'triangle', 0.08);
        break;
      case 'wrong':
        this.tone(160, 0, 0.16, 'sawtooth', 0.04);
        break;
      case 'win':
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.12, 0.32, 'sine', 0.1));
        break;
      default:
        break;
    }
  }
}
