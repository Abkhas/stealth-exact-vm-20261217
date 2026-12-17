// Round 7, The Boiler House heist: six wardens, cart, steam and the prize.
'use strict';
LEVELS[7] = finishLevel({
  objective: 'Steal the Moonmoth Silk',
  rooms: [
    R('COAL STORE', 8, 8, 254, 164), R('BOILER HOUSE', 262, 8, 286, 164),
    R('ENGINE ROOM', 548, 8, 270, 164), R('STOKE FLOOR', 8, 172, 810, 188, -62),
    R('ASH ROOM', 8, 360, 254, 172), R('STEAM LOFT', 262, 360, 286, 172),
    R('CANAL DOOR HALL', 548, 360, 270, 172),
  ],
  doors: [D(131, 172), D(405, 172), D(687, 172), D(131, 360), D(405, 360), D(687, 360), D(262, 450), D(548, 450)],
  bales: [B(40, 40, 3), B(300, 40, 3), B(450, 110, 2), B(590, 40, 4), B(60, 300, 3), B(700, 300, 2),
    B(40, 450, 3), B(300, 450, 2), B(620, 450, 3), B(730, 400, 2)],
  lanterns: [L(131, 60), L(405, 60), L(687, 60), L(200, 220), L(620, 220), L(131, 430), L(405, 430), L(687, 430)],
  rugs: [{ x: 330, y: 70, w: 150, h: 70 }],
  looms: [{ x: 90, y: 210, w: 90, h: 30 }, { x: 640, y: 210, w: 90, h: 30 }],
  clatter: [{ x: 60, y: 400, w: 150, h: 90 }, { x: 330, y: 230, w: 160, h: 80 }],
  loot: [[90, 130, 75], [480, 60, 100], [760, 480, 75], [420, 500, 50]],
  prize: [752, 92], brassEye: [405, 272], sluice: true,
  cart: { x: 380, y: 272, x1: 120, x2: 700, dir: 1, speed: 48 },
  playerStart: [70, 490], exit: [806, 272],
  exitNote: 'CANAL DOOR · lift the prize first',
  wardens: [
    Wd('HASK', [[120, 240], [300, 240], [300, 320], [120, 320]], 0),
    Wd('PELL', [[320, 60], [490, 60], [490, 130], [320, 130]], 0.7),
    Wd('WICK', [[620, 60], [760, 60], [760, 130], [620, 130]], 2.4),
    Wd('GARNET', [[320, 420], [490, 420], [490, 490], [320, 490]], 3.14),
    Wd('MAB', [[70, 60], [190, 60], [190, 130], [70, 130]], 0.5),
    Wd('ODO', [[620, 420], [760, 420], [760, 490], [620, 490]], 3.1),
  ],
  bellPair: ['Hask', 'Odo'], lampLighter: 'Pell',
});
