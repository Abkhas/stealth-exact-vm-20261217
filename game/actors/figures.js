// Small top-down figures: hooded player, wardens with a lantern in hand.
'use strict';
function drawFigure(ctx, x, y, angle, coat, trim) {
  const sx = H.PX + x, sy = H.PY + y;
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath(); ctx.ellipse(sx, sy + 8, 10, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = coat;
  ctx.beginPath(); ctx.arc(sx, sy, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = trim; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#e8d9ae';
  ctx.beginPath(); ctx.arc(sx + Math.cos(angle) * 3, sy + Math.sin(angle) * 3, 4, 0, Math.PI * 2); ctx.fill();
  // shoulders toward facing
  ctx.strokeStyle = trim; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx + Math.cos(angle + 2.2) * 8, sy + Math.sin(angle + 2.2) * 8);
  ctx.lineTo(sx + Math.cos(angle - 2.2) * 8, sy + Math.sin(angle - 2.2) * 8);
  ctx.stroke();
}
function drawPlayerFigure(ctx) {
  const p = G.player;
  const hidden = lightAt(p.x, p.y) < 0.28 && !p.seen;
  if (hidden || G.hud) {
    ctx.strokeStyle = H.green; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(H.PX + p.x, H.PY + p.y, 13, 0, Math.PI * 2); ctx.stroke();
  }
  drawFigure(ctx, p.x, p.y, p.angle, '#1d3a24', H.green);
}
function drawWardenFigure(ctx, w) {
  drawFigure(ctx, w.x, w.y, w.angle, '#4a2226', '#c98a5a');
  // lantern in the leading hand
  const lx = H.PX + w.x + Math.cos(w.angle) * 13, ly = H.PY + w.y + Math.sin(w.angle) * 13;
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(lx - 3, ly - 4, 6, 8);
  ctx.strokeStyle = H.gold; ctx.lineWidth = 1; ctx.strokeRect(lx - 3.5, ly - 4.5, 7, 9);
}
