// Dust motes drifting in lantern light, and lint smoke puffs.
'use strict';
function updateParticles(dt) {
  if (Math.random() < 0.3) {
    const l = G.lanterns[Math.floor(Math.random() * G.lanterns.length)];
    if (l && l.lit) G.particles.push({ x: l.x + (Math.random() - 0.5) * 60, y: l.y + (Math.random() - 0.5) * 60, t: 0 });
  }
  for (const p of G.particles) { p.t += dt; p.y -= 6 * dt; p.x += Math.sin(p.t * 2) * 4 * dt; }
  G.particles = G.particles.filter(p => p.t < 2.6);
}
function drawParticles(ctx) {
  ctx.fillStyle = 'rgba(255,224,170,0.5)';
  for (const p of G.particles) ctx.fillRect(H.PX + p.x, H.PY + p.y, 1.6, 1.6);
}
