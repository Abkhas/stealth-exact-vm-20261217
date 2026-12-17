// Bell rounds: on the bell two wardens swap rounds with each other.
'use strict';
function updateBells(dt) {
  G.bell.t -= dt;
  if (G.bell.t > 0) return;
  G.bell.t = 56;
  const a = G.wardens.find(w => w.name.toLowerCase() === G.bell.a.toLowerCase());
  const b = G.wardens.find(w => w.name.toLowerCase() === G.bell.b.toLowerCase());
  if (a && b) {
    [a.route, b.route] = [b.route, a.route];
    a.wp = 0; b.wp = 0;
    flashMessage('The bell: ' + a.name + ' and ' + b.name + ' swap rounds.');
    playBell();
  }
}
function bellLine() { return 'Bell ' + G.bell.a + '<->' + G.bell.b + '  ' + fmtClock(Math.max(0, G.bell.t)); }
