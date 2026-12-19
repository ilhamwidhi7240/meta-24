/* =====================================================================
   art.js — semua ilustrasi (SVG inline) supaya website tidak butuh
   file gambar tambahan dan tetap ringan.
   ===================================================================== */
window.Art = (function () {
  'use strict';

  var INK = '#204a81';
  var CREAM = '#f3f6fc';
  var PINK1 = '#d8e8fd', PINK2 = '#b7d4fb', PINK3 = '#95c0f9', PINK4 = '#71a5e9';
  var LAV1 = '#dee3fd', LAV2 = '#bfc9fc', LAV3 = '#7988d1';
  var GOLD = '#ffcf5c';
  var ROSE = '#ffb3d1', ROSE3 = '#ff8fb8', ROSE4 = '#f06a9b';
  var GRAY = '#abb3bd', GRAYD = '#87919f', GRAYL = '#e9edf1';

  var HEART_D = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 4.6 2.7C12 6.1 13.6 5 15.6 5c3.4 0 5.5 3.4 4 6.8C19.5 16.4 12 21 12 21z';
  var STAR_D = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z';

  function heart(color, size) {
    return '<svg class="ico" viewBox="0 0 24 24" width="' + (size || 24) + '" height="' + (size || 24) +
      '" aria-hidden="true"><path d="' + HEART_D + '" fill="' + (color || PINK3) + '" stroke="' + INK +
      '" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  }
  function star(color, size) {
    return '<svg class="ico" viewBox="0 0 24 24" width="' + (size || 24) + '" height="' + (size || 24) +
      '" aria-hidden="true"><path d="' + STAR_D + '" fill="' + (color || GOLD) + '" stroke="' + INK +
      '" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  }
  function flower(color, size) {
    var c = color || PINK2, p = '';
    for (var i = 0; i < 5; i++) {
      p += '<ellipse cx="12" cy="6.2" rx="3.6" ry="4.6" fill="' + c + '" stroke="' + INK +
        '" stroke-width="1.2" transform="rotate(' + (i * 72) + ' 12 12)"/>';
    }
    return '<svg class="ico" viewBox="0 0 24 24" width="' + (size || 24) + '" height="' + (size || 24) +
      '" aria-hidden="true">' + p + '<circle cx="12" cy="12" r="3" fill="' + GOLD + '" stroke="' + INK +
      '" stroke-width="1.2"/></svg>';
  }
  function cloud(size) {
    return '<svg class="ico" viewBox="0 0 48 28" width="' + (size || 48) + '" height="' + ((size || 48) * 28 / 48) +
      '" aria-hidden="true"><path d="M12 25a8 8 0 0 1-.8-15.96A10 10 0 0 1 30 6.5a8.5 8.5 0 0 1 8.4 7A6 6 0 0 1 38 25z" fill="#ffffff" stroke="' +
      INK + '" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  }

  /* ---- Maskot kucing abu-abu "Mochi" -------------------------------------------------
     mood: happy | wink | joy | sad | cheer */
  function mascot(mood, size) {
    mood = mood || 'happy';
    var s = size || 120;
    var eyes;
    if (mood === 'joy' || mood === 'cheer') {
      eyes = '<path d="M39 75q6-9 12 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
             '<path d="M69 75q6-9 12 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (mood === 'wink') {
      eyes = '<circle cx="45" cy="75" r="4.6" fill="' + INK + '"/><circle cx="46.6" cy="73.4" r="1.6" fill="#ffffff"/>' +
             '<path d="M69 76q6-8 12 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (mood === 'sad') {
      eyes = '<circle cx="45" cy="76" r="4.6" fill="' + INK + '"/><circle cx="46.6" cy="74.4" r="1.6" fill="#ffffff"/>' +
             '<circle cx="75" cy="76" r="4.6" fill="' + INK + '"/><circle cx="76.6" cy="74.4" r="1.6" fill="#ffffff"/>' +
             '<path d="M82 82q2 5 0 8q-3-3 0-8z" fill="#a4c9fa" stroke="' + INK + '" stroke-width="1"/>';
    } else {
      eyes = '<circle cx="45" cy="75" r="4.6" fill="' + INK + '"/><circle cx="46.6" cy="73.4" r="1.6" fill="#ffffff"/>' +
             '<circle cx="75" cy="75" r="4.6" fill="' + INK + '"/><circle cx="76.6" cy="73.4" r="1.6" fill="#ffffff"/>';
    }
    var mouth;
    if (mood === 'joy' || mood === 'cheer') {
      mouth = '<path d="M52 82q8 13 16 0z" fill="' + ROSE4 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    } else if (mood === 'sad') {
      mouth = '<path d="M54 90q6-6 12 0" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    } else {
      mouth = '<path d="M54 83q3 5 6 0q3 5 6 0" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    var arms = (mood === 'cheer')
      ? '<ellipse cx="14" cy="66" rx="6.5" ry="11" transform="rotate(-28 14 66)" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="106" cy="66" rx="6.5" ry="11" transform="rotate(28 106 66)" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<path d="M8 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M112 22l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"/>'
      : '<ellipse cx="17" cy="92" rx="6" ry="9" transform="rotate(18 17 92)" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="103" cy="92" rx="6" ry="9" transform="rotate(-18 103 92)" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.5"/>';

    return '<svg class="mascot mascot-' + mood + '" viewBox="0 0 120 124" width="' + s + '" height="' + (s * 124 / 120) +
      '" aria-hidden="true" focusable="false">' +
      '<path d="M98 106Q113 106 110 86" fill="none" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M98 106Q113 106 110 86" fill="none" stroke="' + GRAY + '" stroke-width="6.5" stroke-linecap="round"/>' +
      '<g class="m-ear-l"><path d="M25 66L30 13L63 48z" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M33 54L35.5 25L55 46z" fill="' + ROSE + '"/></g>' +
      '<g class="m-ear-r"><path d="M95 66L90 13L57 48z" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M87 54L84.5 25L65 46z" fill="' + ROSE + '"/></g>' +
      arms +
      '<ellipse cx="44" cy="115" rx="11" ry="6.5" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<ellipse cx="76" cy="115" rx="11" ry="6.5" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<ellipse cx="60" cy="82" rx="45" ry="35" fill="' + GRAY + '" stroke="' + INK + '" stroke-width="2.8"/>' +
      '<ellipse cx="35" cy="86" rx="8" ry="5.2" fill="' + ROSE + '" opacity=".85"/>' +
      '<ellipse cx="85" cy="86" rx="8" ry="5.2" fill="' + ROSE + '" opacity=".85"/>' +
      '<path d="M54 50l1 8M60 48v9M66 50l-1 8" fill="none" stroke="' + GRAYD + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="86" rx="15" ry="10" fill="' + GRAYL + '"/>' +
      eyes + mouth +
      '<path d="M57 78h6l-3 3.4z" fill="' + ROSE3 + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M30 80l-15-3M30 85l-16 3M90 80l15-3M90 85l16 3" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>' +
      '<g class="m-bow" transform="translate(82 55)">' +
      '<path d="M0 0L-13-8Q-18 0-13 8z" fill="' + LAV2 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M0 0L13-8Q18 0 13 8z" fill="' + LAV2 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle r="4.2" fill="' + LAV3 + '" stroke="' + INK + '" stroke-width="2"/></g>' +
      '</svg>';
  }

  /* ---- Kotak hadiah (dipakai di welcome, treasure, final) -------------- */
  function gift(extraClass) {
    var rays = '';
    for (var i = 0; i < 12; i++) {
      rays += '<polygon points="100,112 90,-70 110,-70" transform="rotate(' + (i * 30) + ' 100 112)" fill="' + GOLD + '"/>';
    }
    return '<svg class="gift ' + (extraClass || '') + '" viewBox="0 0 200 200" width="200" height="200" aria-hidden="true" focusable="false">' +
      '<g class="gift-rays" opacity="0"><g class="gift-rays-spin">' + rays + '</g></g>' +
      '<ellipse cx="100" cy="187" rx="64" ry="7" fill="rgba(32, 74, 129,.14)"/>' +
      '<g class="gift-box">' +
      '<rect x="40" y="98" width="120" height="86" rx="10" fill="' + PINK2 + '" stroke="' + INK + '" stroke-width="3.2"/>' +
      '<circle cx="62" cy="128" r="4" fill="#ffffff" opacity=".7"/><circle cx="128" cy="150" r="4" fill="#ffffff" opacity=".7"/>' +
      '<circle cx="70" cy="160" r="3" fill="#ffffff" opacity=".7"/><circle cx="136" cy="118" r="3" fill="#ffffff" opacity=".7"/>' +
      '<rect x="90" y="98" width="20" height="86" fill="' + LAV2 + '" stroke="' + INK + '" stroke-width="3.2"/>' +
      '</g>' +
      '<g class="gift-lid">' +
      '<rect x="30" y="72" width="140" height="30" rx="10" fill="' + PINK3 + '" stroke="' + INK + '" stroke-width="3.2"/>' +
      '<rect x="90" y="72" width="20" height="30" fill="' + LAV2 + '" stroke="' + INK + '" stroke-width="3.2"/>' +
      '<path d="M100 72C78 38 50 50 64 68C72 78 92 76 100 72z" fill="' + LAV1 + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<path d="M100 72C122 38 150 50 136 68C128 78 108 76 100 72z" fill="' + LAV1 + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="72" r="7" fill="' + LAV3 + '" stroke="' + INK + '" stroke-width="3"/>' +
      '</g></svg>';
  }

  /* ---- Placeholder foto (kalau file foto belum ditaruh) ---------------- */
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function placeholderPhoto(title, path) {
    var file = path ? String(path).split('/').pop() : '';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + PINK1 + '"/><stop offset="1" stop-color="' + LAV1 + '"/></linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#g)"/>' +
      '<g fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".75">' +
      '<rect x="150" y="104" width="100" height="70" rx="12"/><circle cx="200" cy="140" r="19"/><path d="M172 104l7-13h42l7 13"/></g>' +
      '<text x="200" y="212" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="' + INK + '">' + esc(title || 'Taruh fotomu di sini') + '</text>' +
      (file ? '<text x="200" y="240" text-anchor="middle" font-family="monospace" font-size="15" fill="' + INK + '" opacity=".8">assets/images/' + esc(file) + '</text>' : '') +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* ---- Peta mini untuk Treasure Hunt (viewBox 360 x 480) --------------- */
  function treasureScene() {
    function bloom(x, y, c, r) {
      r = r || 5;
      var p = '';
      for (var i = 0; i < 5; i++) {
        p += '<circle cx="' + (x + Math.cos(i * 1.2566) * r) + '" cy="' + (y + Math.sin(i * 1.2566) * r) + '" r="' + (r * 0.75) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="1"/>';
      }
      return p + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.6) + '" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1"/>';
    }
    var flowers = '';
    var spots = [[28, 430, PINK3], [52, 452, '#ffffff'], [84, 424, LAV2], [112, 446, PINK2], [150, 462, PINK3], [226, 450, '#ffffff'],
                 [262, 430, PINK2], [296, 456, LAV2], [330, 436, PINK3], [316, 410, '#ffffff'], [18, 396, '#ffffff'], [140, 428, LAV2]];
    for (var i = 0; i < spots.length; i++) flowers += bloom(spots[i][0], spots[i][1], spots[i][2], 6);
    var blossoms = '';
    var bl = [[40, 232], [62, 214], [90, 218], [104, 238], [52, 252], [82, 246], [70, 232], [96, 256], [34, 252]];
    for (var j = 0; j < bl.length; j++) {
      blossoms += '<circle cx="' + bl[j][0] + '" cy="' + bl[j][1] + '" r="' + (j % 2 ? 6 : 8) + '" fill="' + (j % 3 === 0 ? PINK3 : PINK2) + '" opacity=".95"/>';
    }

    return '<svg class="scene-svg" viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Peta dunia kecil">' +
      '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4effe"/><stop offset=".55" stop-color="#f1f7fe"/><stop offset="1" stop-color="' + CREAM + '"/></linearGradient>' +
      '<linearGradient id="pond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbeafd"/><stop offset="1" stop-color="#bcd3f2"/></linearGradient>' +
      '</defs>' +
      '<rect width="360" height="480" fill="url(#sky)"/>' +
      /* matahari */
      '<g><circle cx="300" cy="62" r="30" fill="#ffe08a" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="290" cy="64" r="2.6" fill="' + INK + '"/><circle cx="310" cy="64" r="2.6" fill="' + INK + '"/>' +
      '<ellipse cx="283" cy="72" rx="5" ry="3" fill="' + PINK2 + '"/><ellipse cx="317" cy="72" rx="5" ry="3" fill="' + PINK2 + '"/>' +
      '<path d="M296 71q4 4 8 0" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/></g>' +
      /* awan */
      '<g transform="translate(40 52)"><path d="M12 25a8 8 0 0 1-.8-15.96A10 10 0 0 1 30 6.5a8.5 8.5 0 0 1 8.4 7A6 6 0 0 1 38 25z" transform="scale(1.7)" fill="#ffffff" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/></g>' +
      '<g transform="translate(168 84)"><path d="M12 25a8 8 0 0 1-.8-15.96A10 10 0 0 1 30 6.5a8.5 8.5 0 0 1 8.4 7A6 6 0 0 1 38 25z" transform="scale(2)" fill="#ffffff" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/></g>' +
      /* bukit */
      '<path d="M0 262Q90 200 180 250T360 232V480H0z" fill="' + LAV1 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M0 304Q120 252 224 300T360 284V480H0z" fill="#eaf3fe" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M0 346Q180 300 360 350V480H0z" fill="#e4f6e6" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      /* jalan setapak */
      '<path d="M150 480C160 440 120 420 150 392C180 366 232 372 244 346C252 330 238 322 230 320" fill="none" stroke="#ffffff" stroke-width="16" stroke-linecap="round" opacity=".9"/>' +
      '<path d="M150 480C160 440 120 420 150 392C180 366 232 372 244 346C252 330 238 322 230 320" fill="none" stroke="' + PINK2 + '" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>' +
      /* pohon sakura */
      '<rect x="64" y="262" width="18" height="68" rx="6" fill="#d9a98f" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M73 300l-14-12M73 292l14-14" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<g stroke="' + INK + '" stroke-width="2.4"><circle cx="72" cy="236" r="44" fill="' + PINK1 + '"/></g>' +
      blossoms +
      /* rumah */
      '<g><rect x="236" y="288" width="76" height="56" rx="6" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M226 292L274 250L322 292z" fill="' + LAV2 + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<rect x="262" y="314" width="22" height="30" rx="8" fill="' + PINK2 + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<circle cx="279" cy="330" r="1.8" fill="' + INK + '"/>' +
      '<rect x="244" y="302" width="14" height="14" rx="3" fill="#dbeafd" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="294" y="302" width="12" height="12" rx="3" fill="#dbeafd" stroke="' + INK + '" stroke-width="2"/>' +
      '<g transform="translate(274 268)">' + heart(PINK3, 16).replace('<svg ', '<svg x="-8" y="-8" ') + '</g></g>' +
      /* kotak surat */
      '<rect x="326" y="326" width="5" height="22" fill="#d9a98f" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="316" y="312" width="26" height="16" rx="7" fill="' + PINK3 + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      /* papan penunjuk */
      '<rect x="138" y="322" width="6" height="40" fill="#d9a98f" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M144 328h34l8 7-8 7h-34z" fill="#ffffff" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<g transform="translate(160 335)">' + heart(PINK3, 11).replace('<svg ', '<svg x="-5" y="-5" ') + '</g>' +
      /* kolam */
      '<ellipse cx="196" cy="396" rx="66" ry="32" fill="url(#pond)" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M158 392q8-5 16 0M206 410q8-5 16 0" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>' +
      '<ellipse cx="164" cy="402" rx="12" ry="5.5" fill="#bfeac8" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<ellipse cx="236" cy="390" rx="10" ry="4.5" fill="#bfeac8" stroke="' + INK + '" stroke-width="1.6"/>' +
      /* bunga */
      flowers +
      /* rumput kecil */
      '<g stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M110 340l-3-8M114 340l1-9M118 340l4-7M296 360l-3-8M300 360l1-9M304 360l4-7M14 336l-3-8M18 336l1-9"/></g>' +
      '</svg>';
  }

  return {
    INK: INK, heart: heart, star: star, flower: flower, cloud: cloud,
    mascot: mascot, gift: gift, placeholderPhoto: placeholderPhoto,
    treasureScene: treasureScene
  };
})();
