// Wardens walk their rounds, pause and turn at waypoints, investigate.
'use strict';
function makeWarden(def) {
  const [x, y] = def.route[0];
  return {
    name: def.name, route: def.route, x, y, angle: def.angle,
    wp: 1 % def.route.length, waitT: 0, suspicion: 0, state: 'ON ROUNDS',
    bubble: '', bubbleT: 0, investigate: null, seen: false, scanT: 0,
  };
}
function turnToward(w, target, rate, dt) {
  const d = angDiff(target, w.angle);
  w.angle += clamp(d, -rate * dt, rate * dt);
  return Math.abs(d) < 0.05;
}
function updateWarden(w, dt) {
  if (w.bubbleT > 0) w.bubbleT -= dt;
  let tx, ty, speed = 52;
  if (w.investigate) {
    [tx, ty] = w.investigate; speed = 86;
    if (dist(w.x, w.y, tx, ty) < 16) {
      w.scanT += dt;
      w.angle += Math.sin(G.time * 1.7 + w.x) * dt * 1.6;
      if (w.scanT > 2.4) { w.investigate = null; w.scanT = 0; }
      return;
    }
  } else {
    [tx, ty] = w.route[w.wp];
    if (w.waitT > 0) {
      w.waitT -= dt;
      w.angle += Math.sin(G.time * 0.9 + w.wp * 2) * dt * 0.8;
      return;
    }
    if (dist(w.x, w.y, tx, ty) < 10) {
      w.wp = (w.wp + 1) % w.route.length;
      w.waitT = 1.1;
      return;
    }
  }
  const target = Math.atan2(ty - w.y, tx - w.x);
  if (turnToward(w, target, 2.6, dt) || Math.abs(angDiff(target, w.angle)) < 0.7) {
    moveActor(w, Math.cos(target) * speed * dt, Math.sin(target) * speed * dt, 10);
  }
}
