// Dotted patrol routes with numbered waypoint circles you can learn.
'use strict';
function drawPatrols(ctx) {
  for (const w of G.wardens) {
    if (w.route.length < 2) continue;
    ctx.strokeStyle = 'rgba(216,184,120,0.55)';
    ctx.lineWidth = 1.5; ctx.setLineDash([2, 5]);
    ctx.beginPath();
    w.route.forEach(([x, y], i) => i ? ctx.lineTo(H.PX + x, H.PY + y) : ctx.moveTo(H.PX + x, H.PY + y));
    if (w.route.length > 2) ctx.closePath();
    ctx.stroke(); ctx.setLineDash([]);
    w.route.forEach(([x, y], i) => {
      ctx.fillStyle = '#14100c';
      ctx.beginPath(); ctx.arc(H.PX + x, H.PY + y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = H.dimGold; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = H.paleGold; ctx.font = '700 9px ' + H.sans;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), H.PX + x, H.PY + y + 0.5);
    });
  }
}
