// The lamp-lighter: a named warden who relights pinched lamps on rounds.
'use strict';
function updateLampLighter(dt) {
  const lighter = G.wardens.find(w => w.name.toLowerCase() === (G.level.lampLighter || '').toLowerCase());
  if (!lighter) return;
  for (const l of G.lanterns) {
    if (!l.lit && dist(lighter.x, lighter.y, l.x, l.y) < 34) {
      l.lit = true;
      say(lighter, 'Lamp out again…');
    }
  }
}
