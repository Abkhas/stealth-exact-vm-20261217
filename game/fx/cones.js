// Lantern vision cones, raycast-clipped by walls, red when you are seen.
'use strict';
function conePolygon(w) {
  const pts = [[w.x, w.y]];
  const half = 0.49, steps = 26;
  for (let i = 0; i <= steps; i++) {
    const a = w.angle - half + (2 * half * i) / steps;
    const len = castRay(w.x, w.y, a, 245);
    pts.push([w.x + Math.cos(a) * len, w.y + Math.sin(a) * len]);
  }
  return pts;
}
function drawCones(ctx) {
  for (const w of G.wardens) {
    const pts = conePolygon(w);
    ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(H.PX + x, H.PY + y) : ctx.moveTo(H.PX + x, H.PY + y));
    ctx.closePath();
    ctx.fillStyle = w.seen || (G.hud && G.hud.seenCone && w.suspicion >= 20) ? H.coneRed : H.coneAmber;
    ctx.fill();
    // brighter core near the lantern
    ctx.save(); ctx.clip();
    const g = ctx.createRadialGradient(H.PX + w.x, H.PY + w.y, 4, H.PX + w.x, H.PY + w.y, 120);
    g.addColorStop(0, H.coneCore); g.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = g;
    ctx.fillRect(H.PX + w.x - 130, H.PY + w.y - 130, 260, 260);
    ctx.restore();
    ctx.strokeStyle = w.seen ? 'rgba(255,90,106,0.55)' : 'rgba(255,190,90,0.40)';
    ctx.lineWidth = 1; ctx.stroke();
  }
}
