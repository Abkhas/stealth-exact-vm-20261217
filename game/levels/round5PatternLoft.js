// Round 5, The Pattern Loft heist: five wardens, brass eye, prize silk.
'use strict';
LEVELS[5] = finishLevel({
  objective: 'Steal the Moonmoth Silk',
  rooms: [
    R("PATTERN ROOM", 8, 8, 254, 164), R('JACQUARD HALL', 262, 8, 286, 164),
    R('CARD STORE', 548, 8, 270, 200), R('READING-IN', 8, 172, 254, 188),
    R('PATTERN LOFT', 262, 172, 286, 360, 120), R('LOOM ROW', 548, 360, 270, 172, 40),
    R('HARNESS ROOM', 8, 360, 254, 172), R('SLUICE', 548, 208, 270, 152, -30),
  ],
  doors: [D(262, 90), D(548, 90), D(405, 172), D(262, 270), D(548, 290), D(687, 360), D(131, 360), D(262, 450), D(687, 208)],
  bales: [B(40, 40, 3), B(300, 40, 3), B(450, 110, 4), B(590, 130, 3), B(40, 220, 3), B(300, 240, 4),
    B(450, 330, 3), B(320, 450, 2), B(590, 420, 3), B(700, 470, 2), B(60, 450, 3)],
  lanterns: [L(131, 60), L(405, 60), L(687, 60), L(131, 250), L(405, 300), L(687, 280), L(687, 450)],
  rugs: [{ x: 320, y: 380, w: 170, h: 90 }],
  looms: [{ x: 590, y: 400, w: 90, h: 32 }, { x: 700, y: 400, w: 90, h: 32 }, { x: 300, y: 60, w: 80, h: 30 }],
  clatter: [{ x: 300, y: 200, w: 120, h: 70 }],
  loot: [[90, 130, 75], [640, 160, 100], [420, 500, 75], [760, 480, 50]],
  prize: [752, 92], brassEye: [405, 270], sluice: true,
  playerStart: [80, 490], exit: [806, 450],
  exitNote: 'CANAL DOOR · lift the prize first',
  wardens: [
    Wd('TAMSIN', [[320, 60], [490, 60], [490, 130], [320, 130]], 0.8),
    Wd('WICK', [[405, 220], [405, 470]], 1.57),
    Wd('ANSEL', [[70, 230], [190, 230], [190, 320], [70, 320]], 1.57),
    Wd('GARNET', [[620, 60], [760, 60], [760, 160], [620, 160]], 2.4),
    Wd('HOLLIS', [[620, 420], [760, 420], [760, 490], [620, 490]], 3.1),
  ],
  bellPair: ['Tamsin', 'Hollis'], lampLighter: 'Ansel',
});
