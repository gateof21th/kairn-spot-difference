// Synthesized WebAudio feedback — no audio files, nothing to load.
// A soft marimba-ish chime for finds, a dull thunk for misses, and a
// little rising arpeggio when a scene is cleared.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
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

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];

export function playFind(foundCount) {
  const note = SCALE[Math.min(foundCount - 1, SCALE.length - 1)];
  tone(note, 0, 0.42, 'triangle', 0.2);
  tone(note * 2, 0.02, 0.3, 'sine', 0.07);
  tone(note / 2, 0, 0.25, 'sine', 0.08);
}

export function playMiss() {
  tone(147, 0, 0.22, 'sine', 0.18);
  tone(110, 0.03, 0.26, 'triangle', 0.12);
}

export function playHint() {
  tone(1046.5, 0, 0.3, 'sine', 0.1);
  tone(1567.98, 0.12, 0.38, 'sine', 0.1);
}

export function playClear() {
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => tone(f, i * 0.11, 0.55, 'triangle', 0.18));
}

export function playTick() {
  tone(1567.98, 0, 0.08, 'sine', 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
