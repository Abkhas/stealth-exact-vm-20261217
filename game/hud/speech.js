// Speech bubbles: cream plates with a tail to the speaking warden.
'use strict';
function drawSpeech(ctx) {
  for (const w of G.wardens) {
    const text = (G.hud && G.hud.bubbles && G.hud.bubbles[w.name]) || (w.bubbleT > 0 ? w.bubble : '');
    if (!text) continue;
    ctx.font = '11px ' + H.sans;
    const tw = ctx.measureText(text).width + 16;
    const cx = clamp(H.PX + w.x, 10 + tw / 2, H.PX + H.PW - tw / 2 - 6);
    const cy = H.PY + w.y - 48;
    ctx.fillStyle = '#f3ead2';
    ctx.beginPath(); ctx.roundRect(cx - tw / 2, cy - 10, tw, 20, 4); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(H.PX + w.x - 4, cy + 9); ctx.lineTo(H.PX + w.x + 4, cy + 9);
    ctx.lineTo(H.PX + w.x, cy + 17); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#241a12'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
  }
}
