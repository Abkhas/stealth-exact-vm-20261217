// Lamplight: how lit the player stands, from lantern pools and cones.
'use strict';
function lightAt(x, y) {
  let light = 0;
  for (const l of G.lanterns) {
    if (!l.lit) continue;
    const d = dist(x, y, l.x, l.y);
    if (d < 60) light = Math.max(light, 1 - d / 60);
  }
  for (const w of G.wardens) {
    const d = dist(x, y, w.x, w.y);
    if (d < 240 && Math.abs(angDiff(Math.atan2(y - w.y, x - w.x), w.angle)) < 0.49) {
      light = Math.max(light, 0.85 * (1 - d / 280));
    }
  }
  return clamp(light, 0, 1);
}
function lightWord(v) { return v < 0.28 ? 'IN THE HUSH' : v < 0.62 ? 'HALF-LIT' : 'LAMPLIGHT'; }
