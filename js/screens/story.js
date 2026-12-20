/* story.js — Our Little Story (scrapbook digital + timeline) */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  App.register('story', {
    destroy: function () { if (this.io) { this.io.disconnect(); this.io = null; } },

    render: function (root) {
      var self = this;
      var S = App.data.story || {};
      var chapters = S.chapters || [];
      if (!chapters.length) { root.appendChild(h('p', { class: 'oops' }, 'Belum ada bab cerita di birthday-data.js 😅')); return; }
      var already = !!App.state.completed.story;
      var cur = 0;

      var tabs = h('div', { class: 'ch-tabs', role: 'tablist' });
      var tabEls = chapters.map(function (c, i) {
        var t = h('button', { class: 'ch-tab', type: 'button', role: 'tab', onclick: function () { show(i); } },
          h('span', null, c.emoji || '💗'), h('b', null, String(i + 1)));
        t.setAttribute('aria-label', c.title);
        tabs.appendChild(t); return t;
      });
      var page = h('div', { class: 'ch-page' });
      var nav = h('div', { class: 'ch-nav' });
      root.appendChild(h('div', { class: 'story' }, tabs, page, nav));

      function entriesOf(c) { return c.source === 'timeline' ? (App.data.timeline || []) : (c.entries || []); }

      function scrapCard(e, i) {
        var card = h('article', { class: 'scrap reveal', style: { '--tilt': (i % 2 ? 1.4 : -1.4) + 'deg', '--d': (i * 90) + 'ms' } },
          h('span', { class: 'tape ' + (i % 2 ? 'tape-lav' : '') }));
        if (e.photo) { var im = App.photo(e.photo, e.title || 'Foto kenangan', ''); im.loading = 'lazy'; card.appendChild(h('div', { class: 'polaroid small' }, h('div', { class: 'polaroid-img' }, im))); }
        if (e.date) card.appendChild(h('span', { class: 'stamp' }, e.date));
        card.appendChild(h('h3', null, e.title || ''));
        card.appendChild(h('p', null, e.text || ''));
        return card;
      }
      function timelineItem(e, i) {
        var item = h('article', { class: 'tl-item reveal', style: { '--d': (i * 70) + 'ms' } },
          h('span', { class: 'tl-dot' }, e.emoji || '💗'),
          h('div', { class: 'tl-card card' },
            e.date && h('span', { class: 'stamp' }, e.date),
            h('h3', null, e.title || ''),
            e.photo && h('div', { class: 'tl-photo' }, App.photo(e.photo, e.title || 'Foto kenangan', '')),
            h('p', null, e.text || '')));
        return item;
      }

      function show(i, dir) {
        cur = i;
        var c = chapters[i];
        if (self.io) { self.io.disconnect(); self.io = null; }
        tabEls.forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        try { tabEls[i].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); } catch (e) {}

        page.innerHTML = '';
        var body = h('div', { class: 'ch-body ' + (dir === 'prev' ? 'from-left' : 'from-right') },
          h('header', { class: 'ch-head' },
            h('div', { class: 'ch-emoji' }, c.emoji || '💗'),
            h('small', null, 'Bab ' + (i + 1) + ' dari ' + chapters.length),
            h('h2', null, c.title),
            c.intro && h('p', { class: 'ch-intro' }, c.intro)));
        var list = h('div', { class: c.source === 'timeline' ? 'timeline' : 'scrapbook' });
        entriesOf(c).forEach(function (e, k) { list.appendChild(c.source === 'timeline' ? timelineItem(e, k) : scrapCard(e, k)); });
        if (!entriesOf(c).length) list.appendChild(h('p', { class: 'muted' }, 'Belum ada kenangan di bab ini.'));
        body.appendChild(list);
        page.appendChild(body);

        /* animasi muncul satu per satu saat di-scroll */
        var items = App.$$('.reveal', page);
        if ('IntersectionObserver' in window && !App.reduced) {
          self.io = new IntersectionObserver(function (es) {
            es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); self.io.unobserve(en.target); } });
          }, { threshold: 0.12 });
          items.forEach(function (el) { self.io.observe(el); });
        } else items.forEach(function (el) { el.classList.add('in'); });

        /* tombol navigasi */
        nav.innerHTML = '';
        nav.appendChild(h('button', { class: 'btn btn-soft', type: 'button', disabled: i === 0, onclick: function () { show(i - 1, 'prev'); window.scrollTo(0, 0); } }, '← Sebelumnya'));
        if (i < chapters.length - 1) {
          nav.appendChild(h('button', { class: 'btn btn-primary', type: 'button', onclick: function () { show(i + 1, 'next'); window.scrollTo(0, 0); } }, 'Berikutnya →'));
        } else {
          nav.appendChild(h('button', {
            class: 'btn btn-primary', type: 'button',
            onclick: function () {
              if (already) { App.go('map'); return; }
              App.finishLevel('story', {
                title: 'Kenangan tersimpan 💞',
                lines: ['Bagian ini bisa dibuka lagi kapan saja dari peta, buat dibaca ulang.'],
                stats: [['Bab dibaca', chapters.length + '/' + chapters.length]]
              });
            }
          }, already ? '🗺️ Kembali ke peta' : 'Selesai membaca 💗'));
        }
      }

      show(0);
    }
  });
})();
