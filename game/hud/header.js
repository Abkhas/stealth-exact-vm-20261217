// Header band: level plate, HUSHMILL brand, alarm plate, timer and loot.
'use strict';
function drawHeader(ctx) {
  const hud = G.hud || {};
  const round = ROUNDS[G.round - 1];
  plate(ctx, 4, 4, 232, 38);
  circledNumber(ctx, G.round, 20, 23, 11);
  serifLabel(ctx, round.name, 38, 16, H.cream, 15);
  ctx.fillStyle = H.gold;
  ctx.beginPath(); ctx.moveTo(38, 30); ctx.lineTo(43, 33); ctx.lineTo(38, 36); ctx.closePath(); ctx.fill();
  label(ctx, objectiveText(), 47, 33, H.muted, 10.5, 'left', 500);
  // brand
  ctx.fillStyle = H.gold; ctx.font = '700 11px ' + H.serif;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('H U S H M I L L', 278, 23);
  // alarm plate
  plate(ctx, 322, 4, 290, 38);
  label(ctx, 'ALARM', 332, 23, H.gold, 11, 'left', 700);
  const alarm = hud.alarm !== undefined ? hud.alarm : Math.round(G.alarm);
  ctx.strokeStyle = 'rgba(122,98,56,0.6)'; ctx.strokeRect(381.5, 13.5, 151, 17);
  const segs = alarmSegments(alarm);
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = i < segs ? (alarm > 55 ? H.red : '#7ee787') : 'rgba(230,221,200,0.13)';
    ctx.fillRect(382 + i * 7.5, 14, 6, 16);
  }
  label(ctx, alarm + '%', 602, 16, H.cream, 13, 'right', 700);
  label(ctx, alarmWord(alarm), 602, 32, H.muted, 10, 'right', 500);
  // timer / loot plate
  plate(ctx, 616, 4, 214, 38);
  ctx.fillStyle = H.cream; ctx.font = '700 24px ' + H.sans;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(hud.timer || fmtTime(G.time), 626, 24);
  ctx.fillStyle = H.paleGold; ctx.font = '700 17px ' + H.sans;
  ctx.textAlign = 'right';
  ctx.fillText('$' + (hud.loot !== undefined ? hud.loot : G.lootMoney), 820, 24);
}
