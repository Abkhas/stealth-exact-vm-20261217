// Rounds checklist: previous checked, current gold, next muted.
'use strict';
function drawRoundsPanel(ctx, x, y, w) {
  plate(ctx, x, y, w, 84);
  label(ctx, 'ROUNDS ' + G.round + '/7', x + 10, y + 15, H.gold, 10.5, 'left', 700);
  const rows = [];
  if (G.round > 1) rows.push({ r: ROUNDS[G.round - 2], mark: 'check' });
  rows.push({ r: ROUNDS[G.round - 1], mark: 'play' });
  if (G.round < 7) rows.push({ r: ROUNDS[G.round], mark: 'next' });
  rows.forEach((row, i) => {
    const ry = y + 35 + i * 17;
    if (row.mark === 'check') {
      ctx.strokeStyle = H.green; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 10, ry); ctx.lineTo(x + 14, ry + 4); ctx.lineTo(x + 20, ry - 5); ctx.stroke();
      label(ctx, row.r.n + '. ' + row.r.name, x + 26, ry, H.muted, 10.5, 'left', 500);
    } else if (row.mark === 'play') {
      ctx.fillStyle = H.gold;
      ctx.beginPath(); ctx.moveTo(x + 11, ry - 5); ctx.lineTo(x + 19, ry); ctx.lineTo(x + 11, ry + 5); ctx.closePath(); ctx.fill();
      label(ctx, row.r.n + '. ' + row.r.name, x + 26, ry, H.paleGold, 10.5, 'left', 700);
    } else {
      label(ctx, row.r.n + '. ' + row.r.name, x + 26, ry, H.muted, 10.5, 'left', 500);
    }
  });
}
