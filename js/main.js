/* main.js — titik awal. Dijalankan setelah semua layar terdaftar. */
(function () {
  'use strict';
  function start() {
    try {
      window.App.boot();
    } catch (e) {
      console.error(e);
      var s = document.getElementById('screen');
      if (s) s.textContent = 'Ups, ada yang error. Coba muat ulang halaman ya 🙏 (cek birthday-data.js kalau baru diedit)';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
