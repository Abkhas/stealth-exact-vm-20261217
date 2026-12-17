// Throwable spool: aim with the mouse, click, the clatter draws a warden.
'use strict';
function tossSpool() {
  if (G.tools.spool <= 0) { flashMessage('No spools left.'); return; }
  G.tools.spool--;
  const [mx, my] = Camera.toWorld(Input.mouseX, Input.mouseY);
  const p = G.player;
  const d = Math.min(dist(p.x, p.y, mx, my), 300);
  const a = Math.atan2(my - p.y, mx - p.x);
  G.projectiles.push({
    x: p.x, y: p.y, tx: p.x + Math.cos(a) * d, ty: p.y + Math.sin(a) * d, t: 0,
  });
}
function scatterLint() {
  if (G.tools.lint <= 0) { flashMessage('No lint left.'); return; }
  G.tools.lint--;
  G.smoke = { x: G.player.x, y: G.player.y, t: 6 };
  flashMessage('Lint hush. Nobody sees in.');
}
function updateThrowables(dt) {
  for (const pr of G.projectiles) {
    pr.t += dt * 2.2;
    pr.x = lerp(pr.x, pr.tx, dt * 7);
    pr.y = lerp(pr.y, pr.ty, dt * 7);
    if (pr.t >= 1 && !pr.landed) {
      pr.landed = true;
      makeNoise(pr.tx, pr.ty, 150, 'CLATTER');
    }
  }
  G.projectiles = G.projectiles.filter(p => p.t < 1.15);
  if (G.smoke) { G.smoke.t -= dt; if (G.smoke.t <= 0) G.smoke = null; }
}
function drawThrowables(ctx) {
  for (const pr of G.projectiles) {
    ctx.fillStyle = H.paleGold;
    ctx.beginPath(); ctx.arc(H.PX + pr.x, H.PY + pr.y - Math.sin(Math.min(1, pr.t) * Math.PI) * 16, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = H.gold; ctx.stroke();
  }
  if (G.smoke) {
    const g = ctx.createRadialGradient(H.PX + G.smoke.x, H.PY + G.smoke.y, 4, H.PX + G.smoke.x, H.PY + G.smoke.y, 70);
    g.addColorStop(0, 'rgba(230,221,200,0.30)'); g.addColorStop(1, 'rgba(230,221,200,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(H.PX + G.smoke.x, H.PY + G.smoke.y, 70, 0, Math.PI * 2); ctx.fill();
  }
}
