// Shared level construction: rooms, doors, bales, lanterns, wardens.
'use strict';
const R = (name, x, y, w, h, plateDy) => ({ name, x, y, w, h, plateDy: plateDy || 0 });
const D = (x, y, w) => ({ x, y, w: w || 44 });
const B = (x, y, n) => ({ x, y, w: 56, h: 36, n: n || 3 });
const L = (x, y) => ({ x, y, lit: true });
const Wd = (name, route, angle) => ({ name, route, angle: angle || 0 });
function finishLevel(def) {
  def.doors = def.doors || [];
  def.bales = def.bales || [];
  def.lanterns = def.lanterns || [];
  def.rugs = def.rugs || [];
  def.looms = def.looms || [];
  def.loot = def.loot || [];
  def.clatter = def.clatter || [];
  def.silkTotal = def.loot.length;
  dressRooms(def);
  return def;
}
// Dress each room: bale stacks in quiet corners, spool shelves on walls,
// kept clear of doors, routes, loot, the player start and the canal door.
function dressRooms(def) {
  const keepOut = [];
  for (const d of def.doors) keepOut.push([d.x, d.y, 78]);
  for (const w of def.wardens || []) for (const p of w.route) keepOut.push([p[0], p[1], 62]);
  for (const l of def.loot) keepOut.push([l[0], l[1], 58]);
  keepOut.push([def.playerStart[0], def.playerStart[1], 96]);
  keepOut.push([def.exit[0], def.exit[1], 80]);
  if (def.prize) keepOut.push([def.prize[0], def.prize[1], 80]);
  const clear = (x, y) => keepOut.every(([kx, ky, r]) => dist(x + 28, y + 18, kx, ky) > r)
    && def.bales.every(b => Math.abs(b.x - x) > 66 || Math.abs(b.y - y) > 48);
  const rng = makeRng(9000 + def.rooms.length * 131 + def.wardens.length * 17);
  for (const r of def.rooms) {
    const corners = [
      [r.x + 16, r.y + 16], [r.x + r.w - 72, r.y + 16],
      [r.x + 16, r.y + r.h - 52], [r.x + r.w - 72, r.y + r.h - 52],
      [r.x + r.w / 2 - 28, r.y + 16], [r.x + r.w / 2 - 28, r.y + r.h - 52],
    ];
    for (const [x, y] of corners) {
      if (rng() < 0.42 && clear(x, y)) def.bales.push(B(x, y, 2 + Math.floor(rng() * 3)));
    }
    if (r.w > 200 && rng() < 0.8) {
      const lx = r.x + 24 + rng() * (r.w - 140), ly = rng() < 0.5 ? r.y + 18 : r.y + r.h - 50;
      if (clear(lx, ly)) def.looms.push({ x: lx, y: ly, w: 84, h: 30 });
    }
  }
}
const LEVELS = {};
