// Loom hum under the night, started on the first input.
'use strict';
let loomOsc = null;
function startAmbient() {
  ensureAudio();
  if (!audioCtx || loomOsc) return;
  loomOsc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  loomOsc.type = 'triangle'; loomOsc.frequency.value = 58;
  g.gain.value = 0.008;
  loomOsc.connect(g).connect(audioCtx.destination);
  loomOsc.start();
}
