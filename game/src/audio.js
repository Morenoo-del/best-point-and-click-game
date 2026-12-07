// audio.js — small original sounds, synthesised with WebAudio.
// No audio files, no network: every blip and chime is an oscillator.

let audioContext = null;

function ensureContext() {
  if (audioContext) return audioContext;
  const Ctor = window.AudioContext ?? window.webkitAudioContext;
  if (!Ctor) return null;
  audioContext = new Ctor();
  return audioContext;
}

function tone(freq, startAt, duration, type = 'sine', volume = 0.08) {
  const ctx = ensureContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startAt + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startAt);
  osc.stop(ctx.currentTime + startAt + duration + 0.05);
}

/** A soft click for footsteps and picking up an item. */
export function playClick() {
  tone(620, 0, 0.07, 'triangle', 0.05);
}

/** A warm two-note chime when a puzzle step succeeds. */
export function playSuccessChime() {
  tone(523.25, 0, 0.25, 'sine', 0.09);
  tone(783.99, 0.12, 0.35, 'sine', 0.09);
  tone(1046.5, 0.24, 0.5, 'sine', 0.07);
}

/** A low, gentle thud for a locked door or a wrong use. */
export function playThud() {
  tone(140, 0, 0.18, 'sine', 0.1);
  tone(90, 0.05, 0.22, 'sine', 0.08);
}

/** A soft two-note greeting when a conversation opens. */
export function playGreeting() {
  tone(392, 0, 0.16, 'triangle', 0.06);
  tone(523.25, 0.1, 0.22, 'triangle', 0.06);
}
