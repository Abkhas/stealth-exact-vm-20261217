// Rounds list screen reached with L from the title.
'use strict';
function drawRoundsList(ctx) {
  drawTitleGhost(ctx);
  ctx.fillStyle = 'rgba(6,4,3,0.78)'; ctx.fillRect(0, 0, H.W, H.H);
  serifLabel(ctx, 'HUSHMILL', 512, 90, H.gold, 40, 'center');
  label(ctx, "THE NIGHT'S ROUNDS", 512, 128, H.dimGold, 11, 'center', 700);
  drawTitleRoundsPanel(ctx, 347, 160, 330, 230);
  label(ctx, 'Press 1-7 to walk a round · ENTER back', 512, 440, H.green, 13, 'center', 700);
  ctx.font = 'italic 14px ' + H.serif; ctx.fillStyle = H.muted; ctx.textAlign = 'center';
  ctx.fillText('7 rounds · 29 wardens · 6 mill systems · one way out, by the canal door', 512, 596);
}
