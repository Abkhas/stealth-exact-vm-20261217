// Dashed hearing rings: how far a step carries, where noise lands.
'use strict';
function drawHearingRing(ctx, x, y, r, colour) {
  ctx.strokeStyle = colour || 'rgba(230,221,200,0.45)';
  ctx.lineWidth = 1; ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.arc(H.PX + x, H.PY + y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}
function drawNoiseRings(ctx) {
  for (const c of G.clatters) {
    const a = clamp(1 - c.t / 1.1, 0, 1);
    drawHearingRing(ctx, c.x, c.y, c.r, 'rgba(255,77,141,' + (0.65 * a).toFixed(2) + ')');
    if (c.label) {
      ctx.fillStyle = H.pink; ctx.font = '700 10px ' + H.sans;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(c.label, H.PX + c.x, H.PY + c.y - c.r - 8);
    }
  }
}
