/* treasure.js — Level 5: Treasure Hunt (peta mini) */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  App.register('treasure', {
    destroy: function () { clearTimeout(this.hintTimer); },

    render: function (root) {
      var self = this;
      var T = App.data.treasureHunt || {};
      var objects = T.objects || [];
      if (!objects.length) { root.appendChild(h('p', { class: 'oops' }, 'Belum ada objek di birthday-data.js 😅')); return; }
      var found = {};
      var foundCount = 0;

      var counter = h('b', null, '0/' + objects.length);
      var list = h('div', { class: 'tr-list' });
      var slotEls = {};
      objects.forEach(function (o) {
        var s = h('div', { class: 'tr-slot', title: o.name }, h('span', { class: 'tr-slot-emoji' }, o.emoji), h('small', null, o.name));
        slotEls[o.id] = s; list.appendChild(s);
      });

      var scene = h('div', { class: 'tr-scene', html: Art.treasureScene() });
      var btns = {};
      objects.forEach(function (o) {
        var b = h('button', { class: 'tr-obj', type: 'button', 'aria-label': 'Benda tersembunyi: ' + o.name }, h('span', null, o.emoji));
        b.style.left = o.x + '%'; b.style.top = o.y + '%';
        b.addEventListener('click', function () { discover(o, b); });
        btns[o.id] = b; scene.appendChild(b);
      });

      var hintBtn = h('button', { class: 'btn btn-soft btn-small', type: 'button', onclick: hint }, '💡 Petunjuk');
      var giftBtn = h('button', { class: 'btn btn-primary btn-big gift-cta', type: 'button', hidden: true, onclick: openGift }, '🎁 Buka Hadiah Terakhir');
      var hintText = h('p', { class: 'tr-hint', hidden: true });

      root.appendChild(h('div', { class: 'treasure' },
        h('div', { class: 'tr-top card' },
          h('div', { class: 'tr-top-row' }, h('h2', null, 'Cari benda-benda tersembunyi!'), h('div', { class: 'chip chip-gold' }, '🔎 ', counter)),
          list),
        scene, hintText,
        h('div', { class: 'tr-tools' }, hintBtn),
        giftBtn));

      function remaining() { return objects.filter(function (o) { return !found[o.id]; }); }

      function hint() {
        var rest = remaining();
        if (!rest.length) return;
        var o = App.pick(rest), b = btns[o.id];
        hintText.hidden = false; hintText.textContent = '💡 ' + (o.hint || ('Cari ' + o.name + '…'));
        b.classList.remove('glow'); void b.offsetWidth; b.classList.add('glow');
        clearTimeout(self.hintTimer);
        self.hintTimer = setTimeout(function () { b.classList.remove('glow'); }, 3200);
      }

      function discover(o, b) {
        if (found[o.id]) return;
        found[o.id] = true; foundCount++;
        b.classList.remove('glow'); b.classList.add('found'); b.disabled = true;
        slotEls[o.id].classList.add('got');
        counter.textContent = foundCount + '/' + objects.length;
        hintText.hidden = true;
        App.burstAt(b, ['✨', '💗', '⭐'], 10);
        if (window.Sfx) Sfx.pickup();
        var all = foundCount === objects.length;
        App.modal({
          className: 'secret',
          emoji: o.emoji,
          title: 'Pesan rahasia ' + foundCount + '/' + objects.length + (o.name ? ' — ' + o.name : ''),
          body: h('p', { class: 'secret-msg' }, o.message || ''),
          buttons: [{ label: all ? 'Wah, sudah semua! ✨' : 'Lanjut mencari 🔎', onClick: function () { if (all) revealGift(); } }]
        });
      }

      function revealGift() {
        hintBtn.hidden = true; hintText.hidden = true;
        giftBtn.hidden = false;
        giftBtn.classList.add('pop-in');
        App.confetti({ count: 60 });
        setTimeout(function () { try { giftBtn.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 150);
      }

      function openGift() {
        var G = T.finalGift || {};
        var art = h('div', { class: 'gift-stage' }, h('div', { html: Art.gift('') }));
        var svg = art.querySelector('.gift');
        var m = App.modal({
          className: 'giftmodal', title: '', body: [art, h('div', { class: 'gift-msg', hidden: true },
            h('h2', null, G.title || 'Hadiah untukmu'), h('p', null, G.message || ''))],
          buttons: []
        });
        var msg = m.el.querySelector('.gift-msg');
        setTimeout(function () { svg.classList.add('shaking'); }, 150);
        setTimeout(function () {
          svg.classList.remove('shaking'); svg.classList.add('open');
          var r = svg.getBoundingClientRect();
          App.confetti({ x: r.left + r.width / 2, y: r.top + r.height * 0.35, count: 110 });
          App.burst(r.left + r.width / 2, r.top + r.height * 0.4, ['💗', '✨', '🌸', '⭐'], 16);
        }, 950);
        setTimeout(function () {
          art.classList.add('shrink'); msg.hidden = false; msg.classList.add('slide-in');
          m.el.appendChild(h('div', { class: 'modal-actions' }, h('button', {
            class: 'btn btn-primary', type: 'button',
            onclick: function () { m.close(); finish(); }
          }, 'Selesai ✨')));
        }, 2100);
      }

      function finish() {
        App.setScore('treasure', objects.length + '/' + objects.length);
        App.finishLevel('treasure', {
          title: 'Level 5 selesai!',
          lines: ['Semua harta karun ketemu! Tinggal bagian cerita dan kejutan di akhir 💞'],
          stats: [['Benda ditemukan', objects.length + '/' + objects.length]],
          again: function () { App.go('treasure'); }
        });
      }
    }
  });
})();
