/* Darkrock 2048 — 60-FPS Jelly-Glass 3D Sliding Engine (Stil B) */
(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var STORAGE_KEY = 'darkrock_2048_v1';

  var TXT_MAP = {
    en: { wonTitle: 'You Reached 2048!', wonDesc: 'Keep pushing for 4096 or start a fresh board.', overTitle: 'Game Over!', overDesc: 'No legal moves left. Final score: {score}', copied: 'Score card copied to clipboard!', shareHeader: 'Darkrock 2048', combo: 'COMBO ×{n}!' },
    es: { wonTitle: '¡Llegaste a 2048!', wonDesc: 'Sigue hasta 4096 o empieza una nueva partida.', overTitle: '¡Juego terminado!', overDesc: 'Sin movimientos disponibles. Puntuación final: {score}', copied: '¡Puntuación copiada!', shareHeader: 'Darkrock 2048', combo: '¡COMBO ×{n}!' },
    de: { wonTitle: '2048 erreicht!', wonDesc: 'Spiele weiter bis 4096 oder starte neu.', overTitle: 'Spiel vorbei!', overDesc: 'Keine Züge mehr möglich. Endstand: {score}', copied: 'Ergebnis kopiert!', shareHeader: 'Darkrock 2048', combo: 'KOMBO ×{n}!' },
    pt: { wonTitle: 'Você alcançou 2048!', wonDesc: 'Continue até 4096 ou comece um novo jogo.', overTitle: 'Fim de jogo!', overDesc: 'Sem movimentos restantes. Pontuação final: {score}', copied: 'Pontuação copiada!', shareHeader: 'Darkrock 2048', combo: 'COMBO ×{n}!' },
    ar: { wonTitle: 'وصلت إلى 2048!', wonDesc: 'واصل نحو 4096 أو ابدأ لوحة جديدة.', overTitle: 'انتهت اللعبة!', overDesc: 'لا توجد حركات متبقية. النتيجة النهائية: {score}', copied: 'تم نسخ النتيجة!', shareHeader: 'Darkrock 2048', combo: 'تتابع ×{n}!' },
    tr: { wonTitle: '2048\'e Ulaştınız!', wonDesc: '4096 için devam edebilir veya yeni oyun başlatabilirsiniz.', overTitle: 'Oyun Bitti!', overDesc: 'Yapılacak hamle kalmadı. Skorunuz: {score}', copied: 'Skor kartı panoya kopyalandı!', shareHeader: 'Darkrock 2048', combo: 'KOMBO ×{n}!' },
    fr: { wonTitle: '2048 Atteint !', wonDesc: 'Continuez vers 4096 ou lancez une nouvelle partie.', overTitle: 'Partie Terminée !', overDesc: 'Plus aucun coup possible. Score final : {score}', copied: 'Score copié !', shareHeader: 'Darkrock 2048', combo: 'COMBO ×{n} !' },
    ja: { wonTitle: '2048 達成！', wonDesc: '4096を目指して続けるか、新しいゲームを始めましょう。', overTitle: 'ゲームオーバー！', overDesc: '動かせるタイルがありません。最終スコア: {score}', copied: 'スコアをコピーしました！', shareHeader: 'Darkrock 2048', combo: 'コンボ ×{n}!' },
    ru: { wonTitle: 'Вы собрали 2048!', wonDesc: 'Продолжайте до 4096 или начните новую игру.', overTitle: 'Игра окончена!', overDesc: 'Ходов больше нет. Итоговый счёт: {score}', copied: 'Результат скопирован!', shareHeader: 'Darkrock 2048', combo: 'КОМБО ×{n}!' }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.tr;

  /* ---------- Vibrant Jelly-Glass Palette (Stil B) ---------- */
  var TILE_STYLE = {
    2:    { top: '#38BDF8', bot: '#0284C7', lip: '#075985', core: '#BAE6FD', rim: '#E0F2FE', text: '#FFFFFF', shadow: 'rgba(7,89,133,0.65)', glow: null },
    4:    { top: '#34D399', bot: '#059669', lip: '#065F46', core: '#A7F3D0', rim: '#D1FAE5', text: '#FFFFFF', shadow: 'rgba(6,95,70,0.65)', glow: null },
    8:    { top: '#FDE047', bot: '#EAB308', lip: '#A16207', core: '#FEF9C3', rim: '#FEF08A', text: '#241703', shadow: 'rgba(255,255,255,0.45)', glow: null },
    16:   { top: '#FB923C', bot: '#EA580C', lip: '#9A3412', core: '#FED7AA', rim: '#FFEDD5', text: '#FFFFFF', shadow: 'rgba(154,52,18,0.68)', glow: null },
    32:   { top: '#FB7185', bot: '#E11D48', lip: '#9F1239', core: '#FECDD3', rim: '#FFE4E6', text: '#FFFFFF', shadow: 'rgba(159,18,57,0.72)', glow: null },
    64:   { top: '#F472B6', bot: '#DB2777', lip: '#831843', core: '#FBCFE8', rim: '#FCE7F3', text: '#FFFFFF', shadow: 'rgba(131,24,67,0.72)', glow: null },
    128:  { top: '#C084FC', bot: '#9333EA', lip: '#581C87', core: '#E9D5FF', rim: '#F3E8FF', text: '#FFFFFF', shadow: 'rgba(88,28,135,0.75)', glow: 'rgba(192,132,252,0.52)' },
    256:  { top: '#818CF8', bot: '#4F46E5', lip: '#312E81', core: '#C7D2FE', rim: '#E0E7FF', text: '#FFFFFF', shadow: 'rgba(49,46,129,0.78)', glow: 'rgba(129,140,248,0.55)' },
    512:  { top: '#22D3EE', bot: '#0891B2', lip: '#164E63', core: '#A5F3FC', rim: '#CFFAFE', text: '#FFFFFF', shadow: 'rgba(22,78,99,0.78)', glow: 'rgba(34,211,238,0.58)' },
    1024: { top: '#FF4D6D', bot: '#C9184A', lip: '#590D22', core: '#FFB3C1', rim: '#FFD6DF', text: '#FFFFFF', shadow: 'rgba(89,13,34,0.8)', glow: 'rgba(255,77,109,0.62)' },
    2048: { top: '#FFE066', bot: '#F59E0B', lip: '#92400E', core: '#FFFBEB', rim: '#FFFDF0', text: '#261402', shadow: 'rgba(255,255,255,0.55)', glow: 'rgba(255,214,60,0.78)' },
    4096: { top: '#E879F9', bot: '#6366F1', lip: '#312E81', core: '#F5D0FE', rim: '#FAE8FF', text: '#FFFFFF', shadow: 'rgba(49,46,129,0.85)', glow: 'rgba(232,121,249,0.75)' }
  };
  function styleFor(val) {
    return TILE_STYLE[val] || TILE_STYLE[4096];
  }

  /* ---------- Persistent Game State ---------- */
  var state = {
    size: 4,
    grid: [],
    score: 0,
    best: { 4: 0, 5: 0 },
    moves: 0,
    wonAck: false,
    over: false,
    undo: [],
    lastSpawn: -1,
    merged: []
  };

  /* ---------- Audio (Warm Acoustic Foley) ---------- */
  var SOUND_KEY = 'dr_puzzle_sound';
  var soundEnabled = true;
  try { soundEnabled = localStorage.getItem(SOUND_KEY) !== '0'; } catch (_) {}
  var audioCtx = null;
  var audioDest = null;
  var echoDest = null;

  function ensureAudio() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = new AC();
          if (audioCtx.createBiquadFilter) {
            var lp = audioCtx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(1750, audioCtx.currentTime);
            lp.Q.setValueAtTime(0.7, audioCtx.currentTime);
            lp.connect(audioCtx.destination);
            audioDest = lp;
          } else {
            audioDest = audioCtx.destination;
          }
          if (audioCtx.createDelay && audioCtx.createBiquadFilter) {
            var d = audioCtx.createDelay(0.5);
            d.delayTime.setValueAtTime(0.065, audioCtx.currentTime);
            var elp = audioCtx.createBiquadFilter();
            elp.type = 'lowpass';
            elp.frequency.setValueAtTime(1100, audioCtx.currentTime);
            var fb = audioCtx.createGain();
            fb.gain.setValueAtTime(0.15, audioCtx.currentTime);
            var wet = audioCtx.createGain();
            wet.gain.setValueAtTime(0.16, audioCtx.currentTime);
            d.connect(elp); elp.connect(fb); fb.connect(d); elp.connect(wet);
            wet.connect(audioCtx.destination);
            echoDest = d;
          }
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch (_) { audioCtx = null; }
    return audioCtx;
  }

  function warmTone(f0, f1, dur, type, vol, delay) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var t0 = ac.currentTime + (delay || 0);
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol || 0.1, t0 + 0.011);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(audioDest || ac.destination);
      if (echoDest) { try { gain.connect(echoDest); } catch (_) {} }
      osc.start(t0);
      osc.stop(t0 + dur + 0.025);
    } catch (_) {}
  }

  function playSlideTick() { warmTone(210, 265, 0.055, 'sine', 0.055, 0); }
  function playMergeChime(maxMerged, count) {
    var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    var step = Math.min(scale.length - 1, Math.max(0, Math.round(Math.log2(Math.max(4, maxMerged))) - 2));
    var f = scale[step];
    warmTone(f, f * 1.01, 0.18, 'sine', 0.11, 0);
    warmTone(f * 1.5, f * 1.5, 0.15, 'triangle', 0.055, 0.022);
    if (count >= 2) warmTone(f * 2, f * 2, 0.14, 'sine', 0.04, 0.05);
  }
  function playWinFanfare() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      warmTone(f, f, i === 4 ? 0.36 : 0.24, i >= 3 ? 'sine' : 'triangle', 0.12, i * 0.08);
    });
  }
  function playSoftLoss() {
    [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
      warmTone(f, f * 0.992, i === 3 ? 0.38 : 0.24, 'sine', 0.11, i * 0.095);
    });
  }

  /* ---------- Golden Bloom Overlay for 2048+ ---------- */
  function injectFx() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('drG2FxStyle')) return;
    var st = document.createElement('style');
    st.id = 'drG2FxStyle';
    st.textContent =
      '.dr-pz-bloom{position:absolute;left:50%;top:50%;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(255,224,130,.58) 0%,rgba(246,196,69,.22) 48%,rgba(246,196,69,0) 75%);transform:translate(-50%,-50%) scale(.4);pointer-events:none;z-index:25;animation:drPzBloom .92s cubic-bezier(.16,.84,.3,1) forwards;}' +
      '@keyframes drPzBloom{0%{opacity:0;transform:translate(-50%,-50%) scale(.35);}25%{opacity:1;}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2);}}' +
      '.dr-pz-star{position:absolute;width:6px;height:6px;border-radius:50%;pointer-events:none;z-index:26;box-shadow:0 0 9px currentColor;animation:drPzRise 1.35s cubic-bezier(.16,.72,.3,1) forwards;}' +
      '@keyframes drPzRise{0%{opacity:0;transform:translate(0,0) scale(.4);}22%{opacity:.95;}100%{opacity:0;transform:translate(var(--tx,0px),var(--ty,-130px)) scale(.2);}}';
    document.head.appendChild(st);
  }

  function triggerBloom(container) {
    if (!container || typeof document === 'undefined' || !document.createElement) return;
    injectFx();
    var b = document.createElement('div');
    b.className = 'dr-pz-bloom';
    container.appendChild(b);
    setTimeout(function () { if (b.remove) b.remove(); }, 950);
    var cols = ['#FFE082', '#38BDF8', '#E879F9', '#34D399'];
    for (var i = 0; i < 24; i++) {
      var s = document.createElement('div');
      s.className = 'dr-pz-star';
      s.style.left = (15 + Math.random() * 70).toFixed(1) + '%';
      s.style.top = (35 + Math.random() * 45).toFixed(1) + '%';
      s.style.background = cols[i % cols.length];
      s.style.color = cols[i % cols.length];
      if (s.style.setProperty) {
        s.style.setProperty('--tx', Math.round((Math.random() - 0.5) * 90) + 'px');
        s.style.setProperty('--ty', (-Math.round(70 + Math.random() * 90)) + 'px');
      }
      container.appendChild(s);
      (function (el) { setTimeout(function () { if (el.remove) el.remove(); }, 1400); })(s);
    }
  }

  function mountSoundBtn() {
    if (typeof document === 'undefined' || !document.querySelector) return;
    injectFx();
    var top = document.querySelector('.g2048-top');
    if (!top || document.getElementById('drG2SoundBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'drG2SoundBtn';
    btn.className = 'pill-btn';
    btn.setAttribute('aria-label', 'Sound');
    if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
    else btn.textContent = soundEnabled ? 'ON' : 'OFF';
    btn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
      if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
      else btn.textContent = soundEnabled ? 'ON' : 'OFF';
      if (soundEnabled) playSlideTick();
    });
    top.appendChild(btn);
  }

  /* ---------- Canvas Setup & HiDPI Sprite Cache ---------- */
  var gridEl = document.getElementById('g2Grid');
  var canvas = null;
  var ctx = null;
  var cssSize = 420;
  var dpr = 1;
  var spriteCache = {};
  var cachedPx = 0;

  function ensureCanvas() {
    if (!gridEl) return;
    if (!canvas) {
      gridEl.innerHTML = '';
      canvas = document.createElement('canvas');
      canvas.id = 'g2Canvas';
      gridEl.appendChild(canvas);
      ctx = canvas.getContext('2d');
    }
    var rect = gridEl.getBoundingClientRect();
    var w = Math.max(200, Math.round(rect.width || 400));
    var nextDpr = Math.min(2.5, window.devicePixelRatio || 1);
    if (w !== cssSize || nextDpr !== dpr || canvas.width !== Math.round(w * nextDpr)) {
      cssSize = w;
      dpr = nextDpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * dpr);
      spriteCache = {};
    }
  }

  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function getMetrics(n) {
    var gap = Math.max(6, Math.round(cssSize * (n === 5 ? 0.022 : 0.026)));
    var pad = gap;
    var cell = (cssSize - pad * 2 - gap * (n - 1)) / n;
    return { gap: gap, pad: pad, cell: cell };
  }

  function cellXY(r, c, m) {
    return {
      x: m.pad + c * (m.cell + m.gap),
      y: m.pad + r * (m.cell + m.gap)
    };
  }

  function getTileSprite(val, cellPx) {
    var px = Math.max(40, Math.round(cellPx * dpr));
    if (px !== cachedPx) {
      cachedPx = px;
      spriteCache = {};
    }
    if (spriteCache[val]) return spriteCache[val];

    var st = styleFor(val);
    var cv = document.createElement('canvas');
    cv.width = px;
    cv.height = px;
    var g = cv.getContext('2d');

    var rad = px * 0.23;
    var lip = Math.max(3, px * 0.095);
    var padS = Math.max(1, px * 0.015);
    var bw = px - padS * 2;
    var bh = px - padS * 2;
    var fh = bh - lip * 0.82;

    // 1. Soft bottom contact shadow
    rr(g, padS, padS + lip * 0.3, bw, bh - lip * 0.3, rad);
    g.fillStyle = 'rgba(0, 0, 0, 0.36)';
    g.fill();

    // 2. 3D Extruded Jelly Lip Base
    rr(g, padS, padS + lip * 0.2, bw, bh - lip * 0.2, rad);
    g.fillStyle = st.lip;
    g.fill();

    // 3. Main Glossy Jelly Body
    g.save();
    rr(g, padS, padS, bw, fh, rad * 0.96);
    g.clip();
    var bodyG = g.createLinearGradient(0, padS, 0, padS + fh);
    bodyG.addColorStop(0, st.top);
    bodyG.addColorStop(1, st.bot);
    g.fillStyle = bodyG;
    g.fillRect(0, 0, px, px);

    // 4. Inner Translucent Caustic Jelly Glow (warm belly illumination)
    var caustG = g.createRadialGradient(px * 0.5, padS + fh * 0.78, px * 0.04, px * 0.5, padS + fh * 0.78, px * 0.62);
    caustG.addColorStop(0, st.core);
    caustG.addColorStop(0.55, 'rgba(255,255,255,0.12)');
    caustG.addColorStop(1, 'rgba(255,255,255,0)');
    g.globalAlpha = 0.42;
    g.fillStyle = caustG;
    g.fillRect(0, 0, px, px);
    g.globalAlpha = 1;

    // 5. Curved Glass Cap Reflection on Upper 44%
    var capG = g.createLinearGradient(0, padS, 0, padS + fh * 0.52);
    capG.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
    capG.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)');
    capG.addColorStop(1, 'rgba(255, 255, 255, 0)');
    g.fillStyle = capG;
    g.beginPath();
    g.ellipse(px * 0.5, padS + fh * 0.1, bw * 0.62, fh * 0.42, 0, 0, Math.PI * 2);
    g.fill();

    // Soft bottom inner rim light
    rr(g, padS + 1, padS + 1, bw - 2, fh - 2, rad * 0.9);
    g.strokeStyle = 'rgba(255,255,255,0.16)';
    g.lineWidth = Math.max(1, px * 0.024);
    g.stroke();
    g.restore();

    // 6. Crisp Specular Drop Highlight (top-left)
    g.fillStyle = 'rgba(255, 255, 255, 0.85)';
    g.beginPath();
    g.ellipse(padS + bw * 0.22, padS + fh * 0.18, px * 0.08, px * 0.042, -0.45, 0, Math.PI * 2);
    g.fill();

    // 7. Outer Glass Rim
    rr(g, padS + 0.7, padS + 0.7, bw - 1.4, fh - 1.4, rad * 0.95);
    g.strokeStyle = st.rim;
    g.globalAlpha = 0.55;
    g.lineWidth = Math.max(1, px * 0.024);
    g.stroke();
    g.globalAlpha = 1;

    // 8. Crisp Centered Number (auto-scaled by digit length)
    var label = String(val);
    var len = label.length;
    var fontRatio = len <= 2 ? 0.43 : (len === 3 ? 0.35 : (len === 4 ? 0.285 : 0.235));
    var fSize = Math.round(px * fontRatio);
    g.font = '900 ' + fSize + 'px Outfit, "Noto Sans JP", system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    var ty = padS + fh * 0.52;
    g.fillStyle = st.shadow;
    g.fillText(label, px / 2, ty + Math.max(1.5, px * 0.028));
    g.fillStyle = st.text;
    g.fillText(label, px / 2, ty);

    spriteCache[val] = cv;
    return cv;
  }

  /* ---------- Animation & FX State ---------- */
  var SLIDE_DUR = 0.115;
  var POP_DUR = 0.21;
  var SPAWN_DUR = 0.18;

  var anim = null; // { t, dir, sliders: [{val, fromR, fromC, toR, toC}], postGrid, spawnIdx, merged: [{r,c,val}], combo, totalGain, hadWonBefore }
  var popTimers = {}; // idx -> 0..1
  var spawnTimer = 0;
  var spawnIdxLive = -1;
  var particles = [];
  var rings = [];
  var popups = [];
  var shimmers = [];
  var shimmerClock = 0.9;
  var clock = 0;
  var lastTime = performance.now();

  /* ---------- Core 2048 Logic ---------- */
  function emptyGrid(n) {
    return new Array(n * n).fill(0);
  }

  function spawnTile(grid) {
    var empty = [];
    for (var i = 0; i < grid.length; i++) {
      if (grid[i] === 0) empty.push(i);
    }
    if (!empty.length) return -1;
    var pick = empty[Math.floor(Math.random() * empty.length)];
    grid[pick] = Math.random() < 0.9 ? 2 : 4;
    return pick;
  }

  function hasMoves(grid, n) {
    for (var i = 0; i < n * n; i++) {
      if (grid[i] === 0) return true;
      var r = Math.floor(i / n), c = i % n;
      if (c + 1 < n && grid[i] === grid[i + 1]) return true;
      if (r + 1 < n && grid[i] === grid[i + n]) return true;
    }
    return false;
  }

  function maxTile(g) {
    var arr = g || state.grid;
    var m = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i] > m) m = arr[i];
    return m;
  }

  function computeMove(grid, n, dir) {
    var next = emptyGrid(n);
    var sliders = [];
    var merged = [];
    var totalGain = 0;
    var changed = false;

    for (var lineIdx = 0; lineIdx < n; lineIdx++) {
      // Gather occupied cells in traversal order
      var items = [];
      for (var step = 0; step < n; step++) {
        var r = 0, c = 0;
        if (dir === 'left') { r = lineIdx; c = step; }
        else if (dir === 'right') { r = lineIdx; c = n - 1 - step; }
        else if (dir === 'up') { r = step; c = lineIdx; }
        else { r = n - 1 - step; c = lineIdx; }
        var val = grid[r * n + c];
        if (val > 0) items.push({ r: r, c: c, val: val });
      }

      var targetStep = 0;
      for (var i = 0; i < items.length; i++) {
        var tr = 0, tc = 0;
        if (dir === 'left') { tr = lineIdx; tc = targetStep; }
        else if (dir === 'right') { tr = lineIdx; tc = n - 1 - targetStep; }
        else if (dir === 'up') { tr = targetStep; tc = lineIdx; }
        else { tr = n - 1 - targetStep; tc = lineIdx; }

        var a = items[i];
        if (i + 1 < items.length && items[i + 1].val === a.val) {
          var b = items[i + 1];
          var mVal = a.val * 2;
          next[tr * n + tc] = mVal;
          totalGain += mVal;
          changed = true;
          sliders.push({ val: a.val, fromR: a.r, fromC: a.c, toR: tr, toC: tc });
          sliders.push({ val: b.val, fromR: b.r, fromC: b.c, toR: tr, toC: tc });
          merged.push({ r: tr, c: tc, idx: tr * n + tc, val: mVal });
          i++;
        } else {
          next[tr * n + tc] = a.val;
          if (a.r !== tr || a.c !== tc) changed = true;
          sliders.push({ val: a.val, fromR: a.r, fromC: a.c, toR: tr, toC: tc });
        }
        targetStep++;
      }
    }
    return { changed: changed, next: next, sliders: sliders, merged: merged, totalGain: totalGain };
  }

  function spawnMergeFX(merged, totalGain) {
    var m = getMetrics(state.size);
    var maxVal = 0;
    merged.forEach(function (info) {
      if (info.val > maxVal) maxVal = info.val;
      var pt = cellXY(info.r, info.c, m);
      var cx = pt.x + m.cell / 2;
      var cy = pt.y + m.cell / 2;
      var st = styleFor(info.val);

      // Expanding shockwave ring
      rings.push({ x: cx, y: cy, r: m.cell * 0.25, maxR: m.cell * 0.88, life: 0.34, max: 0.34, color: st.top });

      // 8 glossy jelly droplet particles
      for (var k = 0; k < 8; k++) {
        var ang = (Math.PI * 2 * k) / 8 + (Math.random() - 0.5) * 0.45;
        var spd = m.cell * (1.8 + Math.random() * 1.9);
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - m.cell * 0.3,
          r: Math.max(2.5, m.cell * (0.048 + Math.random() * 0.036)),
          life: 0.42 + Math.random() * 0.2,
          max: 0.62,
          color: k % 3 === 0 ? '#FFFFFF' : (k % 2 ? st.top : st.core)
        });
      }

      // Floating +value popup
      popups.push({
        x: cx, y: cy - m.cell * 0.12,
        text: '+' + info.val,
        color: info.val >= 2048 ? '#FFE066' : '#FFFFFF',
        big: info.val >= 256,
        life: 0.68, max: 0.68
      });
    });

    // Multi-merge Combo badge!
    if (merged.length >= 2) {
      popups.push({
        x: cssSize / 2,
        y: cssSize * 0.24,
        text: TXT.combo.replace('{n}', String(merged.length)),
        color: '#FFE066',
        big: true,
        combo: true,
        life: 0.95,
        max: 0.95
      });
    }
    return maxVal;
  }

  function finishSlideNow() {
    if (!anim) return;
    var cur = anim;
    anim = null;

    var n = state.size;
    popTimers = {};
    cur.merged.forEach(function (info) { popTimers[info.idx] = 1; });
    spawnIdxLive = cur.spawnIdx;
    spawnTimer = cur.spawnIdx >= 0 ? 1 : 0;

    if (cur.merged.length > 0) {
      var maxVal = spawnMergeFX(cur.merged, cur.totalGain);
      playMergeChime(maxVal, cur.merged.length);
      bumpScoreCard();
    } else {
      playSlideTick();
    }

    if (state.over) {
      playSoftLoss();
    } else if (!cur.hadWonBefore && maxTile(state.grid) >= 2048) {
      playWinFanfare();
      triggerBloom(document.getElementById('g2Frame'));
    }

    updateHUD();
  }

  function bumpScoreCard() {
    var el = document.getElementById('g2Score');
    var card = el && el.parentElement;
    if (!card) return;
    card.classList.remove('is-bump');
    void card.offsetWidth;
    card.classList.add('is-bump');
    setTimeout(function () { card.classList.remove('is-bump'); }, 180);
  }

  function move(dir) {
    if (state.over) return;
    // Fast-finish any ongoing slide so rapid inputs feel zero-latency
    if (anim) finishSlideNow();

    var n = state.size;
    var res = computeMove(state.grid, n, dir);
    if (!res.changed) return;

    var prevGrid = state.grid.slice();
    var prevScore = state.score;
    var hadWonBefore = maxTile(state.grid) >= 2048;

    state.undo.push({ grid: prevGrid, score: prevScore, moves: state.moves });
    if (state.undo.length > 15) state.undo.shift();

    state.grid = res.next;
    state.score += res.totalGain;
    state.moves += 1;
    state.merged = res.merged.map(function (m) { return m.idx; });
    if (state.score > (state.best[n] || 0)) state.best[n] = state.score;
    state.lastSpawn = spawnTile(state.grid);
    if (!hasMoves(state.grid, n)) state.over = true;
    saveState();

    anim = {
      t: 0,
      dir: dir,
      sliders: res.sliders,
      merged: res.merged,
      totalGain: res.totalGain,
      spawnIdx: state.lastSpawn,
      hadWonBefore: hadWonBefore
    };
    updateHUD();
  }

  function newGame(size) {
    anim = null;
    popTimers = {};
    particles = [];
    rings = [];
    popups = [];
    shimmers = [];
    var n = size || state.size || 4;
    state.size = n;
    state.grid = emptyGrid(n);
    state.score = 0;
    state.moves = 0;
    state.wonAck = false;
    state.over = false;
    state.undo = [];
    var s1 = spawnTile(state.grid);
    var s2 = spawnTile(state.grid);
    state.lastSpawn = s2;
    state.merged = [];
    spawnIdxLive = s2;
    spawnTimer = 1;
    popTimers[s1] = 0.85;
    saveState();
    ensureCanvas();
    updateHUD();
  }

  function undo() {
    if (!state.undo.length) return;
    anim = null;
    var last = state.undo.pop();
    state.grid = last.grid;
    state.score = last.score;
    state.moves = last.moves;
    state.over = false;
    state.lastSpawn = -1;
    state.merged = [];
    popTimers = {};
    spawnIdxLive = -1;
    spawnTimer = 0;
    saveState();
    updateHUD();
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.grid) && (parsed.size === 4 || parsed.size === 5)) {
          state = Object.assign(state, parsed);
          if (!state.best || typeof state.best !== 'object') state.best = { 4: 0, 5: 0 };
          ensureCanvas();
          updateHUD();
          return;
        }
      }
    } catch (_) {}
    newGame(4);
  }

  function updateHUD() {
    var n = state.size;
    var scEl = document.getElementById('g2Score');
    var bsEl = document.getElementById('g2Best');
    var mxEl = document.getElementById('g2Max');
    var mvEl = document.getElementById('g2Moves');
    if (scEl) scEl.textContent = state.score;
    if (bsEl) bsEl.textContent = state.best[n] || 0;
    if (mxEl) mxEl.textContent = maxTile();
    if (mvEl) mvEl.textContent = state.moves;

    document.querySelectorAll('.g2-size-btn').forEach(function (b) {
      b.classList.toggle('active', Number(b.getAttribute('data-size')) === n);
    });

    var ov = document.getElementById('g2Overlay');
    if (!ov) return;
    var reached2048 = maxTile() >= 2048 && !state.wonAck && !state.over;
    // Wait until slide finishes before showing overlay
    if (!anim && (state.over || reached2048)) {
      ov.classList.add('show');
      var tEl = document.getElementById('g2OvTitle');
      var dEl = document.getElementById('g2OvDesc');
      var cEl = document.getElementById('g2ContBtn');
      if (tEl) tEl.textContent = state.over ? TXT.overTitle : TXT.wonTitle;
      if (dEl) dEl.textContent = state.over ? TXT.overDesc.replace('{score}', state.score) : TXT.wonDesc;
      if (cEl) cEl.style.display = reached2048 ? 'inline-block' : 'none';
      if (window.DRChallenge) {
        window.DRChallenge.mount(ov, {
          gameId: '2048',
          rawScore: state.score,
          displayScore: String(state.score),
          unit: 'pts',
          direction: 'higher',
          stats: [
            { label: 'Max Tile', value: String(maxTile()) },
            { label: 'Moves', value: String(state.moves) }
          ]
        });
      }
    } else {
      ov.classList.remove('show');
      if (window.DRChallenge) window.DRChallenge.clear(ov);
    }
  }

  /* ---------- 60-FPS Render Loop ---------- */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function stepFX(dt) {
    clock += dt;

    if (anim) {
      anim.t += dt;
      if (anim.t >= SLIDE_DUR) {
        finishSlideNow();
      }
    }

    // Decay merge jelly pops
    Object.keys(popTimers).forEach(function (k) {
      popTimers[k] -= dt / POP_DUR;
      if (popTimers[k] <= 0) delete popTimers[k];
    });

    // Decay spawn pop-in
    if (spawnTimer > 0) {
      spawnTimer = Math.max(0, spawnTimer - dt / SPAWN_DUR);
      if (spawnTimer === 0) spawnIdxLive = -1;
    }

    // Ambient sheen across high-tier (128+) tiles
    shimmerClock -= dt;
    if (shimmerClock <= 0 && !anim && state.grid.length) {
      shimmerClock = 1.0 + Math.random() * 1.1;
      var high = [];
      for (var i = 0; i < state.grid.length; i++) if (state.grid[i] >= 128) high.push(i);
      if (high.length) {
        shimmers.push({ idx: high[Math.floor(Math.random() * high.length)], t: 0, dur: 0.55 });
      }
    }
    for (var si = shimmers.length - 1; si >= 0; si--) {
      shimmers[si].t += dt;
      if (shimmers[si].t >= shimmers[si].dur) shimmers.splice(si, 1);
    }

    // Shockwave rings
    for (var ri = rings.length - 1; ri >= 0; ri--) {
      var rg = rings[ri];
      rg.life -= dt;
      rg.r = rg.maxR * (1 - Math.pow(Math.max(0, rg.life / rg.max), 2.2));
      if (rg.life <= 0) rings.splice(ri, 1);
    }

    // Particles
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var p = particles[pi];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 460 * dt;
      p.vx *= Math.pow(0.18, dt);
      if (p.life <= 0) particles.splice(pi, 1);
    }

    // Floating score & combo popups
    for (var qi = popups.length - 1; qi >= 0; qi--) {
      popups[qi].life -= dt;
      if (popups[qi].life <= 0) popups.splice(qi, 1);
    }
  }

  function drawTileAt(val, x, y, size, sx, sy, glowPulse) {
    var st = styleFor(val);
    var spr = getTileSprite(val, size);
    ctx.save();
    ctx.translate(x + size / 2, y + size / 2);
    if (st.glow) {
      ctx.shadowColor = st.glow;
      ctx.shadowBlur = size * (glowPulse ? (0.34 + 0.14 * Math.sin(clock * 4.5)) : 0.24);
    }
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    ctx.drawImage(spr, -size / 2, -size / 2, size, size);
    ctx.restore();
  }

  function renderCanvas() {
    if (!ctx) return;
    var n = state.size;
    var m = getMetrics(n);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssSize, cssSize);

    // 1. Recessed glossy empty grid wells
    var slotR = m.cell * 0.23;
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        var pt = cellXY(r, c, m);
        rr(ctx, pt.x, pt.y, m.cell, m.cell, slotR);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // 2. Shockwave rings under popping tiles
    rings.forEach(function (rg) {
      var a = Math.max(0, rg.life / rg.max);
      ctx.save();
      ctx.globalAlpha = a * 0.85;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = Math.max(2, 6 * a);
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // 3. Tiles (sliding or resting with squash-bounce & spawn scale)
    if (anim) {
      var p = Math.min(1, anim.t / SLIDE_DUR);
      var e = easeOutCubic(p);
      var horiz = anim.dir === 'left' || anim.dir === 'right';
      // Slight motion stretch while travelling fast
      var strAmt = Math.sin(p * Math.PI) * 0.055;
      var sxSlide = horiz ? (1 + strAmt) : (1 - strAmt * 0.7);
      var sySlide = horiz ? (1 - strAmt * 0.7) : (1 + strAmt);

      anim.sliders.forEach(function (sl) {
        var rPos = sl.fromR + (sl.toR - sl.fromR) * e;
        var cPos = sl.fromC + (sl.toC - sl.fromC) * e;
        var xy = cellXY(rPos, cPos, m);
        var moving = sl.fromR !== sl.toR || sl.fromC !== sl.toC;
        drawTileAt(sl.val, xy.x, xy.y, m.cell, moving ? sxSlide : 1, moving ? sySlide : 1, sl.val >= 2048);
      });
    } else {
      for (var idx = 0; idx < state.grid.length; idx++) {
        var val = state.grid[idx];
        if (!val) continue;
        var rr0 = Math.floor(idx / n);
        var cc0 = idx % n;
        var xy0 = cellXY(rr0, cc0, m);

        var sx = 1, sy = 1;
        if (popTimers[idx] !== undefined) {
          var pp = 1 - popTimers[idx]; // 0 -> 1
          // Elastic jelly overshoot: 0.88 -> 1.18 -> 0.96 -> 1.0
          var wave = Math.sin(pp * Math.PI * 1.45) * Math.pow(1 - pp, 0.85);
          sx = 1 + wave * 0.2;
          sy = 1 + wave * 0.16;
        } else if (idx === spawnIdxLive && spawnTimer > 0) {
          var sp = 1 - spawnTimer; // 0 -> 1
          var sc = sp < 0.7 ? (sp / 0.7) * 1.09 : (1.09 - ((sp - 0.7) / 0.3) * 0.09);
          sx = sy = Math.max(0.05, sc);
        }

        drawTileAt(val, xy0.x, xy0.y, m.cell, sx, sy, val >= 2048);
      }

      // Diagonal light sheen sweep over high-tier tiles (128+)
      shimmers.forEach(function (sh) {
        if (!state.grid[sh.idx]) return;
        var sr = Math.floor(sh.idx / n), sc2 = sh.idx % n;
        var sxy = cellXY(sr, sc2, m);
        var sp2 = sh.t / sh.dur;
        ctx.save();
        rr(ctx, sxy.x, sxy.y, m.cell, m.cell * 0.92, m.cell * 0.22);
        ctx.clip();
        var bx = sxy.x - m.cell + sp2 * m.cell * 2.8;
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (Math.sin(sp2 * Math.PI) * 0.42).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(bx, sxy.y);
        ctx.lineTo(bx + m.cell * 0.36, sxy.y);
        ctx.lineTo(bx - m.cell * 0.18, sxy.y + m.cell);
        ctx.lineTo(bx - m.cell * 0.54, sxy.y + m.cell);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }

    // 4. Glossy Jelly Droplet Particles
    particles.forEach(function (p) {
      var a = Math.max(0, p.life / p.max);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.4 + a * 0.7), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 5. Floating +Score & Combo Popups
    popups.forEach(function (pop) {
      var prog = 1 - pop.life / pop.max;
      var a = Math.min(1, (pop.life / pop.max) * 2.1);
      var sc = prog < 0.2 ? (0.65 + Math.sin((prog / 0.2) * Math.PI * 0.72) * 0.48) : 1;
      var rise = prog * m.cell * (pop.combo ? 0.55 : 0.75);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(pop.x, pop.y - rise);
      ctx.scale(sc, sc);
      ctx.font = '900 ' + Math.round(m.cell * (pop.combo ? 0.38 : (pop.big ? 0.31 : 0.25))) + 'px Outfit, "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(14, 12, 29, 0.9)';
      ctx.strokeText(pop.text, 0, 0);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, 0, 0);
      ctx.restore();
    });
  }

  function loop(now) {
    requestAnimationFrame(loop);
    var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    stepFX(dt);
    renderCanvas();
  }

  /* ---------- Input Handlers ---------- */
  document.addEventListener('keydown', function (e) {
    if (document.activeElement && ['INPUT', 'TEXTAREA'].indexOf(document.activeElement.tagName) !== -1) return;
    var map = {
      ArrowLeft: 'left', a: 'left', A: 'left',
      ArrowRight: 'right', d: 'right', D: 'right',
      ArrowUp: 'up', w: 'up', W: 'up',
      ArrowDown: 'down', s: 'down', S: 'down'
    };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]);
    }
  });

  var frame = document.getElementById('g2Frame');
  if (frame) {
    var px0 = 0, py0 = 0, dragging = false;
    frame.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('.g2048-overlay.show')) return;
      px0 = e.clientX; py0 = e.clientY; dragging = true;
    });
    frame.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      var dx = e.clientX - px0, dy = e.clientY - py0;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
      if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
      else move(dy > 0 ? 'down' : 'up');
    });
    frame.addEventListener('pointercancel', function () { dragging = false; });
  }

  window.g2048 = {
    move: move,
    undo: undo,
    newGame: newGame,
    keepPlaying: function () { state.wonAck = true; saveState(); updateHUD(); }
  };

  if (window.ResizeObserver && gridEl) {
    new ResizeObserver(ensureCanvas).observe(gridEl);
  }
  window.addEventListener('resize', ensureCanvas);

  mountSoundBtn();
  ensureCanvas();
  loadState();
  requestAnimationFrame(loop);
})();
