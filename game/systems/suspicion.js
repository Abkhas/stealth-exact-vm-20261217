// Suspicion per warden: rises in the cone, decays out of sight.
'use strict';
function say(w, text) { w.bubble = text; w.bubbleT = 3.2; }
function updateSuspicion(w, dt) {
  const p = G.player;
  const d = dist(w.x, w.y, p.x, p.y);
  const inCone = d < 245 && Math.abs(angDiff(Math.atan2(p.y - w.y, p.x - w.x), w.angle)) < 0.49
    && lineOfSight(w.x, w.y, p.x, p.y);
  const lit = lightAt(p.x, p.y);
  const smoked = G.smoke && dist(p.x, p.y, G.smoke.x, G.smoke.y) < 70;
  if (inCone && !smoked) {
    const rate = (1.5 - d / 245) * (0.45 + lit) * (p.sneaking ? 0.55 : 1) * 55;
    const before = w.suspicion;
    w.suspicion = clamp(w.suspicion + rate * dt, 0, 100);
    if (before < 20 && w.suspicion >= 20) say(w, w.name === 'HASK' ? "Who's by the spools?" : 'Come out of the bales.');
    if (w.suspicion >= 45 && w.state === 'ON ROUNDS') w.investigate = [p.x, p.y];
  } else {
    w.suspicion = clamp(w.suspicion - 9 * dt, 0, 100);
  }
  w.seen = w.suspicion >= 100;
  w.state = w.seen ? 'SEEN' : w.suspicion >= 20 ? 'SEARCHING' : 'ON ROUNDS';
  return inCone;
}
