/* hearts.js — Level 3: Catch The Hearts (arcade, canvas) */
(function () {
  'use strict';
  var App = window.App, h = App.h, Art = window.Art;

  App.register('hearts', {
    destroy: function () { if (this.stop) this.stop(); },

    render: function (root) {
      var self = this;
      var C = App.data.catchHearts || {};
      var DURATION = C.duration || 35, TARGET = C.targetScore || 20;
      var GOLD_CHANCE = C.goldenChance == null ? 0.12 : C.goldenChance;
      var SPAWN = C.spawnEvery || 0.65, SPEED = C.fallSpeed || 1;

      var elTime = h('b', null, DURATION), elScore = h('b', null, '0'), elFill = h('i');
      var hud = h('div', { class: 'hearts-hud' },
        h('div', { class: 'stat' }, h('span', null, '⏱ Waktu'), elTime),
        h('div', { class: 'hearts-goal' },
          h('div', { class: 'bar' }, elFill),
          h('small', null, 'Target ' + TARGET + ' poin')),
        h('div', { class: 'stat' }, h('span', null, '💗 Skor'), elScore));

      var canvas = h('canvas', { class: 'hearts-canvas', 'aria-label': 'Area permainan menangkap hati' });
      var overlay = h('div', { class: 'hearts-overlay' });
      var stage = h('div', { class: 'hearts-stage' }, canvas, overlay);
      root.appendChild(h('div', { class: 'hearts' }, hud, stage));

      var ctx = canvas.getContext('2d');
      var W = 300, H = 400, dpr = 1;
      var running = false, raf = 0, last = 0;
      var hearts, parts, texts, basket, score, timeLeft, spawnAcc, elapsed, keys = { l: false, r: false };

      function measure() {
        var r = stage.getBoundingClientRect();
        var nw = Math.max(200, Math.round(r.width)), nh = Math.max(260, Math.round(r.height));
        if (basket && W) { basket.x = basket.x / W * nw; basket.target = basket.target / W * nw; }
        W = nw; H = nh;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
        if (basket) { basket.w = App.clamp(W * 0.26, 72, 118); basket.y = H - 20; }
        if (!running) draw();
      }

      function reset() {
        hearts = []; parts = []; texts = []; score = 0; timeLeft = DURATION; spawnAcc = 0; elapsed = 0;
        basket = { x: W / 2, target: W / 2, w: App.clamp(W * 0.26, 72, 118), h: 46, y: H - 20, squish: 0 };
        elTime.textContent = Math.ceil(timeLeft); elScore.textContent = '0'; elFill.style.width = '0%';
      }

      function spawn() {
        var r = App.clamp(W * 0.05, 14, 21);
        var gold = Math.random() < GOLD_CHANCE;
        var ramp = 1 + Math.min(0.5, elapsed / DURATION * 0.5);
        hearts.push({
          x: App.rand(r + 6, W - r - 6), y: -r - 4,
          vy: App.rand(115, 175) * SPEED * ramp * (H / 520),
          r: r * (gold ? 1.1 : 1), rot: App.rand(-0.4, 0.4), vr: App.rand(-1.2, 1.2),
          gold: gold, hue: Math.random() < 0.28 ? 'lav' : 'pink', sway: App.rand(0, 6.28)
        });
      }

      function pop(x, y, gold) {
        var n = gold ? 14 : 8;
        for (var i = 0; i < n; i++) {
          var a = App.rand(-Math.PI, 0), s = App.rand(60, 190);
          parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: App.rand(0.4, 0.8), age: 0,
            size: App.rand(3, 6), c: gold ? '#ffcf5c' : (Math.random() < 0.5 ? '#95c0f9' : '#ffffff'), heart: Math.random() < 0.5 });
        }
        if (parts.length > 120) parts.splice(0, parts.length - 120);
      }

      function update(dt) {
        elapsed += dt; timeLeft -= dt;
        var dir = (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
        if (dir) basket.target = App.clamp(basket.target + dir * W * 1.1 * dt, basket.w / 2, W - basket.w / 2);
        basket.x += (basket.target - basket.x) * Math.min(1, dt * 22);
        basket.squish = Math.max(0, basket.squish - dt * 4);

        spawnAcc += dt;
        var interval = SPAWN * (1 - Math.min(0.28, elapsed / DURATION * 0.28));
        while (spawnAcc >= interval) { spawnAcc -= interval; spawn(); }

        var top = basket.y - basket.h;
        for (var i = hearts.length - 1; i >= 0; i--) {
          var p = hearts[i];
          p.y += p.vy * dt; p.rot += p.vr * dt; p.sway += dt * 2.4; p.x += Math.sin(p.sway) * 14 * dt;
          if (p.y + p.r * 0.6 >= top && p.y - p.r <= basket.y - 6 && Math.abs(p.x - basket.x) <= basket.w / 2 + p.r * 0.35) {
            var pts = p.gold ? 3 : 1;
            score += pts; basket.squish = 1;
            pop(p.x, top + 4, p.gold);
            texts.push({ x: p.x, y: top - 6, t: '+' + pts, age: 0, gold: p.gold });
            hearts.splice(i, 1);
            elScore.textContent = score;
            elFill.style.width = Math.min(100, score / TARGET * 100) + '%';
            continue;
          }
          if (p.y - p.r > H + 10) hearts.splice(i, 1);
        }
        for (var j = parts.length - 1; j >= 0; j--) {
          var q = parts[j]; q.age += dt; q.vy += 520 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
          if (q.age > q.life) parts.splice(j, 1);
        }
        for (var k = texts.length - 1; k >= 0; k--) { texts[k].age += dt; texts[k].y -= 46 * dt; if (texts[k].age > 0.7) texts.splice(k, 1); }

        elTime.textContent = Math.max(0, Math.ceil(timeLeft));
        if (score >= TARGET) return end(true);
        if (timeLeft <= 0) return end(false);
      }

      function drawHeart(x, y, r, rot, fill, shine) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        App.heartPath(ctx, r / 10);
        ctx.fillStyle = fill; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = '#204a81'; ctx.lineJoin = 'round'; ctx.stroke();
        if (shine) { ctx.fillStyle = 'rgba(255, 255, 255,.75)'; ctx.beginPath(); ctx.ellipse(-r * 0.42, -r * 0.5, r * 0.2, r * 0.12, -0.6, 0, 6.3); ctx.fill(); }
        ctx.restore();
      }

      function drawBasket() {
        var b = basket, w = b.w, hh = b.h, x = b.x, y = b.y;
        var sy = 1 - b.squish * 0.14, sx = 1 + b.squish * 0.1;
        ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy);
        ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#204a81'; ctx.lineWidth = 2.8;
        // gagang
        ctx.beginPath(); ctx.moveTo(-w * 0.34, -hh * 0.75); ctx.bezierCurveTo(-w * 0.3, -hh * 1.9, w * 0.3, -hh * 1.9, w * 0.34, -hh * 0.75);
        ctx.strokeStyle = '#bfc9fc'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = '#204a81'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(-w * 0.34, -hh * 0.75); ctx.bezierCurveTo(-w * 0.3, -hh * 1.9, w * 0.3, -hh * 1.9, w * 0.34, -hh * 0.75); ctx.lineWidth = 1; ctx.stroke(); ctx.lineWidth = 2.8;
        // badan
        ctx.beginPath(); ctx.moveTo(-w / 2, -hh); ctx.lineTo(w / 2, -hh); ctx.quadraticCurveTo(w * 0.5, 0, w * 0.34, 0); ctx.lineTo(-w * 0.34, 0); ctx.quadraticCurveTo(-w * 0.5, 0, -w / 2, -hh); ctx.closePath();
        ctx.fillStyle = '#f3f6fc'; ctx.fill(); ctx.stroke();
        // anyaman
        ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(149, 192, 249,.55)'; ctx.lineWidth = 2;
        for (var i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * w * 0.14, -hh); ctx.lineTo(i * w * 0.14 + 10, 0); ctx.stroke(); }
        ctx.restore();
        // bibir keranjang
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-w / 2 - 3, -hh - 7, w + 6, 12, 6) : ctx.rect(-w / 2 - 3, -hh - 7, w + 6, 12);
        ctx.fillStyle = '#b7d4fb'; ctx.fill(); ctx.strokeStyle = '#204a81'; ctx.lineWidth = 2.8; ctx.stroke();
        // wajah
        ctx.fillStyle = '#204a81';
        ctx.beginPath(); ctx.arc(-w * 0.14, -hh * 0.42, 3.2, 0, 6.3); ctx.fill();
        ctx.beginPath(); ctx.arc(w * 0.14, -hh * 0.42, 3.2, 0, 6.3); ctx.fill();
        ctx.fillStyle = 'rgba(149, 192, 249,.8)';
        ctx.beginPath(); ctx.ellipse(-w * 0.26, -hh * 0.3, 5, 3, 0, 0, 6.3); ctx.fill();
        ctx.beginPath(); ctx.ellipse(w * 0.26, -hh * 0.3, 5, 3, 0, 0, 6.3); ctx.fill();
        ctx.strokeStyle = '#204a81'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -hh * 0.36, 5, 0.2, Math.PI - 0.2); ctx.stroke();
        ctx.restore();
      }

      function draw() {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        if (!basket) return;
        hearts.forEach(function (p) {
          drawHeart(p.x, p.y, p.r, p.rot, p.gold ? '#ffcf5c' : p.hue === 'lav' ? '#bfc9fc' : '#95c0f9', true);
        });
        parts.forEach(function (q) {
          ctx.globalAlpha = Math.max(0, 1 - q.age / q.life); ctx.fillStyle = q.c;
          if (q.heart) { ctx.save(); ctx.translate(q.x, q.y); App.heartPath(ctx, q.size / 9); ctx.fill(); ctx.restore(); }
          else { ctx.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size); }
        });
        ctx.globalAlpha = 1;
        drawBasket();
        ctx.font = '800 20px Fredoka, Nunito, sans-serif'; ctx.textAlign = 'center';
        texts.forEach(function (t) {
          ctx.globalAlpha = Math.max(0, 1 - t.age / 0.7);
          ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.strokeText(t.t, t.x, t.y);
          ctx.fillStyle = t.gold ? '#d99a00' : '#71a5e9'; ctx.fillText(t.t, t.x, t.y);
        });
        ctx.globalAlpha = 1;
      }

      function loop(now) {
        if (!running) return;
        var dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (!document.hidden) update(dt);
        if (running) { draw(); raf = requestAnimationFrame(loop); }
      }

      function begin() {
        reset();
        overlay.innerHTML = '';
        overlay.classList.add('clear');
        var n = 3;
        var cd = h('div', { class: 'countdown' }, String(n));
        overlay.appendChild(cd);
        draw();
        var iv = setInterval(function () {
          n--;
          if (n > 0) { cd.textContent = n; cd.classList.remove('tick'); void cd.offsetWidth; cd.classList.add('tick'); }
          else {
            clearInterval(iv); self.cdTimer = null; overlay.innerHTML = ''; overlay.hidden = true;
            running = true; last = performance.now(); raf = requestAnimationFrame(loop);
          }
        }, 700);
        self.cdTimer = iv;
      }

      function end(won) {
        running = false; cancelAnimationFrame(raf);
        draw();
        if (won) {
          App.setScore('hearts', score);
          App.burstAt(canvas, ['💗', '✨', '🎉'], 14);
          setTimeout(function () {
            App.finishLevel('hearts', {
              title: 'Level 3 selesai!',
              lines: ['Kamu menangkap hati sebanyak itu… semuanya buat kamu juga 💞'],
              stats: [['Skor', score], ['Sisa waktu', Math.max(0, Math.ceil(timeLeft)) + ' dtk']],
              again: function () { App.go('hearts'); }
            });
          }, 500);
        } else {
          App.modal({
            className: 'gameover', art: Art.mascot('sad', 96), title: 'Waktu habis!',
            body: h('p', null, 'Skormu ' + score + ' dari target ' + TARGET + '. Dikit lagi! Mau coba sekali lagi?'),
            buttons: [
              { label: '🔁 Coba lagi', onClick: function () { overlay.hidden = false; showIntro(); begin(); } },
              { label: '🗺️ Peta', kind: 'ghost', onClick: function () { App.go('map'); } }
            ]
          });
        }
      }

      function showIntro() {
        overlay.hidden = false; overlay.classList.remove('clear'); overlay.innerHTML = '';
        overlay.appendChild(h('div', { class: 'intro card' },
          h('div', { html: Art.mascot('happy', 80) }),
          h('h2', null, 'Catch The Hearts!'),
          h('ul', { class: 'how' },
            h('li', null, '👆 Geser jarimu di layar untuk menggerakkan keranjang'),
            h('li', null, '💗 Tangkap hati = 1 poin, hati emas = 3 poin'),
            h('li', null, '🎯 Kumpulkan ' + TARGET + ' poin dalam ' + DURATION + ' detik')),
          h('button', { class: 'btn btn-primary btn-big', type: 'button', onclick: begin }, 'Mulai! 💗')));
      }

      /* kontrol: sentuh / geser di mana saja pada area permainan */
      function setTarget(e) {
        var r = canvas.getBoundingClientRect();
        if (basket) basket.target = App.clamp(e.clientX - r.left, basket.w / 2, W - basket.w / 2);
      }
      var dragging = false;
      stage.addEventListener('pointerdown', function (e) {
        // Jangan "menangkap" sentuhan saat game belum jalan, kalau tidak tombol Mulai/Coba lagi tidak bisa diklik.
        if (!running) return;
        dragging = true;
        try { stage.setPointerCapture(e.pointerId); } catch (x) {}
        setTarget(e);
      });
      stage.addEventListener('pointermove', function (e) { if (running && (dragging || e.pointerType === 'mouse')) setTarget(e); });
      stage.addEventListener('pointerup', function () { dragging = false; });
      stage.addEventListener('pointercancel', function () { dragging = false; });
      function kd(e) { if (e.key === 'ArrowLeft' || e.key === 'a') keys.l = true; if (e.key === 'ArrowRight' || e.key === 'd') keys.r = true; }
      function ku(e) { if (e.key === 'ArrowLeft' || e.key === 'a') keys.l = false; if (e.key === 'ArrowRight' || e.key === 'd') keys.r = false; }
      window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
      window.addEventListener('resize', measure);

      self.stop = function () {
        running = false; cancelAnimationFrame(raf);
        if (self.cdTimer) clearInterval(self.cdTimer);
        window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku);
        window.removeEventListener('resize', measure);
        self.stop = null;
      };

      reset();
      requestAnimationFrame(function () { measure(); reset(); draw(); });
      showIntro();
    }
  });
})();
