/* memory.js — Level 2: Memory Puzzle (cocokkan kartu) */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  var FALLBACK_EMOJI = ['🌸', '🧸', '🎀', '🍰', '⭐', '🐰', '☁️', '🍓', '🌈', '💌', '🦋', '🍭'];

  App.register('memory', {
    timer: null,
    destroy: function () { clearInterval(this.timer); clearTimeout(this.flipTimer); },

    render: function (root) {
      var self = this;
      var M = App.data.memoryPuzzle;
      var sizes = (M.sizes && M.sizes.length) ? M.sizes : [{ label: 'Mudah', pairs: 6 }];
      var pool = (M.cards || []).slice();
      var f = 0;
      while (pool.length < 12) pool.push({ emoji: FALLBACK_EMOJI[f++ % FALLBACK_EMOJI.length], label: '', photo: '' });

      var wrap = h('div', { class: 'memory' });
      root.appendChild(wrap);

      function chooser() {
        clearInterval(self.timer);
        wrap.innerHTML = '';
        var box = h('div', { class: 'card choose' },
          h('div', { class: 'choose-art', html: Art.mascot('wink', 88) }),
          h('h2', null, 'Pilih ukuran permainan'),
          h('p', { class: 'muted' }, 'Buka dua kartu, cari pasangan yang sama. Semakin sedikit langkah, semakin keren!')
        );
        var row = h('div', { class: 'size-row' });
        sizes.forEach(function (s, i) {
          var pairs = Math.min(s.pairs, pool.length);
          row.appendChild(h('button', { class: 'size-btn' + (i === (M.defaultSize || 0) ? ' pref' : ''), type: 'button', onclick: function () { play(pairs); } },
            h('b', null, s.label), h('span', null, pairs * 2 + ' kartu')));
        });
        box.appendChild(row);
        wrap.appendChild(box);
      }

      function faceContent(c) {
        var face = h('div', { class: 'face-content' });
        var fallback = function () {
          face.innerHTML = '';
          face.appendChild(h('span', { class: 'face-emoji' }, c.emoji || '💗'));
          if (c.label) face.appendChild(h('span', { class: 'face-label' }, c.label));
        };
        if (c.photo) {
          var img = h('img', { alt: c.label || 'Foto kenangan', decoding: 'async' });
          img.addEventListener('error', fallback);
          img.src = c.photo;
          face.appendChild(img);
        } else fallback();
        return face;
      }

      function play(pairs) {
        clearInterval(self.timer);
        wrap.innerHTML = '';
        var chosen = pool.slice(0, pairs);
        var deck = [];
        chosen.forEach(function (c, i) { deck.push({ pair: i, c: c }); deck.push({ pair: i, c: c }); });
        deck = App.shuffle(deck);

        var moves = 0, found = 0, seconds = 0, started = false, first = null, lock = false;

        var elTime = h('b', null, '00:00'), elMoves = h('b', null, '0'), elPairs = h('b', null, '0/' + pairs);
        var stats = h('div', { class: 'm-stats' },
          h('div', { class: 'stat' }, h('span', null, '⏱ Waktu'), elTime),
          h('div', { class: 'stat' }, h('span', null, '👣 Langkah'), elMoves),
          h('div', { class: 'stat' }, h('span', null, '💞 Pasangan'), elPairs));

        var grid = h('div', { class: 'm-grid cols-4' });
        deck.forEach(function (d) {
          var card = h('button', { class: 'mcard', type: 'button', 'aria-label': 'Kartu tertutup' },
            h('span', { class: 'mcard-inner' },
              h('span', { class: 'face back', html: Art.heart('#b7d4fb', 30) }),
              h('span', { class: 'face front' }, faceContent(d.c))));
          d.el = card;
          card.addEventListener('click', function () { flip(d); });
          grid.appendChild(card);
        });

        var tools = h('div', { class: 'm-tools' },
          h('button', { class: 'btn btn-soft btn-small', type: 'button', onclick: function () { play(pairs); } }, '🔄 Acak ulang'),
          h('button', { class: 'btn btn-ghost btn-small', type: 'button', onclick: chooser }, '↔ Ganti ukuran'));

        wrap.appendChild(stats); wrap.appendChild(grid); wrap.appendChild(tools);

        function tick() { seconds++; elTime.textContent = App.fmtTime(seconds); }

        function flip(d) {
          if (lock || d.open || d.done) return;
          if (!started) { started = true; self.timer = setInterval(tick, 1000); }
          d.open = true; d.el.classList.add('flipped');
          if (window.Sfx) Sfx.flip();
          if (!first) { first = d; return; }
          moves++; elMoves.textContent = moves;
          var a = first; first = null;
          if (a.pair === d.pair) {
            a.done = d.done = true;
            found++; elPairs.textContent = found + '/' + pairs;
            setTimeout(function () {
              a.el.classList.add('matched'); d.el.classList.add('matched');
              if (window.Sfx) Sfx.right();
              App.burstAt(a.el, ['💗', '✨'], 5); App.burstAt(d.el, ['💗', '✨'], 5);
            }, 380);
            if (found === pairs) { clearInterval(self.timer); setTimeout(win, 900); }
          } else {
            lock = true;
            self.flipTimer = setTimeout(function () {
              a.open = d.open = false;
              a.el.classList.remove('flipped'); d.el.classList.remove('flipped');
              lock = false;
            }, 850);
          }
        }

        function win() {
          App.setScore('memory', moves + ' langkah, ' + App.fmtTime(seconds));
          var par = pairs * 2;
          var line = moves <= par ? 'Nyaris sempurna! Kamu kayak punya radar kenangan 🥹'
                   : moves <= par * 2 ? 'Keren! Ingatanmu tajam banget 💞'
                   : 'Selesai juga! Yang penting kita main bareng 🌷';
          App.finishLevel('memory', {
            title: 'Level 2 selesai!',
            lines: [line],
            stats: [['Langkah', moves], ['Waktu', App.fmtTime(seconds)], ['Pasangan', pairs]],
            again: function () { App.go('memory'); }
          });
        }
      }

      chooser();
    }
  });
})();
