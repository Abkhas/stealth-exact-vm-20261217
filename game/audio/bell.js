// The mill bell: two low strikes when rounds change or eyes call.
'use strict';
function playBell() {
  blip(392, 0.9, 0.05, 'sine');
  setTimeout(() => blip(392, 1.1, 0.045, 'sine'), 420);
}
