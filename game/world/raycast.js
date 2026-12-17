// Ray casting against wall rects: clips lantern cones and sight lines.
'use strict';
function rayHitRect(ox, oy, dx, dy, r) {
  let tmin = 0, tmax = Infinity;
  if (Math.abs(dx) < 1e-9) { if (ox < r.x || ox > r.x + r.w) return Infinity; }
  else {
    let t1 = (r.x - ox) / dx, t2 = (r.x + r.w - ox) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  if (Math.abs(dy) < 1e-9) { if (oy < r.y || oy > r.y + r.h) return Infinity; }
  else {
    let t1 = (r.y - oy) / dy, t2 = (r.y + r.h - oy) / dy;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  return tmin;
}
function castRay(ox, oy, angle, maxLen) {
  const dx = Math.cos(angle), dy = Math.sin(angle);
  let best = maxLen;
  for (const w of G.walls) {
    const t = rayHitRect(ox, oy, dx, dy, w);
    if (t > 0.5 && t < best) best = t;
  }
  return best;
}
function lineOfSight(ax, ay, bx, by) {
  const d = dist(ax, ay, bx, by);
  if (d < 1) return true;
  const a = Math.atan2(by - ay, bx - ax);
  if (castRay(ax, ay, a, d) < d - 2) return false;
  for (const b of G.bales) {
    const t = rayHitRect(ax, ay, Math.cos(a), Math.sin(a), b);
    if (t > 4 && t < d - 14) return false; // bales are cover to hide behind
  }
  return true;
}
