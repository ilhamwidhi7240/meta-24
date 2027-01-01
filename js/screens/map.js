/* map.js — peta perjalanan: status locked / unlocked / completed */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  var VB_W = 360, TOP = 74, STEP = 100;
  var XS = [98, 262, 104, 258, 98, 262, 122, 180];

  App.register('map', {
    render: function (root) {
      var nodes = App.nodes, n = nodes.length;
      var H = TOP + (n - 1) * STEP + 96;
      var done = App.doneCount();
      var pct = Math.round(App.progress() * 100);

      /* kartu progres */
      var head = h('div', { class: 'map-head card' },
        h('div', { class: 'map-head-row' },
          h('div', null,
            h('h2', { class: 'map-title' }, "Meta's Adventure Map"),
            h('p', { class: 'map-sub' }, done >= n ? 'Petualangan selesai! 🎉' : done + ' dari ' + n + ' petualangan selesai')
          ),
          h('div', { class: 'map-pct' }, pct + '%')
        ),
        h('div', { class: 'bar' }, h('i', { style: { width: pct + '%' } }))
      );
      if (App.unlockAll) head.appendChild(h('p', { class: 'preview-note' }, '👀 Mode pratinjau: semua level dibuka (progres tidak ikut tersimpan).'));

      /* titik-titik & jalur */
      var pts = nodes.map(function (_, i) { return { x: XS[i % XS.length], y: TOP + i * STEP }; });
      var svgPaths = '';
      for (var i = 0; i < n - 1; i++) {
        var a = pts[i], b = pts[i + 1], k = STEP * 0.55;
        var d = 'M' + a.x + ' ' + a.y + ' C' + a.x + ' ' + (a.y + k) + ' ' + b.x + ' ' + (b.y - k) + ' ' + b.x + ' ' + b.y;
        var isDone = !!App.state.completed[nodes[i].id];
        svgPaths += '<path d="' + d + '" class="trail-bg"/>' + '<path d="' + d + '" class="trail ' + (isDone ? 'done' : '') + '"/>';
      }
      var deco = '';
      var decoPts = [[28, 150, '🌷'], [330, 210, '☁️'], [34, 330, '🌼'], [326, 420, '⭐'], [30, 520, '🍓'], [330, 610, '☁️'], [40, 700, '🌸']];
      decoPts.forEach(function (p) {
        if (p[1] < H - 30) deco += '<text x="' + p[0] + '" y="' + p[1] + '" font-size="20" text-anchor="middle" opacity=".7">' + p[2] + '</text>';
      });

      var board = h('div', { class: 'map-board' });
      board.style.aspectRatio = VB_W + ' / ' + H;
      board.appendChild(h('div', { class: 'map-svg', html:
        '<svg viewBox="0 0 ' + VB_W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + svgPaths + deco + '</svg>' }));

      var frontier = null;
      nodes.forEach(function (node, i) {
        var st = App.status(node.id);
        if (!frontier && st === 'unlocked') frontier = node.id;
        var p = pts[i];
        var side = i === n - 1 ? 'b' : (p.x < VB_W / 2 ? 'r' : 'l');
        var badge = st === 'completed' ? '✓' : st === 'locked' ? '🔒' : '';
        var el = h('button', {
          class: 'node status-' + st + ' side-' + side + (App.justUnlocked === node.id ? ' pop-unlock' : ''),
          type: 'button', 'data-node': node.id,
          'aria-label': node.tag + ': ' + node.title + ' (' + (st === 'completed' ? 'selesai' : st === 'locked' ? 'terkunci' : 'terbuka') + ')'
        },
          h('span', { class: 'node-disc' }, h('span', { class: 'node-emoji' }, node.emoji), badge && h('span', { class: 'node-badge' }, badge)),
          h('span', { class: 'node-label' }, h('small', null, node.tag), h('b', null, node.title))
        );
        el.style.left = (p.x / VB_W * 100) + '%';
        el.style.top = (p.y / H * 100) + '%';
        el.addEventListener('click', function () {
          if (App.status(node.id) === 'locked') {
            el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
            App.toast('Selesaikan petualangan sebelumnya dulu ya 🔒');
            return;
          }
          App.go(node.screen);
        });
        board.appendChild(el);
      });

      /* maskot menunggu di level berikutnya */
      var targetId = frontier || nodes[n - 1].id;
      var targetEl = board.querySelector('[data-node="' + targetId + '"]');
      if (targetEl) {
        var side2 = targetEl.className.match(/side-(\w)/)[1];
        targetEl.appendChild(h('span', { class: 'node-mascot mm-' + side2, html: Art.mascot(frontier ? 'wink' : 'cheer', 52) }));
      }
      App.justUnlocked = null;

      var foot = h('div', { class: 'map-foot' },
        h('button', {
          class: 'btn btn-ghost btn-small', type: 'button',
          onclick: function () {
            App.confirm('Ulang petualangan dari awal?', 'Semua level akan terkunci lagi dan progres di HP ini dihapus. Yakin?', 'Ya, ulang dari awal',
              function () { App.reset(); App.go('welcome'); });
          }
        }, '↺ Ulangi petualangan dari awal'),
        h('p', { class: 'foot-note' }, 'Progres tersimpan otomatis di HP-mu 💾')
      );

      /* video di bawah peta (opsional, diatur di birthday-data.js -> video) */
      var V = App.data.video, vid = null;
      if (V && V.youtube) {
        /* video YouTube (Tidak publik): isi V.youtube dengan link atau ID videonya */
        var m = String(V.youtube).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/), yid = m ? m[1] : String(V.youtube).trim();
        var fr = h('iframe', { class: 'yt-frame', title: V.title || 'Video', allowfullscreen: true, loading: 'lazy' });
        fr.setAttribute('allow', 'accelerometer; encrypted-media; picture-in-picture; fullscreen');
        fr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        fr.src = 'https://www.youtube-nocookie.com/embed/' + yid + '?rel=0&playsinline=1';
        vid = h('section', { class: 'map-video' }, h('h3', null, V.title || 'Video'), V.text ? h('p', null, V.text) : null, fr);
      } else if (V && V.src) {
        var mutedByVideo = false;
        var v = h('video', { controls: true, playsinline: true, preload: 'metadata', poster: V.poster || '' });
        v.setAttribute('playsinline', '');
        v.src = V.src;
        v.addEventListener('error', function () { if (vid && vid.parentNode) vid.parentNode.removeChild(vid); });
        v.addEventListener('play', function () {
          if (window.Music && !Music.isMuted()) { Music.toggle(); mutedByVideo = true; }
        });
        function resume() { if (mutedByVideo && window.Music && Music.isMuted()) Music.toggle(); mutedByVideo = false; }
        v.addEventListener('pause', resume); v.addEventListener('ended', resume);
        vid = h('section', { class: 'map-video' },
          h('h3', null, V.title || 'Video'),
          V.text ? h('p', null, V.text) : null, v);
      }

      root.appendChild(h('div', { class: 'map-wrap' }, head, board, vid, foot));

      if (frontier && targetEl) {
        setTimeout(function () {
          try { targetEl.scrollIntoView({ block: 'center', behavior: App.reduced ? 'auto' : 'smooth' }); } catch (e) {}
        }, 380);
      }
    }
  });
})();
