// Deterministic seeded random so rooms dress identically every load.
'use strict';
function makeRng(seed) {
  let s = seed >>> 0 || 1;
  return function rng() {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
function rngRange(rng, a, b) { return a + rng() * (b - a); }
function rngPick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
