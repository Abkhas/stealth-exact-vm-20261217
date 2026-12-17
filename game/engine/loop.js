// Main loop: update then render, frozen for deterministic screenshot states.
'use strict';
function startLoop(canvas, ctx) {
  function frame(now) {
    const dt = Clock.step(now);
    if (!G.frozen) updateGame(dt);
    renderGame(ctx);
    Input.endFrame();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
