/* =====================================================================
   core.js — mesin utama: state & progres, navigasi antar layar, modal,
   toast, konfeti, dan helper kecil yang dipakai semua level.
   ===================================================================== */
(function () {
  'use strict';

  var DATA = window.BIRTHDAY_DATA;
  var Art = window.Art;

  /* ---------------------------------------------------------------
     Urutan level di peta. id dipakai untuk menyimpan progres.
     --------------------------------------------------------------- */
  var NODES = [
    { id: 'quiz',     screen: 'quiz',     emoji: '💭', tag: 'Level 1', title: 'How Well Do You Remember?' },
    { id: 'memory',   screen: 'memory',   emoji: '🃏', tag: 'Level 2', title: 'Memory Puzzle' },
    { id: 'crossword', screen: 'crossword', emoji: '✏️', tag: 'Level 3', title: 'Teka-Teki Silang' },
    { id: 'photos',   screen: 'photos',   emoji: '📸', tag: 'Level 4', title: 'Guess Our Memories' },
    { id: 'treasure', screen: 'treasure', emoji: '🗺️', tag: 'Level 5', title: 'Treasure Hunt' },
    { id: 'story',    screen: 'story',    emoji: '📖', tag: 'Bonus',   title: 'Our Little Story' },
    { id: 'reasons',  screen: 'reasons',  emoji: '💌', tag: 'Bonus',   title: '24 Reasons You Are Special' },
    { id: 'final',    screen: 'final',    emoji: '🎁', tag: 'Finale',  title: 'Final Surprise' }
  ];

  /* ---------------------------------------------------------------
     Helper DOM
     --------------------------------------------------------------- */
  function h(tag, props) {
    var e = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === false || v == null) return;
        if (k === 'class') e.className = v;
        else if (k === 'html') e.innerHTML = v;
        else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v === true) e.setAttribute(k, '');
        else e.setAttribute(k, v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  function append(parent, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(parent, c); }); return; }
    parent.appendChild(child.nodeType ? child : document.createTextNode(String(child)));
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Teks dengan baris baru -> paragraf */
  function paragraphs(text, cls) {
    return String(text || '').split(/\n+/).filter(Boolean).map(function (t) { return h('p', { class: cls || '' }, t); });
  }

  /* Foto dengan fallback placeholder yang menunjukkan nama file */
  function photo(src, alt, cls) {
    var img = h('img', { class: cls || '', alt: alt || 'Foto kenangan', decoding: 'async' });
    img.addEventListener('error', function onErr() {
      img.removeEventListener('error', onErr);
      img.classList.add('is-placeholder');
      img.src = Art.placeholderPhoto(alt || 'Taruh fotomu di sini', src);
    });
    img.src = src || Art.placeholderPhoto(alt || 'Taruh fotomu di sini', '');
    return img;
  }

  /* ---------------------------------------------------------------
     State & penyimpanan (localStorage dengan cadangan di memori)
     --------------------------------------------------------------- */
  var KEY = (DATA.config && DATA.config.storageKey) || 'meta24-adventure-progress-v1';
  var UNLOCK_ALL = /[?&]unlock=all\b/.test(location.search);
  var memoryStore = null;

  function freshState() {
    return { v: 1, started: false, completed: {}, scores: {}, reasonsOpened: [] };
  }
  function loadState() {
    var raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = memoryStore; }
    if (!raw) return freshState();
    try {
      var s = JSON.parse(raw), base = freshState();
      if (!s || typeof s !== 'object') return base;
      base.started = !!s.started;
      base.completed = (s.completed && typeof s.completed === 'object') ? s.completed : {};
      base.scores = (s.scores && typeof s.scores === 'object') ? s.scores : {};
      base.reasonsOpened = Array.isArray(s.reasonsOpened) ? s.reasonsOpened.filter(function (n) { return typeof n === 'number'; }) : [];
      return base;
    } catch (e) { return freshState(); }
  }
  var state = loadState();

  function save() {
    var raw = JSON.stringify(state);
    try { window.localStorage.setItem(KEY, raw); } catch (e) { memoryStore = raw; }
  }

  /* ---------------------------------------------------------------
     App
     --------------------------------------------------------------- */
  var App = {
    data: DATA, nodes: NODES, h: h, $: $, $$: $$,
    shuffle: shuffle, pick: pick, clamp: clamp, rand: rand, fmtTime: fmtTime,
    paragraphs: paragraphs, photo: photo, reduced: REDUCED,
    justUnlocked: null,
    get state() { return state; },
    unlockAll: UNLOCK_ALL
  };

  function nodeIndex(id) {
    for (var i = 0; i < NODES.length; i++) if (NODES[i].id === id) return i;
    return -1;
  }
  App.node = function (id) { return NODES[nodeIndex(id)]; };
  App.nextNode = function (id) { return NODES[nodeIndex(id) + 1] || null; };

  App.status = function (id) {
    if (state.completed[id]) return 'completed';
    var i = nodeIndex(id);
    if (UNLOCK_ALL || i === 0 || state.completed[NODES[i - 1].id]) return 'unlocked';
    return 'locked';
  };
  App.doneCount = function () {
    return NODES.filter(function (n) { return state.completed[n.id]; }).length;
  };
  App.progress = function () { return App.doneCount() / NODES.length; };
  App.save = save;
  App.setScore = function (id, value) { state.scores[id] = value; save(); };

  /* Tandai level selesai. Mengembalikan true kalau ini pertama kali. */
  App.markComplete = function (id) {
    var first = !state.completed[id];
    if (first) {
      state.completed[id] = true;
      var nxt = App.nextNode(id);
      App.justUnlocked = nxt ? nxt.id : null;
      save();
    }
    updateHud();
    return first;
  };

  App.start = function () { state.started = true; save(); };
  App.reset = function () {
    state = freshState();
    save();
    App.justUnlocked = null;
    updateHud();
  };

  /* ---------------------------------------------------------------
     Layar & navigasi
     --------------------------------------------------------------- */
  var screens = {};
  var navToken = 0, currentRoot = null, currentMod = null, currentName = null, suppressPop = false;
  var elScreen, elHud, elHudTitle, elHudBar, elHudCount, elHudBack, elOverlay, elToast;

  App.register = function (name, mod) { screens[name] = mod; };
  App.current = function () { return currentName; };

  function isLevel(n) { return n && n !== 'welcome' && n !== 'map'; }

  function syncHistory(from, to, params) {
    if (params && params._pop) return;
    try {
      if (isLevel(to)) {
        if (isLevel(from)) history.replaceState({ s: to }, '');
        else history.pushState({ s: to }, '');
      } else if (isLevel(from) && history.state && history.state.s && history.state.s !== 'base') {
        suppressPop = true;
        history.back();
      }
    } catch (e) { /* mode privat tertentu menolak history API — aman diabaikan */ }
  }

  App.go = function (name, params) {
    var mod = screens[name];
    if (!mod) { console.error('Layar tidak ditemukan:', name); return; }
    var token = ++navToken;
    var prev = currentRoot, prevMod = currentMod, from = currentName;
    syncHistory(from, name, params);
    if (prev) prev.classList.add('leaving');
    closeAllModals();

    setTimeout(function () {
      if (token !== navToken) return;
      if (prev) {
        try { if (prevMod && prevMod.destroy) prevMod.destroy(); } catch (e) { console.error(e); }
        prev.remove();
      }
      var root = h('section', { class: 'screen screen-' + name });
      elScreen.appendChild(root);
      currentRoot = root; currentMod = mod; currentName = name;
      window.scrollTo(0, 0);
      updateHud();
      try { mod.render(root, params || {}); }
      catch (e) { console.error(e); root.appendChild(h('p', { class: 'oops' }, 'Ups, ada yang error. Coba muat ulang halaman ya 🙏')); }
    }, prev && !REDUCED ? 170 : 0);
  };

  App.backToMap = function () { App.go('map'); };

  function updateHud() {
    if (!elHud) return;
    var show = currentName && currentName !== 'welcome';
    elHud.hidden = !show;
    document.body.classList.toggle('has-hud', !!show);
    if (!show) return;
    var node = App.node(currentName);
    elHudTitle.textContent = node ? node.title : 'Peta Petualangan';
    elHudBack.hidden = (currentName === 'map');
    elHudBar.style.width = Math.round(App.progress() * 100) + '%';
    elHudCount.textContent = App.doneCount() + '/' + NODES.length;
  }
  App.updateHud = updateHud;

  /* ---------------------------------------------------------------
     Modal, toast, wipe
     --------------------------------------------------------------- */
  var openModals = [];
  function closeAllModals() {
    openModals.slice().forEach(function (m) { m.close(true); });
  }

  /* opts: { emoji, art (html string), title, body (node|string|array), buttons:[{label, kind, onClick}],
             className, dismissible } */
  App.modal = function (opts) {
    var back = h('div', { class: 'modal-back' });
    var card = h('div', { class: 'modal-card ' + (opts.className || ''), role: 'dialog', 'aria-modal': 'true' });
    if (opts.art) card.appendChild(h('div', { class: 'modal-art', html: opts.art }));
    else if (opts.emoji) card.appendChild(h('div', { class: 'modal-emoji' }, opts.emoji));
    if (opts.title) card.appendChild(h('h2', { class: 'modal-title' }, opts.title));
    if (opts.body) card.appendChild(h('div', { class: 'modal-body' }, opts.body));
    var closed = false;
    var api = {
      el: card,
      close: function (instant) {
        if (closed) return; closed = true;
        var i = openModals.indexOf(api); if (i >= 0) openModals.splice(i, 1);
        if (instant || REDUCED) { back.remove(); return; }
        back.classList.add('out');
        setTimeout(function () { back.remove(); }, 220);
      }
    };
    if (opts.buttons && opts.buttons.length) {
      var row = h('div', { class: 'modal-actions' });
      opts.buttons.forEach(function (b) {
        row.appendChild(h('button', {
          class: 'btn ' + (b.kind === 'ghost' ? 'btn-ghost' : b.kind === 'soft' ? 'btn-soft' : 'btn-primary'),
          type: 'button',
          onclick: function () { if (b.keepOpen !== true) api.close(); if (b.onClick) b.onClick(api); }
        }, b.label));
      });
      card.appendChild(row);
    }
    back.appendChild(card);
    if (opts.dismissible) back.addEventListener('click', function (e) { if (e.target === back) api.close(); });
    elOverlay.appendChild(back);
    openModals.push(api);
    var firstBtn = $('.btn', card); if (firstBtn) { try { firstBtn.focus({ preventScroll: true }); } catch (e) {} }
    return api;
  };

  App.confirm = function (title, text, okLabel, onOk) {
    App.modal({
      art: Art.mascot('sad', 84), title: title, body: h('p', null, text),
      buttons: [
        { label: 'Batal', kind: 'ghost' },
        { label: okLabel || 'Ya', onClick: onOk }
      ]
    });
  };

  var toastTimer = null;
  App.toast = function (msg) {
    elToast.textContent = msg;
    elToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { elToast.classList.remove('show'); }, 2200);
  };

  /* Transisi "tirai" melingkar saat memulai petualangan */
  App.wipe = function (midCallback) {
    if (REDUCED) { midCallback(); return; }
    var w = h('div', { class: 'wipe' }, h('div', { class: 'wipe-circle' }), h('div', { class: 'wipe-icons', html: Art.heart('#95c0f9', 54) }));
    document.body.appendChild(w);
    setTimeout(midCallback, 520);
    setTimeout(function () { w.classList.add('out'); }, 640);
    setTimeout(function () { w.remove(); }, 1100);
  };

  /* Layar "level selesai" yang dipakai semua level */
  App.finishLevel = function (id, info) {
    info = info || {};
    var first = App.markComplete(id);
    var nxt = App.nextNode(id);
    var body = h('div', { class: 'finish-body' });
    if (info.lines) append(body, info.lines.map(function (l) { return h('p', null, l); }));
    if (info.stats) body.appendChild(h('div', { class: 'finish-stats' }, info.stats.map(function (s) {
      return h('div', { class: 'stat' }, h('b', null, s[1]), h('span', null, s[0]));
    })));
    if (first && nxt) body.appendChild(h('p', { class: 'finish-unlock' }, '🔓 Terbuka: ' + nxt.title));
    var buttons = [];
    if (nxt && App.status(nxt.id) !== 'locked') {
      buttons.push({ label: 'Lanjut ➜', onClick: function () { App.go(nxt.screen); } });
      buttons.push({ label: '🗺️ Lihat peta', kind: 'soft', onClick: function () { App.go('map'); } });
    } else {
      buttons.push({ label: '🗺️ Kembali ke peta', onClick: function () { App.go('map'); } });
    }
    if (info.again) buttons.push({ label: '🔁 Main lagi', kind: 'ghost', onClick: info.again });
    App.confetti({ count: 120 });
    return App.modal({
      className: 'finish', art: Art.mascot('cheer', 112),
      title: info.title || 'Level selesai!', body: body, buttons: buttons
    });
  };

  /* ---------------------------------------------------------------
     Efek: semburan emoji (DOM, ringan) + konfeti (canvas)
     --------------------------------------------------------------- */
  App.burst = function (x, y, glyphs, count) {
    if (REDUCED) return;
    glyphs = glyphs || ['💗', '💖', '✨', '🌸'];
    count = count || 8;
    var fx = $('#fx-dom');
    for (var i = 0; i < count; i++) {
      var s = h('span', { class: 'burst' }, pick(glyphs));
      var ang = Math.random() * Math.PI * 2, dist = rand(34, 90);
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(ang) * dist - 30 + 'px');
      s.style.fontSize = rand(14, 24) + 'px';
      s.addEventListener('animationend', function (e) { e.target.remove(); });
      fx.appendChild(s);
    }
  };
  App.burstAt = function (el, glyphs, count) {
    var r = el.getBoundingClientRect();
    App.burst(r.left + r.width / 2, r.top + r.height / 2, glyphs, count);
  };

  var cv, cx, particles = [], fxRunning = false, fxLast = 0, fxW = 0, fxH = 0, dpr = 1;
  var CONFETTI_COLORS = ['#95c0f9', '#b7d4fb', '#bfc9fc', '#ffcf5c', '#ffffff', '#71a5e9', '#bfeac8'];

  function fxResize() {
    if (!cv) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxW = window.innerWidth; fxH = window.innerHeight;
    cv.width = Math.round(fxW * dpr); cv.height = Math.round(fxH * dpr);
  }
  function heartPath(c, s) {
    c.beginPath();
    c.moveTo(0, 8 * s);
    c.bezierCurveTo(-12 * s, 0, -12 * s, -10 * s, -5 * s, -10 * s);
    c.bezierCurveTo(-2 * s, -10 * s, 0, -8 * s, 0, -6 * s);
    c.bezierCurveTo(0, -8 * s, 2 * s, -10 * s, 5 * s, -10 * s);
    c.bezierCurveTo(12 * s, -10 * s, 12 * s, 0, 0, 8 * s);
    c.closePath();
  }
  App.heartPath = heartPath;

  App.confetti = function (opts) {
    if (window.Sfx) Sfx.win();
    if (!cv) return;
    opts = opts || {};
    var n = REDUCED ? 20 : (opts.count || 100);
    var ox = opts.x != null ? opts.x : fxW / 2, oy = opts.y != null ? opts.y : fxH * 0.35;
    for (var i = 0; i < n; i++) {
      var ang = rand(-Math.PI, 0), sp = rand(240, 640);
      var kind = Math.random();
      particles.push({
        x: ox, y: oy, vx: Math.cos(ang) * sp * (opts.spread || 1), vy: Math.sin(ang) * sp - 80,
        g: rand(520, 760), rot: rand(0, 6.28), vr: rand(-8, 8),
        size: rand(6, 11), color: pick(CONFETTI_COLORS),
        type: kind < 0.2 ? 'heart' : kind < 0.3 ? 'star' : 'rect',
        life: rand(2.2, 3.4), age: 0
      });
    }
    if (particles.length > 400) particles.splice(0, particles.length - 400);
    if (!fxRunning) { fxRunning = true; fxLast = performance.now(); requestAnimationFrame(fxLoop); }
  };

  function fxLoop(now) {
    var dt = Math.min(0.05, (now - fxLast) / 1000); fxLast = now;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, fxW, fxH);
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.age += dt; p.vy += p.g * dt; p.vx *= (1 - 0.6 * dt);
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.age > p.life || p.y > fxH + 30) { particles.splice(i, 1); continue; }
      var a = p.age > p.life - 0.6 ? Math.max(0, (p.life - p.age) / 0.6) : 1;
      cx.save(); cx.globalAlpha = a; cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.color;
      if (p.type === 'rect') { cx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66); }
      else if (p.type === 'heart') { heartPath(cx, p.size / 11); cx.fill(); }
      else { cx.beginPath(); for (var k = 0; k < 5; k++) { var A = k * 1.2566 - 1.5708, B = A + 0.6283; cx.lineTo(Math.cos(A) * p.size * 0.7, Math.sin(A) * p.size * 0.7); cx.lineTo(Math.cos(B) * p.size * 0.3, Math.sin(B) * p.size * 0.3); } cx.closePath(); cx.fill(); }
      cx.restore();
    }
    if (particles.length) requestAnimationFrame(fxLoop);
    else { fxRunning = false; cx.clearRect(0, 0, fxW, fxH); }
  }

  /* ---------------------------------------------------------------
     Latar belakang: bentuk lucu yang melayang pelan
     --------------------------------------------------------------- */
  function buildBackground() {
    var bg = $('#bg');
    var kinds = [
      function () { return Art.heart('#b7d4fb', 22); }, function () { return Art.star('#ffe08a', 20); },
      function () { return Art.flower('#dee3fd', 24); }, function () { return Art.cloud(46); },
      function () { return Art.heart('#bfc9fc', 18); }
    ];
    var n = REDUCED ? 6 : 12;
    for (var i = 0; i < n; i++) {
      var s = h('span', { class: 'float', html: kinds[i % kinds.length]() });
      s.style.left = rand(2, 94) + '%';
      s.style.animationDuration = rand(16, 30) + 's';
      s.style.animationDelay = (-rand(0, 30)) + 's';
      s.style.opacity = rand(0.25, 0.5);
      bg.appendChild(s);
    }
  }

  /* ---------------------------------------------------------------
     Boot
     --------------------------------------------------------------- */
  App.boot = function () {
    elScreen = $('#screen'); elHud = $('#hud'); elHudTitle = $('#hud-title');
    elHudBar = $('#hud-bar-fill'); elHudCount = $('#hud-count'); elHudBack = $('#hud-back');
    elOverlay = $('#overlay-root'); elToast = $('#toast');
    cv = $('#fx'); cx = cv.getContext('2d'); fxResize();
    window.addEventListener('resize', fxResize);
    buildBackground();

    elHudBack.addEventListener('click', function () { App.go('map'); });

    try { history.replaceState({ s: 'base' }, ''); } catch (e) {}
    window.addEventListener('popstate', function () {
      if (suppressPop) { suppressPop = false; return; }
      if (isLevel(currentName)) App.go('map', { _pop: true });
    });

    // Selalu mulai dari layar sambutan. Kalau sudah pernah main, tombolnya
    // berubah jadi "Continue My Adventure" dan progres tetap utuh.
    App.go('welcome');
  };

  window.App = App;
})();
