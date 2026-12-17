// Door gaps: split a room edge into wall segments around each doorway.
'use strict';
// door = {x, y, w} centre of the gap; the gap lies on a horizontal or vertical edge.
function splitEdge(x1, y1, x2, y2, doors) {
  const horiz = y1 === y2;
  const lo = horiz ? Math.min(x1, x2) : Math.min(y1, y2);
  const hi = horiz ? Math.max(x1, x2) : Math.max(y1, y2);
  const gaps = [];
  for (const d of doors) {
    const onLine = horiz ? Math.abs(d.y - y1) < 3 : Math.abs(d.x - x1) < 3;
    if (!onLine) continue;
    const c = horiz ? d.x : d.y;
    if (c > lo && c < hi) gaps.push([c - d.w / 2, c + d.w / 2]);
  }
  gaps.sort((a, b) => a[0] - b[0]);
  const segs = [];
  let cur = lo;
  for (const [a, b] of gaps) {
    if (a > cur) segs.push([cur, a]);
    cur = Math.max(cur, b);
  }
  if (cur < hi) segs.push([cur, hi]);
  return segs.map(([a, b]) => horiz
    ? { x: a, y: y1 - 6, w: b - a, h: 12 }
    : { x: x1 - 6, y: a, w: 12, h: b - a });
}
