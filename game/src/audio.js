// audio.js — tiny WebAudio synth: no sound files, everything is generated.
export class Sound {
  constructor() { this.ctx = null; this.muted = false; }
  unlock() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { /* no audio */ } }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  toggleMute() { this.muted = !this.muted; return this.muted; }
  tone(freq, dur, type = 'square', vol = 0.06, slide = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur);
  }
  jump() { this.tone(320, 0.14, 'square', 0.05, 260); }
  dash() { this.tone(500, 0.1, 'sawtooth', 0.04, 300); }
  corn() { this.tone(880, 0.09, 'sine', 0.07); setTimeout(() => this.tone(1320, 0.12, 'sine', 0.06), 70); }
  golden() { [660, 880, 1100, 1320].forEach((f, i) => setTimeout(() => this.tone(f, 0.12, 'triangle', 0.07), i * 80)); }
  hit() { this.tone(160, 0.25, 'sawtooth', 0.09, -90); }
  spotted() { this.tone(220, 0.12, 'square', 0.05, -60); setTimeout(() => this.tone(220, 0.12, 'square', 0.05, -60), 140); }
  win() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => this.tone(f, 0.22, 'triangle', 0.08), i * 130)); }
  lose() { [392, 330, 262, 196].forEach((f, i) => setTimeout(() => this.tone(f, 0.28, 'triangle', 0.07), i * 160)); }
  click() { this.tone(700, 0.05, 'square', 0.04); }
}
