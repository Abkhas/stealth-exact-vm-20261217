// The Moonmoth Silk: the heist prize under a pink-glowing lock.
'use strict';
function drawPrize(ctx) {
  const x = H.PX + G.prize[0], y = H.PY + G.prize[1];
  const g = ctx.createRadialGradient(x, y, 2, x, y, 34);
  g.addColorStop(0, 'rgba(255,77,141,0.45)'); g.addColorStop(1, 'rgba(255,77,141,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2e7ff'; ctx.fillRect(x - 13, y - 9, 26, 18);
  ctx.strokeStyle = H.pink; ctx.lineWidth = 1.5; ctx.strokeRect(x - 13.5, y - 9.5, 27, 19);
  ctx.fillStyle = H.pink;
  ctx.beginPath(); ctx.arc(x, y - 2, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 1, y - 2, 2, 7);
  ctx.fillStyle = H.cream; ctx.font = '700 8px ' + H.sans;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('MOONMOTH SILK', x, y + 18);
}
function liftPrize() {
  G.prizeTaken = true;
  G.lootMoney += 250;
  flashMessage('Moonmoth Silk lifted. Out by the canal door.');
}
