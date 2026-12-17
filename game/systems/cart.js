// Bobbin cart: cover that moves, rolling its rail across the floor.
'use strict';
function updateCart(dt) {
  const c = G.cart;
  if (!c) return;
  c.x += c.dir * c.speed * dt;
  if (c.x > c.x2) { c.x = c.x2; c.dir = -1; }
  if (c.x < c.x1) { c.x = c.x1; c.dir = 1; }
}
function drawCart(ctx) {
  const c = G.cart;
  if (!c) return;
  ctx.strokeStyle = 'rgba(216,184,120,0.6)'; ctx.lineWidth = 2;
  for (const dy of [-14, 14]) {
    ctx.beginPath();
    ctx.moveTo(H.PX + c.x1 - 50, H.PY + c.y + dy);
    ctx.lineTo(H.PX + c.x2 + 50, H.PY + c.y + dy);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(154,130,86,0.5)'; ctx.lineWidth = 1;
  for (let x = c.x1 - 40; x < c.x2 + 50; x += 26) {
    ctx.beginPath(); ctx.moveTo(H.PX + x, H.PY + c.y - 18); ctx.lineTo(H.PX + x, H.PY + c.y + 18); ctx.stroke();
  }
  const x = H.PX + c.x, y = H.PY + c.y;
  ctx.fillStyle = '#2c2118'; ctx.fillRect(x - 36, y - 22, 72, 44);
  ctx.strokeStyle = H.border; ctx.strokeRect(x - 35.5, y - 21.5, 71, 43);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#8fa3b8' : '#cfc8b8';
    ctx.beginPath(); ctx.arc(x - 24 + i * 16, y - 4, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4a3822'; ctx.stroke();
    ctx.fillStyle = '#4a3822'; ctx.fillRect(x - 25 + i * 16, y - 13, 2, 18);
  }
  ctx.fillStyle = H.paleGold; ctx.font = '700 9px ' + H.sans;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('BOBBIN CART', x, y + 14);
  for (const dx of [-26, 26]) {
    ctx.fillStyle = '#14100c';
    ctx.beginPath(); ctx.arc(x + dx, y + 24, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = H.gold; ctx.stroke();
  }
}
