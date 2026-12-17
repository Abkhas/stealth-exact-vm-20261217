// Deterministic screenshot states: ?shot=1..4 reproduce the four sheets.
'use strict';
function placeWarden(name, x, y, angle, suspicion, bubble) {
  const w = G.wardens.find(v => v.name === name);
  if (!w) return;
  w.x = x; w.y = y; w.angle = angle; w.suspicion = suspicion || 0;
  w.state = w.suspicion >= 20 ? 'SEARCHING' : 'ON ROUNDS';
  if (bubble) { w.bubble = bubble; w.bubbleT = 99; }
}
function shotReelingLoft() {
  loadRound(4);
  G.player.x = 448; G.player.y = 168; G.player.angle = 2.6; G.player.sneaking = true;
  placeWarden('HASK', 328, 132, 0.42, 45, "Who's by the spools?");
  placeWarden('LUNE', 118, 300, 0, 0);
  placeWarden('FENN', 648, 78, 2.6, 0);
  placeWarden('ODO', 676, 432, 3.1, 0);
  G.hud = {
    alarm: 0, timer: '0:42.8', loot: 275,
    eyebrow: 'NEAR MISS · HASK', stateWord: '? HUNTING', stateColour: H.amber,
    cause: "A lantern passed a hand's width away.",
    lampWord: 'IN THE HUSH', lampFrac: 0.12, footWord: 'CLATTER', footFrac: 1,
    silk: '2/4', bells: 0,
    roster: [
      { name: 'HASK', state: 'SEARCHING', pct: 45 },
      { name: 'LUNE', state: 'ON ROUNDS', pct: 0 },
      { name: 'FENN', state: 'ON ROUNDS', pct: 0 },
      { name: 'ODO', state: 'ON ROUNDS', pct: 0 },
    ],
    legend: ['cone', 'bales', 'lamp', 'step', 'spool', 'silk'],
    onSite: ['Loom beat  MASKS 1.5s', 'Bell Fenn<->Odo  0:56', 'Lamp-lighter Lune · E snuff'],
    tools: { spool: 2, lint: 0, pick: 0 }, mode: 'SNEAKING', hearingR: 132,
    badges: [
      { text: 'CLATTER', fill: '#241016', colour: H.pink },
      { text: 'NEAR MISS', fill: '#2c1f0e', colour: H.amber },
      { text: 'IN THE HUSH', fill: H.greenFill, colour: H.green },
    ],
    bubbles: { HASK: "Who's by the spools?" },
  };
  G.frozen = true;
}
function shotCountingHouse() {
  loadRound(3);
  G.player.x = 676; G.player.y = 88; G.player.angle = 3.14;
  placeWarden('HOLLIS', 486, 86, 0.02, 23, 'Come out of the bales.');
  placeWarden('WREN', 442, 322, -1.0, 23, 'Come out of the bales.');
  placeWarden('ANSEL', 118, 252, 1.57, 0);
  G.hud = {
    alarm: 20, timer: '0:06.0', loot: 0, seenCone: true, seenBadgeBelow: true,
    eyebrow: 'THE WARDENS', stateWord: '! SEEN', stateColour: H.red,
    cause: 'Seen! Break the line, find dark.',
    lampWord: 'HALF-LIT', lampFrac: 0.52, footWord: 'SOFT', footFrac: 0.3,
    silk: '0/3', bells: 1,
    roster: [
      { name: 'HOLLIS', state: 'SEARCHING', pct: 23 },
      { name: 'WREN', state: 'SEARCHING', pct: 23 },
      { name: 'ANSEL', state: 'ON ROUNDS', pct: 0 },
    ],
    legend: ['cone', 'bales', 'lamp', 'step', 'eye', 'spool', 'silk'],
    onSite: ['Bell Hollis<->Ansel  0:55', 'Lamp-lighter Ansel · E snuff', 'Sluice lift prize'],
    tools: { spool: 2, lint: 1, pick: 1 }, mode: 'WALKING',
    badges: [],
    bubbles: { HOLLIS: 'Come out of the bales.', WREN: 'Come out of the bales.' },
  };
  G.frozen = true;
}
function shotWarpingShed() {
  loadRound(6);
  G.cart.x = 432;
  G.player.x = 528; G.player.y = 272; G.player.angle = 0; G.player.sneaking = true;
  placeWarden('TAMSIN', 176, 262, 0.12, 0);
  placeWarden('PELL', 405, 82, 0.7, 0);
  placeWarden('WICK', 687, 82, 2.4, 0);
  placeWarden('GARNET', 428, 452, 3.14, 0);
  G.clatters = [{ x: 128, y: 452, r: 72, max: 110, t: 0.25, label: 'CLATTER' }];
  G.hud = {
    alarm: 0, timer: '0:04.5', loot: 0,
    eyebrow: 'THE WARDENS', stateWord: 'UNHEARD', stateColour: H.green,
    cause: 'The looms hum. Nobody knows.',
    lampWord: 'IN THE HUSH', lampFrac: 0.1, footWord: 'SOFT', footFrac: 0.3,
    silk: '0/3', bells: 0,
    roster: ['TAMSIN', 'PELL', 'WICK', 'GARNET'].map(name => ({ name, state: 'ON ROUNDS', pct: 0 })),
    legend: ['cone', 'bales', 'lamp', 'step', 'spool', 'silk'],
    onSite: ['Loom beat  beats 1.9s', 'Bobbin cart  ROLLING'],
    tools: { spool: 2, lint: 0, pick: 0 }, mode: 'SNEAKING',
    badges: [{ text: 'IN THE HUSH', fill: H.greenFill, colour: H.green }],
    cartLabel: true,
    tutorial: 'The bobbin cart is cover that moves. Walk in its lee.',
  };
  G.frozen = true;
}
function applyShotParam() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot === '1') shotReelingLoft();
  else if (shot === '2') shotCountingHouse();
  else if (shot === '3') shotWarpingShed();
  else if (shot === '4') { G.screen = 'title'; G.frozen = true; }
}
