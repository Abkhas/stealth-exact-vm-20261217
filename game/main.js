// Hushmill bootstrap: canvas, input, title screen, screenshot states.
'use strict';
(function boot() {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  G = freshState();
  loadRound(1);
  G.screen = 'title';
  Input.attach(canvas);
  applyShotParam();
  startLoop(canvas, ctx);
})();
