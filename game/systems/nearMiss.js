// Near miss: a lantern cone edge passes a hand's width from the player.
'use strict';
function checkNearMiss(w, dt) {
  const p = G.player;
  const d = dist(w.x, w.y, p.x, p.y);
  if (d > 200 || w.seen) return;
  const off = Math.abs(angDiff(Math.atan2(p.y - w.y, p.x - w.x), w.angle));
  const edge = Math.abs(off - 0.49);
  if (edge < 0.055 && lineOfSight(w.x, w.y, p.x, p.y) && G.nearMissT <= 0) {
    G.nearMissT = 3.0;
    G.nearMissWarden = w.name;
    G.alarm = clamp(G.alarm + 3, 0, 100);
    say(w, "Who's by the spools?");
  }
}
function updateNearMiss(dt) { G.nearMissT = Math.max(0, G.nearMissT - dt); }
