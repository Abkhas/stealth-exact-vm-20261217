// Purple patterned silk-bale rugs laid in the grander rooms.
'use strict';
function drawRugs(ctx) {
  for (const r of G.level.rugs) {
    ctx.fillStyle = H.rug;
    ctx.fillRect(H.PX + r.x, H.PY + r.y, r.w, r.h);
    ctx.strokeStyle = 'rgba(216,184,120,0.55)';
    ctx.strokeRect(H.PX + r.x + 4.5, H.PY + r.y + 4.5, r.w - 9, r.h - 9);
    ctx.fillStyle = 'rgba(232,217,174,0.20)';
    for (let x = r.x + 16; x < r.x + r.w - 8; x += 22) {
      for (let y = r.y + 14; y < r.y + r.h - 8; y += 20) {
        ctx.save();
        ctx.translate(H.PX + x, H.PY + y); ctx.rotate(Math.PI / 4);
        ctx.fillRect(-3, -3, 6, 6);
        ctx.restore();
      }
    }
  }
}
