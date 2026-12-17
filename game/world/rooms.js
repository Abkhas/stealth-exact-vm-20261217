// Named room plates and the cyan canal door on the right wall.
'use strict';
function drawRoomPlates(ctx) {
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const r of G.level.rooms) {
    if (!r.name) continue;
    ctx.font = '600 11px ' + H.sans;
    const w = ctx.measureText(r.name).width + 18;
    const cx = H.PX + r.x + r.w / 2, cy = H.PY + r.y + r.h / 2 + (r.plateDy || 0);
    ctx.fillStyle = 'rgba(16,11,13,0.88)';
    ctx.fillRect(cx - w / 2, cy - 9, w, 18);
    ctx.strokeStyle = H.borderDim; ctx.lineWidth = 1;
    ctx.strokeRect(cx - w / 2 + 0.5, cy - 8.5, w - 1, 17);
    ctx.fillStyle = H.cream;
    ctx.fillText(r.name, cx, cy + 0.5);
  }
  // canal door: the one way out, always cyan
  const [ex, ey] = G.level.exit;
  ctx.fillStyle = 'rgba(10,30,36,0.9)';
  ctx.fillRect(H.PX + ex - 8, H.PY + ey - 26, 14, 52);
  ctx.strokeStyle = H.cyan; ctx.strokeRect(H.PX + ex - 7.5, H.PY + ey - 25.5, 13, 51);
  ctx.save();
  ctx.translate(H.PX + ex - 16, H.PY + ey); ctx.rotate(-Math.PI / 2);
  ctx.font = '700 11px ' + H.sans; ctx.fillStyle = H.cyan;
  ctx.fillText('CANAL DOOR', 0, 0);
  ctx.restore();
  if (G.level.exitNote && !G.prizeTaken) {
    ctx.font = '10px ' + H.sans; ctx.fillStyle = H.muted; ctx.textAlign = 'right';
    ctx.fillText(G.level.exitNote, H.PX + H.PW - 14, H.PY + H.PH - 16);
    ctx.textAlign = 'center';
  }
}
