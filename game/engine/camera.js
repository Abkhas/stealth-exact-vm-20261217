// Fixed camera: the whole mill floor fits the playfield, no scrolling.
'use strict';
const Camera = {
  x: H.PX, y: H.PY,
  toScreen(wx, wy) { return [wx + H.PX, wy + H.PY]; },
  toWorld(sx, sy) { return [sx - H.PX, sy - H.PY]; },
};
