// Circle versus wall/bale collision, resolved one axis at a time.
'use strict';
function solidRects() {
  const rects = G.walls.slice();
  for (const b of G.bales) rects.push(b);
  if (G.cart) rects.push({ x: G.cart.x - 34, y: G.cart.y - 20, w: 68, h: 40 });
  return rects;
}
function hitsSolid(x, y, r) {
  for (const s of solidRects()) {
    const cx = clamp(x, s.x, s.x + s.w), cy = clamp(y, s.y, s.y + s.h);
    if (dist(x, y, cx, cy) < r) return true;
  }
  return false;
}
function moveActor(a, dx, dy, r) {
  const stuck = hitsSolid(a.x, a.y, r);
  if (stuck || !hitsSolid(a.x + dx, a.y, r)) a.x += dx;
  if (stuck || !hitsSolid(a.x, a.y + dy, r)) a.y += dy;
  a.x = clamp(a.x, 14, H.PW - 14);
  a.y = clamp(a.y, 14, H.PH - 14);
}
