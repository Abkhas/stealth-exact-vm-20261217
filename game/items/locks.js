// Locks: hold E with a pick in hand and the tumblers turn, slowly.
'use strict';
function updateLocks(dt) {
  if (!G.lock || G.lock.open || !G.prize) return;
  const near = dist(G.player.x, G.player.y, G.prize[0], G.prize[1]) < 38;
  if (near && Input.down('e') && G.tools.pick > 0) {
    G.lockHold += dt;
    if (G.lockHold > 1.8) {
      G.lock.open = true;
      flashMessage('Lock picked. Take the silk.');
    }
  } else G.lockHold = Math.max(0, G.lockHold - dt * 2);
}
function drawLockProgress(ctx) {
  if (!G.lock || G.lock.open || G.lockHold <= 0) return;
  const x = H.PX + G.prize[0], y = H.PY + G.prize[1] - 30;
  ctx.fillStyle = 'rgba(16,11,13,0.9)'; ctx.fillRect(x - 26, y - 5, 52, 10);
  ctx.strokeStyle = H.border; ctx.strokeRect(x - 25.5, y - 4.5, 51, 9);
  ctx.fillStyle = H.pink; ctx.fillRect(x - 24, y - 3, 48 * clamp(G.lockHold / 1.8, 0, 1), 6);
}
