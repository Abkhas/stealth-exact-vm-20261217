// Objectives: lift the prize in heists, slip out by the canal door.
'use strict';
function flashMessage(text) { G.message = text; G.messageT = 3.4; }
function updateObjectives(dt) {
  if (G.messageT > 0) G.messageT -= dt;
  const p = G.player, [ex, ey] = G.level.exit;
  if (dist(p.x, p.y, ex - 14, ey) < 30) {
    const heist = ROUNDS[G.round - 1].kind === 'HEIST';
    if (heist && !G.prizeTaken) {
      if (G.messageT <= 0) flashMessage('Lift the prize first.');
    } else if (!p.seen) {
      Save.record(G.round, G.time);
      completeRound();
    } else if (G.messageT <= 0) flashMessage('Seen! Break the line, find dark.');
  }
}
