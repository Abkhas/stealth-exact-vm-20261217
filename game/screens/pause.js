// Pause plate over the darkened mill floor.
'use strict';
function drawPause(ctx) {
  ctx.fillStyle = 'rgba(6,4,3,0.66)'; ctx.fillRect(0, 0, H.W, H.H);
  plate(ctx, 362, 240, 300, 150, H.border);
  serifLabel(ctx, 'Hush.', 512, 282, H.gold, 30, 'center');
  label(ctx, 'P / Esc resume · R restart round', 512, 326, H.cream, 12, 'center', 500);
  label(ctx, 'WASD walk · Shift tiptoe · E take / pinch lamp', 512, 352, H.muted, 11, 'center', 500);
}
