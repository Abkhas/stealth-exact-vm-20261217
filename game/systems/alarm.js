// Alarm wording and segments for the header plate.
'use strict';
function alarmWord(a) {
  return a < 1 ? 'hushed' : a < 30 ? 'murmurs' : a < 65 ? 'stirring' : 'roused';
}
function alarmSegments(a) { return Math.round(clamp(a, 0, 100) / 5); } // 20% = 4 segments
