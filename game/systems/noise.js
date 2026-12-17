// Noise events: a thrown spool's clatter draws the nearest warden.
'use strict';
function makeNoise(x, y, radius, label) {
  G.clatters.push({ x, y, r: 8, max: radius, t: 0, label });
  let best = null, bd = radius + 90;
  for (const w of G.wardens) {
    const d = dist(w.x, w.y, x, y);
    if (d < bd) { bd = d; best = w; }
  }
  if (best) {
    best.investigate = [x, y];
    best.suspicion = clamp(best.suspicion + 18, 0, 100);
    say(best, 'What was that?');
  }
  playClatter();
}
function updateNoise(dt) {
  for (const c of G.clatters) { c.t += dt; c.r = Math.min(c.max, c.r + 190 * dt); }
  G.clatters = G.clatters.filter(c => c.t < 1.1);
}
