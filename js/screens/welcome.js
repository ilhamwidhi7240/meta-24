/* welcome.js — layar sambutan */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  var MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  function parseDate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function fmtDate(d) { return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function daysUntil(d) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((d - today) / 86400000);
  }

  function letters(text) {
    var wrap = document.createDocumentFragment(), idx = 0;
    String(text).split(' ').forEach(function (word, wi, arr) {
      var w = h('span', { class: 'w-word' });
      word.split('').forEach(function (ch) {
        var s = h('span', { class: 'w-letter' }, ch);
        s.style.setProperty('--i', idx++);
        w.appendChild(s);
      });
      wrap.appendChild(w);
      if (wi < arr.length - 1) wrap.appendChild(document.createTextNode(' '));
    });
    return wrap;
  }

  App.register('welcome', {
    render: function (root) {
      var C = App.data.config, W = C.welcome || {};
      var started = App.state.started;

      var stage = h('div', { class: 'w-stage' },
        h('div', { class: 'w-glow' }),
        h('div', { class: 'w-mascot', html: Art.mascot('cheer', 124) }),
        h('div', { class: 'w-gift', html: Art.gift('gift-bounce') }),
        h('span', { class: 'w-spark s1', html: Art.star('#ffe08a', 22) }),
        h('span', { class: 'w-spark s2', html: Art.heart('#b7d4fb', 20) }),
        h('span', { class: 'w-spark s3', html: Art.star('#bfc9fc', 16) }),
        h('span', { class: 'w-spark s4', html: Art.flower('#d8e8fd', 22) })
      );

      var title = h('h2', { class: 'w-title', 'aria-label': W.headline });
      title.appendChild(letters(W.headline || 'Happy 24th Birthday, Meta!'));

      var chips = h('div', { class: 'w-chips' });
      var bd = parseDate(C.birthday);
      if (bd) {
        chips.appendChild(h('span', { class: 'chip' }, '🎂 ' + fmtDate(bd)));
        var left = daysUntil(bd);
        if (left > 0) chips.appendChild(h('span', { class: 'chip chip-lav' }, '⏳ ' + left + ' hari lagi'));
        else if (left === 0) chips.appendChild(h('span', { class: 'chip chip-gold' }, '🎉 Hari ini!'));
      }

      // Alat bantu untuk Ilham: buka index.html?check=1 untuk melihat berapa teks [ISI ...] yang belum diganti.
      if (/[?&]check=1\b/.test(location.search)) {
        var todo = (JSON.stringify(App.data).match(/\[ISI/g) || []).length;
        chips.appendChild(h('span', { class: 'chip ' + (todo ? 'chip-gold' : 'chip-lav') },
          todo ? '📝 ' + todo + ' teks placeholder belum diganti' : '✅ Semua placeholder sudah diganti'));
      }

      var note = h('div', { class: 'w-note card' },
        h('span', { class: 'tape' }),
        h('p', { class: 'w-note-text' }, W.message || ''),
        h('p', { class: 'w-note-sign' }, W.signature || ('— ' + C.creatorName))
      );

      var startBtn = h('button', { class: 'btn btn-primary btn-big', type: 'button' },
        started ? 'Continue My Adventure' : 'Start My Adventure', ' ', h('span', { class: 'btn-ico' }, '✨'));
      startBtn.addEventListener('click', function () {
        if (startBtn.disabled) return;
        startBtn.disabled = true;
        var r = startBtn.getBoundingClientRect();
        App.burst(r.left + r.width / 2, r.top + r.height / 2, ['💗', '✨', '🌸', '⭐'], 14);
        App.confetti({ count: 70, x: r.left + r.width / 2, y: r.top });
        App.start();
        App.wipe(function () { App.go('map'); });
      });

      var actions = h('div', { class: 'w-actions' }, startBtn);
      if (started) {
        actions.appendChild(h('button', {
          class: 'btn btn-ghost btn-small', type: 'button',
          onclick: function () {
            App.confirm('Mulai dari awal?', 'Semua progres di HP ini akan dihapus dan petualangan dimulai lagi dari Level 1.', 'Ya, ulang',
              function () { App.reset(); App.go('welcome'); });
          }
        }, '↺ Mulai dari awal'));
      }

      root.appendChild(h('div', { class: 'welcome' },
        stage, title, chips, note, actions,
        h('p', { class: 'w-tagline' }, C.tagline || '')
      ));
    }
  });
})();
