// Title campaign screen: giant gold HUSHMILL over a ghost of the maze.
'use strict';
function drawTitleGhost(ctx) {
  ctx.fillStyle = H.page; ctx.fillRect(0, 0, H.W, H.H);
  const ghost = LEVELS[1];
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.translate(90, 40);
  for (const r of ghost.rooms) {
    ctx.fillStyle = '#1a130e'; ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = '#6b5636'; ctx.strokeRect(r.x, r.y, r.w, r.h);
  }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.5;
  label(ctx, 'WASH ROOM', 150, 150, H.muted, 11, 'center', 600);
  label(ctx, 'BLEACH ROOM', 150, 470, H.muted, 11, 'center', 600);
  ctx.fillStyle = H.cyan; ctx.font = '700 11px ' + H.sans; ctx.textAlign = 'center';
  ctx.fillText('CANAL DOOR', 920, 320);
  ctx.restore();
  drawHearingRing(ctx, 130, 320, 90, 'rgba(230,221,200,0.25)');
}
function diamond(ctx, cx, cy, s, colour) {
  ctx.fillStyle = colour || H.gold;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
  ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore();
}
function drawTitle(ctx) {
  drawTitleGhost(ctx);
  ctx.fillStyle = 'rgba(6,4,3,0.62)'; ctx.fillRect(0, 0, H.W, H.H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = H.gold; ctx.font = '600 13px ' + H.sans;
  ctx.fillText('A  N I G H T  I N  T H E  S I L K  W O R K S', 512, 92);
  diamond(ctx, 512, 112, 7);
  const grad = ctx.createLinearGradient(0, 120, 0, 210);
  grad.addColorStop(0, '#f4e3b2'); grad.addColorStop(0.55, '#d8b878'); grad.addColorStop(1, '#9a7434');
  ctx.font = '700 122px ' + H.serif;
  try { ctx.letterSpacing = '16px'; } catch (e) { /* older canvas */ }
  ctx.shadowColor = 'rgba(216,184,120,0.45)'; ctx.shadowBlur = 26;
  ctx.fillStyle = grad;
  ctx.fillText('HUSHMILL', 512, 168);
  ctx.shadowBlur = 0;
  try { ctx.letterSpacing = '0px'; } catch (e) { /* older canvas */ }
  diamond(ctx, 512, 222, 7);
  serifLabel(ctx, 'Walk with the looms. Pinch the lamps. Mind the bell.', 512, 246, H.cream, 17, 'center', true);
  drawTitleRoundsPanel(ctx, 150, 330, 330, 196);
  drawTitleHandsPanel(ctx, 495, 330, 330, 196);
  ctx.fillStyle = H.green; ctx.font = '700 14px ' + H.sans;
  ctx.fillText('ENTER start        L rounds', 512, 560);
  // footer counts, numbers bold cream inside the italic line
  ctx.font = 'italic 14px ' + H.serif; ctx.fillStyle = H.muted;
  ctx.fillText('7 rounds · 29 wardens · 6 mill systems · one way out, by the canal door', 512, 596);
}
function drawTitleRoundsPanel(ctx, x, y, w, h) {
  plate(ctx, x, y, w, h);
  label(ctx, "THE NIGHT'S ROUNDS", x + w / 2, y + 20, H.gold, 11, 'center', 700);
  ROUNDS.forEach((r, i) => {
    const ry = y + 48 + i * 21;
    circledNumber(ctx, r.n, x + 26, ry, 9);
    serifLabel(ctx, r.name, x + 46, ry, H.cream, 14);
    const heist = r.kind === 'HEIST';
    label(ctx, (heist ? 'HEIST' : 'stealth') + ' · par ' + r.parText,
      x + w - 16, ry, heist ? '#e08ac2' : H.muted, 10.5, 'right', heist ? 700 : 500);
  });
}
function drawTitleHandsPanel(ctx, x, y, w, h) {
  plate(ctx, x, y, w, h);
  label(ctx, 'THE HANDS', x + w / 2, y + 20, H.gold, 11, 'center', 700);
  const rows = [
    ['WASD / arrows', 'move'],
    ['Shift', 'sneak: slow, quiet steps'],
    ['E', 'take · hold to pick a lock'],
    ['1 2 3', 'spool · lint · pick'],
    ['Mouse + click', 'aim and toss'],
    ['P / Esc · R', 'pause · restart'],
  ];
  rows.forEach(([key, what], i) => {
    const ry = y + 52 + i * 24;
    ctx.font = '700 10.5px ' + H.sans;
    const kw = ctx.measureText(key).width + 14;
    plate(ctx, x + 18, ry - 10, kw, 20, H.border);
    label(ctx, key, x + 18 + kw / 2, ry, H.paleGold, 10.5, 'center', 700);
    label(ctx, what, x + 30 + kw, ry, H.cream, 11.5, 'left', 500);
  });
}
