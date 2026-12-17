// State badges stacked above the player, warden labels above wardens.
'use strict';
function badgePlate(ctx, text, cx, cy, fill, colour, border) {
  ctx.font = '700 10px ' + H.sans;
  const w = ctx.measureText(text).width + 16;
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - 8, w, 16, 3); ctx.fill();
  ctx.strokeStyle = border || colour; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(cx - w / 2 + 0.5, cy - 7.5, w - 1, 15, 3); ctx.stroke();
  ctx.fillStyle = colour; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 0.5);
  return w;
}
function playerBadges() {
  if (G.hud && G.hud.badges) return G.hud.badges;
  const badges = [];
  const foot = footfallState();
  if (G.player.moving && foot.word === 'CLATTER') badges.push({ text: 'CLATTER', fill: '#241016', colour: H.pink });
  if (G.nearMissT > 0) badges.push({ text: 'NEAR MISS', fill: '#2c1f0e', colour: H.amber });
  if (G.player.seen) badges.push({ text: 'SEEN', fill: '#33121a', colour: H.red });
  else if (playerLightWord() === 'IN THE HUSH') badges.push({ text: 'IN THE HUSH', fill: H.greenFill, colour: H.green });
  return badges;
}
function drawBadges(ctx) {
  const p = G.player;
  const badges = playerBadges();
  badges.forEach((b, i) => {
    badgePlate(ctx, b.text, H.PX + p.x, H.PY + p.y - 30 - (badges.length - 1 - i) * 19, b.fill, b.colour);
  });
  if (G.hud && G.hud.seenBadgeBelow) {
    badgePlate(ctx, 'SEEN', H.PX + p.x, H.PY + p.y + 26, '#33121a', H.red);
  }
  for (const w of G.wardens) {
    if (w.suspicion >= 15) {
      badgePlate(ctx, '? ' + Math.round(w.suspicion) + '% ' + w.name,
        H.PX + w.x, H.PY + w.y - 24, '#2c1f0e', H.amber);
    }
  }
  if (G.hud && G.hud.cartLabel && G.cart) {
    badgePlate(ctx, 'CART ROLLS', H.PX + G.cart.x, H.PY + G.cart.y - 40, '#14100c', H.paleGold, H.border);
  }
  if (G.hud && G.hud.tutorial) {
    const text = G.hud.tutorial;
    ctx.font = '11px ' + H.sans;
    const w = ctx.measureText(text).width + 20;
    plate(ctx, H.PX + 18, H.PY + H.PH - 42, w, 24);
    label(ctx, text, H.PX + 28, H.PY + H.PH - 30, H.cream, 11, 'left', 500);
  }
}
