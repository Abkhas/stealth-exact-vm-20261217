// Tiny drawn gold icons: lantern, bale, eye, spool, key, bell.
'use strict';
function iconLantern(ctx, x, y, colour) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.2;
  ctx.strokeRect(x - 3.5, y - 5, 7, 10);
  ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y - 8); ctx.stroke();
  ctx.fillStyle = colour || H.gold; ctx.fillRect(x - 1, y - 2, 2, 4);
}
function iconBale(ctx, x, y, colour) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.2;
  ctx.strokeRect(x - 6, y - 4, 12, 8);
  ctx.beginPath(); ctx.moveTo(x - 2, y - 4); ctx.lineTo(x - 2, y + 4);
  ctx.moveTo(x + 2, y - 4); ctx.lineTo(x + 2, y + 4); ctx.stroke();
}
function iconEye(ctx, x, y, colour, off) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.ellipse(x, y, 7, 4, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = colour || H.gold;
  ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
  if (off) { ctx.beginPath(); ctx.moveTo(x - 7, y + 5); ctx.lineTo(x + 7, y - 5); ctx.stroke(); }
}
function iconSpool(ctx, x, y, colour) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.2;
  ctx.strokeRect(x - 5, y - 6, 10, 12);
  ctx.beginPath();
  for (let i = -3; i <= 3; i += 3) { ctx.moveTo(x - 5, y + i); ctx.lineTo(x + 5, y + i); }
  ctx.stroke();
}
function iconKey(ctx, x, y, colour) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(x - 4, y, 3.5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 1, y); ctx.lineTo(x + 7, y);
  ctx.moveTo(x + 4, y); ctx.lineTo(x + 4, y + 3.5);
  ctx.moveTo(x + 7, y); ctx.lineTo(x + 7, y + 3.5); ctx.stroke();
}
function iconBell(ctx, x, y, colour) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(x, y - 1, 5, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 6, y + 3); ctx.lineTo(x + 6, y + 3); ctx.stroke();
  ctx.fillStyle = colour || H.gold;
  ctx.beginPath(); ctx.arc(x, y + 6, 1.6, 0, Math.PI * 2); ctx.fill();
}
function iconCone(ctx, x, y, colour) {
  ctx.fillStyle = colour || 'rgba(255,190,90,0.55)';
  ctx.beginPath(); ctx.moveTo(x - 6, y);
  ctx.lineTo(x + 7, y - 5); ctx.lineTo(x + 7, y + 5); ctx.closePath(); ctx.fill();
}
function iconRing(ctx, x, y, colour) {
  ctx.strokeStyle = colour || H.muted; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
}
