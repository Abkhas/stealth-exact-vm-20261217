// Right rail: state, meters, wardens, legend, on site, rounds.
'use strict';
function railState() {
  if (G.hud && G.hud.stateWord) return G.hud;
  if (G.player.seen) return { eyebrow: 'THE WARDENS', stateWord: '! SEEN', stateColour: H.red, cause: 'Seen! Break the line, find dark.' };
  if (G.nearMissT > 0) return { eyebrow: 'NEAR MISS · ' + (G.nearMissWarden || ''), stateWord: '? HUNTING', stateColour: H.amber, cause: "A lantern passed a hand's width away." };
  const searching = G.wardens.find(w => w.state === 'SEARCHING');
  if (searching) return { eyebrow: 'THE WARDENS', stateWord: '? HUNTING', stateColour: H.amber, cause: searching.name + ' is searching the bales.' };
  return { eyebrow: 'THE WARDENS', stateWord: 'UNHEARD', stateColour: H.green, cause: 'The looms hum. Nobody knows.' };
}
function drawRail(ctx) {
  const x = H.RAIL_X, w = H.RAIL_W, hud = G.hud || {};
  const st = railState();
  const seen = st.stateWord.includes('SEEN');
  plate(ctx, x, 4, w, 64, seen ? H.pink : H.borderDim);
  label(ctx, st.eyebrow, x + 10, 16, H.dimGold, 9.5, 'left', 700);
  if (st.stateWord === 'UNHEARD') iconEye(ctx, x + 18, 36, H.green, true);
  ctx.fillStyle = st.stateColour;
  ctx.font = '700 21px ' + H.sans; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(st.stateWord, x + (st.stateWord === 'UNHEARD' ? 32 : 10), 37);
  label(ctx, st.cause, x + 10, 56, H.muted, 10, 'left', 500);
  drawMetersPanel(ctx, x, 72, w);
  drawRosterPanel(ctx, x, 150, w);
  drawLegendPanel(ctx, x, 246, w);
  drawOnSitePanel(ctx, x, 382, w);
  drawRoundsPanel(ctx, x, 464, w);
  // rail foot stays dark to the bottom edge
  ctx.fillStyle = H.panel2;
  ctx.beginPath(); ctx.roundRect(x, 556, w, 80, 4); ctx.fill();
  ctx.strokeStyle = H.borderDim; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x + 0.5, 556.5, w - 1, 79, 4); ctx.stroke();
}
function drawMetersPanel(ctx, x, y, w) {
  const hud = G.hud || {};
  plate(ctx, x, y, w, 74);
  const lampWord = hud.lampWord || playerLightWord();
  const lampFrac = hud.lampFrac !== undefined ? hud.lampFrac : lightAt(G.player.x, G.player.y);
  iconLantern(ctx, x + 14, y + 15);
  label(ctx, 'LAMPLIGHT', x + 26, y + 15, H.dimGold, 9.5, 'left', 700);
  label(ctx, lampWord, x + w - 10, y + 15, lampWord === 'IN THE HUSH' ? H.green : H.amber, 10.5, 'right', 700);
  meterBar(ctx, x + 10, y + 24, w - 20, Math.max(0.06, lampFrac), lampWord === 'IN THE HUSH' ? H.green : H.amber);
  const foot = hud.footWord ? { word: hud.footWord, level: hud.footFrac } : footfallState();
  iconRing(ctx, x + 14, y + 42, foot.word === 'CLATTER' ? H.pink : H.green);
  label(ctx, 'FOOTFALL', x + 26, y + 42, H.dimGold, 9.5, 'left', 700);
  label(ctx, foot.word, x + w - 10, y + 42, foot.word === 'CLATTER' ? H.pink : H.green, 10.5, 'right', 700);
  meterBar(ctx, x + 10, y + 51, w - 20, foot.level, foot.word === 'CLATTER' ? H.pink : H.green);
  const silk = hud.silk || (G.silkTaken + '/' + G.silkTotal);
  const bells = hud.bells !== undefined ? hud.bells : G.bells;
  label(ctx, 'SILK ' + silk, x + 10, y + 66, H.cream, 10.5, 'left', 700);
  label(ctx, 'BELLS ' + bells, x + w - 10, y + 66, bells > 0 ? H.pink : H.green, 10.5, 'right', 700);
}
