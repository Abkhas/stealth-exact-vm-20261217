// Brass eye: a watched lens that calls wardens if you cross it lit.
'use strict';
function updateBrassEye(dt) {
  const eye = G.level.brassEye;
  if (!eye) return;
  const d = dist(G.player.x, G.player.y, eye[0], eye[1]);
  G.brassEyeHot = d < 86 && lightAt(G.player.x, G.player.y) > 0.3 && lineOfSight(eye[0], eye[1], G.player.x, G.player.y);
  if (G.brassEyeHot) {
    G.eyeT = (G.eyeT || 0) + dt;
    if (G.eyeT > 1.2) {
      G.eyeT = 0;
      G.bells = Math.min(3, G.bells + 1);
      for (const w of G.wardens) w.investigate = [G.player.x, G.player.y];
      flashMessage('The brass eye calls the wardens.');
      playBell();
    }
  } else G.eyeT = 0;
}
function drawBrassEye(ctx) {
  const eye = G.level.brassEye;
  if (!eye) return;
  const x = H.PX + eye[0], y = H.PY + eye[1];
  ctx.fillStyle = '#2c2118';
  ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = H.gold; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = G.brassEyeHot ? H.red : H.amber;
  ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#14100c';
  ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
}
