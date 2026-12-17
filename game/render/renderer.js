// Renderer: picks the screen, frames the playfield with golden UI.
'use strict';
function renderGame(ctx) {
  ctx.fillStyle = H.page;
  ctx.fillRect(0, 0, H.W, H.H);
  if (G.screen === 'title') { drawTitle(ctx); drawVignette(ctx); return; }
  if (G.screen === 'rounds') { drawRoundsList(ctx); drawVignette(ctx); return; }
  if (G.screen === 'complete') { drawComplete(ctx); return; }
  drawMaze(ctx);
  drawHeader(ctx);
  drawRail(ctx);
  drawFooter(ctx);
  drawVignette(ctx);
  if (G.paused) drawPause(ctx);
}
