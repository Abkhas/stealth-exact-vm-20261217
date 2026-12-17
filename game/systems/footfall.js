// Footfall: soft on tiptoe, clatter on boards; how far a step carries.
'use strict';
function onClatter(x, y) {
  return G.level.clatter.some(c => x > c.x && x < c.x + c.w && y > c.y && y < c.y + c.h);
}
function footfallState() {
  const p = G.player;
  if (!p.moving) return { word: 'SOFT', level: 0.18, radius: 34 };
  if (p.sneaking) return { word: 'SOFT', level: 0.34, radius: 52 };
  if (onClatter(p.x, p.y)) return { word: 'CLATTER', level: 1, radius: 150 };
  return { word: 'CLATTER', level: 0.78, radius: 112 };
}
function emitFootfall() {
  const f = footfallState();
  if (G.loom.masking) return; // looms mask the step
  for (const w of G.wardens) {
    if (dist(w.x, w.y, G.player.x, G.player.y) < f.radius && f.level > 0.5) {
      w.suspicion = clamp(w.suspicion + 7, 0, 100);
      w.investigate = [G.player.x, G.player.y];
    }
  }
  G.clatters.push({ x: G.player.x, y: G.player.y, r: 6, max: f.radius, t: 0 });
}
