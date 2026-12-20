/* =====================================================================
   fullscreen.js — masuk layar penuh saat sentuhan pertama (aturan browser:
   harus dipicu sentuhan). Tombol ⛶ di pojok kanan bawah untuk keluar/masuk
   lagi. Tidak jalan di iPhone Safari (browsernya memang tidak mendukung).
   ===================================================================== */
(function () {
  'use strict';
  var de = document.documentElement;
  var req = de.requestFullscreen || de.webkitRequestFullscreen;
  if (!req || document.fullscreenEnabled === false) return;

  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function enter() {
    try {
      var p = req.call(de, { navigationUI: 'hide' });
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function leave() {
    try {
      var ex = document.exitFullscreen || document.webkitExitFullscreen;
      var p = ex && ex.call(document);
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  window.Fs = { toggle: function () { if (isFs()) leave(); else enter(); } };

  function init() {
    var btn = document.createElement('button');
    btn.id = 'fs-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Layar penuh');
    btn.textContent = '⛶';
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isFs()) leave(); else enter();
    });
    document.body.appendChild(btn);

    // sentuhan pertama di mana saja -> layar penuh (sekali saja)
    document.addEventListener('pointerup', function (e) {
      if (e.target === btn || isFs()) return;
      enter();
    }, { once: true, capture: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
