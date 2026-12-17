// Thin meter bars for lamplight and footfall in the right rail.
'use strict';
function meterBar(ctx, x, y, w, frac, colour) {
  ctx.fillStyle = 'rgba(230,221,200,0.14)';
  ctx.fillRect(x, y, w, 5);
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w * clamp(frac, 0, 1), 5);
  ctx.strokeStyle = 'rgba(122,98,56,0.7)'; ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, 4);
}
