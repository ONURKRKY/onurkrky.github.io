/* Darkrock Studio — Royal Falling Blocks v2 (Juicy 3D Gemstone Engine: SRS, 7-bag, hold, ghost, T-spin, B2B, combo, clear choreography & spring physics) */
(function () {
  "use strict";

  var COLS = 10;
  var ROWS = 20;
  var HIDDEN = 2;
  var TOTAL = ROWS + HIDDEN;
  var LOCK_DELAY = 500;
  var MAX_LOCK_RESETS = 15;
  var DAS = 155;
  var ARR = 42;
  var SOFT_MS = 30;
  var MAX_LEVEL = 20;
  var CLEAR_DUR = 0.28; // seconds for line clear burst choreography

  var LANG = (document.documentElement.lang || "tr").toLowerCase().slice(0, 2);

  var I18N = {
    tr: {
      startTitle: "Kraliyet Blokları",
      startSub: "Düşen değerli taş blokları döndür, yerleştir ve satırları tamamla. 4 satırı aynı anda silerek dev puan kazan!",
      startBtn: "Oyunu Başlat", pauseTitle: "Oyun Duraklatıldı", pauseSub: "Hazır olduğunda kaldığın yerden devam et.",
      resumeBtn: "Devam Et", overTitle: "Oyun Bitti!", newBest: "🏆 Yeni Rekor!",
      overSub: "Skor: {s} • Satır: {l} • Seviye: {v}", againBtn: "Tekrar Oyna", pauseBtn: "Duraklat", resumeShort: "Devam",
      single: "TEK", double: "ÇİFT", triple: "ÜÇLÜ", quad: "DÖRTLÜ!", tspin: "T-DÖNÜŞ", combo: "KOMBO", b2b: "ARKA ARKAYA", levelUp: "SEVİYE {v}", perfect: "TAM TEMİZLİK!",
      legMove: "← → Hareket", legRot: "↑ / X Döndür", legDrop: "Boşluk: Hızlı Bırak", legHold: "C: Sakla",
      legTouch: "📱 Dokun: Döndür • Kaydır: Hareket • Aşağı fırlat: Bırak"
    },
    en: {
      startTitle: "Royal Falling Blocks",
      startSub: "Rotate and place falling gemstone blocks to complete lines. Clear 4 lines at once for a massive bonus!",
      startBtn: "Start Game", pauseTitle: "Game Paused", pauseSub: "Pick up right where you left off.",
      resumeBtn: "Resume", overTitle: "Game Over!", newBest: "🏆 New High Score!",
      overSub: "Score: {s} • Lines: {l} • Level: {v}", againBtn: "Play Again", pauseBtn: "Pause", resumeShort: "Resume",
      single: "SINGLE", double: "DOUBLE", triple: "TRIPLE", quad: "QUAD!", tspin: "T-SPIN", combo: "COMBO", b2b: "BACK-TO-BACK", levelUp: "LEVEL {v}", perfect: "ALL CLEAR!",
      legMove: "← → Move", legRot: "↑ / X Rotate", legDrop: "Space: Hard drop", legHold: "C: Hold",
      legTouch: "📱 Tap: Rotate • Drag: Move • Flick down: Drop"
    },
    es: {
      startTitle: "Bloques Reales",
      startSub: "Gira y coloca los bloques de gemas que caen para completar líneas. ¡Borra 4 líneas a la vez para un bonus enorme!",
      startBtn: "Iniciar Juego", pauseTitle: "Juego en Pausa", pauseSub: "Continúa desde donde lo dejaste.",
      resumeBtn: "Continuar", overTitle: "¡Fin de la Partida!", newBest: "🏆 ¡Nuevo Récord!",
      overSub: "Puntos: {s} • Líneas: {l} • Nivel: {v}", againBtn: "Jugar de Nuevo", pauseBtn: "Pausa", resumeShort: "Seguir",
      single: "SIMPLE", double: "DOBLE", triple: "TRIPLE", quad: "¡CUÁDRUPLE!", tspin: "GIRO T", combo: "COMBO", b2b: "CONSECUTIVO", levelUp: "NIVEL {v}", perfect: "¡LIMPIEZA TOTAL!",
      legMove: "← → Mover", legRot: "↑ / X Girar", legDrop: "Espacio: Caída rápida", legHold: "C: Guardar",
      legTouch: "📱 Toca: Girar • Arrastra: Mover • Desliza abajo: Soltar"
    },
    de: {
      startTitle: "Königliche Blöcke",
      startSub: "Drehe und platziere fallende Edelstein-Blöcke, um Reihen zu füllen. Räume 4 Reihen auf einmal für einen riesigen Bonus!",
      startBtn: "Spiel starten", pauseTitle: "Spiel pausiert", pauseSub: "Mach genau dort weiter, wo du aufgehört hast.",
      resumeBtn: "Fortsetzen", overTitle: "Spiel vorbei!", newBest: "🏆 Neuer Rekord!",
      overSub: "Punkte: {s} • Reihen: {l} • Stufe: {v}", againBtn: "Nochmal spielen", pauseBtn: "Pause", resumeShort: "Weiter",
      single: "EINZEL", double: "DOPPEL", triple: "TRIPEL", quad: "VIERER!", tspin: "T-DREHUNG", combo: "KOMBO", b2b: "SERIE", levelUp: "STUFE {v}", perfect: "ALLES FREI!",
      legMove: "← → Bewegen", legRot: "↑ / X Drehen", legDrop: "Leertaste: Fallen lassen", legHold: "C: Halten",
      legTouch: "📱 Tippen: Drehen • Ziehen: Bewegen • Nach unten wischen: Fallen"
    },
    pt: {
      startTitle: "Blocos Reais",
      startSub: "Gire e encaixe os blocos de joias que caem para completar linhas. Limpe 4 linhas de uma vez para um bônus enorme!",
      startBtn: "Iniciar Jogo", pauseTitle: "Jogo Pausado", pauseSub: "Continue exatamente de onde parou.",
      resumeBtn: "Continuar", overTitle: "Fim de Jogo!", newBest: "🏆 Novo Recorde!",
      overSub: "Pontos: {s} • Linhas: {l} • Nível: {v}", againBtn: "Jogar Novamente", pauseBtn: "Pausar", resumeShort: "Retomar",
      single: "SIMPLES", double: "DUPLA", triple: "TRIPLA", quad: "QUÁDRUPLA!", tspin: "GIRO T", combo: "COMBO", b2b: "SEQUÊNCIA", levelUp: "NÍVEL {v}", perfect: "TABULEIRO LIMPO!",
      legMove: "← → Mover", legRot: "↑ / X Girar", legDrop: "Espaço: Queda rápida", legHold: "C: Guardar",
      legTouch: "📱 Toque: Girar • Arraste: Mover • Deslize para baixo: Soltar"
    },
    ar: {
      startTitle: "الكتل الملكية",
      startSub: "دوّر الكتل الجوهرية المتساقطة ورتّبها لإكمال الصفوف. امسح 4 صفوف دفعة واحدة لمكافأة ضخمة!",
      startBtn: "ابدأ اللعب", pauseTitle: "اللعبة متوقفة", pauseSub: "تابع من نفس النقطة وقتما تكون مستعداً.",
      resumeBtn: "متابعة", overTitle: "انتهت اللعبة!", newBest: "🏆 رقم قياسي جديد!",
      overSub: "النقاط: {s} • الصفوف: {l} • المستوى: {v}", againBtn: "العب مجدداً", pauseBtn: "إيقاف", resumeShort: "استئناف",
      single: "صف واحد", double: "صفّان", triple: "ثلاثة صفوف", quad: "رباعية!", tspin: "دوران T", combo: "تتابع", b2b: "متتالية", levelUp: "المستوى {v}", perfect: "مسح كامل!",
      legMove: "← → تحريك", legRot: "↑ / X تدوير", legDrop: "المسافة: إسقاط سريع", legHold: "C: احتفاظ",
      legTouch: "📱 انقر: تدوير • اسحب: تحريك • اسحب لأسفل بسرعة: إسقاط"
    },
    fr: {
      startTitle: "Blocs Royaux",
      startSub: "Faites pivoter et placez les blocs de gemmes qui tombent pour compléter des lignes. Effacez 4 lignes d'un coup pour un bonus énorme !",
      startBtn: "Jouer", pauseTitle: "Jeu en Pause", pauseSub: "Reprenez exactement où vous vous êtes arrêté.",
      resumeBtn: "Reprendre", overTitle: "Partie Terminée !", newBest: "🏆 Nouveau Record !",
      overSub: "Score : {s} • Lignes : {l} • Niveau : {v}", againBtn: "Rejouer", pauseBtn: "Pause", resumeShort: "Reprendre",
      single: "SIMPLE", double: "DOUBLE", triple: "TRIPLE", quad: "QUADRUPLE !", tspin: "ROTATION T", combo: "COMBO", b2b: "ENCHAÎNEMENT", levelUp: "NIVEAU {v}", perfect: "TABLEAU VIDE !",
      legMove: "← → Déplacer", legRot: "↑ / X Pivoter", legDrop: "Espace : Chute rapide", legHold: "C : Réserve",
      legTouch: "📱 Touchez : Pivoter • Glissez : Déplacer • Vers le bas : Lâcher"
    },
    ja: {
      startTitle: "ロイヤル落ち物ブロック",
      startSub: "落ちてくる宝石ブロックを回転・配置してラインを揃えよう。4ライン同時消しで大量ボーナス！",
      startBtn: "ゲーム開始", pauseTitle: "一時停止中", pauseSub: "準備ができたら続きから再開できます。",
      resumeBtn: "再開", overTitle: "ゲームオーバー！", newBest: "🏆 新記録達成！",
      overSub: "スコア: {s} • ライン: {l} • レベル: {v}", againBtn: "もう一度遊ぶ", pauseBtn: "一時停止", resumeShort: "再開",
      single: "シングル", double: "ダブル", triple: "トリプル", quad: "4ライン消し！", tspin: "Tスピン", combo: "コンボ", b2b: "連続ボーナス", levelUp: "レベル {v}", perfect: "全消し！",
      legMove: "← → 移動", legRot: "↑ / X 回転", legDrop: "スペース: 即落下", legHold: "C: ホールド",
      legTouch: "📱 タップ: 回転 • ドラッグ: 移動 • 下フリック: 落下"
    },
    ru: {
      startTitle: "Королевские Блоки",
      startSub: "Вращайте и укладывайте падающие блоки-самоцветы, чтобы заполнять линии. Уберите 4 линии сразу ради огромного бонуса!",
      startBtn: "Начать игру", pauseTitle: "Пауза", pauseSub: "Продолжите с того же места, когда будете готовы.",
      resumeBtn: "Продолжить", overTitle: "Игра окончена!", newBest: "🏆 Новый рекорд!",
      overSub: "Счёт: {s} • Линии: {l} • Уровень: {v}", againBtn: "Играть снова", pauseBtn: "Пауза", resumeShort: "Далее",
      single: "ОДНА", double: "ДВЕ", triple: "ТРИ", quad: "ЧЕТЫРЕ!", tspin: "Т-ВРАЩЕНИЕ", combo: "КОМБО", b2b: "СЕРИЯ", levelUp: "УРОВЕНЬ {v}", perfect: "ПОЛНАЯ ОЧИСТКА!",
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

  /* ---------- Vibrant Glossy 3D Gemstone Palette ---------- */
  var DEFS = {
    I: { c: "#00D8FF", light: "#8CF9FF", dark: "#007BA3", deep: "#004663", glow: "rgba(0, 216, 255, 0.55)", m: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]] },
    J: { c: "#3B82F6", light: "#9BC5FF", dark: "#1D4ED8", deep: "#102875", glow: "rgba(59, 130, 246, 0.55)", m: [[1, 0, 0], [1, 1, 1], [0, 0, 0]] },
    L: { c: "#FF8A00", light: "#FFD18C", dark: "#C2410C", deep: "#6B2204", glow: "rgba(255, 138, 0, 0.55)", m: [[0, 0, 1], [1, 1, 1], [0, 0, 0]] },
    O: { c: "#FFD600", light: "#FFF59D", dark: "#CA8A04", deep: "#714302", glow: "rgba(255, 214, 0, 0.55)", m: [[1, 1], [1, 1]] },
    S: { c: "#10E882", light: "#98FFD0", dark: "#047857", deep: "#024432", glow: "rgba(16, 232, 130, 0.55)", m: [[0, 1, 1], [1, 1, 0], [0, 0, 0]] },
    T: { c: "#C83BFF", light: "#F3B8FF", dark: "#7E22CE", deep: "#431073", glow: "rgba(200, 59, 255, 0.55)", m: [[0, 1, 0], [1, 1, 1], [0, 0, 0]] },
    Z: { c: "#FF2E63", light: "#FF9EB6", dark: "#BE123C", deep: "#680822", glow: "rgba(255, 46, 99, 0.55)", m: [[1, 1, 0], [0, 1, 1], [0, 0, 0]] }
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

  // SRS kick tables (x right, y up)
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

  /* ---------- Preloaded Emerald Felt Background Texture ---------- */
  var feltImg = new Image();
  var feltReady = false;
  feltImg.onload = function () { feltReady = true; };
  feltImg.src = "/assets/images/textures/emerald_felt_bg.webp";

  /* ---------- State ---------- */
  var grid, cur, holdType, holdUsed, queue, bag;
  var score, lines, level, best, combo, b2b, maxCombo;
  var state = "idle"; // idle | running | paused | over
  var dropAcc = 0, lockTimer = 0, lockResets = 0, onGround = false, lastWasRotate = false, lastKick = 0;
  var lastTime = 0, rafId = 0, animClock = 0;
  var keys = { left: false, right: false, down: false };
  var dasDir = 0, dasTimer = 0, arrTimer = 0, softTimer = 0;
  var soundOn = true;

  // Visual & Juice State
  var visX = 0, visY = 0, rotPop = 0;
  var recoilY = 0, recoilV = 0, shake = 0;
  var rowOffset = [], rowVel = [];
  var clearing = null; // { rows, t, dur, tspin, burstDone }
  var dropBeams = [], lockFlashes = [], shockwaves = [], popups = [], particles = [], glints = [];
  var glintTimer = 0.4;
  var ambientDust = [];
  (function initDust() {
    for (var i = 0; i < 22; i++) {
      ambientDust.push({
        x: Math.random(), y: Math.random(),
        vy: 0.015 + Math.random() * 0.025,
        vx: (Math.random() - 0.5) * 0.01,
        r: 1 + Math.random() * 1.8,
        ph: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.72
      });
    }
  })();

  /* ---------- DOM ---------- */
  var shellEl, canvas, ctx, holdCanvas, holdCtx, nextCanvas, nextCtx, overlayEl, boardFrameEl;
  var scoreEl, linesEl, levelEl, bestEl, pauseBtnEl, soundBtnEl;
  var cell = 28, dpr = 1;
  var spriteCache = {};

  /* ---------- Musical Web Audio ---------- */
  var actx = null;
  var COMBO_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];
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
    g.gain.exponentialRampToValueAtTime(vol || 0.11, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var sfx = {
    move: function () { tone(560, 0.038, "triangle", 0.032, 0, 620); },
    rotate: function () { tone(740, 0.065, "sine", 0.055, 0, 1020); },
    lock: function () { tone(190, 0.09, "triangle", 0.095, 0, 115); tone(380, 0.04, "sine", 0.03); },
    hard: function () { tone(260, 0.12, "sawtooth", 0.055, 0, 82); tone(125, 0.16, "triangle", 0.12, 0, 68); },
    hold: function () { tone(440, 0.07, "sine", 0.06, 0, 660); tone(660, 0.08, "triangle", 0.04, 0.04); },
    clear: function (n, cIdx) {
      var root = COMBO_SCALE[Math.min(COMBO_SCALE.length - 1, Math.max(0, cIdx || 0))];
      var mults = [1, 1.25, 1.5, 2];
      for (var i = 0; i < Math.min(4, n + 1); i++) tone(root * mults[i], 0.19, "triangle", 0.085, i * 0.045);
    },
    quad: function () {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach(function (f, i) {
        tone(f, 0.26, i % 2 ? "sine" : "triangle", 0.09, i * 0.048);
      });
    },
    level: function () { [783.99, 987.77, 1174.66, 1567.98].forEach(function (f, i) { tone(f, 0.2, "sine", 0.08, i * 0.07); }); },
    over: function () { [392, 329.63, 261.63, 196].forEach(function (f, i) { tone(f, 0.32, "triangle", 0.09, i * 0.13); }); }
  };

  /* ---------- Helpers ---------- */
  function emptyGrid() {
    var g = [];
    rowOffset = []; rowVel = [];
    for (var y = 0; y < TOTAL; y++) {
      g.push(new Array(COLS).fill(null));
      rowOffset.push(0);
      rowVel.push(0);
    }
    return g;
  }
  function refillBag() {
    var b = TYPES.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = b[i]; b[i] = b[j]; b[j] = tmp;
    }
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
    if (collides(p.type, p.rot, p.x, p.y)) { cur = p; visX = p.x; visY = p.y; return false; }
    if (!collides(p.type, p.rot, p.x, p.y + 1)) p.y += 1;
    cur = p;
    visX = p.x;
    visY = p.y - 0.35; // soft drop-in visual entry
    rotPop = 0;
    dropAcc = 0; lockTimer = 0; lockResets = 0; onGround = false; lastWasRotate = false;
    return true;
  }

  function resetLock() {
    if (onGround && lockResets < MAX_LOCK_RESETS) { lockTimer = 0; lockResets++; }
  }

  function tryMove(dx, dy) {
    if (!cur || clearing) return false;
    if (!collides(cur.type, cur.rot, cur.x + dx, cur.y + dy)) {
      cur.x += dx; cur.y += dy;
      if (dx !== 0) { resetLock(); lastWasRotate = false; }
      if (dy > 0) lastWasRotate = false;
      return true;
    }
    return false;
  }

  function spawnRotateSparks() {
    if (!cur) return;
    var m = shapeOf(cur), col = DEFS[cur.type].light;
    var cx = (cur.x + m.length / 2) * cell, cy = (cur.y + m.length / 2 - HIDDEN) * cell;
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
      particles.push({
        x: cx + Math.cos(a) * cell * 0.7, y: cy + Math.sin(a) * cell * 0.7,
        vx: Math.cos(a) * (40 + Math.random() * 50), vy: Math.sin(a) * (40 + Math.random() * 50),
        life: 0.24, max: 0.24, c: col, s: 2.2, shape: "diamond", rot: a, vr: 5
      });
    }
  }

  function tryRotate(dir) {
    if (!cur || clearing) return false;
    if (cur.type === "O") { rotPop = 1; sfx.rotate(); return false; }
    var from = cur.rot, to = (cur.rot + (dir > 0 ? 1 : 3)) % 4;
    var table = cur.type === "I" ? KICK_I : KICK_JLSTZ;
    var kicks = table[from + ">" + to];
    for (var i = 0; i < kicks.length; i++) {
      var kx = kicks[i][0], ky = -kicks[i][1];
      if (!collides(cur.type, to, cur.x + kx, cur.y + ky)) {
        cur.x += kx; cur.y += ky; cur.rot = to;
        lastWasRotate = true; lastKick = i;
        rotPop = 1;
        resetLock();
        sfx.rotate();
        spawnRotateSparks();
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
    if (!cur || clearing) return;
    var startY = cur.y;
    var gy = ghostY();
    var dist = gy - cur.y;
    var m = shapeOf(cur), def = DEFS[cur.type];
    if (dist > 0) {
      lastWasRotate = false;
      // Find horizontal bounds of occupied cells for the laser beam
      var minC = 9, maxC = -1, maxR = -1, minR = 9;
      for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) {
        if (m[y][x]) {
          if (x < minC) minC = x;
          if (x > maxC) maxC = x;
          if (y < minR) minR = y;
          if (y > maxR) maxR = y;
        }
      }
      dropBeams.push({
        x: (cur.x + minC) * cell,
        w: (maxC - minC + 1) * cell,
        y0: Math.max(0, (startY + minR - HIDDEN) * cell),
        y1: (gy + maxR + 1 - HIDDEN) * cell,
        c: def.c,
        light: def.light,
        life: 0.25,
        max: 0.25
      });
    }
    cur.y = gy;
    visX = cur.x;
    visY = cur.y;
    score += dist * 2;
    shake = Math.min(7, 2.5 + dist * 0.22);
    recoilV += Math.min(260, 140 + dist * 8); // physical board recoil bounce
    sfx.hard();

    // impact sparks spraying left/right from landing bottom edge
    for (var py = 0; py < m.length; py++) for (var px = 0; px < m.length; px++) {
      if (m[py][px] && (py === m.length - 1 || !m[py + 1][px])) {
        for (var k = 0; k < 3; k++) {
          particles.push({
            x: (cur.x + px + Math.random()) * cell,
            y: (cur.y + py + 1 - HIDDEN) * cell,
            vx: (Math.random() - 0.5) * 190,
            vy: -40 - Math.random() * 110,
            life: 0.42 + Math.random() * 0.16,
            max: 0.58,
            c: k === 0 ? "#FFF8DC" : def.light,
            s: 2.2 + Math.random() * 2.5,
            shape: "diamond",
            rot: Math.random() * 6,
            vr: (Math.random() - 0.5) * 12
          });
        }
      }
    }
    lockPiece(true);
  }

  function holdPiece() {
    if (!cur || holdUsed || clearing) return;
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
    var front = { 0: [0, 1], 1: [1, 3], 2: [2, 3], 3: [0, 2] }[cur.rot];
    var frontFilled = filled[front[0]] && filled[front[1]];
    return (frontFilled || lastKick === 4) ? 2 : 1;
  }

  function lockPiece(fromHard) {
    var m = shapeOf(cur);
    var tspin = isTSpin();
    var allHidden = true;
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) {
      if (!m[y][x]) continue;
      var gy = cur.y + y;
      if (gy >= 0) {
        grid[gy][cur.x + x] = cur.type;
        if (gy >= HIDDEN) {
          lockFlashes.push({ x: cur.x + x, y: gy - HIDDEN, life: 0.22, max: 0.22, c: DEFS[cur.type].light });
        }
      }
      if (gy >= HIDDEN) allHidden = false;
    }
    if (!fromHard) recoilV += 85;
    if (allHidden) { sfx.lock(); return gameOver(); }

    // Check completed rows
    var cleared = [];
    for (var r = 0; r < TOTAL; r++) {
      if (grid[r].every(Boolean)) cleared.push(r);
    }

    if (cleared.length > 0) {
      // Begin juicy 280ms line-clear choreography before splicing!
      cur = null;
      clearing = {
        rows: cleared,
        t: 0,
        dur: CLEAR_DUR,
        tspin: tspin,
        burstDone: false
      };
      var n = cleared.length;
      if (n === 4 || tspin === 2) {
        sfx.quad();
        shake = 10;
        var midRow = cleared[Math.floor(cleared.length / 2)] - HIDDEN;
        shockwaves.push({
          x: (COLS * cell) / 2,
          y: (midRow + 0.5) * cell,
          r: cell * 0.4,
          maxR: COLS * cell * 0.85,
          life: 0.42,
          max: 0.42,
          c: n === 4 ? "#FFE082" : "#E879F9"
        });
        fx("bloom");
      } else {
        sfx.clear(n, Math.max(0, combo + 1));
        shake = Math.max(shake, 3 + n * 1.5);
      }
      updateHud();
      return;
    }

    // No rows cleared: apply T-spin mini/full points if any, reset combo, spawn next
    if (tspin > 0) {
      var tPts = (tspin === 2 ? 400 : 100) * level;
      score += tPts;
      popups.push({ text: t("tspin"), sub: "+" + tPts, life: 1.2, max: 1.2, big: tspin === 2, color: "#F0ABFC" });
    }
    combo = -1;
    if (!fromHard) sfx.lock();
    holdUsed = false;
    if (!spawn(nextType())) return gameOver();
    updateHud();
    drawSide();
  }

  function triggerClearBurst(cl) {
    cl.burstDone = true;
    cl.rows.forEach(function (r) {
      for (var x = 0; x < COLS; x++) {
        var type = grid[r][x];
        if (!type) continue;
        var def = DEFS[type];
        for (var k = 0; k < 6; k++) {
          var isStar = k === 0;
          particles.push({
            x: (x + 0.15 + Math.random() * 0.7) * cell,
            y: (r - HIDDEN + 0.15 + Math.random() * 0.7) * cell,
            vx: (Math.random() - 0.5) * 320,
            vy: -80 - Math.random() * 220,
            life: 0.55 + Math.random() * 0.38,
            max: 0.93,
            c: isStar ? "#FFF8DC" : (k % 2 ? def.c : def.light),
            s: isStar ? 4.2 : (2.6 + Math.random() * 3.2),
            shape: isStar ? "star" : "diamond",
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 14
          });
        }
      }
    });
  }

  function finalizeClear() {
    var cl = clearing;
    clearing = null;
    if (!cl) return;

    var cleared = cl.rows;
    var n = cleared.length;
    var tspin = cl.tspin;

    // Calculate per-row cascade drop distance so surviving upper blocks visibly fall & bounce!
    var clearedSet = {};
    cleared.forEach(function (r) { clearedSet[r] = true; });
    var newGrid = [];
    var newOffsets = [];
    var newVels = [];
    var removedBelow = 0;
    for (var r = TOTAL - 1; r >= 0; r--) {
      if (clearedSet[r]) {
        removedBelow++;
      } else {
        newGrid.unshift(grid[r]);
        // Negative offset means visually still above its new resting row
        newOffsets.unshift(rowOffset[r] - removedBelow * cell);
        newVels.unshift(0);
      }
    }
    while (newGrid.length < TOTAL) {
      newGrid.unshift(new Array(COLS).fill(null));
      newOffsets.unshift(0);
      newVels.unshift(0);
    }
    grid = newGrid;
    rowOffset = newOffsets;
    rowVel = newVels;

    // Scoring
    var pts = 0, label = "", difficult = false, popColor = "#FFF8E7";
    var lvl = level;
    if (tspin === 2) {
      pts = [400, 800, 1200, 1600][n];
      label = t("tspin") + " " + [t("single"), t("double"), t("triple")][n - 1];
      difficult = true;
      popColor = "#F0ABFC";
    } else if (tspin === 1) {
      pts = [100, 200, 400][Math.min(n, 2)];
      label = t("tspin") + " " + t("single");
      difficult = true;
      popColor = "#F0ABFC";
    } else {
      pts = [0, 100, 300, 500, 800][n];
      label = [null, t("single"), t("double"), t("triple"), t("quad")][n];
      difficult = n === 4;
      popColor = n === 4 ? "#FFE082" : (n === 3 ? "#7CFFFF" : "#FFF8E7");
    }
    pts *= lvl;
    if (difficult && b2b) { pts = Math.floor(pts * 1.5); label = t("b2b") + " " + label; }
    b2b = difficult;
    combo++;
    if (combo > 0) pts += 50 * combo * lvl;
    maxCombo = Math.max(maxCombo, combo);

    var isPerfect = grid.every(function (row) { return row.every(function (c) { return !c; }); });
    if (isPerfect) {
      pts += 2000 * lvl;
      popups.push({ text: t("perfect"), sub: "+" + (2000 * lvl), life: 1.7, max: 1.7, big: true, top: true, color: "#FFE082" });
    }
    score += pts;

    if (label) popups.push({ text: label, sub: pts ? "+" + pts : "", life: 1.35, max: 1.35, big: n === 4 || tspin === 2, color: popColor });
    if (combo > 0) popups.push({ text: t("combo") + " ×" + (combo + 1), sub: "", life: 1.05, max: 1.05, big: false, low: true, color: "#86EFAC" });

    var prevLevel = level;
    lines += n;
    level = Math.min(MAX_LEVEL, 1 + Math.floor(lines / 10));
    if (level > prevLevel) {
      sfx.level();
      popups.push({ text: t("levelUp", { v: level }), sub: "", life: 1.5, max: 1.5, big: true, top: true, color: "#7CFFFF" });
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
        if (wrap) window.DRReflexFX[kind](wrap, 22);
      }
    } catch (_) {}
  }

  /* ---------- Game Flow ---------- */
  function start() {
    audio();
    grid = emptyGrid();
    bag = []; queue = [];
    holdType = null; holdUsed = false;
    score = 0; lines = 0; level = 1; combo = -1; b2b = false; maxCombo = 0;
    clearing = null;
    dropBeams = []; lockFlashes = []; shockwaves = []; popups = []; particles = []; glints = [];
    shake = 0; recoilY = 0; recoilV = 0; rotPop = 0;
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
    clearing = null;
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
    var dtMs = Math.min(50, now - (lastTime || now));
    var dt = dtMs / 1000;
    lastTime = now;
    animClock += dt;
    if (state === "running") step(dtMs, dt);
    stepFx(dt);
    render();
  }

  function step(dtMs, dt) {
    // Handle active line-clear choreography
    if (clearing) {
      clearing.t += dt;
      if (!clearing.burstDone && clearing.t >= clearing.dur * 0.38) {
        triggerClearBurst(clearing);
      }
      if (clearing.t >= clearing.dur) {
        finalizeClear();
      }
      return;
    }

    // Horizontal DAS/ARR
    var dir = keys.left && !keys.right ? -1 : (keys.right && !keys.left ? 1 : (keys.right && keys.left ? dasDir : 0));
    if (dir !== 0) {
      if (dir !== dasDir) { dasDir = dir; dasTimer = 0; arrTimer = 0; if (tryMove(dir, 0)) sfx.move(); }
      else {
        dasTimer += dtMs;
        if (dasTimer >= DAS) {
          arrTimer += dtMs;
          while (arrTimer >= ARR) { arrTimer -= ARR; if (!tryMove(dir, 0)) { arrTimer = 0; break; } }
        }
      }
    } else { dasDir = 0; }

    if (!cur || state !== "running") return;

    // Gravity / soft drop
    var g = gravityMs();
    if (keys.down) {
      softTimer += dtMs;
      var sMs = Math.min(SOFT_MS, g);
      while (softTimer >= sMs) {
        softTimer -= sMs;
        if (tryMove(0, 1)) score += 1; else { softTimer = 0; break; }
      }
      dropAcc = 0;
    } else {
      softTimer = 0;
      dropAcc += dtMs;
      while (dropAcc >= g) { dropAcc -= g; if (!tryMove(0, 1)) { dropAcc = 0; break; } }
    }

    // Lock delay
    onGround = collides(cur.type, cur.rot, cur.x, cur.y + 1);
    if (onGround) {
      lockTimer += dtMs;
      if (lockTimer >= LOCK_DELAY || (lockResets >= MAX_LOCK_RESETS && lockTimer >= 60)) lockPiece(false);
    } else {
      lockTimer = 0;
    }
    updateHud();
  }

  function stepFx(dt) {
    var i;
    // Smooth visual piece lerp
    if (cur) {
      var k = 1 - Math.exp(-36 * dt);
      visX += (cur.x - visX) * k;
      visY += (cur.y - visY) * k;
      if (Math.abs(cur.x - visX) < 0.004) visX = cur.x;
      if (Math.abs(cur.y - visY) < 0.004) visY = cur.y;
    }
    if (rotPop > 0) rotPop = Math.max(0, rotPop - dt * 9);

    // Physical board spring recoil
    var springA = -420 * recoilY - 22 * recoilV;
    recoilV += springA * dt;
    recoilY += recoilV * dt;
    if (Math.abs(recoilY) < 0.04 && Math.abs(recoilV) < 0.4) { recoilY = 0; recoilV = 0; }

    // Cascade gravity bounce for falling upper rows
    for (i = 0; i < rowOffset.length; i++) {
      if (rowOffset[i] !== 0 || rowVel[i] !== 0) {
        rowVel[i] += 2600 * dt;
        rowOffset[i] += rowVel[i] * dt;
        if (rowOffset[i] >= 0) {
          rowOffset[i] = 0;
          if (rowVel[i] > 180) {
            rowVel[i] = -rowVel[i] * 0.24; // satisfying settle bounce
          } else {
            rowVel[i] = 0;
          }
        }
      }
    }

    // Ambient floating dust
    var dustBoost = state === "running" ? (1 + (level - 1) * 0.08 + Math.max(0, combo) * 0.25) : 0.7;
    for (i = 0; i < ambientDust.length; i++) {
      var d = ambientDust[i];
      d.y -= d.vy * dustBoost * dt;
      d.x += (d.vx + Math.sin(animClock * 1.1 + d.ph) * 0.008) * dt;
      if (d.y < -0.04) { d.y = 1.04; d.x = Math.random(); }
      if (d.x < -0.04) d.x = 1.04;
      if (d.x > 1.04) d.x = -0.04;
    }

    // Periodic gemstone shimmer glint on random settled blocks
    if (grid && state === "running") {
      glintTimer -= dt;
      if (glintTimer <= 0) {
        glintTimer = 0.35 + Math.random() * 0.5;
        var occupied = [];
        for (var ry = HIDDEN; ry < TOTAL; ry++) for (var rx = 0; rx < COLS; rx++) {
          if (grid[ry][rx]) occupied.push([rx, ry - HIDDEN]);
        }
        if (occupied.length) {
          var pick = occupied[Math.floor(Math.random() * occupied.length)];
          glints.push({ x: pick[0], y: pick[1], t: 0, dur: 0.42 });
        }
      }
    }
    for (i = glints.length - 1; i >= 0; i--) { glints[i].t += dt; if (glints[i].t >= glints[i].dur) glints.splice(i, 1); }

    for (i = dropBeams.length - 1; i >= 0; i--) { dropBeams[i].life -= dt; if (dropBeams[i].life <= 0) dropBeams.splice(i, 1); }
    for (i = lockFlashes.length - 1; i >= 0; i--) { lockFlashes[i].life -= dt; if (lockFlashes[i].life <= 0) lockFlashes.splice(i, 1); }
    for (i = shockwaves.length - 1; i >= 0; i--) {
      var sw = shockwaves[i];
      sw.life -= dt;
      sw.r = sw.maxR * (1 - Math.pow(Math.max(0, sw.life / sw.max), 2));
      if (sw.life <= 0) shockwaves.splice(i, 1);
    }
    for (i = popups.length - 1; i >= 0; i--) { popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    for (i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 640 * dt;
      p.vx *= Math.pow(0.25, dt);
      p.rot += (p.vr || 0) * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    if (shake > 0) shake = Math.max(0, shake - dt * 32);

    // Apply subtle spring recoil visually to board frame CSS transform
    if (boardFrameEl) {
      if (Math.abs(recoilY) > 0.05) boardFrameEl.style.transform = "translateY(" + recoilY.toFixed(2) + "px)";
      else if (boardFrameEl.style.transform) boardFrameEl.style.transform = "";
    }
  }

  /* ---------- Juicy 3D Rounded Gemstone Sprite Builder ---------- */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function sprite(type, size) {
    var key = type + "|" + size;
    if (spriteCache[key]) return spriteCache[key];
    var def = DEFS[type];
    var cv = document.createElement("canvas");
    cv.width = cv.height = size;
    var c = cv.getContext("2d");

    var pad = Math.max(1, size * 0.038);
    var bw = size - pad * 2;
    var bh = size - pad * 2;
    var rad = size * 0.24;
    var lip = Math.max(2, size * 0.11); // 3D bottom extrusion thickness

    // 1. Soft bottom drop shadow
    c.save();
    rr(c, pad + size * 0.015, pad + size * 0.04, bw, bh, rad);
    c.fillStyle = "rgba(0, 0, 0, 0.38)";
    c.fill();
    c.restore();

    // 2. 3D Extruded Deep Base
    rr(c, pad, pad, bw, bh, rad);
    var baseG = c.createLinearGradient(0, pad, 0, pad + bh);
    baseG.addColorStop(0, def.dark);
    baseG.addColorStop(1, def.deep);
    c.fillStyle = baseG;
    c.fill();

    // 3. Raised Main Cushion Face (lifted by lip so bottom shows 3D edge)
    var fh = bh - lip * 0.78;
    rr(c, pad, pad, bw, fh, rad * 0.96);
    var faceG = c.createLinearGradient(pad, pad, pad + bw, pad + fh);
    faceG.addColorStop(0, def.light);
    faceG.addColorStop(0.32, def.c);
    faceG.addColorStop(1, def.dark);
    c.fillStyle = faceG;
    c.fill();

    // 4. Inner Bevelled Gemstone Facet
    var ins = size * 0.16;
    var iw = bw - ins * 2;
    var ih = fh - ins * 1.75;
    if (iw > 3 && ih > 3) {
      rr(c, pad + ins, pad + ins * 0.85, iw, ih, rad * 0.52);
      var inG = c.createLinearGradient(pad + ins, pad + ins, pad + ins, pad + ins + ih);
      inG.addColorStop(0, def.light);
      inG.addColorStop(0.45, def.c);
      inG.addColorStop(1, def.dark);
      c.fillStyle = inG;
      c.globalAlpha = 0.72;
      c.fill();
      c.globalAlpha = 1;

      // Subtle inner diamond highlight
      c.save();
      c.beginPath();
      var dcx = pad + bw / 2, dcy = pad + ins * 0.85 + ih * 0.48;
      c.moveTo(dcx, dcy - ih * 0.34);
      c.lineTo(dcx + iw * 0.32, dcy);
      c.lineTo(dcx, dcy + ih * 0.34);
      c.lineTo(dcx - iw * 0.32, dcy);
      c.closePath();
      c.fillStyle = "rgba(255, 255, 255, 0.22)";
      c.fill();
      c.restore();
    }

    // 5. Curved Glossy Candy/Glass Top Sheen Arc
    c.save();
    rr(c, pad + size * 0.04, pad + size * 0.035, bw - size * 0.08, fh * 0.56, rad * 0.8);
    c.clip();
    var sheenG = c.createLinearGradient(0, pad, 0, pad + fh * 0.55);
    sheenG.addColorStop(0, "rgba(255, 255, 255, 0.56)");
    sheenG.addColorStop(0.65, "rgba(255, 255, 255, 0.14)");
    sheenG.addColorStop(1, "rgba(255, 255, 255, 0)");
    c.fillStyle = sheenG;
    c.beginPath();
    c.ellipse(size * 0.5, pad + fh * 0.14, bw * 0.58, fh * 0.38, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // 6. Crisp Top-Left Specular Star Dot
    c.fillStyle = "rgba(255, 255, 255, 0.88)";
    c.beginPath();
    c.ellipse(pad + size * 0.24, pad + size * 0.21, size * 0.085, size * 0.052, -0.5, 0, Math.PI * 2);
    c.fill();

    // 7. Luminous Outer Rim
    rr(c, pad + 0.6, pad + 0.6, bw - 1.2, bh - 1.2, rad);
    c.strokeStyle = "rgba(255, 255, 255, 0.36)";
    c.lineWidth = Math.max(1, size * 0.032);
    c.stroke();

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

  function boardInDanger() {
    if (!grid) return false;
    for (var y = HIDDEN; y < HIDDEN + 4; y++) {
      for (var x = 0; x < COLS; x++) if (grid[y][x]) return true;
    }
    return false;
  }

  function drawStar(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 8; i++) {
      var ang = (i * Math.PI) / 4;
      var rad = i % 2 === 0 ? r : r * 0.38;
      if (i === 0) c.moveTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad);
      else c.lineTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad);
    }
    c.closePath();
    c.fill();
  }

  function render() {
    if (!ctx) return;
    var W = cell * COLS, H = cell * ROWS;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (shake > 0) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake * 0.65);

    // 1. Rich Emerald Felt Background + Depth Vignette
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0B2B1C");
    bg.addColorStop(0.55, "#072014");
    bg.addColorStop(1, "#04120B");
    ctx.fillStyle = bg;
    ctx.fillRect(-10, -10, W + 20, H + 20);
    if (feltReady) {
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.drawImage(feltImg, 0, 0, W, H);
      ctx.restore();
    }
    var vig = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.15, W / 2, H * 0.5, H * 0.72);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(2, 8, 5, 0.55)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // 2. Ambient Floating Gold Dust
    for (var di = 0; di < ambientDust.length; di++) {
      var d = ambientDust[di];
      var da = 0.16 + 0.18 * Math.sin(animClock * 2.2 + d.ph);
      ctx.fillStyle = d.gold ? ("rgba(255, 224, 130, " + da.toFixed(3) + ")") : ("rgba(124, 255, 255, " + (da * 0.75).toFixed(3) + ")");
      ctx.beginPath();
      ctx.arc(d.x * W, d.y * H, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Recessed Rounded Board Slots (10x20 tactile depth)
    var slotPad = Math.max(1.5, cell * 0.08);
    var slotR = Math.max(2, cell * 0.18);
    ctx.fillStyle = "rgba(2, 11, 6, 0.44)";
    ctx.strokeStyle = "rgba(212, 175, 55, 0.085)";
    ctx.lineWidth = 0.8;
    for (var sy = 0; sy < ROWS; sy++) {
      for (var sx = 0; sx < COLS; sx++) {
        rr(ctx, sx * cell + slotPad, sy * cell + slotPad, cell - slotPad * 2, cell - slotPad * 2, slotR);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 4. Danger Pulse at top when stack is near ceiling
    if (state === "running" && boardInDanger()) {
      var dp = 0.16 + 0.14 * Math.sin(animClock * 7);
      var dg = ctx.createLinearGradient(0, 0, 0, cell * 4);
      dg.addColorStop(0, "rgba(255, 46, 99, " + dp.toFixed(3) + ")");
      dg.addColorStop(1, "rgba(255, 46, 99, 0)");
      ctx.fillStyle = dg;
      ctx.fillRect(0, 0, W, cell * 4);
    }

    // 5. Hard-Drop Laser Beams (behind blocks)
    dropBeams.forEach(function (b) {
      var a = b.life / b.max;
      var bh = Math.max(4, b.y1 - b.y0);
      var bg2 = ctx.createLinearGradient(0, b.y0, 0, b.y1);
      bg2.addColorStop(0, "rgba(255,255,255,0)");
      bg2.addColorStop(0.55, b.c);
      bg2.addColorStop(1, b.light);
      ctx.save();
      ctx.globalAlpha = a * 0.34;
      ctx.fillStyle = bg2;
      ctx.fillRect(b.x, b.y0, b.w, bh);
      // Bright center core
      ctx.globalAlpha = a * 0.55;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(b.x + b.w * 0.35, b.y0 + bh * 0.15, b.w * 0.3, bh * 0.85);
      ctx.restore();
    });

    var size = Math.round(cell * dpr);
    var clearingMap = {};
    if (clearing) clearing.rows.forEach(function (r) { clearingMap[r] = true; });

    // 6. Settled Blocks (with cascade fall offsets + line-clear pop/shrink choreography)
    if (grid) {
      for (var y = HIDDEN; y < TOTAL; y++) {
        var isCl = !!clearingMap[y];
        var yOff = rowOffset[y] || 0;
        for (var x = 0; x < COLS; x++) {
          var v = grid[y][x];
          if (!v) continue;
          var drawX = x * cell;
          var drawY = (y - HIDDEN) * cell + yOff;
          if (isCl && clearing) {
            var p = clearing.t / clearing.dur;
            if (p < 0.38) {
              // Phase 1: swell slightly & flash bright white-gold wave left-to-right
              var wave = Math.max(0, 1 - Math.abs((x / COLS) - (p / 0.38)) * 2.8);
              var sc1 = 1 + wave * 0.14;
              var cx1 = drawX + cell / 2, cy1 = drawY + cell / 2;
              ctx.save();
              ctx.translate(cx1, cy1);
              ctx.scale(sc1, sc1);
              ctx.drawImage(sprite(v, size), -cell / 2, -cell / 2, cell, cell);
              if (wave > 0.05) {
                rr(ctx, -cell / 2 + 1, -cell / 2 + 1, cell - 2, cell - 2, cell * 0.24);
                ctx.fillStyle = "rgba(255, 250, 215, " + (wave * 0.85).toFixed(3) + ")";
                ctx.fill();
              }
              ctx.restore();
            } else {
              // Phase 2: shrink away into burst particles
              var p2 = (p - 0.38) / 0.62;
              var sc2 = Math.max(0, 1.1 - p2 * 1.15);
              if (sc2 > 0.02) {
                var cx2 = drawX + cell / 2, cy2 = drawY + cell / 2;
                ctx.save();
                ctx.globalAlpha = Math.max(0, 1 - p2 * 1.2);
                ctx.translate(cx2, cy2);
                ctx.scale(sc2, sc2);
                ctx.drawImage(sprite(v, size), -cell / 2, -cell / 2, cell, cell);
                rr(ctx, -cell / 2 + 1, -cell / 2 + 1, cell - 2, cell - 2, cell * 0.24);
                ctx.fillStyle = "rgba(255, 240, 175, 0.7)";
                ctx.fill();
                ctx.restore();
              }
            }
          } else {
            ctx.drawImage(sprite(v, size), drawX, drawY, cell, cell);
          }
        }
        // Horizontal golden energy sweep bar across clearing row
        if (isCl && clearing) {
          var ep = clearing.t / clearing.dur;
          var ea = Math.sin(ep * Math.PI);
          var sweep = ctx.createLinearGradient(0, 0, W, 0);
          sweep.addColorStop(0, "rgba(255, 224, 130, 0)");
          sweep.addColorStop(Math.min(0.95, Math.max(0.05, ep * 1.15)), "rgba(255, 252, 225, " + (ea * 0.92).toFixed(3) + ")");
          sweep.addColorStop(1, "rgba(255, 224, 130, 0)");
          ctx.fillStyle = sweep;
          ctx.fillRect(0, (y - HIDDEN) * cell + cell * 0.15, W, cell * 0.7);
        }
      }
    }

    // 7. Subtle Specular Glints on Settled Blocks
    glints.forEach(function (gl) {
      var gp = gl.t / gl.dur;
      var ga = Math.sin(gp * Math.PI) * 0.55;
      var gx = gl.x * cell, gy = gl.y * cell;
      ctx.save();
      rr(ctx, gx + 2, gy + 2, cell - 4, cell - 4, cell * 0.22);
      ctx.clip();
      var sx2 = gx - cell + gp * cell * 2.6;
      ctx.fillStyle = "rgba(255, 255, 255, " + ga.toFixed(3) + ")";
      ctx.beginPath();
      ctx.moveTo(sx2, gy);
      ctx.lineTo(sx2 + cell * 0.35, gy);
      ctx.lineTo(sx2 - cell * 0.1, gy + cell);
      ctx.lineTo(sx2 - cell * 0.45, gy + cell);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // 8. Lock Flash Highlights
    lockFlashes.forEach(function (lf) {
      var a = lf.life / lf.max;
      ctx.save();
      rr(ctx, lf.x * cell + 1, lf.y * cell + 1, cell - 2, cell - 2, cell * 0.24);
      ctx.fillStyle = "rgba(255, 252, 235, " + (a * 0.72).toFixed(3) + ")";
      ctx.fill();
      ctx.strokeStyle = lf.c;
      ctx.globalAlpha = a;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });

    // 9. Active Piece + Pulsing Ghost + Subtle Alignment Guide
    if (cur && !clearing && (state === "running" || state === "paused")) {
      var m = shapeOf(cur), def = DEFS[cur.type];
      var gyy = ghostY();

      // Subtle vertical drop guide from active piece to ghost
      if (gyy > cur.y) {
        var cMin = 9, cMax = -1, rTop = 9, rBot = -1;
        for (var gy0 = 0; gy0 < m.length; gy0++) for (var gx0 = 0; gx0 < m.length; gx0++) {
          if (m[gy0][gx0]) {
            if (gx0 < cMin) cMin = gx0;
            if (gx0 > cMax) cMax = gx0;
            if (gy0 < rTop) rTop = gy0;
            if (gy0 > rBot) rBot = gy0;
          }
        }
        var guideTop = Math.max(0, (visY + rTop - HIDDEN) * cell);
        var guideBot = (gyy + rBot + 1 - HIDDEN) * cell;
        if (guideBot > guideTop) {
          var gg = ctx.createLinearGradient(0, guideTop, 0, guideBot);
          gg.addColorStop(0, "rgba(255,255,255,0)");
          gg.addColorStop(1, def.c);
          ctx.save();
          ctx.globalAlpha = 0.065;
          ctx.fillStyle = gg;
          ctx.fillRect((visX + cMin) * cell + 2, guideTop, (cMax - cMin + 1) * cell - 4, guideBot - guideTop);
          ctx.restore();
        }
      }

      // Pulsing Ghost Preview
      var pulse = 0.42 + 0.18 * Math.sin(animClock * 5.2);
      ctx.save();
      for (var yy = 0; yy < m.length; yy++) for (var xx = 0; xx < m.length; xx++) {
        if (!m[yy][xx]) continue;
        var py = gyy + yy - HIDDEN; if (py < 0) continue;
        rr(ctx, (cur.x + xx) * cell + 2.2, py * cell + 2.2, cell - 4.4, cell - 4.4, cell * 0.24);
        ctx.fillStyle = def.c;
        ctx.globalAlpha = pulse * 0.28;
        ctx.fill();
        ctx.strokeStyle = def.light;
        ctx.globalAlpha = pulse;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.restore();

      // Active Falling Piece (smoothly interpolated + soft glow + rotation spring pop)
      var lockPulse = onGround ? (0.72 + 0.28 * Math.cos((lockTimer / LOCK_DELAY) * Math.PI * 3)) : 1;
      var popScale = 1 + rotPop * 0.075;
      ctx.save();
      ctx.globalAlpha = lockPulse;
      ctx.shadowColor = def.glow;
      ctx.shadowBlur = cell * 0.45;
      for (yy = 0; yy < m.length; yy++) for (xx = 0; xx < m.length; xx++) {
        if (!m[yy][xx]) continue;
        var ay = visY + yy - HIDDEN;
        if (ay < -1) continue;
        var ax = (visX + xx) * cell;
        var apy = ay * cell;
        if (popScale > 1.002) {
          ctx.save();
          ctx.translate(ax + cell / 2, apy + cell / 2);
          ctx.scale(popScale, popScale);
          ctx.drawImage(sprite(cur.type, size), -cell / 2, -cell / 2, cell, cell);
          ctx.restore();
        } else {
          ctx.drawImage(sprite(cur.type, size), ax, apy, cell, cell);
        }
      }
      ctx.restore();
    }

    // 10. Shockwave Rings (Quad / T-Spin)
    shockwaves.forEach(function (sw) {
      var a = sw.life / sw.max;
      ctx.save();
      ctx.globalAlpha = a * 0.8;
      ctx.strokeStyle = sw.c;
      ctx.lineWidth = Math.max(1.5, 6 * a);
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // 11. Gemstone & Star Particles
    particles.forEach(function (p) {
      var a = Math.max(0, p.life / p.max);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      ctx.fillStyle = p.c;
      if (p.shape === "star") {
        drawStar(ctx, 0, 0, p.s * (0.6 + a * 0.6));
      } else {
        var sz = p.s * (0.5 + a * 0.6);
        ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
      }
      ctx.restore();
    });

    // 12. Springy Overshoot Popup Callouts
    popups.forEach(function (p) {
      var elapsedP = 1 - p.life / p.max;
      var a = Math.min(1, p.life / p.max * 2.4);
      // Overshoot bounce scale-in during first 18% of lifetime
      var sc = elapsedP < 0.18
        ? (0.55 + Math.sin((elapsedP / 0.18) * Math.PI * 0.72) * 0.62)
        : 1.0;
      var rise = elapsedP * cell * 1.6;
      var baseY = p.top ? H * 0.22 : (p.low ? H * 0.54 : H * 0.4);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(W / 2, baseY - rise);
      ctx.scale(sc, sc);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      var fs = Math.round(cell * (p.big ? 0.96 : 0.68));
      ctx.font = "800 " + fs + "px Outfit, 'Noto Sans JP', sans-serif";
      ctx.shadowColor = p.big ? "rgba(255, 214, 0, 0.75)" : "rgba(0, 0, 0, 0.6)";
      ctx.shadowBlur = p.big ? 16 : 8;
      ctx.lineWidth = Math.max(3.5, fs * 0.18);
      ctx.strokeStyle = "rgba(18, 9, 4, 0.92)";
      ctx.strokeText(p.text, 0, 0, W - 12);
      ctx.fillStyle = p.color || (p.big ? "#FFE082" : "#FFF8E7");
      ctx.fillText(p.text, 0, 0, W - 12);
      if (p.sub) {
        ctx.shadowBlur = 6;
        ctx.font = "800 " + Math.round(fs * 0.72) + "px Outfit, sans-serif";
        ctx.strokeText(p.sub, 0, fs * 0.96);
        ctx.fillStyle = "#34D399";
        ctx.fillText(p.sub, 0, fs * 0.96);
      }
      ctx.restore();
    });

    ctx.restore();
  }

  function drawMini(c, type, cx, cy, unit, dim) {
    var m = SHAPES[type][0];
    var minX = 9, maxX = -1, minY = 9, maxY = -1;
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) if (m[y][x]) {
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    var w = (maxX - minX + 1) * unit, h = (maxY - minY + 1) * unit;
    var ox = cx - w / 2, oy = cy - h / 2;
    var spr = sprite(type, Math.max(12, Math.round(unit * dpr)));
    c.save();
    c.globalAlpha = dim ? 0.34 : 1;
    for (y = minY; y <= maxY; y++) for (x = minX; x <= maxX; x++) if (m[y][x]) {
      c.drawImage(spr, ox + (x - minX) * unit, oy + (y - minY) * unit, unit, unit);
    }
    c.restore();
  }

  function drawSide() {
    if (holdCtx && holdCanvas) {
      var hw = holdCanvas.width / dpr, hh = holdCanvas.height / dpr;
      holdCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      holdCtx.clearRect(0, 0, hw, hh);
      if (holdType) drawMini(holdCtx, holdType, hw / 2, hh / 2, Math.min(hw / 4.8, hh / 2.9), holdUsed);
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
            var u1 = Math.min(slot / 4.8, nh / 2.9) * (i === 0 ? 1 : 0.8);
            drawMini(nextCtx, queue[i], slot * i + slot / 2, nh / 2, u1, false);
          } else {
            var slotH = nh / count;
            var u2 = Math.min(nw / 4.8, slotH / 2.9) * (i === 0 ? 1 : 0.8);
            drawMini(nextCtx, queue[i], nw / 2, slotH * i + slotH / 2, u2, false);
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
    overlayEl.scrollTop = 0;
    if (kind === "idle") {
      overlayEl.innerHTML =
        '<div class="tb-ov-inner">' +
        '<div class="tb-ov-title font-cinzel">' + t("startTitle") + "</div>" +
        '<p class="tb-ov-sub">' + t("startSub") + "</p>" +
        '<div class="tb-ov-legend">' +
          '<span class="tb-legend-pill">' + t("legMove") + "</span>" +
          '<span class="tb-legend-pill">' + t("legRot") + "</span>" +
          '<span class="tb-legend-pill">' + t("legDrop") + "</span>" +
          '<span class="tb-legend-pill">' + t("legHold") + "</span>" +
        "</div>" +
        '<p class="tb-ov-hint">' + t("legTouch") + "</p>" +
        btn("play", t("startBtn"), "start") +
        "</div>";
      return;
    }
    if (kind === "paused") {
      overlayEl.innerHTML =
        '<div class="tb-ov-inner">' +
        '<div class="tb-ov-title font-cinzel">' + t("pauseTitle") + "</div>" +
        '<p class="tb-ov-sub">' + t("pauseSub") + "</p>" + btn("play", t("resumeBtn"), "togglePause") +
        "</div>";
      return;
    }
    if (kind === "over") {
      overlayEl.innerHTML =
        '<div class="tb-ov-inner">' +
        '<div class="tb-ov-title font-cinzel">' + t("overTitle") + "</div>" +
        '<div class="tb-ov-score">' + score + "</div>" +
        (isBest ? '<div class="tb-rank-pill dr-fx-stamp">' + t("newBest") + "</div>" : "") +
        '<p class="tb-ov-sub">' + t("overSub", { s: score, l: lines, v: level }) + "</p>" +
        btn("restart", t("againBtn"), "start") +
        "</div>";
      if (window.DRChallenge) {
        var host = overlayEl.querySelector(".tb-ov-inner") || overlayEl;
        window.DRChallenge.mount(host, {
          gameId: "falling-blocks", rawScore: score, displayScore: String(score), unit: "pts", direction: "higher",
          rank: isBest ? t("newBest") : "",
          stats: [{ label: "Lines", value: String(lines) }, { label: "Level", value: String(level) }]
        });
      }
    }
  }

  /* ---------- Input ---------- */
  function act(a) {
    if (state !== "running" || clearing) return;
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
    if (k === "Enter" && (state === "idle" || state === "over")) {
      if (shellEl && (document.activeElement === shellEl || shellEl.contains(document.activeElement))) { e.preventDefault(); start(); }
      return;
    }
    if (!active || clearing) return;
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
      if (state !== "running" || clearing || e.target !== canvas) return;
      e.preventDefault();
      tp = { id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, t0: performance.now(), moved: false, dropped: 0 };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!tp || e.pointerId !== tp.id || state !== "running" || clearing) return;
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
      if (state === "running" && !clearing) {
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
    boardFrameEl = shellEl.querySelector(".tb-board-frame");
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
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { resize(); });
      ro.observe(canvas.parentElement);
      if (holdCanvas) ro.observe(holdCanvas);
      if (nextCanvas) ro.observe(nextCanvas);
    }
    function delayedResize() { resize(); setTimeout(resize, 80); setTimeout(resize, 220); }
    window.addEventListener("resize", delayedResize);
    window.addEventListener("orientationchange", delayedResize);
    document.addEventListener("fullscreenchange", delayedResize);
    document.addEventListener("webkitfullscreenchange", delayedResize);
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
