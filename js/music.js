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
  var ctx = null, master = null, timer = null, nextBar = 0, barIdx = 0;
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
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    var dry = ctx.createGain(); dry.gain.value = 0.8;
    var d = ctx.createDelay(1); d.delayTime.value = BEAT * 0.75;
    var fb = ctx.createGain(); fb.gain.value = 0.32;
    var wet = ctx.createGain(); wet.gain.value = 0.35;
    master.connect(dry); dry.connect(ctx.destination);
    master.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(ctx.destination);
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
    if (master) master.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.08);
    if (btn) { btn.textContent = m ? '🔇' : '🔊'; btn.setAttribute('aria-pressed', m ? 'true' : 'false'); }
  }

  var btn = null;
  function init() {
    if (!AC) return;
    btn = document.createElement('button');
    btn.id = 'music-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Nyalakan atau matikan musik');
    btn.textContent = muted ? '🔇' : '🔊';
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!started) { start(); setMuted(false); return; }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      setMuted(!muted);
    });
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
