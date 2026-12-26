/* Darkrock Studio — Royal Runner (endless runner: jump, double jump, slide, shield, magnet) */
(function () {
  "use strict";

  var W = 900, H = 360, GROUND = 292;
  var PX = 150;                 // player x (left)
  var PW = 30, PH = 58, PH_SLIDE = 28;
  var GRAVITY = 2700, JUMP_V = -930, DJUMP_V = -800, CUT_V = -360, FAST_FALL = 1100;
  var COYOTE = 0.09, BUFFER = 0.13;
  var STEP = 1 / 120;
  var PX_PER_M = 40;

  var LANG = (document.documentElement.lang || "tr").toLowerCase().slice(0, 2);
  var I18N = {
    tr: { startTitle: "Kraliyet Koşusu", startSub: "Altın koşucuyu engellerin üzerinden zıplat, testerelerin altından kay ve altınları topla. Hız sürekli artıyor!", startBtn: "Koşuya Başla", pauseTitle: "Oyun Duraklatıldı", pauseSub: "Hazır olduğunda kaldığın yerden devam et.", resumeBtn: "Devam Et", overTitle: "Koşu Bitti!", newBest: "🏆 Yeni Rekor!", overSub: "Skor: {s} • Mesafe: {d} m • Altın: {c}", againBtn: "Tekrar Koş", pauseBtn: "Duraklat", resumeShort: "Devam", legJump: "Boşluk / ↑: Zıpla (havada çift zıplama)", legSlide: "↓: Kay", legCoin: "🪙 Altın +5", legPower: "🛡️ Kalkan • 🧲 Mıknatıs", legTouch: "📱 Dokun: Zıpla • Aşağı kaydır: Kay", milestone: "{d} m!", shield: "KALKAN!", magnet: "MIKNATIS!", unit: "m" },
    en: { startTitle: "Royal Runner", startSub: "Leap the golden runner over obstacles, slide under spinning blades and grab the coins. The pace keeps rising!", startBtn: "Start Running", pauseTitle: "Game Paused", pauseSub: "Pick up right where you left off.", resumeBtn: "Resume", overTitle: "Run Over!", newBest: "🏆 New High Score!", overSub: "Score: {s} • Distance: {d} m • Coins: {c}", againBtn: "Run Again", pauseBtn: "Pause", resumeShort: "Resume", legJump: "Space / ↑: Jump (double jump in air)", legSlide: "↓: Slide", legCoin: "🪙 Coin +5", legPower: "🛡️ Shield • 🧲 Magnet", legTouch: "📱 Tap: Jump • Swipe down: Slide", milestone: "{d} m!", shield: "SHIELD!", magnet: "MAGNET!", unit: "m" },
    es: { startTitle: "Carrera Real", startSub: "Haz saltar al corredor dorado sobre los obstáculos, deslízate bajo las sierras y recoge monedas. ¡La velocidad no deja de subir!", startBtn: "Empezar a Correr", pauseTitle: "Juego en Pausa", pauseSub: "Continúa desde donde lo dejaste.", resumeBtn: "Continuar", overTitle: "¡Carrera Terminada!", newBest: "🏆 ¡Nuevo Récord!", overSub: "Puntos: {s} • Distancia: {d} m • Monedas: {c}", againBtn: "Correr de Nuevo", pauseBtn: "Pausa", resumeShort: "Seguir", legJump: "Espacio / ↑: Saltar (doble salto en el aire)", legSlide: "↓: Deslizarse", legCoin: "🪙 Moneda +5", legPower: "🛡️ Escudo • 🧲 Imán", legTouch: "📱 Toca: Saltar • Desliza abajo: Deslizarse", milestone: "¡{d} m!", shield: "¡ESCUDO!", magnet: "¡IMÁN!", unit: "m" },
    de: { startTitle: "Königlicher Lauf", startSub: "Lass den goldenen Läufer über Hindernisse springen, rutsche unter Sägeblättern durch und sammle Münzen. Das Tempo steigt ständig!", startBtn: "Lauf starten", pauseTitle: "Spiel pausiert", pauseSub: "Mach genau dort weiter, wo du aufgehört hast.", resumeBtn: "Fortsetzen", overTitle: "Lauf beendet!", newBest: "🏆 Neuer Rekord!", overSub: "Punkte: {s} • Distanz: {d} m • Münzen: {c}", againBtn: "Nochmal laufen", pauseBtn: "Pause", resumeShort: "Weiter", legJump: "Leertaste / ↑: Springen (Doppelsprung in der Luft)", legSlide: "↓: Rutschen", legCoin: "🪙 Münze +5", legPower: "🛡️ Schild • 🧲 Magnet", legTouch: "📱 Tippen: Springen • Nach unten wischen: Rutschen", milestone: "{d} m!", shield: "SCHILD!", magnet: "MAGNET!", unit: "m" },
    pt: { startTitle: "Corrida Real", startSub: "Faça o corredor dourado saltar sobre obstáculos, deslize sob as serras e pegue as moedas. A velocidade não para de subir!", startBtn: "Começar a Correr", pauseTitle: "Jogo Pausado", pauseSub: "Continue exatamente de onde parou.", resumeBtn: "Continuar", overTitle: "Fim da Corrida!", newBest: "🏆 Novo Recorde!", overSub: "Pontos: {s} • Distância: {d} m • Moedas: {c}", againBtn: "Correr de Novo", pauseBtn: "Pausar", resumeShort: "Retomar", legJump: "Espaço / ↑: Pular (pulo duplo no ar)", legSlide: "↓: Deslizar", legCoin: "🪙 Moeda +5", legPower: "🛡️ Escudo • 🧲 Ímã", legTouch: "📱 Toque: Pular • Deslize para baixo: Deslizar", milestone: "{d} m!", shield: "ESCUDO!", magnet: "ÍMÃ!", unit: "m" },
    ar: { startTitle: "الركض الملكي", startSub: "اجعل العدّاء الذهبي يقفز فوق العوائق وينزلق تحت المناشير ويجمع العملات. السرعة تزداد باستمرار!", startBtn: "ابدأ الركض", pauseTitle: "اللعبة متوقفة", pauseSub: "تابع من نفس النقطة وقتما تكون مستعداً.", resumeBtn: "متابعة", overTitle: "انتهى الركض!", newBest: "🏆 رقم قياسي جديد!", overSub: "النقاط: {s} • المسافة: {d} م • العملات: {c}", againBtn: "اركض مجدداً", pauseBtn: "إيقاف", resumeShort: "استئناف", legJump: "المسافة / ↑: قفز (قفزة مزدوجة في الهواء)", legSlide: "↓: انزلاق", legCoin: "🪙 عملة +5", legPower: "🛡️ درع • 🧲 مغناطيس", legTouch: "📱 انقر: قفز • اسحب لأسفل: انزلاق", milestone: "{d} م!", shield: "درع!", magnet: "مغناطيس!", unit: "م" },
    fr: { startTitle: "Course Royale", startSub: "Faites sauter le coureur doré par-dessus les obstacles, glissez sous les lames et ramassez les pièces. La vitesse ne cesse d'augmenter !", startBtn: "Commencer la Course", pauseTitle: "Jeu en Pause", pauseSub: "Reprenez exactement où vous vous êtes arrêté.", resumeBtn: "Reprendre", overTitle: "Course Terminée !", newBest: "🏆 Nouveau Record !", overSub: "Score : {s} • Distance : {d} m • Pièces : {c}", againBtn: "Recourir", pauseBtn: "Pause", resumeShort: "Reprendre", legJump: "Espace / ↑ : Sauter (double saut en l'air)", legSlide: "↓ : Glisser", legCoin: "🪙 Pièce +5", legPower: "🛡️ Bouclier • 🧲 Aimant", legTouch: "📱 Touchez : Sauter • Glissez vers le bas : Glisser", milestone: "{d} m !", shield: "BOUCLIER !", magnet: "AIMANT !", unit: "m" },
    ja: { startTitle: "ロイヤルランナー", startSub: "黄金のランナーで障害物を飛び越え、回転ノコギリの下をスライディングしてコインを集めよう。スピードはどんどん上がる！", startBtn: "スタート", pauseTitle: "一時停止中", pauseSub: "準備ができたら続きから再開できます。", resumeBtn: "再開", overTitle: "ゲームオーバー！", newBest: "🏆 新記録達成！", overSub: "スコア: {s} • 距離: {d} m • コイン: {c}", againBtn: "もう一度走る", pauseBtn: "一時停止", resumeShort: "再開", legJump: "スペース / ↑: ジャンプ（空中で二段ジャンプ）", legSlide: "↓: スライディング", legCoin: "🪙 コイン +5", legPower: "🛡️ シールド • 🧲 マグネット", legTouch: "📱 タップ: ジャンプ • 下スワイプ: スライディング", milestone: "{d} m！", shield: "シールド！", magnet: "マグネット！", unit: "m" },
    ru: { startTitle: "Королевский Забег", startSub: "Прыгайте золотым бегуном через препятствия, скользите под пилами и собирайте монеты. Скорость постоянно растёт!", startBtn: "Начать забег", pauseTitle: "Пауза", pauseSub: "Продолжите с того же места, когда будете готовы.", resumeBtn: "Продолжить", overTitle: "Забег окончен!", newBest: "🏆 Новый рекорд!", overSub: "Счёт: {s} • Дистанция: {d} м • Монеты: {c}", againBtn: "Бежать снова", pauseBtn: "Пауза", resumeShort: "Далее", legJump: "Пробел / ↑: Прыжок (двойной прыжок в воздухе)", legSlide: "↓: Подкат", legCoin: "🪙 Монета +5", legPower: "🛡️ Щит • 🧲 Магнит", legTouch: "📱 Тап: Прыжок • Свайп вниз: Подкат", milestone: "{d} м!", shield: "ЩИТ!", magnet: "МАГНИТ!", unit: "м" }
  };
  var TXT = I18N[LANG] || I18N.en;
  function t(k, vars) {
    var s = TXT[k] != null ? TXT[k] : (I18N.en[k] || k);
    if (vars) Object.keys(vars).forEach(function (key) { s = s.replace("{" + key + "}", vars[key]); });
    return s;
  }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* ---------- State ---------- */
  var state = "idle"; // idle | running | paused | dying | over
  var p, obstacles, pits, coins, powerups, particles, popups;
  var speed, elapsed, dist, coinCount, score, best, nextSpawn, nextPower, milestone;
  var scroll = 0, shake = 0, dyingT = 0, runPhase = 0;
  var jumpHeld = false, slideHeld = false, slideTimer = 0, bufferT = 0;
  var shieldOn = false, magnetT = 0, invulnT = 0;
  var lastTime = 0, acc = 0;
  var soundOn = true;

  var shellEl, canvas, ctx, overlayEl, scoreEl, distEl, coinsEl, bestEl, pauseBtnEl, soundBtnEl;
  var dpr = 1, scale = 1;

  // static scenery
  var stars = [], mountains = [], columns = [];
  (function buildScenery() {
    for (var i = 0; i < 60; i++) stars.push({ x: Math.random() * W, y: Math.random() * 150, r: Math.random() * 1.3 + 0.3, tw: Math.random() * 6 });
    for (var m = 0; m <= 18; m++) mountains.push(150 + Math.sin(m * 1.7) * 30 + Math.cos(m * 0.9) * 22 + Math.random() * 18);
    for (var c = 0; c < 10; c++) columns.push({ h: rand(70, 130), w: rand(18, 26) });
  })();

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
    g.gain.exponentialRampToValueAtTime(vol || 0.1, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var sfx = {
    jump: function () { tone(420, 0.14, "triangle", 0.07, 0, 760); },
    djump: function () { tone(620, 0.14, "triangle", 0.07, 0, 1100); },
    land: function () { tone(140, 0.06, "sine", 0.06, 0, 90); },
    slide: function () { tone(300, 0.12, "sawtooth", 0.025, 0, 160); },
    coin: function () { tone(1320, 0.06, "square", 0.035); tone(1760, 0.09, "square", 0.03, 0.05); },
    power: function () { [660, 880, 1100, 1320].forEach(function (f, i) { tone(f, 0.12, "sine", 0.07, i * 0.05); }); },
    shieldHit: function () { tone(900, 0.2, "triangle", 0.09, 0, 300); },
    milestone: function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, 0.15, "triangle", 0.07, i * 0.07); }); },
    crash: function () { tone(200, 0.35, "sawtooth", 0.1, 0, 50); tone(90, 0.4, "triangle", 0.12, 0.02, 40); }
  };

  /* ---------- World ---------- */
  function reset() {
    p = { y: GROUND - PH, vy: 0, onGround: true, jumps: 0, sliding: false, coyote: 0, wasAir: false };
    obstacles = []; pits = []; coins = []; powerups = []; particles = []; popups = [];
    speed = 400; elapsed = 0; dist = 0; coinCount = 0; score = 0;
    nextSpawn = W + 260; nextPower = rand(1400, 2200); milestone = 500;
    shieldOn = false; magnetT = 0; invulnT = 0; slideTimer = 0; bufferT = 0;
    jumpHeld = false; slideHeld = false; shake = 0;
  }

  function difficulty() { return clamp(elapsed / 100, 0, 1); }

  function addCoinArc(cx, peak, n) {
    n = n || 5;
    for (var i = 0; i < n; i++) {
      var u = (i / (n - 1)) * 2 - 1;
      coins.push({ x: cx + u * 70, y: GROUND - 40 - peak * (1 - u * u), r: 9, taken: false, ph: Math.random() * 6 });
    }
  }
  function addCoinLine(x0, y, n) {
    for (var i = 0; i < n; i++) coins.push({ x: x0 + i * 34, y: y, r: 9, taken: false, ph: Math.random() * 6 });
  }

  function spawnPattern(x) {
    var d = difficulty();
    var pool = [["crate", 3], ["spikes", 2.6]];
    if (elapsed > 7) pool.push(["blade", 1.2 + d * 1.6]);
    if (elapsed > 14) pool.push(["pit", 1.4 + d]);
    if (elapsed > 24) pool.push(["tall", 1 + d]);
    if (elapsed > 40) pool.push(["combo", 0.8 + d * 1.5]);
    var total = pool.reduce(function (s, e) { return s + e[1]; }, 0), r = Math.random() * total, type = "crate";
    for (var i = 0; i < pool.length; i++) { r -= pool[i][1]; if (r <= 0) { type = pool[i][0]; break; } }

    var w = 0;
    if (type === "crate") {
      var cw = rand(34, 48), ch = rand(38, 54);
      obstacles.push({ k: "crate", x: x, y: GROUND - ch, w: cw, h: ch });
      if (Math.random() < 0.3 && elapsed > 18) { obstacles.push({ k: "crate", x: x + cw, y: GROUND - ch * 0.62, w: cw * 0.8, h: ch * 0.62 }); cw += cw * 0.8; }
      w = cw;
      if (Math.random() < 0.55) addCoinArc(x + w / 2, 110);
    } else if (type === "spikes") {
      var n = Math.floor(rand(2, 4 + d * 1.5));
      w = n * 22;
      obstacles.push({ k: "spikes", x: x, y: GROUND - 26, w: w, h: 26, n: n });
      if (Math.random() < 0.55) addCoinArc(x + w / 2, 115);
    } else if (type === "blade") {
      obstacles.push({ k: "blade", x: x, y: GROUND - 64, w: 44, h: 44, r: 22, rot: 0 });
      w = 44;
      if (Math.random() < 0.5) addCoinLine(x - 30, GROUND - 16, 4);
    } else if (type === "pit") {
      w = Math.min(rand(80, 120 + d * 60), speed * 0.42);
      pits.push({ x: x, w: w });
      if (Math.random() < 0.6) addCoinArc(x + w / 2, 105);
    } else if (type === "tall") {
      obstacles.push({ k: "tall", x: x, y: GROUND - 104, w: 34, h: 104 });
      w = 34;
      addCoinArc(x + 17, 150, 3);
    } else if (type === "combo") {
      // crate, short run, then blade
      var gap = speed * 0.62;
      obstacles.push({ k: "crate", x: x, y: GROUND - 42, w: 40, h: 42 });
      obstacles.push({ k: "blade", x: x + 40 + gap, y: GROUND - 64, w: 44, h: 44, r: 22, rot: 0 });
      w = 40 + gap + 44;
    }
    var minGap = Math.max(240, speed * 0.62);
    return x + w + minGap + rand(0, speed * (0.75 - d * 0.35));
  }

  function spawnPower(x) {
    powerups.push({ x: x, y: GROUND - 100, k: Math.random() < 0.5 ? "shield" : "magnet", ph: 0, taken: false });
  }

  function overPit(xL, xR) {
    for (var i = 0; i < pits.length; i++) {
      var pt = pits[i];
      if (xL >= pt.x - 2 && xR <= pt.x + pt.w + 2) return true;
    }
    return false;
  }

  /* ---------- Player actions ---------- */
  function jumpPress() {
    if (state === "idle" || state === "over") return;
    if (state !== "running") return;
    jumpHeld = true;
    bufferT = BUFFER;
    tryJump();
  }
  function tryJump() {
    if (p.onGround || p.coyote > 0) {
      p.vy = JUMP_V; p.onGround = false; p.coyote = 0; p.jumps = 1; p.sliding = false; slideTimer = 0;
      bufferT = 0; sfx.jump(); dust(PX + PW / 2, GROUND, 6);
      return true;
    }
    if (p.jumps < 2 && bufferT === BUFFER) {
      p.vy = DJUMP_V; p.jumps = 2; bufferT = 0; sfx.djump();
      for (var i = 0; i < 10; i++) particles.push({ x: PX + PW / 2, y: p.y + PH, vx: rand(-120, 120), vy: rand(20, 140), life: 0.4, max: 0.4, c: "#FFE082", s: rand(2, 4) });
      return true;
    }
    return false;
  }
  function jumpRelease() {
    jumpHeld = false;
    if (p && p.vy < CUT_V) p.vy = CUT_V;
  }
  function slidePress(timed) {
    if (state !== "running") return;
    if (timed) slideTimer = 0.62; else slideHeld = true;
    if (!p.onGround) { p.vy = Math.max(p.vy, FAST_FALL); }
    else if (!p.sliding) { sfx.slide(); dust(PX + PW, GROUND, 5); }
  }
  function slideRelease() { slideHeld = false; }

  function dust(x, y, n) {
    for (var i = 0; i < n; i++) particles.push({ x: x + rand(-6, 6), y: y - rand(0, 4), vx: rand(-160, -40), vy: rand(-90, -20), life: rand(0.25, 0.45), max: 0.45, c: "rgba(232,214,180,0.8)", s: rand(2, 4) });
  }

  /* ---------- Update ---------- */
  function update(dt) {
    elapsed += dt;
    speed = 400 + Math.min(560, elapsed * 8.5);
    var dx = speed * dt;
    scroll += dx;
    dist += dx;
    runPhase += dt * (speed / 38);

    // move world
    var i;
    for (i = obstacles.length - 1; i >= 0; i--) { var o = obstacles[i]; o.x -= dx; if (o.k === "blade") o.rot += dt * 14; if (o.x + o.w < -60) obstacles.splice(i, 1); }
    for (i = pits.length - 1; i >= 0; i--) { pits[i].x -= dx; if (pits[i].x + pits[i].w < -60) pits.splice(i, 1); }
    for (i = coins.length - 1; i >= 0; i--) { var cn = coins[i]; cn.x -= dx; cn.ph += dt * 6; if (cn.x < -40 || cn.taken) coins.splice(i, 1); }
    for (i = powerups.length - 1; i >= 0; i--) { var pu = powerups[i]; pu.x -= dx; pu.ph += dt * 3; if (pu.x < -40 || pu.taken) powerups.splice(i, 1); }
    nextSpawn -= dx;
    nextPower -= dx;
    if (nextSpawn <= W + 40) nextSpawn = spawnPattern(W + 40) - W - 40 + (W + 40);
    if (nextPower <= 0) {
      // place power-up in a clear spot ahead
      var px = W + 60, clear = true;
      obstacles.forEach(function (ob) { if (Math.abs(ob.x - px) < 160) clear = false; });
      pits.forEach(function (pt) { if (px > pt.x - 120 && px < pt.x + pt.w + 120) clear = false; });
      if (clear) { spawnPower(px); nextPower = rand(2400, 3600); } else nextPower = 120;
    }

    // timers
    if (bufferT > 0) { bufferT -= dt; if (bufferT > 0 && bufferT < BUFFER && (p.onGround || p.coyote > 0)) tryJump(); }
    if (slideTimer > 0) slideTimer -= dt;
    if (magnetT > 0) magnetT -= dt;
    if (invulnT > 0) invulnT -= dt;

    // player physics
    var wantsSlide = slideHeld || slideTimer > 0;
    p.vy += GRAVITY * dt;
    p.y += p.vy * dt;
    var feetOverPit = overPit(PX + 6, PX + PW - 6);
    var h = (p.onGround && wantsSlide) ? PH_SLIDE : PH;
    if (!feetOverPit && p.y + PH >= GROUND && p.vy >= 0 && p.y + PH - p.vy * dt <= GROUND + 2) {
      p.y = GROUND - PH; p.vy = 0;
      if (!p.onGround) { sfx.land(); dust(PX + PW / 2, GROUND, 5); }
      p.onGround = true; p.jumps = 0; p.coyote = COYOTE;
    } else if (p.y + PH < GROUND - 0.5 || feetOverPit) {
      if (p.onGround) { p.coyote = COYOTE; }
      p.onGround = false;
      if (p.coyote > 0) p.coyote -= dt;
    }
    p.sliding = p.onGround && wantsSlide;
    if (p.y > H + 40) return die();

    // collisions
    var top = p.sliding ? GROUND - PH_SLIDE : p.y;
    var bottom = p.sliding ? GROUND : p.y + PH;
    var pw = p.sliding ? PW + 14 : PW;
    var L = PX + 5, R = PX + pw - 5, T = top + 6, B = bottom - 2;
    for (i = 0; i < obstacles.length; i++) {
      var ob = obstacles[i];
      if (ob.hit) continue;
      var hit = false;
      if (ob.k === "blade") {
        var cx = ob.x + ob.r, cy = ob.y + ob.r;
        var nx = clamp(cx, L, R), ny = clamp(cy, T, B);
        hit = (cx - nx) * (cx - nx) + (cy - ny) * (cy - ny) < (ob.r - 3) * (ob.r - 3);
      } else {
        var oy = ob.k === "spikes" ? ob.y + 9 : ob.y + 2;
        hit = R > ob.x + 4 && L < ob.x + ob.w - 4 && B > oy && T < ob.y + ob.h;
      }
      if (hit) {
        if (invulnT > 0) continue;
        if (shieldOn) {
          shieldOn = false; ob.hit = true; invulnT = 1.0; shake = 6; sfx.shieldHit();
          burst(ob.x + ob.w / 2, ob.y + ob.h / 2, "#7DD3FC", 18);
          continue;
        }
        return die();
      }
    }

    // coins
    var pcx = PX + PW / 2, pcy = (T + B) / 2;
    for (i = 0; i < coins.length; i++) {
      var c = coins[i];
      if (magnetT > 0) {
        var ddx = pcx - c.x, ddy = pcy - c.y, dd = Math.sqrt(ddx * ddx + ddy * ddy);
        if (dd < 260) { var pull = (1 - dd / 260) * 900 * dt + 4; c.x += ddx / dd * pull; c.y += ddy / dd * pull; }
      }
      if (c.x + c.r > L && c.x - c.r < R && c.y + c.r > T && c.y - c.r < B) {
        c.taken = true; coinCount++; sfx.coin();
        for (var k = 0; k < 6; k++) particles.push({ x: c.x, y: c.y, vx: rand(-120, 120), vy: rand(-160, 40), life: 0.35, max: 0.35, c: "#FFE082", s: rand(2, 3.5) });
      }
    }
    for (i = 0; i < powerups.length; i++) {
      var q = powerups[i];
      var qy = q.y + Math.sin(q.ph) * 6;
      if (q.x + 14 > L && q.x - 14 < R && qy + 14 > T && qy - 14 < B) {
        q.taken = true; sfx.power();
        if (q.k === "shield") { shieldOn = true; popups.push({ text: t("shield"), life: 1.2, max: 1.2 }); }
        else { magnetT = 8; popups.push({ text: t("magnet"), life: 1.2, max: 1.2 }); }
        burst(q.x, qy, q.k === "shield" ? "#7DD3FC" : "#F87171", 16);
      }
    }

    // running dust
    if (p.onGround && Math.random() < dt * (p.sliding ? 40 : 10)) dust(PX + (p.sliding ? PW + 8 : 4), GROUND, 1);

    // score / milestones
    var meters = Math.floor(dist / PX_PER_M);
    score = meters + coinCount * 5;
    if (meters >= milestone) {
      popups.push({ text: t("milestone", { d: milestone }), life: 1.4, max: 1.4, big: true });
      sfx.milestone(); milestone += 500;
      fx("bloom");
    }
  }

  function burst(x, y, color, n) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, s = rand(80, 320);
      particles.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, life: rand(0.4, 0.8), max: 0.8, c: color, s: rand(2, 4.5) });
    }
  }

  function die() {
    state = "dying"; dyingT = 0.75; shake = 12; sfx.crash();
    burst(PX + PW / 2, (p.sliding ? GROUND - 14 : p.y + PH / 2), "#FFE082", 30);
  }

  function finish() {
    state = "over";
    var meters = Math.floor(dist / PX_PER_M);
    var isBest = score > best;
    if (isBest) { best = score; try { localStorage.setItem("dr_runner_best", String(best)); } catch (_) {} }
    updateHud();
    showOverlay("over", isBest, meters);
    try { if (window.gtag) window.gtag("event", "game_over", { game: "endless_runner", score: score, distance: meters }); } catch (_) {}
  }

  function stepFx(dt) {
    var i;
    for (i = particles.length - 1; i >= 0; i--) {
      var q = particles[i];
      q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 600 * dt;
      if (q.life <= 0) particles.splice(i, 1);
    }
    for (i = popups.length - 1; i >= 0; i--) { popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    if (shake > 0) shake = Math.max(0, shake - dt * 28);
  }

  function fx(kind) {
    try {
      if (window.DRReflexFX && window.DRReflexFX[kind] && shellEl) {
        var wrap = shellEl.querySelector(".rn-canvas-wrap");
        if (wrap) window.DRReflexFX[kind](wrap, 16);
      }
    } catch (_) {}
  }

  /* ---------- Loop ---------- */
  function loop(now) {
    requestAnimationFrame(loop);
    var frame = Math.min(0.05, (now - (lastTime || now)) / 1000);
    lastTime = now;
    if (state === "running") {
      acc += frame;
      while (acc >= STEP && state === "running") { update(STEP); acc -= STEP; }
      updateHud();
    } else if (state === "dying") {
      dyingT -= frame;
      if (dyingT <= 0) finish();
    } else if (state === "idle") {
      // attract mode: gentle scroll
      scroll += 120 * frame; runPhase += frame * 4;
    }
    stepFx(state === "dying" ? frame * 0.5 : frame);
    render(now / 1000);
  }

  /* ---------- Rendering ---------- */
  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var w = canvas.parentElement.clientWidth || W;
    scale = w / W;
    canvas.width = Math.round(W * scale * dpr);
    canvas.height = Math.round(H * scale * dpr);
  }

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function drawBackground(time) {
    var sky = ctx.createLinearGradient(0, 0, 0, GROUND);
    sky.addColorStop(0, "#07150f"); sky.addColorStop(0.55, "#123425"); sky.addColorStop(1, "#3a3415");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, GROUND);
    // stars
    stars.forEach(function (s) {
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(time * 1.6 + s.tw);
      ctx.fillStyle = "#FFF8E7"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    // moon
    var mg = ctx.createRadialGradient(760, 70, 4, 760, 70, 70);
    mg.addColorStop(0, "rgba(255,236,170,0.95)"); mg.addColorStop(0.35, "rgba(255,224,130,0.5)"); mg.addColorStop(1, "rgba(255,224,130,0)");
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(760, 70, 70, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFEFC2"; ctx.beginPath(); ctx.arc(760, 70, 22, 0, Math.PI * 2); ctx.fill();

    // far mountains
    var seg = W / (mountains.length - 1);
    var off = (scroll * 0.12) % W;
    ctx.fillStyle = "#0f2a1e";
    for (var rep = 0; rep < 2; rep++) {
      ctx.beginPath(); ctx.moveTo(rep * W - off, GROUND);
      for (var i = 0; i < mountains.length; i++) ctx.lineTo(rep * W - off + i * seg, GROUND - mountains[i]);
      ctx.lineTo(rep * W - off + W, GROUND); ctx.closePath(); ctx.fill();
    }
    // colonnade
    var cs = 110, coff = (scroll * 0.38) % (cs * columns.length);
    for (var k = 0; k < columns.length * 2; k++) {
      var col = columns[k % columns.length];
      var x = k * cs - coff;
      if (x < -40 || x > W + 40) continue;
      ctx.fillStyle = "#16382a";
      ctx.fillRect(x, GROUND - col.h, col.w, col.h);
      ctx.fillStyle = "rgba(212,175,55,0.18)";
      ctx.fillRect(x - 4, GROUND - col.h - 6, col.w + 8, 6);
      ctx.fillRect(x - 3, GROUND - 8, col.w + 6, 8);
    }
    // horizon haze
    var hz = ctx.createLinearGradient(0, GROUND - 60, 0, GROUND);
    hz.addColorStop(0, "rgba(255,224,130,0)"); hz.addColorStop(1, "rgba(255,224,130,0.12)");
    ctx.fillStyle = hz; ctx.fillRect(0, GROUND - 60, W, 60);
  }

  function drawGround() {
    var g = ctx.createLinearGradient(0, GROUND, 0, H);
    g.addColorStop(0, "#6b4423"); g.addColorStop(0.25, "#4a2c14"); g.addColorStop(1, "#24130a");
    ctx.fillStyle = g; ctx.fillRect(0, GROUND, W, H - GROUND);
    // plank seams
    var ps = 64, off = scroll % ps;
    ctx.strokeStyle = "rgba(20,10,4,0.55)"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var x = -off; x < W; x += ps) { ctx.moveTo(x, GROUND + 6); ctx.lineTo(x - 10, H); }
    ctx.stroke();
    // emerald inlay line
    ctx.fillStyle = "#0f5132"; ctx.fillRect(0, GROUND + 22, W, 6);
    ctx.fillStyle = "rgba(212,175,55,0.55)"; ctx.fillRect(0, GROUND + 21, W, 1); ctx.fillRect(0, GROUND + 28, W, 1);
    // gold edge
    var ge = ctx.createLinearGradient(0, GROUND, 0, GROUND + 5);
    ge.addColorStop(0, "#FFE082"); ge.addColorStop(1, "#B58122");
    ctx.fillStyle = ge; ctx.fillRect(0, GROUND, W, 5);
    // pits
    pits.forEach(function (pt) {
      var pg = ctx.createLinearGradient(0, GROUND, 0, H);
      pg.addColorStop(0, "#020604"); pg.addColorStop(1, "#000");
      ctx.fillStyle = pg; ctx.fillRect(pt.x, GROUND - 0.5, pt.w, H - GROUND + 1);
      ctx.fillStyle = "rgba(16,185,129,0.25)";
      ctx.fillRect(pt.x, GROUND, 3, H - GROUND); ctx.fillRect(pt.x + pt.w - 3, GROUND, 3, H - GROUND);
      ctx.fillStyle = "#B58122"; ctx.fillRect(pt.x - 3, GROUND, 3, 12); ctx.fillRect(pt.x + pt.w, GROUND, 3, 12);
    });
  }

  function drawObstacle(o) {
    if (o.hit) return;
    if (o.k === "crate" || o.k === "tall") {
      var g = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y + o.h);
      if (o.k === "crate") { g.addColorStop(0, "#3b3f4a"); g.addColorStop(1, "#111318"); }
      else { g.addColorStop(0, "#efe6d6"); g.addColorStop(0.5, "#cfc2aa"); g.addColorStop(1, "#8f846f"); }
      rr(ctx, o.x, o.y, o.w, o.h, 4); ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = "#D4A438"; ctx.lineWidth = 2; ctx.stroke();
      if (o.k === "crate") {
        ctx.beginPath(); ctx.moveTo(o.x + 4, o.y + 4); ctx.lineTo(o.x + o.w - 4, o.y + o.h - 4);
        ctx.moveTo(o.x + o.w - 4, o.y + 4); ctx.lineTo(o.x + 4, o.y + o.h - 4);
        ctx.strokeStyle = "rgba(212,164,56,0.45)"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = "#FFE082";
        [[4, 4], [o.w - 4, 4], [4, o.h - 4], [o.w - 4, o.h - 4]].forEach(function (q) { ctx.beginPath(); ctx.arc(o.x + q[0], o.y + q[1], 1.8, 0, Math.PI * 2); ctx.fill(); });
      } else {
        ctx.fillStyle = "#D4A438";
        ctx.fillRect(o.x - 3, o.y, o.w + 6, 7); ctx.fillRect(o.x - 3, o.y + o.h - 7, o.w + 6, 7);
        ctx.strokeStyle = "rgba(120,100,70,0.35)"; ctx.lineWidth = 1;
        for (var f = 1; f < 4; f++) { ctx.beginPath(); ctx.moveTo(o.x + f * o.w / 4, o.y + 8); ctx.lineTo(o.x + f * o.w / 4, o.y + o.h - 8); ctx.stroke(); }
      }
    } else if (o.k === "spikes") {
      var sw = o.w / o.n;
      for (var i = 0; i < o.n; i++) {
        var sx = o.x + i * sw;
        var sg = ctx.createLinearGradient(sx, o.y, sx + sw, GROUND);
        sg.addColorStop(0, "#4b5160"); sg.addColorStop(1, "#14161c");
        ctx.beginPath(); ctx.moveTo(sx, GROUND); ctx.lineTo(sx + sw / 2, o.y); ctx.lineTo(sx + sw, GROUND); ctx.closePath();
        ctx.fillStyle = sg; ctx.fill();
        ctx.strokeStyle = "rgba(212,164,56,0.7)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "#FFE082"; ctx.beginPath(); ctx.arc(sx + sw / 2, o.y + 2, 2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (o.k === "blade") {
      var cx = o.x + o.r, cy = o.y + o.r;
      // chain
      ctx.strokeStyle = "rgba(212,175,55,0.55)"; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - o.r); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.rot);
      ctx.beginPath();
      var teeth = 12;
      for (var tth = 0; tth < teeth * 2; tth++) {
        var a = (tth / (teeth * 2)) * Math.PI * 2, rad = tth % 2 ? o.r - 5 : o.r;
        ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      var bg = ctx.createRadialGradient(-5, -5, 2, 0, 0, o.r);
      bg.addColorStop(0, "#f8fafc"); bg.addColorStop(0.6, "#94a3b8"); bg.addColorStop(1, "#475569");
      ctx.fillStyle = bg; ctx.fill();
      ctx.strokeStyle = "#D4A438"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#B58122"; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function drawCoin(c, time) {
    var sx = Math.abs(Math.cos(c.ph));
    ctx.save(); ctx.translate(c.x, c.y);
    ctx.scale(Math.max(0.18, sx), 1);
    var g = ctx.createRadialGradient(-3, -3, 1, 0, 0, c.r);
    g.addColorStop(0, "#FFF6C8"); g.addColorStop(0.55, "#FCD34D"); g.addColorStop(1, "#B7791F");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, c.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8a5a14"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = "rgba(255,248,220,0.8)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, c.r - 3.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function drawPower(q, time) {
    var y = q.y + Math.sin(q.ph) * 6;
    var col = q.k === "shield" ? "125,211,252" : "248,113,113";
    var g = ctx.createRadialGradient(q.x, y, 2, q.x, y, 26);
    g.addColorStop(0, "rgba(" + col + ",0.9)"); g.addColorStop(0.5, "rgba(" + col + ",0.35)"); g.addColorStop(1, "rgba(" + col + ",0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, y, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b120a"; ctx.beginPath(); ctx.arc(q.x, y, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#FFE082"; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = "rgb(" + col + ")"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    if (q.k === "shield") {
      ctx.beginPath(); ctx.moveTo(q.x, y - 7); ctx.lineTo(q.x + 6, y - 4); ctx.lineTo(q.x + 5, y + 2); ctx.lineTo(q.x, y + 7); ctx.lineTo(q.x - 5, y + 2); ctx.lineTo(q.x - 6, y - 4); ctx.closePath(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(q.x, y, 6, Math.PI, 0, false); ctx.moveTo(q.x - 6, y); ctx.lineTo(q.x - 6, y + 5); ctx.moveTo(q.x + 6, y); ctx.lineTo(q.x + 6, y + 5); ctx.stroke();
    }
  }

  function limb(x1, y1, x2, y2, x3, y3, w) {
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.stroke();
  }

  function drawPlayer(time) {
    var gold = ctx.createLinearGradient(PX, 0, PX + PW + 10, 0);
    gold.addColorStop(0, "#FFF1B8"); gold.addColorStop(0.45, "#F5C542"); gold.addColorStop(1, "#A86F12");
    ctx.save();
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (invulnT > 0 && Math.floor(time * 20) % 2) ctx.globalAlpha = 0.45;
    var dark = "#8a5a14";

    // shadow
    var shadowY = GROUND + 2;
    if (!overPit(PX + 6, PX + PW - 6)) {
      var hgt = clamp((GROUND - (p.y + PH)) / 160, 0, 1);
      ctx.fillStyle = "rgba(0,0,0," + (0.35 - hgt * 0.25) + ")";
      ctx.beginPath(); ctx.ellipse(PX + PW / 2, shadowY, 18 - hgt * 8, 4, 0, 0, Math.PI * 2); ctx.fill();
    }

    if (p.sliding) {
      var by = GROUND - 14;
      ctx.strokeStyle = dark;
      limb(PX + 6, by + 2, PX - 8, by + 8, PX - 20, by + 12, 6);           // back leg
      ctx.strokeStyle = gold;
      limb(PX + 8, by + 4, PX + 22, by + 10, PX + 38, by + 12, 7);          // front leg forward
      ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(PX + 6, by + 2); ctx.lineTo(PX + 26, by - 6); ctx.stroke(); // torso
      limb(PX + 22, by - 5, PX + 12, by - 14, PX + 2, by - 18, 5);          // arm back
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(PX + 34, by - 10, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#C0392B"; ctx.beginPath(); ctx.moveTo(PX + 30, by - 18); ctx.quadraticCurveTo(PX + 22, by - 26, PX + 16, by - 18); ctx.lineTo(PX + 28, by - 14); ctx.closePath(); ctx.fill();
    } else {
      var air = !p.onGround;
      var ph = runPhase;
      var hipX = PX + PW / 2, hipY = p.y + PH - 24;
      var shX = hipX + 4, shY = p.y + 18;
      var s1 = Math.sin(ph), s2 = Math.sin(ph + Math.PI);
      function leg(s, color, w) {
        ctx.strokeStyle = color;
        if (air) {
          var tuck = p.vy < 0 ? 1 : 0.5;
          limb(hipX, hipY, hipX + 10 * s + 6, hipY + 12 * tuck + 4, hipX + 2 * s - 4, hipY + 22, w);
        } else {
          var kx = hipX + s * 12, ky = hipY + 12 - Math.max(0, -s) * 4;
          var fx2 = hipX + s * 16 - 2, fy = Math.min(GROUND, hipY + 24 - Math.max(0, s) * 6 + Math.max(0, -s) * 0);
          limb(hipX, hipY, kx, ky, fx2 - (s < 0 ? 6 : 0), fy - (s < 0 ? 6 * -s : 0), w);
        }
      }
      function arm(s, color, w) {
        ctx.strokeStyle = color;
        limb(shX, shY, shX - s * 11, shY + 10, shX - s * 15 + 6, shY + 4 - Math.abs(s) * 2, w);
      }
      leg(s2, dark, 6); arm(s1, dark, 5);
      // torso
      ctx.strokeStyle = gold; ctx.lineWidth = 13;
      ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(shX, shY + 2); ctx.stroke();
      leg(s1, gold, 7); arm(s2, gold, 5.5);
      // head + helmet
      var hx = shX + 3, hy = shY - 11;
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(hx, hy, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark; ctx.fillRect(hx + 2, hy - 1, 7, 3);
      ctx.fillStyle = "#C0392B";
      ctx.beginPath(); ctx.moveTo(hx + 2, hy - 8); ctx.quadraticCurveTo(hx - 6, hy - 18, hx - 14, hy - 6); ctx.lineTo(hx - 4, hy - 6); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // shield bubble
    if (shieldOn) {
      var sy = p.sliding ? GROUND - 16 : p.y + PH / 2;
      var sx = PX + PW / 2 + (p.sliding ? 8 : 0);
      ctx.strokeStyle = "rgba(125,211,252," + (0.55 + 0.25 * Math.sin(time * 6)) + ")";
      ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sx, sy, p.sliding ? 30 : 40, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(125,211,252,0.08)"; ctx.fill();
    }
    // magnet aura
    if (magnetT > 0) {
      var my = p.sliding ? GROUND - 16 : p.y + PH / 2;
      ctx.strokeStyle = "rgba(248,113,113," + (0.3 + 0.2 * Math.sin(time * 10)) + ")";
      ctx.lineWidth = 1.5; ctx.setLineDash([5, 6]);
      ctx.beginPath(); ctx.arc(PX + PW / 2, my, 52 + Math.sin(time * 5) * 4, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
  }

  function drawHudCanvas() {
    var x = 14, y = 14;
    function chip(label, frac, color) {
      rr(ctx, x, y, 92, 22, 11); ctx.fillStyle = "rgba(16,9,4,0.72)"; ctx.fill();
      ctx.strokeStyle = "rgba(212,175,55,0.5)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = color; ctx.font = "700 12px Outfit, 'Noto Sans JP', sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText(label, x + 9, y + 11);
      if (frac != null) { ctx.fillStyle = color; ctx.fillRect(x + 54, y + 9, 30 * clamp(frac, 0, 1), 4); }
      x += 100;
    }
    if (shieldOn) chip("🛡️", null, "#7DD3FC");
    if (magnetT > 0) chip("🧲", magnetT / 8, "#F87171");
    // speed meter
    var sp = (speed / 400);
    ctx.textAlign = "right"; ctx.textBaseline = "top"; ctx.font = "800 13px Outfit, sans-serif";
    ctx.fillStyle = "rgba(255,224,130,0.85)";
    ctx.fillText("×" + sp.toFixed(1), W - 14, 14);
  }

  function render(time) {
    if (!ctx) return;
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    ctx.save();
    if (shake > 0) ctx.translate(rand(-shake, shake), rand(-shake, shake) * 0.6);
    drawBackground(time);
    drawGround();
    if (obstacles) obstacles.forEach(drawObstacle);
    if (coins) coins.forEach(function (c) { drawCoin(c, time); });
    if (powerups) powerups.forEach(function (q) { drawPower(q, time); });
    if (p && state !== "over" && !(state === "dying" && dyingT < 0.5)) drawPlayer(time);
    if (particles) particles.forEach(function (q) {
      ctx.globalAlpha = Math.max(0, q.life / q.max); ctx.fillStyle = q.c;
      ctx.fillRect(q.x - q.s / 2, q.y - q.s / 2, q.s, q.s);
    });
    ctx.globalAlpha = 1;
    if (popups) popups.forEach(function (pp, i) {
      var a = Math.min(1, pp.life / pp.max * 2), rise = (1 - pp.life / pp.max) * 26;
      ctx.globalAlpha = a; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      var fs = pp.big ? 34 : 24;
      ctx.font = "800 " + fs + "px Outfit, 'Noto Sans JP', sans-serif";
      ctx.lineWidth = 5; ctx.strokeStyle = "rgba(20,10,4,0.85)";
      var yy = 110 - rise + i * 34;
      ctx.strokeText(pp.text, W / 2, yy); ctx.fillStyle = pp.big ? "#FFE082" : "#FFF8E7"; ctx.fillText(pp.text, W / 2, yy);
    });
    ctx.globalAlpha = 1;
    if (state === "running" || state === "paused") drawHudCanvas();
    ctx.restore();
  }

  /* ---------- HUD / overlay ---------- */
  var hudCache = {};
  function setText(el, v) { if (el && hudCache[el.id] !== v) { hudCache[el.id] = v; el.textContent = v; } }
  function updateHud() {
    setText(scoreEl, String(score || 0));
    setText(distEl, Math.floor((dist || 0) / PX_PER_M) + " " + t("unit"));
    setText(coinsEl, String(coinCount || 0));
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
    return '<button type="button" class="btn-gold" onclick="rnGame.' + action + '()">' + inner + "</button>";
  }
  function showOverlay(kind, isBest, meters) {
    if (!overlayEl) return;
    if (kind === "none") { overlayEl.hidden = true; overlayEl.innerHTML = ""; return; }
    overlayEl.hidden = false;
    if (kind === "idle") {
      overlayEl.innerHTML =
        '<div class="rn-ov-title font-cinzel">' + t("startTitle") + "</div>" +
        '<p class="rn-ov-sub">' + t("startSub") + "</p>" +
        '<div class="rn-ov-legend">' +
          '<span class="rn-legend-pill">' + t("legJump") + "</span>" +
          '<span class="rn-legend-pill">' + t("legSlide") + "</span>" +
          '<span class="rn-legend-pill">' + t("legCoin") + "</span>" +
          '<span class="rn-legend-pill">' + t("legPower") + "</span>" +
        "</div>" +
        '<p class="rn-ov-hint">' + t("legTouch") + "</p>" +
        btn("play", t("startBtn"), "start");
      return;
    }
    if (kind === "paused") {
      overlayEl.innerHTML = '<div class="rn-ov-title font-cinzel">' + t("pauseTitle") + "</div>" +
        '<p class="rn-ov-sub">' + t("pauseSub") + "</p>" + btn("play", t("resumeBtn"), "togglePause");
      return;
    }
    if (kind === "over") {
      overlayEl.innerHTML =
        '<div class="rn-ov-title font-cinzel">' + t("overTitle") + "</div>" +
        '<div class="rn-ov-score">' + score + "</div>" +
        (isBest ? '<div class="rn-rank-pill dr-fx-stamp">' + t("newBest") + "</div>" : "") +
        '<p class="rn-ov-sub">' + t("overSub", { s: score, d: meters, c: coinCount }) + "</p>" +
        btn("restart", t("againBtn"), "start");
      if (window.DRChallenge) {
        window.DRChallenge.mount(overlayEl, {
          gameId: "endless-runner", rawScore: score, displayScore: String(score), unit: "pts", direction: "higher",
          rank: isBest ? t("newBest") : "",
          stats: [{ label: "Distance", value: meters + " " + t("unit") }, { label: "Coins", value: String(coinCount) }]
        });
      }
    }
  }

  /* ---------- Flow ---------- */
  function start() {
    audio();
    reset();
    state = "running";
    acc = 0; lastTime = performance.now();
    showOverlay("none");
    updateHud();
    if (shellEl && shellEl.focus) { try { shellEl.focus({ preventScroll: true }); } catch (_) { shellEl.focus(); } }
  }
  function togglePause() {
    if (state === "running") { state = "paused"; jumpHeld = slideHeld = false; showOverlay("paused"); }
    else if (state === "paused") { state = "running"; lastTime = performance.now(); acc = 0; showOverlay("none"); }
    updateHud();
  }
  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem("dr_runner_sound", soundOn ? "1" : "0"); } catch (_) {}
    syncSoundBtn();
    if (soundOn) sfx.coin();
  }
  function syncSoundBtn() {
    if (!soundBtnEl) return;
    if (window.DRIcons && window.DRIcons.setSound) window.DRIcons.setSound(soundBtnEl, soundOn);
    else soundBtnEl.setAttribute("aria-pressed", soundOn ? "true" : "false");
  }

  /* ---------- Input ---------- */
  function isTypingTarget(e) {
    var el = e.target;
    return el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
  }
  function onKeyDown(e) {
    if (isTypingTarget(e)) return;
    var k = e.key;
    var focused = shellEl && (document.activeElement === shellEl || shellEl.contains(document.activeElement));
    if (state === "running" && ["ArrowUp", "ArrowDown", " ", "Spacebar"].indexOf(k) > -1) e.preventDefault();
    if ((k === "p" || k === "P" || k === "Escape") && (state === "running" || state === "paused")) {
      if (k === "Escape" && document.body.classList.contains("dr-fs-active") && state !== "running") return;
      togglePause(); return;
    }
    if ((state === "idle" || state === "over") && focused && (k === " " || k === "Enter" || k === "ArrowUp")) {
      e.preventDefault(); start(); return;
    }
    if (state !== "running" || e.repeat) return;
    if (k === " " || k === "Spacebar" || k === "ArrowUp" || k === "w" || k === "W") jumpPress();
    else if (k === "ArrowDown" || k === "s" || k === "S") slidePress(false);
  }
  function onKeyUp(e) {
    var k = e.key;
    if (k === " " || k === "Spacebar" || k === "ArrowUp" || k === "w" || k === "W") jumpRelease();
    else if (k === "ArrowDown" || k === "s" || k === "S") slideRelease();
  }

  function bindTouch() {
    var wrap = canvas.parentElement;
    var tp = null;
    wrap.addEventListener("pointerdown", function (e) {
      if (e.target !== canvas || state !== "running") return;
      e.preventDefault();
      tp = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), slid: false, jumped: false };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      // jump immediately unless the gesture turns into a swipe-down within a few ms (handled in move)
      jumpPress(); tp.jumped = true;
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!tp || e.pointerId !== tp.id || tp.slid) return;
      var dy = e.clientY - tp.y0, dx = e.clientX - tp.x0;
      if (dy > 26 && dy > Math.abs(dx)) {
        tp.slid = true;
        jumpRelease();
        slidePress(true);
      }
    });
    function end(e) {
      if (!tp || e.pointerId !== tp.id) return;
      if (!tp.slid) jumpRelease();
      tp = null;
    }
    wrap.addEventListener("pointerup", end);
    wrap.addEventListener("pointercancel", end);
  }

  function bindPad() {
    if (!shellEl) return;
    var jb = shellEl.querySelector('.rn-pad-btn[data-act="jump"]');
    var sb = shellEl.querySelector('.rn-pad-btn[data-act="slide"]');
    function hook(b, down, up) {
      if (!b) return;
      b.addEventListener("pointerdown", function (e) { e.preventDefault(); audio(); b.classList.add("is-pressed"); if (state === "idle" || state === "over") return; down(); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, function () { b.classList.remove("is-pressed"); up(); }); });
      b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    }
    hook(jb, jumpPress, jumpRelease);
    hook(sb, function () { slidePress(false); }, slideRelease);
  }

  /* ---------- Init ---------- */
  function init() {
    shellEl = document.getElementById("rnApp");
    canvas = document.getElementById("rnCanvas");
    if (!shellEl || !canvas) return;
    ctx = canvas.getContext("2d");
    overlayEl = document.getElementById("rnOverlay");
    scoreEl = document.getElementById("rnScore");
    distEl = document.getElementById("rnDist");
    coinsEl = document.getElementById("rnCoins");
    bestEl = document.getElementById("rnBest");
    pauseBtnEl = document.getElementById("rnPauseBtn");
    soundBtnEl = document.getElementById("rnSoundBtn");
    try { best = parseInt(localStorage.getItem("dr_runner_best") || "0", 10) || 0; } catch (_) { best = 0; }
    try { soundOn = localStorage.getItem("dr_runner_sound") !== "0"; } catch (_) {}
    reset();
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    document.addEventListener("visibilitychange", function () { if (document.hidden && state === "running") togglePause(); });
    window.addEventListener("blur", function () { jumpHeld = false; slideHeld = false; });
    bindTouch();
    bindPad();
    syncSoundBtn();
    updateHud();
    showOverlay("idle");
    requestAnimationFrame(loop);
  }

  window.rnGame = { start: start, togglePause: togglePause, toggleSound: toggleSound };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
