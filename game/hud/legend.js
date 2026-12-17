// On the mill floor: the legend rows, exact wording per round.
'use strict';
const LEGEND_ROWS = {
  cone: ['cone', 'warden + lantern cone'],
  bales: ['bale', 'silk bales: hide here'],
  lamp: ['lantern', 'lamplight: you show'],
  step: ['ring', 'how far a step carries'],
  eye: ['eye', 'brass eye: calls wardens'],
  spool: ['spool', 'spool: toss to lure'],
  silk: ['key', 'silk & prizes: take'],
};
function legendKeys() {
  if (G.hud && G.hud.legend) return G.hud.legend;
  const keys = ['cone', 'bales', 'lamp', 'step'];
  if (G.level.brassEye) keys.push('eye');
  keys.push('spool', 'silk');
  return keys;
}
function drawLegendPanel(ctx, x, y, w) {
  plate(ctx, x, y, w, 132);
  label(ctx, 'ON THE MILL FLOOR', x + 10, y + 15, H.gold, 10, 'left', 700);
  legendKeys().forEach((key, i) => {
    const [icon, text] = LEGEND_ROWS[key];
    const ry = y + 34 + i * 15;
    if (icon === 'cone') iconCone(ctx, x + 16, ry);
    else if (icon === 'bale') iconBale(ctx, x + 16, ry);
    else if (icon === 'lantern') iconLantern(ctx, x + 16, ry);
    else if (icon === 'ring') iconRing(ctx, x + 16, ry);
    else if (icon === 'eye') iconEye(ctx, x + 16, ry, H.amber, false);
    else if (icon === 'spool') iconSpool(ctx, x + 16, ry);
    else iconKey(ctx, x + 16, ry);
    label(ctx, text, x + 30, ry, H.cream, 10, 'left', 500);
  });
}
