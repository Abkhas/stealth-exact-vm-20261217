// Player movement: walk, Shift tiptoe, facing follows travel or aim.
'use strict';
function makePlayer(x, y) {
  return { x, y, angle: -Math.PI / 2, sneaking: false, moving: false, seen: false, stepT: 0 };
}
function updatePlayer(dt) {
  const p = G.player;
  const ax = Input.axis();
  p.sneaking = Input.down('shift');
  p.moving = ax.moving;
  const speed = p.sneaking ? 78 : 168;
  if (ax.moving) {
    p.angle = Math.atan2(ax.y, ax.x);
    moveActor(p, ax.x * speed * dt, ax.y * speed * dt, 10);
    p.stepT += dt * (p.sneaking ? 1.4 : 2.6);
    if (p.stepT > 1) { p.stepT = 0; playStep(p.sneaking); emitFootfall(); }
  }
}
