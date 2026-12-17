// Best par-beating times kept locally between visits.
'use strict';
const Save = {
  load() { try { return JSON.parse(localStorage.getItem('hushmill-best') || '{}'); } catch (e) { return {}; } },
  record(round, seconds) {
    const best = this.load();
    if (!best[round] || seconds < best[round]) best[round] = seconds;
    try { localStorage.setItem('hushmill-best', JSON.stringify(best)); } catch (e) { /* private mode */ }
    return best;
  },
};
