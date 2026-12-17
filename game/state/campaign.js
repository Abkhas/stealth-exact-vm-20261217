// Campaign flow: title, rounds in order, round complete, night complete.
'use strict';
function startCampaign() {
  G.completed = []; G.campaignMoney = 0;
  loadRound(1);
  G.screen = 'play';
}
function completeRound() {
  if (!G.completed.includes(G.round)) G.completed.push(G.round);
  G.campaignMoney += G.lootMoney;
  G.screen = 'complete'; G.roundDoneT = 0;
}
function nextRound() {
  if (G.round >= 7) { G.screen = 'title'; return; }
  loadRound(G.round + 1);
  G.screen = 'play';
}
function updateCampaign(dt) {
  if (G.screen === 'title') {
    if (Input.hit('enter')) startCampaign();
    if (Input.hit('l')) G.screen = 'rounds';
  } else if (G.screen === 'rounds') {
    if (Input.hit('enter') || Input.hit('escape') || Input.hit('l')) G.screen = 'title';
    for (let i = 1; i <= 7; i++) if (Input.hit(String(i))) { loadRound(i); G.screen = 'play'; }
  } else if (G.screen === 'complete') {
    G.roundDoneT += dt;
    if (Input.hit('enter') && G.roundDoneT > 0.4) nextRound();
  }
}
