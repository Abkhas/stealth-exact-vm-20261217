// Round 1, The Dye Hall: three wardens, wash and bleach rooms, canal door.
'use strict';
LEVELS[1] = finishLevel({
  objective: 'Slip out by the canal door unseen',
  rooms: [
    R('WASH ROOM', 8, 8, 254, 188), R('DYE HALL', 262, 8, 286, 254, 80),
    R('VAT STORE', 548, 8, 270, 164), R('BLEACH ROOM', 8, 196, 254, 180),
    R('RINSE FLOOR', 262, 262, 286, 270, 60), R('CANAL WAY', 548, 172, 270, 158),
    R('DRYING LOFT', 548, 330, 270, 202), R('MANGLE ROOM', 8, 376, 254, 156),
  ],
  doors: [D(262, 100), D(548, 90), D(405, 262), D(262, 300), D(548, 255), D(548, 430), D(687, 330), D(131, 196), D(131, 376), D(687, 172)],
  bales: [B(40, 40, 3), B(300, 40, 4), B(450, 180, 3), B(590, 40, 3), B(40, 240, 2), B(150, 440, 3),
    B(300, 330, 2), B(450, 450, 3), B(590, 220, 2), B(700, 380, 3)],
  lanterns: [L(131, 70), L(405, 70), L(687, 70), L(131, 280), L(405, 420), L(687, 255), L(687, 430)],
  rugs: [{ x: 320, y: 90, w: 170, h: 90 }],
  looms: [{ x: 300, y: 470, w: 90, h: 32 }, { x: 60, y: 440, w: 80, h: 30 }],
  clatter: [{ x: 330, y: 130, w: 140, h: 80 }],
  loot: [[90, 140, 50], [480, 60, 75], [760, 480, 50]],
  playerStart: [70, 480], exit: [806, 255],
  wardens: [
    Wd('MAB', [[320, 70], [490, 70], [490, 210], [320, 210]], 0.6),
    Wd('FENN', [[70, 240], [190, 240], [190, 330], [70, 330]], 0),
    Wd('ODO', [[620, 400], [760, 400], [760, 480], [620, 480]], 3.1),
  ],
  bellPair: ['Fenn', 'Odo'], lampLighter: 'Mab',
});
