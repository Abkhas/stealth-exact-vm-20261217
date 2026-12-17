// Per-frame update for play: player, wardens, systems, objectives.
'use strict';
function onAnyInput() {
  startAmbient();
  if (G && G.frozen) { G.frozen = false; G.hud = null; }
}
function updateGame(dt) {
  updateCampaign(dt);
  if (G.screen !== 'play') return;
  if (Input.hit('p') || Input.hit('escape')) G.paused = !G.paused;
  if (Input.hit('r')) { const r = G.round; loadRound(r); return; }
  if (G.paused) return;
  G.time += dt;
  updatePlayer(dt);
  for (const w of G.wardens) updateWarden(w, dt);
  updateDetection(dt);
  updateNearMiss(dt);
  updateLoomBeat(dt);
  updateBells(dt);
  updateLampLighter(dt);
  updateCart(dt);
  updateBrassEye(dt);
  updateThrowables(dt);
  updateNoise(dt);
  updateParticles(dt);
  updateLocks(dt);
  updateToolKeys();
  if (Input.clicked) useSelectedTool();
  if (Input.hit('e')) { if (!tryTake()) tryPinchLamp(); }
  if (Input.hit('b')) buySelectedTool();
  updateObjectives(dt);
}
function buySelectedTool() {
  const tool = TOOLS.find(t => t.id === G.toolSel);
  if (G.lootMoney >= tool.price) {
    G.lootMoney -= tool.price;
    G.tools[tool.id]++;
    flashMessage(tool.name + ' bought. -$' + tool.price + '.');
  } else flashMessage('Not enough silk for a ' + tool.name.toLowerCase() + '.');
}
