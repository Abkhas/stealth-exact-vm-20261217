// Footer: three tool slots, hands strip, active tool function plate.
'use strict';
function drawFooter(ctx) {
  const hud = G.hud || {};
  const counts = hud.tools || G.tools;
  TOOLS.forEach((tool, i) => {
    const x = 4 + i * 90;
    plate(ctx, x, H.FOOT_Y, 86, 46, G.toolSel === tool.id ? H.gold : H.borderDim);
    label(ctx, String(i + 1), x + 7, H.FOOT_Y + 9, H.dimGold, 8.5, 'left', 700);
    if (tool.id === 'spool') iconSpool(ctx, x + 18, H.FOOT_Y + 24);
    else if (tool.id === 'lint') iconBale(ctx, x + 18, H.FOOT_Y + 24, H.cream);
    else iconKey(ctx, x + 18, H.FOOT_Y + 24);
    label(ctx, tool.name + ' x' + counts[tool.id], x + 32, H.FOOT_Y + 18, H.cream, 11, 'left', 700);
    label(ctx, '-$' + tool.price, x + 32, H.FOOT_Y + 35, H.muted, 10, 'left', 500);
  });
  // hands strip
  plate(ctx, 274, H.FOOT_Y, 214, 46);
  label(ctx, 'HANDS', 284, H.FOOT_Y + 10, H.dimGold, 8.5, 'left', 700);
  const mode = hud.mode || (G.player.sneaking ? 'SNEAKING' : 'WALKING');
  label(ctx, mode, 478, H.FOOT_Y + 10, mode === 'SNEAKING' ? H.green : H.amber, 9.5, 'right', 700);
  label(ctx, 'WASD walk · Shift tiptoe · E take', 284, H.FOOT_Y + 24, H.cream, 9.5, 'left', 500);
  label(ctx, '1-3 tools · click toss · E pinch lamp', 284, H.FOOT_Y + 38, H.muted, 9.5, 'left', 500);
  // active tool plate
  plate(ctx, 492, H.FOOT_Y, 338, 46);
  const active = TOOLS.find(t => t.id === G.toolSel);
  serifLabel(ctx, active.name, 504, H.FOOT_Y + 15, H.gold, 14);
  label(ctx, active.line, 504, H.FOOT_Y + 34, H.cream, 11, 'left', 500);
  if (G.message && G.messageT > 0 && !G.hud) {
    label(ctx, G.message, 820, H.FOOT_Y + 23, H.paleGold, 10.5, 'right', 600);
  }
}
