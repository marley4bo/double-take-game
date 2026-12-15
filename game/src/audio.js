// audio.js — tiny WebAudio synth: no sound files, everything is oscillators.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  unlock() { ensure(); },
  click() { tone(660, 0, 0.07, 'triangle', 0.08); },
  found(combo = 0) {
    const base = 523.25 * Math.pow(2, Math.min(combo, 8) / 12);
    tone(base, 0, 0.16, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.22, 'sine', 0.18);
    tone(base * 2, 0.14, 0.3, 'triangle', 0.12);
  },
  wrong() {
    tone(196, 0, 0.18, 'sawtooth', 0.07);
    tone(147, 0.09, 0.24, 'sawtooth', 0.07);
  },
  hint() {
    tone(880, 0, 0.12, 'sine', 0.1);
    tone(1174.66, 0.1, 0.2, 'sine', 0.1);
  },
  tick() { tone(1046.5, 0, 0.05, 'square', 0.035); },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) =>
      tone(f, i * 0.11, 0.34, 'triangle', 0.16));
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.13));
  },
};
