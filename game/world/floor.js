// Dark checker floor inside rooms, near-black brick outside them.
'use strict';
function drawFloor(ctx) {
  ctx.fillStyle = '#0d0908';
  ctx.fillRect(H.PX, H.PY, H.PW, H.PH);
  const rng = makeRng(1234 + G.round * 77);
  ctx.fillStyle = 'rgba(255,220,170,0.025)';
  for (let i = 0; i < 260; i++) ctx.fillRect(H.PX + rng() * H.PW, H.PY + rng() * H.PH, 18, 8);
  for (const r of G.level.rooms) {
    const tile = 26;
    for (let y = r.y; y < r.y + r.h; y += tile) {
      for (let x = r.x; x < r.x + r.w; x += tile) {
        const odd = ((x / tile | 0) + (y / tile | 0)) % 2 === 0;
        ctx.fillStyle = odd ? '#181109' : '#130d08';
        ctx.fillRect(H.PX + x, H.PY + y, Math.min(tile, r.x + r.w - x), Math.min(tile, r.y + r.h - y));
      }
    }
  }
  // clatter boards: paler planks that make footsteps carry
  for (const c of G.level.clatter) {
    ctx.fillStyle = 'rgba(150,110,60,0.16)';
    ctx.fillRect(H.PX + c.x, H.PY + c.y, c.w, c.h);
    ctx.strokeStyle = 'rgba(216,184,120,0.14)';
    for (let x = c.x; x < c.x + c.w; x += 18) {
      ctx.beginPath(); ctx.moveTo(H.PX + x, H.PY + c.y); ctx.lineTo(H.PX + x, H.PY + c.y + c.h); ctx.stroke();
    }
  }
}
