// Loading a round: fresh actors, loot, lanterns, timers and tools.
'use strict';
function loadRound(n) {
  const keepCompleted = G ? G.completed : [];
  const keepMoney = G ? G.campaignMoney : 0;
  G = freshState();
  G.completed = keepCompleted; G.campaignMoney = keepMoney;
  G.round = n;
  G.level = LEVELS[n];
  G.walls = buildWalls(G.level);
  G.bales = G.level.bales.map(b => ({ ...b }));
  G.lanterns = G.level.lanterns.map(l => ({ ...l }));
  G.loot = G.level.loot.map(([x, y, value]) => ({ x, y, value, taken: false }));
  G.silkTotal = G.loot.length;
  G.player = makePlayer(G.level.playerStart[0], G.level.playerStart[1]);
  G.wardens = G.level.wardens.map(makeWarden);
  G.prize = G.level.prize || null;
  G.lock = G.prize ? { open: false } : null;
  G.cart = G.level.cart ? { ...G.level.cart } : null;
  G.bell = { t: 56, a: G.level.bellPair[0], b: G.level.bellPair[1] };
  G.tools = { spool: 2, lint: n >= 3 ? 1 : 0, pick: n >= 3 ? 1 : 0 };
  G.screen = 'play';
}
