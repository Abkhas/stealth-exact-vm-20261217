// Loom beat: the looms hum and mask footsteps on a steady cycle.
'use strict';
function updateLoomBeat(dt) {
  G.loom.t += dt;
  const cycle = 4.6, maskSpan = 1.9;
  const phase = G.loom.t % cycle;
  G.loom.masking = phase < maskSpan;
  G.loom.left = G.loom.masking ? maskSpan - phase : cycle - phase;
}
function loomLine() {
  return G.loom.masking
    ? 'Loom beat  MASKS ' + G.loom.left.toFixed(1) + 's'
    : 'Loom beat  beats ' + G.loom.left.toFixed(1) + 's';
}
