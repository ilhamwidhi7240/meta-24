/* reasons.js — 24 Reasons Why You Are Special (kartu flip) */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  App.register('reasons', {
    destroy: function () {
      if (this.onKey) { window.removeEventListener('keydown', this.onKey); this.onKey = null; }
      App.$$('.modal-back.viewer').forEach(function (e) { e.remove(); });
    },

    render: function (root) {
      var self = this;
      var R = App.data.reasons || [];
      if (!R.length) { root.appendChild(h('p', { class: 'oops' }, 'Belum ada alasan di birthday-data.js 😅')); return; }
      var opened = App.state.reasonsOpened;
      var cells = [];
      var counter = h('b', null);

      var grid = h('div', { class: 'r-grid' });
      R.forEach(function (_, i) {
        var c = h('button', { class: 'r-cell', type: 'button', 'aria-label': 'Alasan nomor ' + (i + 1) },
          h('span', { class: 'r-num' }, String(i + 1)), h('span', { class: 'r-heart', html: Art.heart('#95c0f9', 16) }));
        c.addEventListener('click', function () { view(i); });
        cells.push(c); grid.appendChild(c);
      });

      root.appendChild(h('div', { class: 'reasons' },
        h('div', { class: 'card r-head' },
          h('div', { html: Art.mascot('happy', 70) }),
          h('div', null, h('h2', null, R.length + ' Reasons'), h('p', { class: 'muted' }, 'Ketuk satu kartu untuk membaca satu alasan kenapa kamu spesial.')),
        ),
        h('div', { class: 'r-count' }, h('span', { class: 'chip chip-gold' }, '💗 Terbuka ', counter, ' / ' + R.length)),
        grid));

      function refresh() {
        counter.textContent = opened.length;
        cells.forEach(function (c, i) { c.classList.toggle('opened', opened.indexOf(i) >= 0); });
      }
      refresh();

      function markOpened(i) {
        if (opened.indexOf(i) < 0) { opened.push(i); App.save(); refresh(); }
      }

      /* viewer layar penuh dengan kartu yang membalik */
      var viewer = null, vi = 0;
      function view(i) {
        vi = i;
        if (viewer) { fill(); return; }
        var back = h('div', { class: 'modal-back viewer' });
        var card = h('div', { class: 'flip-card', tabindex: '0' });
        var closeBtn = h('button', { class: 'viewer-close btn btn-soft btn-small', type: 'button' }, '✕ Tutup');
        var prev = h('button', { class: 'btn btn-soft', type: 'button' }, '←');
        var next = h('button', { class: 'btn btn-soft', type: 'button' }, '→');
        var pos = h('span', { class: 'chip' });
        back.appendChild(closeBtn);
        back.appendChild(h('div', { class: 'flip-wrap' }, card));
        back.appendChild(h('div', { class: 'viewer-nav' }, prev, pos, next));
        document.getElementById('overlay-root').appendChild(back);
        viewer = { back: back, card: card, prev: prev, next: next, pos: pos, close: closeBtn };

        closeBtn.addEventListener('click', closeViewer);
        back.addEventListener('click', function (e) { if (e.target === back) closeViewer(); });
        prev.addEventListener('click', function () { view((vi - 1 + R.length) % R.length); });
        next.addEventListener('click', function () { view((vi + 1) % R.length); });
        card.addEventListener('click', function () { card.classList.toggle('flipped'); });
        self.onKey = function (e) {
          if (e.key === 'Escape') closeViewer();
          if (e.key === 'ArrowLeft') prev.click();
          if (e.key === 'ArrowRight') next.click();
        };
        window.addEventListener('keydown', self.onKey);
        fill();
      }

      function fill() {
        var v = viewer;
        v.card.classList.remove('flipped');
        v.card.innerHTML = '';
        v.card.appendChild(h('div', { class: 'flip-face flip-front' },
          h('span', { class: 'big-num' }, String(vi + 1)),
          h('span', { html: Art.heart('#95c0f9', 36) }),
          h('small', null, 'Ketuk untuk membalik')));
        v.card.appendChild(h('div', { class: 'flip-face flip-back' },
          h('small', null, 'Alasan #' + (vi + 1)),
          h('p', null, R[vi]),
          h('span', { html: Art.heart('#95c0f9', 26) })));
        v.pos.textContent = (vi + 1) + ' / ' + R.length;
        var my = vi;
        setTimeout(function () {
          if (!viewer || vi !== my) return;
          v.card.classList.add('flipped');
          if (window.Sfx) Sfx.flip();
          var r = v.card.getBoundingClientRect();
          App.burst(r.left + r.width / 2, r.top + r.height / 2, ['💗', '💖', '✨'], 12);
          markOpened(my);
        }, 380);
      }

      function closeViewer() {
        if (!viewer) return;
        viewer.back.remove(); viewer = null;
        window.removeEventListener('keydown', self.onKey); self.onKey = null;
        if (opened.length >= R.length && !App.state.completed.reasons) {
          App.finishLevel('reasons', {
            title: 'Semua alasan terbuka!',
            lines: ['Dan itu baru ' + R.length + ' dari sekian banyak alasan. Bagian ini bisa dibaca lagi kapan saja dari peta 💞'],
            stats: [['Alasan terbuka', R.length + '/' + R.length]]
          });
        }
      }
    }
  });
})();
