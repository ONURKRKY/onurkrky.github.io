/* Darkrock Studio — Royal Falling Blocks (SRS rotation, 7-bag, hold, ghost, T-spin, B2B, combo) */
(function () {
  "use strict";

  var COLS = 10;
  var ROWS = 20;
  var HIDDEN = 2;
  var TOTAL = ROWS + HIDDEN;
  var LOCK_DELAY = 500;
  var MAX_LOCK_RESETS = 15;
  var DAS = 160;
  var ARR = 45;
  var SOFT_MS = 32;
  var MAX_LEVEL = 20;

  var LANG = (document.documentElement.lang || "tr").toLowerCase().slice(0, 2);

  var I18N = {
    tr: {
      startTitle: "Kraliyet Blokları",
      startSub: "Düşen değerli taş blokları döndür, yerleştir ve satırları tamamla. 4 satırı aynı anda silerek dev puan kazan!",
      startBtn: "Oyunu Başlat", pauseTitle: "Oyun Duraklatıldı", pauseSub: "Hazır olduğunda kaldığın yerden devam et.",
      resumeBtn: "Devam Et", overTitle: "Oyun Bitti!", newBest: "🏆 Yeni Rekor!",
      overSub: "Skor: {s} • Satır: {l} • Seviye: {v}", againBtn: "Tekrar Oyna", pauseBtn: "Duraklat", resumeShort: "Devam",
      single: "TEK", double: "ÇİFT", triple: "ÜÇLÜ", quad: "DÖRTLÜ!", tspin: "T-DÖNÜŞ", combo: "KOMBO", b2b: "ARKA ARKAYA", levelUp: "SEVİYE {v}",
      legMove: "← → Hareket", legRot: "↑ / X Döndür", legDrop: "Boşluk: Hızlı Bırak", legHold: "C: Sakla",
      legTouch: "📱 Dokun: Döndür • Kaydır: Hareket • Aşağı fırlat: Bırak"
    },
    en: {
      startTitle: "Royal Falling Blocks",
      startSub: "Rotate and place falling gemstone blocks to complete lines. Clear 4 lines at once for a massive bonus!",
      startBtn: "Start Game", pauseTitle: "Game Paused", pauseSub: "Pick up right where you left off.",
      resumeBtn: "Resume", overTitle: "Game Over!", newBest: "🏆 New High Score!",
      overSub: "Score: {s} • Lines: {l} • Level: {v}", againBtn: "Play Again", pauseBtn: "Pause", resumeShort: "Resume",
      single: "SINGLE", double: "DOUBLE", triple: "TRIPLE", quad: "QUAD!", tspin: "T-SPIN", combo: "COMBO", b2b: "BACK-TO-BACK", levelUp: "LEVEL {v}",
      legMove: "← → Move", legRot: "↑ / X Rotate", legDrop: "Space: Hard drop", legHold: "C: Hold",
      legTouch: "📱 Tap: Rotate • Drag: Move • Flick down: Drop"
    },
    es: {
      startTitle: "Bloques Reales",
      startSub: "Gira y coloca los bloques de gemas que caen para completar líneas. ¡Borra 4 líneas a la vez para un bonus enorme!",
      startBtn: "Iniciar Juego", pauseTitle: "Juego en Pausa", pauseSub: "Continúa desde donde lo dejaste.",
      resumeBtn: "Continuar", overTitle: "¡Fin de la Partida!", newBest: "🏆 ¡Nuevo Récord!",
      overSub: "Puntos: {s} • Líneas: {l} • Nivel: {v}", againBtn: "Jugar de Nuevo", pauseBtn: "Pausa", resumeShort: "Seguir",
      single: "SIMPLE", double: "DOBLE", triple: "TRIPLE", quad: "¡CUÁDRUPLE!", tspin: "GIRO T", combo: "COMBO", b2b: "CONSECUTIVO", levelUp: "NIVEL {v}",
      legMove: "← → Mover", legRot: "↑ / X Girar", legDrop: "Espacio: Caída rápida", legHold: "C: Guardar",
      legTouch: "📱 Toca: Girar • Arrastra: Mover • Desliza abajo: Soltar"
    },
    de: {
      startTitle: "Königliche Blöcke",
      startSub: "Drehe und platziere fallende Edelstein-Blöcke, um Reihen zu füllen. Räume 4 Reihen auf einmal für einen riesigen Bonus!",
      startBtn: "Spiel starten", pauseTitle: "Spiel pausiert", pauseSub: "Mach genau dort weiter, wo du aufgehört hast.",
      resumeBtn: "Fortsetzen", overTitle: "Spiel vorbei!", newBest: "🏆 Neuer Rekord!",
      overSub: "Punkte: {s} • Reihen: {l} • Stufe: {v}", againBtn: "Nochmal spielen", pauseBtn: "Pause", resumeShort: "Weiter",
      single: "EINZEL", double: "DOPPEL", triple: "TRIPEL", quad: "VIERER!", tspin: "T-DREHUNG", combo: "KOMBO", b2b: "SERIE", levelUp: "STUFE {v}",
      legMove: "← → Bewegen", legRot: "↑ / X Drehen", legDrop: "Leertaste: Fallen lassen", legHold: "C: Halten",
      legTouch: "📱 Tippen: Drehen • Ziehen: Bewegen • Nach unten wischen: Fallen"
    },
    pt: {
      startTitle: "Blocos Reais",
      startSub: "Gire e encaixe os blocos de joias que caem para completar linhas. Limpe 4 linhas de uma vez para um bônus enorme!",
      startBtn: "Iniciar Jogo", pauseTitle: "Jogo Pausado", pauseSub: "Continue exatamente de onde parou.",
      resumeBtn: "Continuar", overTitle: "Fim de Jogo!", newBest: "🏆 Novo Recorde!",
      overSub: "Pontos: {s} • Linhas: {l} • Nível: {v}", againBtn: "Jogar Novamente", pauseBtn: "Pausar", resumeShort: "Retomar",
      single: "SIMPLES", double: "DUPLA", triple: "TRIPLA", quad: "QUÁDRUPLA!", tspin: "GIRO T", combo: "COMBO", b2b: "SEQUÊNCIA", levelUp: "NÍVEL {v}",
      legMove: "← → Mover", legRot: "↑ / X Girar", legDrop: "Espaço: Queda rápida", legHold: "C: Guardar",
      legTouch: "📱 Toque: Girar • Arraste: Mover • Deslize para baixo: Soltar"
    },
    ar: {
      startTitle: "الكتل الملكية",
      startSub: "دوّر الكتل الجوهرية المتساقطة ورتّبها لإكمال الصفوف. امسح 4 صفوف دفعة واحدة لمكافأة ضخمة!",
      startBtn: "ابدأ اللعب", pauseTitle: "اللعبة متوقفة", pauseSub: "تابع من نفس النقطة وقتما تكون مستعداً.",
      resumeBtn: "متابعة", overTitle: "انتهت اللعبة!", newBest: "🏆 رقم قياسي جديد!",
      overSub: "النقاط: {s} • الصفوف: {l} • المستوى: {v}", againBtn: "العب مجدداً", pauseBtn: "إيقاف", resumeShort: "استئناف",
      single: "صف واحد", double: "صفّان", triple: "ثلاثة صفوف", quad: "رباعية!", tspin: "دوران T", combo: "تتابع", b2b: "متتالية", levelUp: "المستوى {v}",
      legMove: "← → تحريك", legRot: "↑ / X تدوير", legDrop: "المسافة: إسقاط سريع", legHold: "C: احتفاظ",
      legTouch: "📱 انقر: تدوير • اسحب: تحريك • اسحب لأسفل بسرعة: إسقاط"
    },
    fr: {
      startTitle: "Blocs Royaux",
      startSub: "Faites pivoter et placez les blocs de gemmes qui tombent pour compléter des lignes. Effacez 4 lignes d'un coup pour un bonus énorme !",
      startBtn: "Jouer", pauseTitle: "Jeu en Pause", pauseSub: "Reprenez exactement où vous vous êtes arrêté.",
      resumeBtn: "Reprendre", overTitle: "Partie Terminée !", newBest: "🏆 Nouveau Record !",
      overSub: "Score : {s} • Lignes : {l} • Niveau : {v}", againBtn: "Rejouer", pauseBtn: "Pause", resumeShort: "Reprendre",
      single: "SIMPLE", double: "DOUBLE", triple: "TRIPLE", quad: "QUADRUPLE !", tspin: "ROTATION T", combo: "COMBO", b2b: "ENCHAÎNEMENT", levelUp: "NIVEAU {v}",
      legMove: "← → Déplacer", legRot: "↑ / X Pivoter", legDrop: "Espace : Chute rapide", legHold: "C : Réserve",
      legTouch: "📱 Touchez : Pivoter • Glissez : Déplacer • Vers le bas : Lâcher"
    },
    ja: {
      startTitle: "ロイヤル落ち物ブロック",
      startSub: "落ちてくる宝石ブロックを回転・配置してラインを揃えよう。4ライン同時消しで大量ボーナス！",
      startBtn: "ゲーム開始", pauseTitle: "一時停止中", pauseSub: "準備ができたら続きから再開できます。",
      resumeBtn: "再開", overTitle: "ゲームオーバー！", newBest: "🏆 新記録達成！",
      overSub: "スコア: {s} • ライン: {l} • レベル: {v}", againBtn: "もう一度遊ぶ", pauseBtn: "一時停止", resumeShort: "再開",
      single: "シングル", double: "ダブル", triple: "トリプル", quad: "4ライン消し！", tspin: "Tスピン", combo: "コンボ", b2b: "連続ボーナス", levelUp: "レベル {v}",
      legMove: "← → 移動", legRot: "↑ / X 回転", legDrop: "スペース: 即落下", legHold: "C: ホールド",
      legTouch: "📱 タップ: 回転 • ドラッグ: 移動 • 下フリック: 落下"
    },
    ru: {
      startTitle: "Королевские Блоки",
      startSub: "Вращайте и укладывайте падающие блоки-самоцветы, чтобы заполнять линии. Уберите 4 линии сразу ради огромного бонуса!",
      startBtn: "Начать игру", pauseTitle: "Пауза", pauseSub: "Продолжите с того же места, когда будете готовы.",
      resumeBtn: "Продолжить", overTitle: "Игра окончена!", newBest: "🏆 Новый рекорд!",
      overSub: "Счёт: {s} • Линии: {l} • Уровень: {v}", againBtn: "Играть снова", pauseBtn: "Пауза", resumeShort: "Далее",
      single: "ОДНА", double: "ДВЕ", triple: "ТРИ", quad: "ЧЕТЫРЕ!", tspin: "Т-ВРАЩЕНИЕ", combo: "КОМБО", b2b: "СЕРИЯ", levelUp: "УРОВЕНЬ {v}",
      legMove: "← → Движение", legRot: "↑ / X Поворот", legDrop: "Пробел: Сброс", legHold: "C: Запас",
      legTouch: "📱 Тап: Поворот • Свайп: Движение • Вниз: Сброс"
    }
  };
  var TXT = I18N[LANG] || I18N.en;
  function t(k, vars) {
    var s = TXT[k] != null ? TXT[k] : (I18N.en[k] || k);
    if (vars) Object.keys(vars).forEach(function (key) { s = s.replace("{" + key + "}", vars[key]); });
    return s;
  }

  /* ---------- Pieces ---------- */
  var DEFS = {
    I: { c: "#22D3EE", m: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]] },
    J: { c: "#3B82F6", m: [[1, 0, 0], [1, 1, 1], [0, 0, 0]] },
    L: { c: "#F59E0B", m: [[0, 0, 1], [1, 1, 1], [0, 0, 0]] },
    O: { c: "#FACC15", m: [[1, 1], [1, 1]] },
    S: { c: "#10B981", m: [[0, 1, 1], [1, 1, 0], [0, 0, 0]] },
    T: { c: "#A855F7", m: [[0, 1, 0], [1, 1, 1], [0, 0, 0]] },
    Z: { c: "#E11D48", m: [[1, 1, 0], [0, 1, 1], [0, 0, 0]] }
  };
  var TYPES = ["I", "J", "L", "O", "S", "T", "Z"];

  function rotCW(m) {
    var n = m.length, r = [];
    for (var y = 0; y < n; y++) { r.push([]); for (var x = 0; x < n; x++) r[y].push(m[n - 1 - x][y]); }
    return r;
  }
  var SHAPES = {};
  TYPES.forEach(function (k) {
    var s = [DEFS[k].m];
    for (var i = 1; i < 4; i++) s.push(rotCW(s[i - 1]));
    SHAPES[k] = s;
  });

  // SRS kick tables (x right, y up) — converted to y-down at use
  var KICK_JLSTZ = {
    "0>1": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    "1>0": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
    "1>2": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
    "2>1": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    "2>3": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
    "3>2": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    "3>0": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    "0>3": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]]
  };
  var KICK_I = {
    "0>1": [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
    "1>0": [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
    "1>2": [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]],
    "2>1": [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
    "2>3": [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
    "3>2": [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
    "3>0": [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
    "0>3": [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]]
  };

  /* ---------- State ---------- */
  var grid, cur, holdType, holdUsed, queue, bag;
  var score, lines, level, best, combo, b2b, maxCombo;
  var state = "idle"; // idle | running | paused | over
  var dropAcc = 0, lockTimer = 0, lockResets = 0, onGround = false, lastWasRotate = false, lastKick = 0;
  var lastTime = 0, rafId = 0;
  var keys = { left: false, right: false, down: false };
  var dasDir = 0, dasTimer = 0, arrTimer = 0, softTimer = 0;
  var flashes = [], popups = [], particles = [], shake = 0;
  var soundOn = true;

  /* ---------- DOM ---------- */
  var shellEl, canvas, ctx, holdCanvas, holdCtx, nextCanvas, nextCtx, overlayEl;
  var scoreEl, linesEl, levelEl, bestEl, pauseBtnEl, soundBtnEl;
  var cell = 28, dpr = 1;
  var spriteCache = {};

  /* ---------- Audio ---------- */
  var actx = null;
  function audio() {
    if (!soundOn) return null;
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { actx = new AC(); } catch (_) { return null; }
    }
    if (actx.state === "suspended") { try { actx.resume(); } catch (_) {} }
    return actx;
  }
  function tone(freq, dur, type, vol, delay, slideTo) {
    var a = audio(); if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || "triangle";
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var sfx = {
    move: function () { tone(520, 0.04, "square", 0.025); },
    rotate: function () { tone(760, 0.06, "triangle", 0.05, 0, 980); },
    lock: function () { tone(180, 0.09, "triangle", 0.09, 0, 120); },
    hard: function () { tone(240, 0.12, "sawtooth", 0.06, 0, 90); tone(120, 0.14, "triangle", 0.1); },
    hold: function () { tone(440, 0.08, "sine", 0.07, 0, 660); },
    clear: function (n) {
      var base = [523, 659, 784, 1047];
      for (var i = 0; i < Math.min(4, n + 1); i++) tone(base[i], 0.16, "triangle", 0.08, i * 0.05);
    },
    quad: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.22, "triangle", 0.09, i * 0.06); }); },
    level: function () { [784, 988, 1175].forEach(function (f, i) { tone(f, 0.18, "sine", 0.08, i * 0.08); }); },
    over: function () { [392, 330, 262, 196].forEach(function (f, i) { tone(f, 0.3, "triangle", 0.09, i * 0.14); }); }
  };

  /* ---------- Helpers ---------- */
  function emptyGrid() {
    var g = [];
    for (var y = 0; y < TOTAL; y++) { g.push(new Array(COLS).fill(null)); }
    return g;
  }
  function refillBag() {
    var b = TYPES.slice();
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = b[i]; b[i] = b[j]; b[j] = tmp; }
    return b;
  }
  function nextType() {
    while (queue.length < 6) {
      if (!bag.length) bag = refillBag();
      queue.push(bag.shift());
    }
    return queue.shift();
  }
  function shapeOf(p, rot) { return SHAPES[p.type][rot == null ? p.rot : rot]; }
  function collides(type, rot, px, py) {
    var m = SHAPES[type][rot];
    for (var y = 0; y < m.length; y++) {
      for (var x = 0; x < m.length; x++) {
        if (!m[y][x]) continue;
        var gx = px + x, gy = py + y;
        if (gx < 0 || gx >= COLS || gy >= TOTAL) return true;
        if (gy >= 0 && grid[gy][gx]) return true;
      }
    }
    return false;
  }
  function gravityMs() {
    var lv = Math.min(level, MAX_LEVEL);
    return Math.max(16, Math.pow(0.8 - (lv - 1) * 0.007, lv - 1) * 1000);
  }

  function spawn(type) {
    var m = SHAPES[type][0];
    var p = { type: type, rot: 0, x: Math.floor((COLS - m.length) / 2), y: 0 };
    if (collides(p.type, p.rot, p.x, p.y)) { cur = p; return false; }
    if (!collides(p.type, p.rot, p.x, p.y + 1)) p.y += 1;
    cur = p;
    dropAcc = 0; lockTimer = 0; lockResets = 0; onGround = false; lastWasRotate = false;
    return true;
  }

  function resetLock() {
    if (onGround && lockResets < MAX_LOCK_RESETS) { lockTimer = 0; lockResets++; }
  }

  function tryMove(dx, dy) {
    if (!cur) return false;
    if (!collides(cur.type, cur.rot, cur.x + dx, cur.y + dy)) {
      cur.x += dx; cur.y += dy;
      if (dx !== 0) { resetLock(); lastWasRotate = false; }
      if (dy > 0) lastWasRotate = false;
      return true;
    }
    return false;
  }

  function tryRotate(dir) {
    if (!cur || cur.type === "O") { if (cur && cur.type === "O") sfx.rotate(); return false; }
    var from = cur.rot, to = (cur.rot + (dir > 0 ? 1 : 3)) % 4;
    var table = cur.type === "I" ? KICK_I : KICK_JLSTZ;
    var kicks = table[from + ">" + to];
    for (var i = 0; i < kicks.length; i++) {
      var kx = kicks[i][0], ky = -kicks[i][1];
      if (!collides(cur.type, to, cur.x + kx, cur.y + ky)) {
        cur.x += kx; cur.y += ky; cur.rot = to;
        lastWasRotate = true; lastKick = i;
        resetLock();
        sfx.rotate();
        return true;
      }
    }
    return false;
  }

  function ghostY() {
    var y = cur.y;
    while (!collides(cur.type, cur.rot, cur.x, y + 1)) y++;
    return y;
  }

  function hardDrop() {
    if (!cur) return;
    var gy = ghostY();
    var dist = gy - cur.y;
    if (dist > 0) lastWasRotate = false;
    cur.y = gy;
    score += dist * 2;
    shake = Math.min(7, 3 + dist * 0.25);
    sfx.hard();
    // trail particles
    var m = shapeOf(cur);
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) {
      if (m[y][x] && (y === 0 || !m[y - 1][x])) {
        for (var k = 0; k < 2; k++) particles.push({
          x: (cur.x + x + Math.random()) * cell, y: (cur.y + y - HIDDEN) * cell,
          vx: (Math.random() - 0.5) * 30, vy: -60 - Math.random() * 80, life: 0.45, max: 0.45, c: DEFS[cur.type].c, s: 2 + Math.random() * 2
        });
      }
    }
    lockPiece();
  }

  function holdPiece() {
    if (!cur || holdUsed) return;
    var t0 = cur.type;
    if (holdType) {
      var swap = holdType; holdType = t0;
      if (!spawn(swap)) return gameOver();
    } else {
      holdType = t0;
      if (!spawn(nextType())) return gameOver();
    }
    holdUsed = true;
    sfx.hold();
    drawSide();
  }

  function isTSpin() {
    if (cur.type !== "T" || !lastWasRotate) return 0;
    var cx = cur.x + 1, cy = cur.y + 1;
    var corners = [[cx - 1, cy - 1], [cx + 1, cy - 1], [cx - 1, cy + 1], [cx + 1, cy + 1]];
    var filled = corners.map(function (c) {
      return c[0] < 0 || c[0] >= COLS || c[1] >= TOTAL || (c[1] >= 0 && !!grid[c[1]][c[0]]);
    });
    var count = filled.filter(Boolean).length;
    if (count < 3) return 0;
    // front corners depend on rotation (pointing side)
    var front = { 0: [0, 1], 1: [1, 3], 2: [2, 3], 3: [0, 2] }[cur.rot];
    var frontFilled = filled[front[0]] && filled[front[1]];
    return (frontFilled || lastKick === 4) ? 2 : 1; // 2 = full, 1 = mini
  }

  function lockPiece() {
    var m = shapeOf(cur);
    var tspin = isTSpin();
    var allHidden = true;
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) {
      if (!m[y][x]) continue;
      var gy = cur.y + y;
      if (gy >= 0) grid[gy][cur.x + x] = cur.type;
      if (gy >= HIDDEN) allHidden = false;
    }
    if (allHidden) { sfx.lock(); return gameOver(); }

    // line clears
    var cleared = [];
    for (var r = 0; r < TOTAL; r++) { if (grid[r].every(Boolean)) cleared.push(r); }
    var n = cleared.length;
    if (n) {
      cleared.forEach(function (r) {
        flashes.push({ row: r - HIDDEN, life: 0.32, max: 0.32 });
        for (var x = 0; x < COLS; x++) {
          var c = DEFS[grid[r][x]].c;
          for (var k = 0; k < 2; k++) particles.push({
            x: (x + 0.5) * cell, y: (r - HIDDEN + 0.5) * cell,
            vx: (Math.random() - 0.5) * 260, vy: (Math.random() - 0.8) * 220,
            life: 0.7 + Math.random() * 0.3, max: 1, c: c, s: 2.5 + Math.random() * 2.5
          });
        }
      });
      for (var i = 0; i < cleared.length; i++) { grid.splice(cleared[i], 1); grid.unshift(new Array(COLS).fill(null)); }
    }

    // scoring
    var pts = 0, label = "", difficult = false;
    var lvl = level;
    if (tspin === 2) {
      pts = [400, 800, 1200, 1600][n];
      label = t("tspin") + (n ? " " + [t("single"), t("double"), t("triple")][n - 1] : "");
      difficult = n > 0;
    } else if (tspin === 1) {
      pts = [100, 200, 400][Math.min(n, 2)];
      label = n ? t("tspin") + " " + t("single") : "";
      difficult = n > 0;
    } else if (n) {
      pts = [0, 100, 300, 500, 800][n];
      label = [null, t("single"), t("double"), t("triple"), t("quad")][n];
      difficult = n === 4;
    }
    pts *= lvl;
    if (n) {
      if (difficult && b2b) { pts = Math.floor(pts * 1.5); label = t("b2b") + " " + label; }
      b2b = difficult ? true : false;
      combo++;
      if (combo > 0) pts += 50 * combo * lvl;
      maxCombo = Math.max(maxCombo, combo);
      // perfect clear
      if (grid.every(function (row) { return row.every(function (c) { return !c; }); })) pts += 2000 * lvl;
    } else {
      combo = -1;
    }
    score += pts;

    if (label) popups.push({ text: label, sub: pts ? "+" + pts : "", life: 1.3, max: 1.3, big: n === 4 || tspin === 2 });
    if (combo > 0) popups.push({ text: t("combo") + " ×" + (combo + 1), sub: "", life: 1.0, max: 1.0, big: false, low: true });

    if (n === 4 || (tspin === 2 && n)) { sfx.quad(); shake = 9; fx("bloom"); }
    else if (n) sfx.clear(n);
    else sfx.lock();

    if (n) {
      var prevLevel = level;
      lines += n;
      level = Math.min(MAX_LEVEL, 1 + Math.floor(lines / 10));
      if (level > prevLevel) {
        sfx.level();
        popups.push({ text: t("levelUp", { v: level }), sub: "", life: 1.5, max: 1.5, big: true, top: true });
      }
    }

    holdUsed = false;
    if (!spawn(nextType())) return gameOver();
    updateHud();
    drawSide();
  }

  function fx(kind) {
    try {
      if (window.DRReflexFX && window.DRReflexFX[kind] && shellEl) {
        var wrap = shellEl.querySelector(".tb-canvas-wrap");
        if (wrap) window.DRReflexFX[kind](wrap, 18);
      }
    } catch (_) {}
  }

  /* ---------- Game flow ---------- */
  function start() {
    audio();
    grid = emptyGrid();
    bag = []; queue = [];
    holdType = null; holdUsed = false;
    score = 0; lines = 0; level = 1; combo = -1; b2b = false; maxCombo = 0;
    flashes = []; popups = []; particles = []; shake = 0;
    keys.left = keys.right = keys.down = false; dasDir = 0;
    spawn(nextType());
    state = "running";
    showOverlay("none");
    updateHud(); drawSide();
    lastTime = performance.now();
    if (shellEl && shellEl.focus) { try { shellEl.focus({ preventScroll: true }); } catch (_) { shellEl.focus(); } }
  }

  function togglePause() {
    if (state === "running") { state = "paused"; showOverlay("paused"); }
    else if (state === "paused") { state = "running"; lastTime = performance.now(); showOverlay("none"); }
    updateHud();
  }

  function gameOver() {
    state = "over";
    sfx.over();
    var isBest = score > best;
    if (isBest) { best = score; try { localStorage.setItem("dr_blocks_best", String(best)); } catch (_) {} }
    updateHud();
    showOverlay("over", isBest);
    try { if (window.gtag) window.gtag("event", "game_over", { game: "falling_blocks", score: score, lines: lines }); } catch (_) {}
  }

  /* ---------- Loop ---------- */
  function loop(now) {
    rafId = requestAnimationFrame(loop);
    var dt = Math.min(50, now - (lastTime || now));
    lastTime = now;
    if (state === "running") step(dt);
    stepFx(dt / 1000);
    render();
  }

  function step(dt) {
    // horizontal DAS/ARR
    var dir = keys.left && !keys.right ? -1 : (keys.right && !keys.left ? 1 : (keys.right && keys.left ? dasDir : 0));
    if (dir !== 0) {
      if (dir !== dasDir) { dasDir = dir; dasTimer = 0; arrTimer = 0; if (tryMove(dir, 0)) sfx.move(); }
      else {
        dasTimer += dt;
        if (dasTimer >= DAS) {
          arrTimer += dt;
          while (arrTimer >= ARR) { arrTimer -= ARR; if (!tryMove(dir, 0)) { arrTimer = 0; break; } }
        }
      }
    } else { dasDir = 0; }

    if (!cur || state !== "running") return;

    // gravity / soft drop
    var g = gravityMs();
    if (keys.down) {
      softTimer += dt;
      var sMs = Math.min(SOFT_MS, g);
      while (softTimer >= sMs) {
        softTimer -= sMs;
        if (tryMove(0, 1)) score += 1; else { softTimer = 0; break; }
      }
      dropAcc = 0;
    } else {
      softTimer = 0;
      dropAcc += dt;
      while (dropAcc >= g) { dropAcc -= g; if (!tryMove(0, 1)) { dropAcc = 0; break; } }
    }

    // lock delay
    onGround = collides(cur.type, cur.rot, cur.x, cur.y + 1);
    if (onGround) {
      lockTimer += dt;
      if (lockTimer >= LOCK_DELAY || lockResets >= MAX_LOCK_RESETS && lockTimer >= 60) lockPiece();
    } else {
      lockTimer = 0;
    }
    updateHud(true);
  }

  function stepFx(dt) {
    var i;
    for (i = flashes.length - 1; i >= 0; i--) { flashes[i].life -= dt; if (flashes[i].life <= 0) flashes.splice(i, 1); }
    for (i = popups.length - 1; i >= 0; i--) { popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    for (i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 520 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    if (shake > 0) shake = Math.max(0, shake - dt * 30);
  }

  /* ---------- Rendering ---------- */
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
    else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
    return "rgb(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + ")";
  }

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function sprite(color, size) {
    var key = color + "|" + size;
    if (spriteCache[key]) return spriteCache[key];
    var cv = document.createElement("canvas");
    cv.width = cv.height = size;
    var c = cv.getContext("2d");
    var pad = Math.max(1, size * 0.04), r = size * 0.16;
    var g = c.createLinearGradient(0, 0, size, size);
    g.addColorStop(0, shade(color, 0.35)); g.addColorStop(0.5, color); g.addColorStop(1, shade(color, -0.45));
    rr(c, pad, pad, size - pad * 2, size - pad * 2, r); c.fillStyle = g; c.fill();
    // bevel facet
    var inset = size * 0.2;
    var g2 = c.createLinearGradient(0, inset, 0, size - inset);
    g2.addColorStop(0, shade(color, 0.5)); g2.addColorStop(1, shade(color, -0.15));
    rr(c, inset, inset, size - inset * 2, size - inset * 2, r * 0.6); c.fillStyle = g2; c.globalAlpha = 0.55; c.fill();
    c.globalAlpha = 1;
    // shine
    c.beginPath(); c.ellipse(size * 0.34, size * 0.28, size * 0.2, size * 0.08, -0.6, 0, Math.PI * 2);
    c.fillStyle = "rgba(255,255,255,0.55)"; c.fill();
    // gold rim
    rr(c, pad + 0.5, pad + 0.5, size - pad * 2 - 1, size - pad * 2 - 1, r);
    c.strokeStyle = "rgba(255,224,130,0.55)"; c.lineWidth = Math.max(1, size * 0.04); c.stroke();
    spriteCache[key] = cv;
    return cv;
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var wrap = canvas.parentElement;
    var w = wrap.clientWidth || 300;
    cell = Math.max(10, Math.floor(w / COLS));
    canvas.width = Math.round(cell * COLS * dpr);
    canvas.height = Math.round(cell * ROWS * dpr);
    spriteCache = {};
    [holdCanvas, nextCanvas].forEach(function (cv) {
      if (!cv) return;
      var cw = cv.clientWidth || 100, ch = cv.clientHeight || 80;
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    });
    drawSide();
  }

  function render() {
    if (!ctx) return;
    var W = cell * COLS, H = cell * ROWS;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (shake > 0) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake * 0.6);

    // felt background
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0d3322"); bg.addColorStop(1, "#06190f");
    ctx.fillStyle = bg; ctx.fillRect(-10, -10, W + 20, H + 20);
    ctx.strokeStyle = "rgba(212,175,55,0.08)"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (var gx = 1; gx < COLS; gx++) { ctx.moveTo(gx * cell + 0.5, 0); ctx.lineTo(gx * cell + 0.5, H); }
    for (var gy = 1; gy < ROWS; gy++) { ctx.moveTo(0, gy * cell + 0.5); ctx.lineTo(W, gy * cell + 0.5); }
    ctx.stroke();

    var size = Math.round(cell * dpr);
    // locked blocks
    if (grid) {
      for (var y = HIDDEN; y < TOTAL; y++) for (var x = 0; x < COLS; x++) {
        var v = grid[y][x];
        if (v) ctx.drawImage(sprite(DEFS[v].c, size), x * cell, (y - HIDDEN) * cell, cell, cell);
      }
    }

    if (cur && (state === "running" || state === "paused")) {
      var m = shapeOf(cur), col = DEFS[cur.type].c;
      // ghost
      var gyy = ghostY();
      ctx.save();
      for (var yy = 0; yy < m.length; yy++) for (var xx = 0; xx < m.length; xx++) {
        if (!m[yy][xx]) continue;
        var py = gyy + yy - HIDDEN; if (py < 0) continue;
        rr(ctx, (cur.x + xx) * cell + 2.5, py * cell + 2.5, cell - 5, cell - 5, cell * 0.16);
        ctx.fillStyle = "rgba(255,255,255,0.05)"; ctx.fill();
        ctx.strokeStyle = col; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.restore();
      // active
      var lockFade = onGround ? 1 - Math.min(1, lockTimer / LOCK_DELAY) * 0.35 : 1;
      ctx.globalAlpha = lockFade;
      for (yy = 0; yy < m.length; yy++) for (xx = 0; xx < m.length; xx++) {
        if (!m[yy][xx]) continue;
        var ay = cur.y + yy - HIDDEN; if (ay < 0) continue;
        ctx.drawImage(sprite(col, size), (cur.x + xx) * cell, ay * cell, cell, cell);
      }
      ctx.globalAlpha = 1;
    }

    // flashes
    flashes.forEach(function (f) {
      var a = f.life / f.max;
      var g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, "rgba(255,224,130,0)"); g.addColorStop(0.5, "rgba(255,248,220," + (0.9 * a) + ")"); g.addColorStop(1, "rgba(255,224,130,0)");
      ctx.fillStyle = g;
      var grow = (1 - a) * cell * 0.6;
      ctx.fillRect(0, f.row * cell - grow / 2, W, cell + grow);
    });

    // particles
    particles.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    });
    ctx.globalAlpha = 1;

    // popups
    popups.forEach(function (p, idx) {
      var a = Math.min(1, p.life / p.max * 2);
      var rise = (1 - p.life / p.max) * cell * 1.4;
      var baseY = p.top ? H * 0.22 : (p.low ? H * 0.52 : H * 0.4);
      ctx.globalAlpha = a;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      var fs = Math.round(cell * (p.big ? 0.95 : 0.66));
      ctx.font = "800 " + fs + "px Outfit, 'Noto Sans JP', sans-serif";
      ctx.lineWidth = Math.max(3, fs * 0.16); ctx.strokeStyle = "rgba(20,10,4,0.85)";
      ctx.strokeText(p.text, W / 2, baseY - rise, W - 10);
      ctx.fillStyle = p.big ? "#FFE082" : "#FFF8E7";
      ctx.fillText(p.text, W / 2, baseY - rise, W - 10);
      if (p.sub) {
        ctx.font = "700 " + Math.round(fs * 0.7) + "px Outfit, sans-serif";
        ctx.strokeText(p.sub, W / 2, baseY - rise + fs * 0.95);
        ctx.fillStyle = "#34D399"; ctx.fillText(p.sub, W / 2, baseY - rise + fs * 0.95);
      }
    });
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function drawMini(c, cv, type, cx, cy, unit, dim) {
    var m = SHAPES[type][0];
    var minX = 9, maxX = -1, minY = 9, maxY = -1;
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) if (m[y][x]) {
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    var w = (maxX - minX + 1) * unit, h = (maxY - minY + 1) * unit;
    var ox = cx - w / 2, oy = cy - h / 2;
    var spr = sprite(DEFS[type].c, Math.round(unit * dpr));
    c.globalAlpha = dim ? 0.35 : 1;
    for (y = minY; y <= maxY; y++) for (x = minX; x <= maxX; x++) if (m[y][x]) {
      c.drawImage(spr, ox + (x - minX) * unit, oy + (y - minY) * unit, unit, unit);
    }
    c.globalAlpha = 1;
  }

  function drawSide() {
    if (holdCtx && holdCanvas) {
      var hw = holdCanvas.width / dpr, hh = holdCanvas.height / dpr;
      holdCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      holdCtx.clearRect(0, 0, hw, hh);
      if (holdType) drawMini(holdCtx, holdCanvas, holdType, hw / 2, hh / 2, Math.min(hw / 5, hh / 3), holdUsed);
    }
    if (nextCtx && nextCanvas) {
      var nw = nextCanvas.width / dpr, nh = nextCanvas.height / dpr;
      nextCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nextCtx.clearRect(0, 0, nw, nh);
      if (queue && queue.length) {
        var horiz = nw > nh * 1.6;
        var count = 3;
        for (var i = 0; i < count && i < queue.length; i++) {
          if (horiz) {
            var slot = nw / count;
            var u1 = Math.min(slot / 5, nh / 3) * (i === 0 ? 1 : 0.8);
            drawMini(nextCtx, nextCanvas, queue[i], slot * i + slot / 2, nh / 2, u1, false);
          } else {
            var slotH = nh / count;
            var u2 = Math.min(nw / 5, slotH / 3) * (i === 0 ? 1 : 0.8);
            drawMini(nextCtx, nextCanvas, queue[i], nw / 2, slotH * i + slotH / 2, u2, false);
          }
        }
      }
    }
  }

  var hudCache = {};
  function setText(el, v) { if (el && hudCache[el.id] !== v) { hudCache[el.id] = v; el.textContent = v; } }
  function updateHud() {
    setText(scoreEl, String(score || 0));
    setText(linesEl, String(lines || 0));
    setText(levelEl, String(level || 1));
    setText(bestEl, String(Math.max(best, score || 0)));
    if (pauseBtnEl) {
      var lbl = state === "paused" ? t("resumeShort") : t("pauseBtn");
      if (hudCache.pause !== lbl) {
        hudCache.pause = lbl;
        if (window.DRIcons) window.DRIcons.set(pauseBtnEl, state === "paused" ? "play" : "pause", lbl);
        else pauseBtnEl.textContent = lbl;
      }
    }
  }

  function btn(icon, label, action) {
    var inner = window.DRIcons ? window.DRIcons.html(icon, label) : label;
    return '<button type="button" class="btn-gold" onclick="tbGame.' + action + '()">' + inner + "</button>";
  }

  function showOverlay(kind, isBest) {
    if (!overlayEl) return;
    if (kind === "none") { overlayEl.hidden = true; overlayEl.innerHTML = ""; return; }
    overlayEl.hidden = false;
    if (kind === "idle") {
      overlayEl.innerHTML =
        '<div class="tb-ov-title font-cinzel">' + t("startTitle") + "</div>" +
        '<p class="tb-ov-sub">' + t("startSub") + "</p>" +
        '<div class="tb-ov-legend">' +
          '<span class="tb-legend-pill">' + t("legMove") + "</span>" +
          '<span class="tb-legend-pill">' + t("legRot") + "</span>" +
          '<span class="tb-legend-pill">' + t("legDrop") + "</span>" +
          '<span class="tb-legend-pill">' + t("legHold") + "</span>" +
        "</div>" +
        '<p class="tb-ov-hint">' + t("legTouch") + "</p>" +
        btn("play", t("startBtn"), "start");
      return;
    }
    if (kind === "paused") {
      overlayEl.innerHTML =
        '<div class="tb-ov-title font-cinzel">' + t("pauseTitle") + "</div>" +
        '<p class="tb-ov-sub">' + t("pauseSub") + "</p>" + btn("play", t("resumeBtn"), "togglePause");
      return;
    }
    if (kind === "over") {
      overlayEl.innerHTML =
        '<div class="tb-ov-title font-cinzel">' + t("overTitle") + "</div>" +
        '<div class="tb-ov-score">' + score + "</div>" +
        (isBest ? '<div class="tb-rank-pill dr-fx-stamp">' + t("newBest") + "</div>" : "") +
        '<p class="tb-ov-sub">' + t("overSub", { s: score, l: lines, v: level }) + "</p>" +
        btn("restart", t("againBtn"), "start");
      if (window.DRChallenge) {
        window.DRChallenge.mount(overlayEl, {
          gameId: "falling-blocks", rawScore: score, displayScore: String(score), unit: "pts", direction: "higher",
          rank: isBest ? t("newBest") : "",
          stats: [{ label: "Lines", value: String(lines) }, { label: "Level", value: String(level) }]
        });
      }
    }
  }

  /* ---------- Input ---------- */
  function act(a) {
    if (state !== "running") return;
    switch (a) {
      case "left": if (tryMove(-1, 0)) sfx.move(); break;
      case "right": if (tryMove(1, 0)) sfx.move(); break;
      case "rot": tryRotate(1); break;
      case "rotccw": tryRotate(-1); break;
      case "soft": if (tryMove(0, 1)) { score += 1; dropAcc = 0; } break;
      case "hard": hardDrop(); break;
      case "hold": holdPiece(); break;
    }
    updateHud();
  }

  function isTypingTarget(e) {
    var el = e.target;
    return el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
  }

  function onKeyDown(e) {
    if (isTypingTarget(e)) return;
    var k = e.key;
    var active = state === "running";
    var gameKeys = ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " ", "Spacebar"];
    if (active && gameKeys.indexOf(k) > -1) e.preventDefault();
    if ((k === "p" || k === "P" || k === "Escape") && (state === "running" || state === "paused")) {
      if (k === "Escape" && document.body.classList.contains("dr-fs-active") && state !== "running") return;
      togglePause(); return;
    }
    if ((k === "Enter") && (state === "idle" || state === "over")) {
      if (shellEl && (document.activeElement === shellEl || shellEl.contains(document.activeElement))) { e.preventDefault(); start(); }
      return;
    }
    if (!active) return;
    if (e.repeat && (k === "ArrowUp" || k === " " || k === "x" || k === "X" || k === "z" || k === "Z" || k === "c" || k === "C" || k === "Shift")) return;
    switch (k) {
      case "ArrowLeft": case "a": case "A": keys.left = true; if (e.repeat) return; break;
      case "ArrowRight": case "d": case "D": keys.right = true; if (e.repeat) return; break;
      case "ArrowDown": case "s": case "S": keys.down = true; break;
      case "ArrowUp": case "x": case "X": case "w": case "W": tryRotate(1); break;
      case "z": case "Z": case "Control": tryRotate(-1); break;
      case " ": case "Spacebar": hardDrop(); break;
      case "c": case "C": case "Shift": holdPiece(); break;
    }
  }
  function onKeyUp(e) {
    switch (e.key) {
      case "ArrowLeft": case "a": case "A": keys.left = false; break;
      case "ArrowRight": case "d": case "D": keys.right = false; break;
      case "ArrowDown": case "s": case "S": keys.down = false; break;
    }
  }

  function bindTouch() {
    var wrap = canvas.parentElement;
    var tp = null;
    wrap.addEventListener("pointerdown", function (e) {
      if (state !== "running" || e.target !== canvas) return;
      e.preventDefault();
      tp = { id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, t0: performance.now(), moved: false, dropped: 0 };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!tp || e.pointerId !== tp.id || state !== "running") return;
      var rect = canvas.getBoundingClientRect();
      var cpx = rect.width / COLS;
      var dx = e.clientX - tp.lx, dy = e.clientY - tp.ly;
      while (Math.abs(dx) >= cpx * 0.85) {
        var s = dx > 0 ? 1 : -1;
        if (tryMove(s, 0)) sfx.move();
        tp.lx += s * cpx * 0.85; dx = e.clientX - tp.lx; tp.moved = true;
      }
      if (Math.abs(e.clientX - tp.x0) < cpx) {
        while (dy >= cpx) {
          if (tryMove(0, 1)) score += 1;
          tp.ly += cpx; dy = e.clientY - tp.ly; tp.moved = true; tp.dropped++;
        }
      } else { tp.ly = e.clientY; }
      if (Math.abs(e.clientX - tp.x0) > 8 || Math.abs(e.clientY - tp.y0) > 8) tp.moved = true;
    });
    function end(e) {
      if (!tp || e.pointerId !== tp.id) return;
      var dt = performance.now() - tp.t0;
      var tdx = e.clientX - tp.x0, tdy = e.clientY - tp.y0;
      if (state === "running") {
        if (!tp.moved && dt < 300) {
          var rect = canvas.getBoundingClientRect();
          tryRotate(e.clientX < rect.left + rect.width * 0.3 ? -1 : 1);
        } else if (tdy > 60 && dt < 260 && Math.abs(tdy) > Math.abs(tdx) * 1.6) {
          hardDrop();
        } else if (tdy < -60 && dt < 320 && Math.abs(tdy) > Math.abs(tdx) * 1.6) {
          holdPiece();
        }
      }
      tp = null;
      updateHud();
    }
    wrap.addEventListener("pointerup", end);
    wrap.addEventListener("pointercancel", function () { tp = null; });
  }

  function bindPad() {
    if (!shellEl) return;
    var btns = shellEl.querySelectorAll(".tb-pad-btn[data-act]");
    Array.prototype.forEach.call(btns, function (b) {
      var a = b.getAttribute("data-act");
      var repeatable = a === "left" || a === "right" || a === "soft";
      var timer = null, iv = null;
      function stop() { clearTimeout(timer); clearInterval(iv); timer = iv = null; b.classList.remove("is-pressed"); }
      b.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        audio();
        b.classList.add("is-pressed");
        act(a);
        if (repeatable) {
          timer = setTimeout(function () { iv = setInterval(function () { act(a); }, a === "soft" ? 40 : ARR + 10); }, DAS);
        }
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, stop); });
      b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    });
  }

  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem("dr_blocks_sound", soundOn ? "1" : "0"); } catch (_) {}
    syncSoundBtn();
    if (soundOn) sfx.rotate();
  }
  function syncSoundBtn() {
    if (!soundBtnEl) return;
    if (window.DRIcons && window.DRIcons.setSound) window.DRIcons.setSound(soundBtnEl, soundOn);
    else soundBtnEl.setAttribute("aria-pressed", soundOn ? "true" : "false");
  }

  /* ---------- Init ---------- */
  function init() {
    shellEl = document.getElementById("tbApp");
    canvas = document.getElementById("tbCanvas");
    if (!shellEl || !canvas) return;
    ctx = canvas.getContext("2d");
    holdCanvas = document.getElementById("tbHold");
    nextCanvas = document.getElementById("tbNext");
    holdCtx = holdCanvas ? holdCanvas.getContext("2d") : null;
    nextCtx = nextCanvas ? nextCanvas.getContext("2d") : null;
    overlayEl = document.getElementById("tbOverlay");
    scoreEl = document.getElementById("tbScore");
    linesEl = document.getElementById("tbLines");
    levelEl = document.getElementById("tbLevel");
    bestEl = document.getElementById("tbBest");
    pauseBtnEl = document.getElementById("tbPauseBtn");
    soundBtnEl = document.getElementById("tbSoundBtn");
    try { best = parseInt(localStorage.getItem("dr_blocks_best") || "0", 10) || 0; } catch (_) { best = 0; }
    try { soundOn = localStorage.getItem("dr_blocks_sound") !== "0"; } catch (_) {}
    score = 0; lines = 0; level = 1;
    grid = emptyGrid(); queue = []; bag = [];

    resize();
    if (window.ResizeObserver) new ResizeObserver(function () { resize(); }).observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    document.addEventListener("visibilitychange", function () { if (document.hidden && state === "running") togglePause(); });
    window.addEventListener("blur", function () { keys.left = keys.right = keys.down = false; });
    bindTouch();
    bindPad();
    syncSoundBtn();
    updateHud();
    showOverlay("idle");
    rafId = requestAnimationFrame(loop);
  }

  window.tbGame = { start: start, togglePause: togglePause, toggleSound: toggleSound, act: act };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
