// Detection and recovery: seen raises alarm, breaking sight recovers.
'use strict';
function updateDetection(dt) {
  let anySeen = false;
  for (const w of G.wardens) {
    updateSuspicion(w, dt);
    if (w.seen) {
      anySeen = true;
      w.investigate = [G.player.x, G.player.y];
      if (G.seenT <= 0) { G.bells = Math.min(3, G.bells + 1); playBell(); }
    }
    checkNearMiss(w, dt);
  }
  G.player.seen = anySeen;
  if (anySeen) {
    G.seenT = 2.5;
    G.alarm = clamp(G.alarm + 14 * dt, 0, 100);
  } else {
    G.seenT = Math.max(0, G.seenT - dt);
    G.alarm = clamp(G.alarm - 2.2 * dt, 0, 100);
    if (G.alarm < 5) G.bells = 0;
  }
}
