/* =====================================================================
   music.js — backsound instrumental (kotak musik lembut), dibuat langsung
   dengan Web Audio API: tidak butuh file mp3. Mulai saat sentuhan pertama
   (aturan browser), tombol 🔊/🔇 di pojok kanan bawah untuk mute.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'meta24-music-muted-v1';
  var AC = window.AudioContext || window.webkitAudioContext;
  var BPM = 78, BEAT = 60 / BPM;
  var MUSIC_VOL = 1.3;   // volume musik latar (naikkan/turunkan di sini)
  var SFX_VOL = 1.0;     // volume efek suara
  var ctx = null, master = null, out = null, sfxBus = null, lastSfx = 0, timer = null, nextBar = 0, barIdx = 0;
  var muted = false, started = false;

  try { muted = localStorage.getItem(KEY) === '1'; } catch (e) {}

  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  // C - Am - F - G (dua kali, dengan melodi berbeda di putaran kedua)
  var CHORDS = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]];
  var MEL = [
    [76, 0, 79, 0, 77, 76, 0, 0], [72, 0, 76, 0, 74, 72, 0, 0],
    [72, 0, 77, 0, 76, 74, 0, 0], [74, 0, 79, 0, 77, 74, 0, 0],
    [79, 0, 81, 79, 77, 0, 76, 0], [76, 0, 79, 0, 81, 79, 0, 0],
    [77, 0, 76, 74, 72, 0, 77, 0], [74, 0, 76, 0, 74, 0, 72, 0]
  ];

  function pluck(t, midi, vol, dur) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = hz(midi);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function pad(t, notes, dur) {
    notes.forEach(function (m) {
      [0, 4].forEach(function (det) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = hz(m); o.detune.value = det;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.05, t + 0.5);
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(master);
        o.start(t); o.stop(t + dur + 0.05);
      });
    });
  }
  function scheduleBar(t, i) {
    var ch = CHORDS[i % 4], mel = MEL[i % 8];
    pad(t, ch, BEAT * 4);
    pluck(t, ch[0] - 12, 0.16, BEAT * 3);              // bass
    var arp = [0, 1, 2, 1, 2, 1, 2, 1];
    for (var k = 0; k < 8; k++) {
      pluck(t + k * BEAT / 2, ch[arp[k]] + 12, 0.07, 0.9);
      if (mel[k]) pluck(t + k * BEAT / 2, mel[k], 0.11, 1.1);
    }
  }
  function tick() {
    if (!ctx) return;
    while (nextBar < ctx.currentTime + 1.2) {
      scheduleBar(nextBar, barIdx++);
      nextBar += BEAT * 4;
    }
  }
  function build() {
    ctx = new AC();
    // pembatas puncak supaya tidak pecah di speaker HP, lalu satu kontrol mute
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 12; comp.ratio.value = 4;
    comp.attack.value = 0.004; comp.release.value = 0.2;
    out = ctx.createGain(); out.gain.value = muted ? 0 : 1;
    comp.connect(out); out.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = SFX_VOL; sfxBus.connect(comp);
    master = ctx.createGain();
    master.gain.value = MUSIC_VOL;
    var dry = ctx.createGain(); dry.gain.value = 0.8;
    var d = ctx.createDelay(1); d.delayTime.value = BEAT * 0.75;
    var fb = ctx.createGain(); fb.gain.value = 0.32;
    var wet = ctx.createGain(); wet.gain.value = 0.35;
    master.connect(dry); dry.connect(comp);
    master.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(comp);
    nextBar = ctx.currentTime + 0.1;
    timer = setInterval(tick, 250); tick();
  }
  function start() {
    if (started || !AC) return;
    started = true;
    try { build(); } catch (e) { started = false; }
  }
  function setMuted(m) {
    muted = m;
    try { localStorage.setItem(KEY, m ? '1' : '0'); } catch (e) {}
    if (out) out.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.08);
    if (btn) { btn.textContent = m ? '🔇' : '🔊'; btn.setAttribute('aria-pressed', m ? 'true' : 'false'); }
  }


  /* ---------------- Efek suara ---------------- */
  function ready() {
    if (!ctx || muted) return false;
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function tone(freq, delay, dur, vol, type, slideTo) {
    var t = ctx.currentTime + (delay || 0);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(sfxBus);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function mark(fn) { return function () { if (!ready()) return; lastSfx = Date.now(); fn.apply(null, arguments); }; }
  var Sfx = window.Sfx = {
    tap:   function () { if (!ready()) return; tone(720, 0, 0.07, 0.16, 'sine', 520); },
    right: mark(function () { [784, 988, 1319].forEach(function (f, i) { tone(f, i * 0.07, 0.35, 0.22, 'triangle'); }); }),
    wrong: mark(function () { tone(260, 0, 0.28, 0.26, 'triangle', 170); }),
    flip:  mark(function () { tone(420, 0, 0.09, 0.18, 'sine', 760); }),
    pickup: mark(function () { tone(1047, 0, 0.18, 0.2, 'triangle'); tone(1568, 0.06, 0.3, 0.18, 'triangle'); }),
    catch: mark(function (gold) {
      if (gold) { [1047, 1319, 1568, 2093].forEach(function (f, i) { tone(f, i * 0.05, 0.3, 0.2, 'triangle'); }); }
      else tone(1175, 0, 0.16, 0.2, 'triangle', 1568);
    }),
    win:   mark(function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * 0.1, 0.55, 0.22, 'triangle'); }); }),
    lose:  mark(function () { [440, 370, 294].forEach(function (f, i) { tone(f, i * 0.16, 0.4, 0.22, 'triangle'); }); })
  };
  // Bunyi 'tik' untuk klik biasa — hanya kalau tidak ada efek khusus yang berbunyi di klik yang sama
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('button, a, [role="button"], .card, .clickable');
    if (!el || el.id === 'music-btn' || el.id === 'fs-btn') return;
    var t0 = Date.now();
    setTimeout(function () { if (lastSfx < t0) Sfx.tap(); }, 0);
  }, true);

  var btn = null;
  function init() {
    if (!AC) return;
    btn = document.createElement('button');
    btn.id = 'music-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Nyalakan atau matikan musik');
    btn.textContent = muted ? '🔇' : '🔊';
    function toggle() {
      if (!started) { start(); setMuted(false); return; }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      setMuted(!muted);
    }
    window.Music = { toggle: toggle, isMuted: function () { return muted || !started; } };
    btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    document.body.appendChild(btn);
    function first() {
      if (muted) return;     // pengguna sudah mematikan musik sebelumnya
      start();
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
    document.addEventListener('pointerdown', function (e) {
      if (e.target === btn) return;
      first();
    }, { once: true, capture: true });
    document.addEventListener('visibilitychange', function () {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else if (!muted) ctx.resume();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
