// Pinching lamps with E; the hush is where lamplight does not reach.
'use strict';
function tryPinchLamp() {
  const l = nearestLantern(G.player.x, G.player.y, 52);
  if (l && l.lit) {
    l.lit = false;
    flashMessage('Lamp pinched. In the hush.');
    return true;
  }
  return false;
}
function playerLightWord() { return lightWord(lightAt(G.player.x, G.player.y)); }
