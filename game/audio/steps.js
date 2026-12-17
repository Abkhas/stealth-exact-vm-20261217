// Soft synthesized footsteps and clatter, no audio files.
'use strict';
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* silent */ } }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function blip(freq, dur, gain, type) {
  if (!audioCtx) return;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type || 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  o.connect(g).connect(audioCtx.destination);
  o.start(); o.stop(audioCtx.currentTime + dur);
}
function playStep(soft) { blip(soft ? 140 : 210, 0.07, soft ? 0.012 : 0.03, 'triangle'); }
function playClatter() { blip(720, 0.12, 0.05, 'square'); setTimeout(() => blip(540, 0.1, 0.04, 'square'), 70); }
