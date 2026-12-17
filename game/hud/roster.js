// Wardens roster: name left, state and suspicion right, amber underline.
'use strict';
function drawRosterPanel(ctx, x, y, w) {
  plate(ctx, x, y, w, 92);
  iconEye(ctx, x + 16, y + 15, H.gold, false);
  label(ctx, 'WARDENS', x + 28, y + 15, H.gold, 10.5, 'left', 700);
  const rows = (G.hud && G.hud.roster) || G.wardens.map(wd => ({
    name: wd.name, state: wd.state, pct: Math.round(wd.suspicion),
  }));
  rows.slice(0, 4).forEach((r, i) => {
    const ry = y + 34 + i * 15;
    label(ctx, r.name, x + 10, ry, H.cream, 10.5, 'left', 600);
    const searching = r.state === 'SEARCHING' || r.state === 'SEEN';
    label(ctx, searching ? r.state + ' ' + r.pct + '%' : 'ON ROUNDS',
      x + w - 10, ry, searching ? H.amber : H.muted, 9.5, 'right', 700);
    if (searching) {
      ctx.fillStyle = H.amber;
      ctx.fillRect(x + 10, ry + 6, (w - 20) * clamp(r.pct / 100, 0, 1), 2);
    }
  });
  if (rows.length > 4) label(ctx, '+ ' + (rows.length - 4) + ' more on rounds', x + 10, y + 34 + 4 * 15, H.muted, 9.5, 'left', 500);
}
