// Frame clock with a capped step so a stalled tab never teleports actors.
'use strict';
const Clock = {
  last: 0,
  step(now) {
    if (!this.last) this.last = now;
    let dt = (now - this.last) / 1000;
    this.last = now;
    return clamp(dt, 0, 0.05);
  },
  reset() { this.last = 0; },
};
