// On site: live mill-system timers, loom beat, bells, lamp-lighter, cart.
'use strict';
function onSiteLines() {
  if (G.hud && G.hud.onSite) return G.hud.onSite;
  const lines = [loomLine(), bellLine()];
  lines.push('Lamp-lighter ' + G.level.lampLighter + ' · E snuff');
  if (G.cart) lines.push('Bobbin cart  ROLLING');
  if (G.level.sluice) lines.push('Sluice lift prize');
  return lines.slice(0, 4);
}
function drawOnSitePanel(ctx, x, y, w) {
  plate(ctx, x, y, w, 78);
  label(ctx, 'ON SITE', x + 10, y + 15, H.gold, 10.5, 'left', 700);
  onSiteLines().forEach((line, i) => {
    const ry = y + 33 + i * 15;
    const hot = line.includes('MASKS') || line.includes('ROLLING');
    label(ctx, line, x + 10, ry, hot ? H.green : H.cream, 10, 'left', hot ? 700 : 500);
  });
}
