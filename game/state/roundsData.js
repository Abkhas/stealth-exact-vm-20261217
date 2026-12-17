// The seven rounds of the night: exact names, kinds and pars.
'use strict';
const ROUNDS = [
  { n: 1, name: 'The Dye Hall', kind: 'stealth', par: 70.0, parText: '1:10.0' },
  { n: 2, name: 'The Spinning Gallery', kind: 'stealth', par: 85.0, parText: '1:25.0' },
  { n: 3, name: 'The Counting House', kind: 'HEIST', par: 110.0, parText: '1:50.0' },
  { n: 4, name: 'The Reeling Loft', kind: 'stealth', par: 95.0, parText: '1:35.0' },
  { n: 5, name: 'The Pattern Loft', kind: 'HEIST', par: 115.0, parText: '1:55.0' },
  { n: 6, name: 'The Warping Shed', kind: 'stealth', par: 100.0, parText: '1:40.0' },
  { n: 7, name: 'The Boiler House', kind: 'HEIST', par: 120.0, parText: '2:00.0' },
];
const TOTAL_WARDENS = 29; // 3+4+3+4+5+4+6 across the seven rounds
const MILL_SYSTEMS = 6;   // loom beat, bells, lamp-lighter, cart, sluice, brass eye
