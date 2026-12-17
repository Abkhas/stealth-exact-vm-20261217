// Silk-bale stacks, loom frames and spool shelves: cover you can read.
'use strict';
function drawBale(ctx, b) {
  const x = H.PX + b.x, y = H.PY + b.y;
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(x + 3, y + b.h - 3, b.w, 5);
  for (let i = 0; i < b.n; i++) {
    const by = y + b.h - 13 - i * 11;
    ctx.fillStyle = i % 2 ? '#74879c' : '#b3aa98';
    ctx.fillRect(x + (i % 2) * 3, by, b.w - (i % 2) * 6, 12);
    ctx.strokeStyle = 'rgba(40,30,20,0.65)';
    ctx.strokeRect(x + (i % 2) * 3 + 0.5, by + 0.5, b.w - (i % 2) * 6 - 1, 11);
    ctx.fillStyle = '#4a3822';
    ctx.fillRect(x + 12, by, 4, 12); ctx.fillRect(x + b.w - 16, by, 4, 12);
    ctx.fillStyle = 'rgba(255,244,214,0.35)';
    ctx.fillRect(x + (i % 2) * 3, by, b.w - (i % 2) * 6, 2);
  }
}
function drawLoom(ctx, l) {
  const x = H.PX + l.x, y = H.PY + l.y;
  ctx.strokeStyle = 'rgba(216,184,120,0.5)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, l.w, l.h);
  ctx.strokeStyle = 'rgba(230,221,200,0.28)';
  ctx.lineWidth = 1;
  for (let i = 6; i < l.w; i += 7) {
    ctx.beginPath(); ctx.moveTo(x + i, y + 2); ctx.lineTo(x + i, y + l.h - 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(216,184,120,0.7)';
  ctx.fillRect(x, y + l.h / 2 - 1, l.w, 2);
}
function drawProps(ctx) {
  for (const l of G.level.looms) drawLoom(ctx, l);
  for (const b of G.bales) drawBale(ctx, b);
}
