// Keyboard and mouse input: WASD/arrows, Shift tiptoe, E, 1-3, click toss.
'use strict';
const Input = {
  keys: {}, mouseX: 512, mouseY: 320, clicked: false, pressed: {},
  attach(canvas) {
    addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      if (!this.keys[k]) this.pressed[k] = true;
      this.keys[k] = true;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      if (typeof onAnyInput === 'function') onAnyInput();
    });
    addEventListener('keyup', e => { this.keys[e.key.toLowerCase()] = false; });
    canvas.addEventListener('mousemove', e => {
      const r = canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - r.left) * H.W / r.width;
      this.mouseY = (e.clientY - r.top) * H.H / r.height;
    });
    canvas.addEventListener('mousedown', () => {
      this.clicked = true;
      if (typeof onAnyInput === 'function') onAnyInput();
    });
  },
  down(...ks) { return ks.some(k => this.keys[k]); },
  hit(k) { return !!this.pressed[k]; },
  endFrame() { this.pressed = {}; this.clicked = false; },
  axis() {
    let x = 0, y = 0;
    if (this.down('a', 'arrowleft')) x -= 1;
    if (this.down('d', 'arrowright')) x += 1;
    if (this.down('w', 'arrowup')) y -= 1;
    if (this.down('s', 'arrowdown')) y += 1;
    const m = Math.hypot(x, y) || 1;
    return { x: x / m, y: y / m, moving: x !== 0 || y !== 0 };
  },
};
