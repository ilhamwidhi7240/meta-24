/* quiz.js — Level 1: How Well Do You Remember? */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  App.register('quiz', {
    render: function (root) {
      var Q = App.data.quiz;
      var questions = (Q.questions || []).map(function (q) {
        var opts = q.options.map(function (text, i) { return { text: text, correct: i === q.answer }; });
        if (Q.shuffleOptions) opts = App.shuffle(opts);
        return { q: q, opts: opts };
      });
      if (!questions.length) { root.appendChild(h('p', { class: 'oops' }, 'Belum ada pertanyaan di birthday-data.js 😅')); return; }

      var idx = 0, score = 0, answered = false;
      var wrap = h('div', { class: 'quiz' });
      root.appendChild(wrap);

      function render() {
        answered = false;
        var item = questions[idx];
        wrap.innerHTML = '';

        var segs = h('div', { class: 'segs', 'aria-hidden': 'true' });
        questions.forEach(function (_, i) { segs.appendChild(h('i', { class: i < idx ? 'done' : i === idx ? 'now' : '' })); });

        var top = h('div', { class: 'q-top' },
          h('span', { class: 'chip' }, 'Soal ' + (idx + 1) + ' / ' + questions.length),
          h('span', { class: 'chip chip-gold', id: 'q-score' }, '⭐ ' + score)
        );

        var feedback = h('div', { class: 'q-feedback', hidden: true });
        var next = h('button', { class: 'btn btn-primary q-next', type: 'button', hidden: true }, idx === questions.length - 1 ? 'Lihat hasil 🎉' : 'Soal berikutnya ➜');
        next.addEventListener('click', function () {
          if (idx < questions.length - 1) { idx++; render(); } else finish();
        });

        var list = h('div', { class: 'q-options' });
        item.opts.forEach(function (o, i) {
          var b = h('button', { class: 'q-opt', type: 'button' },
            h('span', { class: 'q-letter' }, LETTERS[i] || (i + 1)),
            h('span', { class: 'q-opt-text' }, o.text));
          b.addEventListener('click', function () {
            if (answered) return;
            answered = true;
            var kids = App.$$('.q-opt', list);
            kids.forEach(function (k, ki) {
              k.disabled = true;
              if (item.opts[ki].correct) k.classList.add('correct');
            });
            var line;
            if (o.correct) {
              score++;
              b.classList.add('pop-yes');
              App.burstAt(b, ['💗', '✨', '🌸'], 9);
              if (window.Sfx) Sfx.right();
              line = item.q.correctFeedback || App.pick(Q.correctLines && Q.correctLines.length ? Q.correctLines : ['Benar! 💖']);
            } else {
              b.classList.add('wrong', 'shake');
              if (window.Sfx) Sfx.wrong();
              line = item.q.wrongFeedback || App.pick(Q.wrongLines && Q.wrongLines.length ? Q.wrongLines : ['Belum tepat, tapi tetap sayang 💕']);
            }
            App.$('#q-score', wrap).textContent = '⭐ ' + score;
            feedback.innerHTML = '';
            feedback.appendChild(h('div', { class: 'fb-mascot', html: Art.mascot(o.correct ? 'joy' : 'sad', 64) }));
            feedback.appendChild(h('div', { class: 'bubble ' + (o.correct ? 'ok' : 'no') }, line));
            feedback.hidden = false; next.hidden = false;
            setTimeout(function () { try { next.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }, 120);
          });
          list.appendChild(b);
        });

        wrap.appendChild(segs);
        wrap.appendChild(top);
        wrap.appendChild(h('div', { class: 'q-card card slide-in' },
          h('div', { class: 'q-ico' }, '💭'),
          h('h2', { class: 'q-text' }, item.q.question),
          list));
        wrap.appendChild(feedback);
        wrap.appendChild(next);
      }

      function finish() {
        var ratio = score / questions.length;
        var R = Q.resultLines || {};
        var line = ratio >= 0.8 ? R.high : ratio >= 0.5 ? R.mid : R.low;
        App.setScore('quiz', score + '/' + questions.length);
        var stars = ratio >= 0.8 ? '⭐⭐⭐' : ratio >= 0.5 ? '⭐⭐' : '⭐';
        App.finishLevel('quiz', {
          title: 'Level 1 selesai! ' + stars,
          lines: [line || 'Terima kasih sudah mengingat kita 💖'],
          stats: [['Jawaban benar', score + '/' + questions.length]],
          again: function () { App.go('quiz'); }
        });
      }

      render();
    }
  });
})();
