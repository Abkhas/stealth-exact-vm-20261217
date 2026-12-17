// Walls: thick dark room borders with a gold-brown top edge highlight.
'use strict';
function buildWalls(level) {
  const walls = [];
  for (const r of level.rooms) {
    walls.push(...splitEdge(r.x, r.y, r.x + r.w, r.y, level.doors));
    walls.push(...splitEdge(r.x, r.y + r.h, r.x + r.w, r.y + r.h, level.doors));
    walls.push(...splitEdge(r.x, r.y, r.x, r.y + r.h, level.doors));
    walls.push(...splitEdge(r.x + r.w, r.y, r.x + r.w, r.y + r.h, level.doors));
  }
  // outer shell so nobody leaves the mill except by the canal door
  walls.push({ x: -12, y: -12, w: H.PW + 24, h: 12 }, { x: -12, y: H.PH, w: H.PW + 24, h: 12 });
  walls.push({ x: -12, y: -12, w: 12, h: H.PH + 24 }, { x: H.PW, y: -12, w: 12, h: H.PH + 24 });
  return walls;
}
function drawWalls(ctx) {
  for (const w of G.walls) {
    ctx.fillStyle = '#241a12';
    ctx.fillRect(H.PX + w.x, H.PY + w.y, w.w, w.h);
    ctx.fillStyle = '#4a3822';
    ctx.fillRect(H.PX + w.x, H.PY + w.y, w.w, 2);
    ctx.fillStyle = 'rgba(216,184,120,0.35)';
    ctx.fillRect(H.PX + w.x, H.PY + w.y, w.w, 1);
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.strokeRect(H.PX + w.x + 0.5, H.PY + w.y + 0.5, w.w - 1, w.h - 1);
  }
  // door posts: pale gold jambs either side of every gap
  ctx.fillStyle = 'rgba(216,184,120,0.75)';
  for (const d of G.level.doors) {
    const horizWall = G.level.rooms.some(r => Math.abs(d.y - r.y) < 3 || Math.abs(d.y - (r.y + r.h)) < 3);
    if (horizWall) {
      ctx.fillRect(H.PX + d.x - d.w / 2 - 2, H.PY + d.y - 7, 4, 14);
      ctx.fillRect(H.PX + d.x + d.w / 2 - 2, H.PY + d.y - 7, 4, 14);
    } else {
      ctx.fillRect(H.PX + d.x - 7, H.PY + d.y - d.w / 2 - 2, 14, 4);
      ctx.fillRect(H.PX + d.x - 7, H.PY + d.y + d.w / 2 - 2, 14, 4);
    }
  }
}
