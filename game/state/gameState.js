// Whole-game state G, rebuilt per round by loadRound.
'use strict';
let G = null;
function freshState() {
  return {
    screen: 'title', round: 1, level: null, walls: [],
    player: null, wardens: [], loot: [], lanterns: [], bales: [],
    time: 0, lootMoney: 0, silkTaken: 0, silkTotal: 0,
    alarm: 0, bells: 0, frozen: false, hud: null, paused: false,
    tools: { spool: 2, lint: 0, pick: 0 }, toolSel: 'spool',
    projectiles: [], clatters: [], particles: [], smoke: null,
    loom: { t: 0, masking: false, left: 1.5 },
    bell: { t: 56, a: '', b: '' },
    cart: null, prizeTaken: false, prize: null, lock: null, lockHold: 0,
    nearMissT: 0, seenT: 0, message: '', messageT: 0,
    completed: [], campaignMoney: 0, roundDoneT: 0,
  };
}
function objectiveText() {
  if (G.level && G.level.objective) return G.level.objective;
  return ROUNDS[G.round - 1].kind === 'HEIST' ? 'Steal the Moonmoth Silk' : 'Slip out by the canal door unseen';
}
