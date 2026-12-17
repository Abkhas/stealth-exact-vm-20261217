// Silk and prizes: take with E, the dollars mount in the header.
'use strict';
function drawLoot(ctx) {
  for (const item of G.loot) {
    if (item.taken) continue;
    const x = H.PX + item.x, y = H.PY + item.y;
    ctx.fillStyle = 'rgba(255,214,140,0.20)';
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d9ae'; ctx.fillRect(x - 8, y - 5, 16, 10);
    ctx.strokeStyle = H.gold; ctx.strokeRect(x - 8.5, y - 5.5, 17, 11);
    ctx.fillStyle = '#4a3822'; ctx.fillRect(x - 1, y - 5, 2, 10);
    ctx.fillStyle = H.paleGold; ctx.font = '700 8px ' + H.sans;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('$' + item.value, x, y + 13);
  }
  if (G.prize && !G.prizeTaken) drawPrize(ctx);
}
function tryTake() {
  const p = G.player;
  for (const item of G.loot) {
    if (!item.taken && dist(p.x, p.y, item.x, item.y) < 30) {
      item.taken = true;
      G.lootMoney += item.value;
      G.silkTaken++;
      flashMessage('Silk taken. $' + item.value + '.');
      return true;
    }
  }
  if (G.prize && !G.prizeTaken && dist(p.x, p.y, G.prize[0], G.prize[1]) < 34) {
    if (G.lock && !G.lock.open) { flashMessage('Locked. Hold E with the pick.'); return true; }
    liftPrize();
    return true;
  }
  return false;
}
