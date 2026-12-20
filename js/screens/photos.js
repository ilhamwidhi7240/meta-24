/* photos.js — Level 4: Guess Our Memories (tebak foto kenangan) */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  App.register('photos', {
    render: function (root) {
      var G = App.data.guessMemories || {};
      var slots = G.photos || [];
      if (!slots.length) { root.appendChild(h('p', { class: 'oops' }, 'Belum ada foto di birthday-data.js 😅')); return; }

      var idx = 0, score = 0, answered = false;
      var wrap = h('div', { class: 'photos' });
      root.appendChild(wrap);

      function render() {
        answered = false;
        var s = slots[idx];
        wrap.innerHTML = '';

        var segs = h('div', { class: 'segs', 'aria-hidden': 'true' });
        slots.forEach(function (_, i) { segs.appendChild(h('i', { class: i < idx ? 'done' : i === idx ? 'now' : '' })); });

        var tilt = idx % 2 ? 2.2 : -2.2;
        var polaroid = h('figure', { class: 'polaroid drop-in', style: { '--tilt': tilt + 'deg' } },
          h('span', { class: 'tape' }),
          h('div', { class: 'polaroid-img' }, App.photo(s.photo, 'Foto kenangan ' + (idx + 1), '')),
          h('figcaption', null, s.caption || ''));

        var feedback = h('div', { class: 'p-feedback', hidden: true });
        var next = h('button', { class: 'btn btn-primary q-next', type: 'button', hidden: true },
          idx === slots.length - 1 ? 'Selesai 🎉' : 'Foto berikutnya ➜');
        next.addEventListener('click', function () { if (idx < slots.length - 1) { idx++; render(); window.scrollTo(0, 0); } else finish(); });

        var list = h('div', { class: 'q-options' });
        (s.options || []).forEach(function (text, i) {
          var b = h('button', { class: 'q-opt', type: 'button' },
            h('span', { class: 'q-letter' }, LETTERS[i] || (i + 1)), h('span', { class: 'q-opt-text' }, text));
          b.addEventListener('click', function () {
            if (answered) return; answered = true;
            var ok = i === s.answer;
            App.$$('.q-opt', list).forEach(function (k, ki) { k.disabled = true; if (ki === s.answer) k.classList.add('correct'); });
            if (ok) { score++; b.classList.add('pop-yes'); App.burstAt(b, ['💗', '✨', '📸'], 9); if (window.Sfx) Sfx.right(); }
            else { b.classList.add('wrong', 'shake'); if (window.Sfx) Sfx.wrong(); }
            var lines = ok ? G.correctLines : G.wrongLines;
            feedback.innerHTML = '';
            feedback.appendChild(h('div', { class: 'bubble ' + (ok ? 'ok' : 'no') },
              (lines && lines.length ? App.pick(lines) : (ok ? 'Benar! 💖' : 'Ini jawabannya 👇'))));
            feedback.appendChild(h('div', { class: 'story-card card' },
              h('small', null, '📖 Cerita di balik foto ini'),
              h('p', null, s.story || ''),
              h('p', { class: 'story-ans' }, '✔ Jawaban: ', h('b', null, (s.options || [])[s.answer] || ''))));
            feedback.hidden = false; next.hidden = false;
            setTimeout(function () { try { feedback.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 140);
          });
          list.appendChild(b);
        });

        wrap.appendChild(segs);
        wrap.appendChild(h('div', { class: 'q-top' },
          h('span', { class: 'chip' }, 'Foto ' + (idx + 1) + ' / ' + slots.length),
          h('span', { class: 'chip chip-gold' }, '⭐ ' + score)));
        wrap.appendChild(polaroid);
        wrap.appendChild(h('h2', { class: 'q-text q-text-sm' }, s.question || ''));
        wrap.appendChild(list);
        wrap.appendChild(feedback);
        wrap.appendChild(next);
      }

      function finish() {
        var ratio = score / slots.length;
        App.setScore('photos', score + '/' + slots.length);
        App.finishLevel('photos', {
          title: 'Level 4 selesai!',
          lines: [ratio >= 0.6 ? 'Kamu menyimpan kenangan kita dengan baik 🥹' : 'Nggak apa-apa lupa, kita bikin foto-foto baru lagi nanti 📸'],
          stats: [['Tebakan benar', score + '/' + slots.length]],
          again: function () { App.go('photos'); }
        });
      }

      render();
    }
  });
})();
