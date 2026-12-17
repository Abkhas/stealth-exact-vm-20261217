// The maze: floor, rugs, patrols, cones, props, actors, badges, speech.
'use strict';
function drawMaze(ctx) {
  ctx.save();
  ctx.beginPath(); ctx.rect(H.PX, H.PY, H.PW, H.PH); ctx.clip();
  drawFloor(ctx);
  drawRugs(ctx);
  drawSluice(ctx);
  drawPatrols(ctx);
  drawWalls(ctx);
  drawCones(ctx);
  drawCart(ctx);
  drawProps(ctx);
  drawLoot(ctx);
  drawBrassEye(ctx);
  drawLanterns(ctx);
  drawThrowables(ctx);
  drawNoiseRings(ctx);
  if (G.hud && G.hud.hearingR) {
    drawHearingRing(ctx, G.player.x, G.player.y, G.hud.hearingR, 'rgba(230,221,200,0.5)');
  } else if (G.player.moving) {
    drawHearingRing(ctx, G.player.x, G.player.y, footfallState().radius, 'rgba(230,221,200,0.28)');
  }
  for (const w of G.wardens) drawWardenFigure(ctx, w);
  drawPlayerFigure(ctx);
  drawParticles(ctx);
  drawRoomPlates(ctx);
  drawLockProgress(ctx);
  drawBadges(ctx);
  drawSpeech(ctx);
  ctx.restore();
  ctx.strokeStyle = H.borderDim; ctx.lineWidth = 1;
  ctx.strokeRect(H.PX - 0.5, H.PY - 0.5, H.PW + 1, H.PH + 1);
}
