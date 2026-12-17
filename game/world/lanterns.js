// Hanging lanterns with warm glow pools; E pinches the nearest lamp.
'use strict';
function drawLanterns(ctx) {
  for (const l of G.lanterns) {
    const x = H.PX + l.x, y = H.PY + l.y;
    if (l.lit) {
      const g = ctx.createRadialGradient(x, y, 2, x, y, 46);
      g.addColorStop(0, 'rgba(255,205,120,0.34)');
      g.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, 46, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = H.dimGold; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.lineTo(x, y - 6); ctx.stroke();
    ctx.fillStyle = l.lit ? '#ffd98a' : '#3a3128';
    ctx.fillRect(x - 4, y - 6, 8, 11);
    ctx.strokeStyle = H.gold; ctx.strokeRect(x - 4.5, y - 6.5, 9, 12);
    if (l.lit) { ctx.fillStyle = '#fff3cf'; ctx.fillRect(x - 1.5, y - 3, 3, 5); }
  }
}
function nearestLantern(x, y, maxD) {
  let best = null, bd = maxD;
  for (const l of G.lanterns) {
    const d = dist(x, y, l.x, l.y);
    if (d < bd) { bd = d; best = l; }
  }
  return best;
}
