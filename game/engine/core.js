// Hushmill core constants: canvas geometry, palette and shared helpers.
'use strict';
const H = {
  W: 1024, H: 640,
  PX: 4, PY: 46, PW: 826, PH: 540,          // playfield rect
  RAIL_X: 836, RAIL_W: 184,
  FOOT_Y: 590,
  page: '#060403', panel: '#14100c', panel2: '#100b0d',
  border: '#7a6238', borderDim: '#6b5636',
  gold: '#d8b878', paleGold: '#e8d9ae', dimGold: '#9a8256',
  cream: '#e6ddc8', muted: '#a99a7d',
  green: '#7ee787', greenFill: '#1d3a24',
  red: '#ff5a6a', pink: '#ff4d8d', amber: '#ffb454',
  cyan: '#39d5e8', rug: '#3a2a4a',
  coneAmber: 'rgba(255,190,90,0.13)', coneCore: 'rgba(255,214,140,0.17)',
  coneRed: 'rgba(255,60,70,0.22)',
  serif: 'Georgia, "Times New Roman", serif',
  sans: '"Segoe UI", Arial, sans-serif',
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const dist = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
const lerp = (a, b, t) => a + (b - a) * t;
function angDiff(a, b) { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; }
function fmtTime(s) {
  const m = Math.floor(s / 60), sec = s - m * 60;
  return m + ':' + (sec < 10 ? '0' : '') + sec.toFixed(1);
}
function fmtClock(s) {
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}
