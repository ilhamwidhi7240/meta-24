/* crossword.js — Level 3: Teka-Teki Silang (TTS)
   Kata, posisi, dan petunjuk ada di birthday-data.js bagian "crossword".
   Papan huruf (keyboard) dibuat sendiri supaya keyboard HP tidak menutupi kotak. */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;
  var ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

  App.register('crossword', {
    destroy: function () {
      document.body.classList.remove('xw-mode');
      if (this.timer) clearTimeout(this.timer);
      if (this.kd) document.removeEventListener('keydown', this.kd);
    },

    render: function (root) {
      var self = this;
      var C = App.data.crossword || {};
      var words = (C.words || []).map(function (w, i) {
        return { i: i, answer: String(w.answer).toUpperCase(), row: w.row, col: w.col, dir: w.dir === 'D' ? 'D' : 'A', clue: w.clue, done: false };
      });
      var nRows = 0, nCols = 0;
      var cells = {};                      // "r,c" -> {r,c,ch,words:{A,D},num,val,locked,state}
      words.forEach(function (w) {
        w.cells = [];
        for (var k = 0; k < w.answer.length; k++) {
          var r = w.row + (w.dir === 'D' ? k : 0), c = w.col + (w.dir === 'A' ? k : 0);
          var key = r + ',' + c, cell = cells[key];
          if (!cell) cell = cells[key] = { r: r, c: c, ch: w.answer.charAt(k), words: {}, val: '', locked: false, state: '' };
          else if (cell.ch !== w.answer.charAt(k)) console.warn('crossword: huruf bertabrakan di baris ' + r + ' kolom ' + c);
          cell.words[w.dir] = w; w.cells.push(cell);
          nRows = Math.max(nRows, r + 1); nCols = Math.max(nCols, c + 1);
        }
      });
      // nomor petunjuk: urut dari kiri-atas
      var starts = words.slice().sort(function (a, b) { return a.row - b.row || a.col - b.col; }), n = 0, lastKey = '';
      starts.forEach(function (w) {
        var key = w.row + ',' + w.col;
        if (key !== lastKey) { n++; lastKey = key; }
        w.num = n; cells[key].num = n;
      });

      document.body.classList.add('xw-mode');   // sembunyikan tombol melayang agar tidak menutupi papan huruf
      var total = words.length, hintsUsed = 0, wrongs = 0;
      var sel = null, dir = 'A';
      var wrap = h('div', { class: 'xw' });
      root.appendChild(wrap);

      function showIntro() {
        wrap.innerHTML = '';
        wrap.appendChild(h('div', { class: 'card cipher-intro' },
          h('div', { html: Art.mascot('happy', 80) }),
          h('h2', null, C.title || 'Teka-Teki Silang'),
          h('p', null, C.intro || 'Isi teka-teki silang ini. Semua jawabannya tentang kita.'),
          h('ul', { class: 'how' },
            h('li', null, '👆 Sentuh kotak, lalu ketik huruf dengan papan di bawah'),
            h('li', null, '🔁 Sentuh kotak yang sama sekali lagi untuk ganti arah (mendatar / menurun)'),
            h('li', null, '💡 Buntu? Tombol Petunjuk membukakan satu huruf')),
          h('button', { class: 'btn btn-primary btn-big', type: 'button', onclick: start }, 'Mulai! ✏️')));
      }

      var gridEl, clueEl, msgEl, listEl, cellEls = {};

      function start() {
        wrap.innerHTML = '';
        gridEl = h('div', { class: 'xw-grid', style: '--cols:' + nCols + ';--rows:' + nRows, 'aria-label': 'Teka-teki silang' });
        for (var r = 0; r < nRows; r++) for (var c = 0; c < nCols; c++) {
          var cell = cells[r + ',' + c];
          if (!cell) { gridEl.appendChild(h('span', { class: 'xw-void' })); continue; }
          (function (cell) {
            var b = h('button', { class: 'xw-cell', type: 'button', onclick: function () { tapCell(cell); } },
              cell.num ? h('i', { class: 'num' }, cell.num) : null, h('b', null, ''));
            cellEls[cell.r + ',' + cell.c] = b; gridEl.appendChild(b);
          })(cell);
        }
        clueEl = h('div', { class: 'xw-clue' });
        var prev = h('button', { class: 'btn xw-nav', type: 'button', 'aria-label': 'Petunjuk sebelumnya', onclick: function () { stepWord(-1); } }, '◀');
        var next = h('button', { class: 'btn xw-nav', type: 'button', 'aria-label': 'Petunjuk berikutnya', onclick: function () { stepWord(1); } }, '▶');
        var bar = h('div', { class: 'xw-bar' }, prev, clueEl, next);
        msgEl = h('div', { class: 'cipher-msg', 'aria-live': 'polite' });

        var kb = h('div', { class: 'xw-kb' });
        ROWS.forEach(function (row, ri) {
          var line = h('div', { class: 'xw-kbrow' });
          row.split('').forEach(function (ch) { line.appendChild(h('button', { class: 'xw-key', type: 'button', onclick: function () { typeLetter(ch); } }, ch)); });
          if (ri === 2) line.appendChild(h('button', { class: 'xw-key wide', type: 'button', 'aria-label': 'Hapus', onclick: backspace }, '⌫'));
          kb.appendChild(line);
        });
        var hintBtn = h('button', { class: 'btn btn-ghost', type: 'button', onclick: useHint }, '💡 Petunjuk (buka 1 huruf)');
        var tools = h('div', { class: 'xw-tools' }, hintBtn);
        if (window.Music) {
          var snd = h('button', { class: 'btn btn-ghost xw-sq', type: 'button', 'aria-label': 'Suara' }, window.Music.isMuted() ? '🔇' : '🔊');
          snd.addEventListener('click', function () { window.Music.toggle(); snd.textContent = window.Music.isMuted() ? '🔇' : '🔊'; });
          tools.appendChild(snd);
        }
        if (window.Fs) tools.appendChild(h('button', { class: 'btn btn-ghost xw-sq', type: 'button', 'aria-label': 'Layar penuh', onclick: function () { window.Fs.toggle(); } }, '⛶'));

        listEl = h('details', { class: 'cipher-table' }, h('summary', null, '📋 Semua petunjuk'));
        [['A', 'Mendatar ➡️'], ['D', 'Menurun ⬇️']].forEach(function (g) {
          var box = h('div', { class: 'xw-list' }, h('b', null, g[1]));
          words.filter(function (w) { return w.dir === g[0]; }).sort(function (a, b) { return a.num - b.num; }).forEach(function (w) {
            box.appendChild(h('button', { class: 'xw-li', type: 'button', onclick: function () { selectWord(w); } }, w.num + '. ' + w.clue + ' (' + w.answer.length + ')'));
          });
          listEl.appendChild(box);
        });

        wrap.appendChild(gridEl); wrap.appendChild(bar); wrap.appendChild(msgEl); wrap.appendChild(kb); wrap.appendChild(tools); wrap.appendChild(listEl);

        self.kd = function (e) {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          if (/^[a-zA-Z]$/.test(e.key)) { typeLetter(e.key.toUpperCase()); e.preventDefault(); }
          else if (e.key === 'Backspace') { backspace(); e.preventDefault(); }
        };
        document.addEventListener('keydown', self.kd);

        selectWord(starts[0]);
      }

      /* ---------- seleksi ---------- */
      function activeWord() { return sel ? (sel.words[dir] || sel.words[dir === 'A' ? 'D' : 'A']) : null; }
      function tapCell(cell) {
        if (sel === cell) { var other = dir === 'A' ? 'D' : 'A'; if (cell.words[other]) dir = other; }
        else { sel = cell; if (!cell.words[dir]) dir = dir === 'A' ? 'D' : 'A'; }
        paint();
      }
      function selectWord(w) {
        dir = w.dir;
        sel = w.cells.filter(function (c) { return !c.locked; })[0] || w.cells[0];
        paint();
      }
      function stepWord(d) {
        var order = starts.slice().sort(function (a, b) { return (a.dir === b.dir ? 0 : a.dir === 'A' ? -1 : 1) || a.num - b.num; });
        var i = order.indexOf(activeWord());
        selectWord(order[(i + d + order.length) % order.length]);
      }

      /* ---------- input ---------- */
      function typeLetter(ch) {
        var w = activeWord();
        if (!sel || !w) return;
        if (sel.locked) { advance(w); return; }
        sel.val = ch; sel.state = '';
        checkWords(sel);
        advance(w);
        paint();
      }
      function advance(w) {
        var idx = w.cells.indexOf(sel), k, c;
        for (k = idx + 1; k < w.cells.length; k++) { c = w.cells[k]; if (!c.locked) { sel = c; return; } }
      }
      function backspace() {
        var w = activeWord();
        if (!sel || !w) return;
        if (!sel.locked && sel.val) { sel.val = ''; sel.state = ''; paint(); return; }
        var idx = w.cells.indexOf(sel);
        for (var k = idx - 1; k >= 0; k--) if (!w.cells[k].locked) { sel = w.cells[k]; sel.val = ''; sel.state = ''; break; }
        paint();
      }
      function checkWords(cell) {
        ['A', 'D'].forEach(function (d) {
          var w = cell.words[d];
          if (!w || w.done) return;
          if (!w.cells.every(function (c) { return c.val; })) { w.cells.forEach(function (c) { if (c.state === 'bad') c.state = ''; }); return; }
          var ok = w.cells.every(function (c) { return c.val === c.ch; });
          if (ok) {
            w.done = true; w.cells.forEach(function (c) { c.locked = true; c.state = 'done'; });
            if (window.Sfx) Sfx.right();
            msg('✔ ' + w.answer + '!', 'good');
            var el = cellEls[w.cells[0].r + ',' + w.cells[0].c];
            if (el) App.burstAt(el, ['💙', '✨'], 6);
            if (words.every(function (x) { return x.done; })) self.timer = setTimeout(finish, 500);
          } else {
            wrongs++;
            w.cells.forEach(function (c) { if (!c.locked) c.state = 'bad'; });
            if (window.Sfx) Sfx.wrong();
            msg('Belum pas. Coba cek lagi hurufnya ya 💪', 'bad');
          }
        });
      }
      function useHint() {
        var w = activeWord();
        if (!w) return;
        var c = w.cells.filter(function (x) { return !x.locked && x.val !== x.ch; })[0];
        if (!c) { msg('Kata ini sudah benar semua 👍', 'good'); return; }
        hintsUsed++; c.val = c.ch; c.state = 'hint'; sel = c;
        if (window.Sfx) Sfx.pickup();
        checkWords(c); paint();
      }
      function msg(t, kind) { msgEl.textContent = t; msgEl.className = 'cipher-msg ' + (kind || ''); }

      /* ---------- tampilan ---------- */
      function paint() {
        var w = activeWord(), inW = {};
        if (w) w.cells.forEach(function (c) { inW[c.r + ',' + c.c] = true; });
        Object.keys(cells).forEach(function (k) {
          var cell = cells[k], el = cellEls[k];
          if (!el) return;
          el.className = 'xw-cell' + (inW[k] ? ' on' : '') + (cell === sel ? ' sel' : '') + (cell.locked ? ' done' : '') + (cell.state === 'bad' ? ' bad' : '') + (cell.state === 'hint' ? ' hint' : '');
          el.lastChild.textContent = cell.val;
        });
        if (w) clueEl.innerHTML = '<small>' + w.num + ' ' + (w.dir === 'A' ? 'Mendatar ➡️' : 'Menurun ⬇️') + ' · ' + w.answer.length + ' huruf</small><span>' + w.clue.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
      }

      function finish() {
        if (window.Sfx) Sfx.win();
        msg('', '');
        App.setScore('crossword', total);
        App.confetti({ count: 100 });
        wrap.insertBefore(h('div', { class: 'card cipher-done' },
          h('div', { html: Art.mascot('joy', 84) }),
          h('h2', null, 'TTS selesai!'),
          h('p', null, C.reveal || 'Semua jawabannya tentang kita 💙')), wrap.firstChild);
        self.timer = setTimeout(function () {
          App.finishLevel('crossword', {
            title: 'Level 3 selesai!',
            lines: [C.finishLine || 'Semua kata terisi. Kamu memang jago teka-teki 💙'],
            stats: [['Kata', total], ['Petunjuk', hintsUsed]],
            again: function () { App.go('crossword'); }
          });
        }, 2200);
      }

      showIntro();
    }
  });
})();
