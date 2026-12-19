/* final.js — Final Surprise: kado, surat, foto spesial, penutup */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  App.register('final', {
    destroy: function () {
      (this.timers || []).forEach(clearTimeout); this.timers = [];
      if (this.io) { this.io.disconnect(); this.io = null; }
    },

    render: function (root) {
      var self = this;
      self.timers = [];
      function later(fn, ms) { self.timers.push(setTimeout(fn, ms)); }

      var F = App.data.finalSurprise || {};
      var L = F.letter || {};
      var C = App.data.config;
      var opened = false;

      var giftWrap = h('button', { class: 'final-gift', type: 'button', 'aria-label': 'Buka kado' }, h('span', { html: Art.gift('') }));
      var prompt = h('p', { class: 'final-prompt' }, 'Ketuk kadonya 🎁');
      var heading = h('h2', { class: 'final-heading' }, F.openingText || 'One Last Thing...');
      var letterBox = h('div', { class: 'letter-zone', hidden: true });

      var stage = h('div', { class: 'final-stage' },
        h('p', { class: 'final-eyebrow' }, 'Setelah semua petualangan…'),
        giftWrap, prompt, heading);
      root.appendChild(h('div', { class: 'final' }, stage, letterBox));

      function buildLetter() {
        var paper = h('article', { class: 'letter-paper' },
          h('span', { class: 'tape' }),
          h('p', { class: 'l-greet' }, L.greeting || ('Untuk ' + C.playerName + ',')));
        (L.paragraphs || []).forEach(function (p, i) {
          paper.appendChild(h('p', { class: 'l-para reveal', style: { '--d': (i * 220) + 'ms' } }, p));
        });
        paper.appendChild(h('p', { class: 'l-close reveal', style: { '--d': (((L.paragraphs || []).length) * 220) + 'ms' } },
          L.closing || 'Dengan sepenuh hati,', h('br'), h('b', null, L.signature || C.creatorName)));
        letterBox.appendChild(paper);

        if (F.specialPhoto) {
          var sp = F.specialPhoto;
          letterBox.appendChild(h('figure', { class: 'polaroid big reveal', style: { '--tilt': '-2deg' } },
            h('span', { class: 'tape tape-lav' }),
            h('div', { class: 'polaroid-img' }, App.photo(sp.photo, 'Foto spesial', '')),
            h('figcaption', null, sp.caption || '')));
        }
        if (F.lastMessage) letterBox.appendChild(h('p', { class: 'last-msg reveal' }, F.lastMessage));

        letterBox.appendChild(h('div', { class: 'the-end reveal' },
          h('div', { class: 'te-mascot', html: Art.mascot('cheer', 96) }),
          h('h2', { class: 'te-line' }, F.finalLine || 'Happy 24th Birthday, My Favorite Person.'),
          h('p', { class: 'te-sign' }, '— ' + C.creatorName + ' 🤍')));

        letterBox.appendChild(h('div', { class: 'final-actions reveal' },
          h('button', { class: 'btn btn-soft', type: 'button', onclick: replay }, '🔁 Buka kadonya lagi'),
          h('button', { class: 'btn btn-primary', type: 'button', onclick: function () { App.go('map'); } }, '🗺️ Lihat peta')));

        var io = null;
        var items = App.$$('.reveal', letterBox);
        if ('IntersectionObserver' in window && !App.reduced) {
          io = new IntersectionObserver(function (es) {
            es.forEach(function (en) {
              if (en.isIntersecting) {
                en.target.classList.add('in'); io.unobserve(en.target);
                if (en.target.classList.contains('the-end')) {
                  var r = en.target.getBoundingClientRect();
                  App.confetti({ x: r.left + r.width / 2, y: r.top + 40, count: 90 });
                  App.burst(r.left + r.width / 2, r.top + 60, ['💗', '💖', '✨', '🌸'], 16);
                }
              }
            });
          }, { threshold: 0.25 });
          items.forEach(function (el) { io.observe(el); });
          self.io = io;
        } else items.forEach(function (el) { el.classList.add('in'); });
      }

      function open() {
        if (opened) return;
        opened = true;
        var svg = giftWrap.querySelector('.gift');
        prompt.hidden = true;
        svg.classList.add('shaking');
        later(function () {
          svg.classList.remove('shaking'); svg.classList.add('open');
          giftWrap.classList.add('opened');
          var r = svg.getBoundingClientRect();
          App.confetti({ x: r.left + r.width / 2, y: r.top + r.height * 0.3, count: 150 });
          App.burst(r.left + r.width / 2, r.top + r.height * 0.35, ['💗', '💖', '✨', '🌸', '⭐'], 20);
        }, 900);
        later(function () { heading.classList.add('show'); }, 1700);
        later(function () {
          if (!letterBox.childElementCount) buildLetter();
          letterBox.hidden = false;
          letterBox.classList.add('slide-in');
          App.markComplete('final');
          try { letterBox.scrollIntoView({ behavior: App.reduced ? 'auto' : 'smooth', block: 'start' }); } catch (e) {}
        }, 3200);
      }

      function replay() {
        App.go('final');
      }

      giftWrap.addEventListener('click', open);
    }
  });
})();
