/* Runs the figures of the approved final version once app.js has rendered the page.
   The modules in this folder were developed and reviewed in review/ (item "Integrated version, final"). */
(function () {
  'use strict';
  const RV = window.RV;
  document.documentElement.classList.add('rv', 'rv-result');
  RV.mode = 'result';
  RV.alt = { id: 'final', choice: { o2: 'b', o9: 'b' } };
  RV.keep = new Set();
  RV.run('final', 'post');
})();
