// Vignette and warm pools: the mill stays dark at the corners.
'use strict';
function drawVignette(ctx) {
  const g = ctx.createRadialGradient(512, 320, 260, 512, 320, 720);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, H.W, H.H);
}
