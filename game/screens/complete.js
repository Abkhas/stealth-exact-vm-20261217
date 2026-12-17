// Round complete: out by the canal door, time against par.
'use strict';
function drawComplete(ctx) {
  drawMaze(ctx); drawHeader(ctx); drawRail(ctx); drawFooter(ctx);
  ctx.fillStyle = 'rgba(6,4,3,0.68)'; ctx.fillRect(0, 0, H.W, H.H);
  plate(ctx, 312, 210, 400, 210, H.border);
  const round = ROUNDS[G.round - 1];
  serifLabel(ctx, G.round >= 7 ? 'Out, by the canal door.' : 'Out unseen.', 512, 252, H.gold, 28, 'center');
  label(ctx, round.name + ' · ' + fmtTime(G.time) + ' · par ' + round.parText, 512, 292, H.cream, 13, 'center', 600);
  label(ctx, 'Silk $' + G.lootMoney + ' · alarm ' + Math.round(G.alarm) + '% · bells ' + G.bells, 512, 318, H.muted, 12, 'center', 500);
  label(ctx, G.round >= 7 ? 'ENTER title' : 'ENTER next round', 512, 366, H.green, 14, 'center', 700);
}
