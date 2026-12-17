// Golden plates: near-black fill, gold-brown border, hairline top light.
'use strict';
function plate(ctx, x, y, w, h, borderColour) {
  ctx.fillStyle = H.panel;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill();
  ctx.strokeStyle = borderColour || H.borderDim; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, 4); ctx.stroke();
  ctx.fillStyle = 'rgba(232,217,174,0.16)';
  ctx.fillRect(x + 4, y + 1, w - 8, 1);
}
function label(ctx, text, x, y, colour, size, align, weight) {
  ctx.fillStyle = colour || H.cream;
  ctx.font = (weight || 600) + ' ' + (size || 11) + 'px ' + H.sans;
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}
function serifLabel(ctx, text, x, y, colour, size, align, italic) {
  ctx.fillStyle = colour || H.cream;
  ctx.font = (italic ? 'italic ' : '') + (size || 14) + 'px ' + H.serif;
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}
function circledNumber(ctx, n, cx, cy, r, colour) {
  ctx.strokeStyle = colour || H.gold; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = colour || H.gold;
  ctx.font = '700 ' + (r + 1) + 'px ' + H.serif;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(n), cx, cy + 0.5);
}
