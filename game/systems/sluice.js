// Sluice lift: the canal sluice raises the prize platform in heists.
'use strict';
function drawSluice(ctx) {
  if (!G.level.sluice) return;
  const x = H.PX + 640, y = H.PY + 300;
  ctx.strokeStyle = 'rgba(57,213,232,0.45)'; ctx.lineWidth = 2;
  ctx.strokeRect(x, y, 90, 34);
  ctx.strokeStyle = 'rgba(57,213,232,0.25)';
  for (let i = 8; i < 90; i += 12) {
    ctx.beginPath(); ctx.moveTo(x + i, y + 4); ctx.lineTo(x + i - 6, y + 30); ctx.stroke();
  }
  ctx.fillStyle = H.muted; ctx.font = '9px ' + H.sans;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('SLUICE LIFT', x + 45, y + 44);
}
