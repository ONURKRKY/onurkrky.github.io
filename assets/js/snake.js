/* Darkrock Studio — Royal Emerald & Gold Snake Engine (60-FPS Interpolated + Foley) */
(function () {
  const GRID = 20;
  const BASE_TICK_MS = 142;
  const MIN_TICK_MS = 74;
  const COMBO_WINDOW_MS = 4600;
  const CROWN_LIFE_MS = 7500;
  const CHILL_LIFE_MS = 6500;
  const CHILL_DURATION_MS = 5500;

  const I18N = {
    tr: {
      startTitle: "Kraliyet Yılanı",
      startSub: "Yakut elmaları topla, kombo zincirini ×5'e çıkar ve altın taç elmaları yakala. Duvarlara ve kuyruğuna çarpma!",
      startBtn: "Oyunu Başlat",
      pauseTitle: "Oyun Duraklatıldı",
      pauseSub: "Hazır olduğunda aynı tempodan devam edebilirsin.",
      resumeBtn: "Devam Et",
      overTitle: "Oyun Bitti!",
      newBest: "🏆 Yeni Rekor!",
      overSub: "Skor: {s} • Uzunluk: {l} • En yüksek kombo: ×{c}",
      againBtn: "Tekrar Oyna",
      modeClassic: "🏰 Klasik Duvar",
      modePortal: "🌀 Portal Geçişi",
      legApple: "🍎 Yakut +10",
      legCrown: "👑 Taç +50",
      legChill: "❄️ Buz +30 (Yavaşlatır)",
      chillText: "❄️ YAVAŞ",
      slowPop: "❄️ YAVAŞLADI!",
      pauseBtn: "⏸ Duraklat",
      resumeShort: "▶ Devam"
    },
    en: {
      startTitle: "Royal Serpent Snake",
      startSub: "Collect ruby apples, build up to a ×5 streak, and catch golden crown apples before they vanish!",
      startBtn: "Start Game",
      pauseTitle: "Game Paused",
      pauseSub: "Pick up right where you left off whenever you are ready.",
      resumeBtn: "Resume",
      overTitle: "Game Over!",
      newBest: "🏆 New High Score!",
      overSub: "Score: {s} • Length: {l} • Peak streak: ×{c}",
      againBtn: "Play Again",
      modeClassic: "🏰 Classic Walls",
      modePortal: "🌀 Portal Wrap",
      legApple: "🍎 Ruby +10",
      legCrown: "👑 Crown +50",
      legChill: "❄️ Chill +30 (Slows)",
      chillText: "❄️ CHILL",
      slowPop: "❄️ CHILL SLOW!",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Resume"
    },
    es: {
      startTitle: "Serpiente Real",
      startSub: "Recoge manzanas rubí, sube la racha hasta ×5 y atrapa la corona dorada antes de que desaparezca.",
      startBtn: "Iniciar Juego",
      pauseTitle: "Juego en Pausa",
      pauseSub: "Continúa desde donde lo dejaste cuando estés listo.",
      resumeBtn: "Continuar",
      overTitle: "¡Fin de la Partida!",
      newBest: "🏆 ¡Nuevo Récord!",
      overSub: "Puntos: {s} • Longitud: {l} • Racha máx.: ×{c}",
      againBtn: "Jugar de Nuevo",
      modeClassic: "🏰 Muros Clásicos",
      modePortal: "🌀 Modo Portal",
      legApple: "🍎 Rubí +10",
      legCrown: "👑 Corona +50",
      legChill: "❄️ Hielo +30 (Frena)",
      chillText: "❄️ LENTO",
      slowPop: "❄️ ¡FRENO!",
      pauseBtn: "⏸ Pausa",
      resumeShort: "▶ Seguir"
    },
    de: {
      startTitle: "Königliche Schlange",
      startSub: "Sammle Rubin-Äpfel, baue eine ×5-Serie auf und schnapp dir goldene Kronenäpfel vor Ablauf der Zeit!",
      startBtn: "Spiel starten",
      pauseTitle: "Spiel pausiert",
      pauseSub: "Mach genau dort weiter, wo du aufgehört hast.",
      resumeBtn: "Fortsetzen",
      overTitle: "Spiel vorbei!",
      newBest: "🏆 Neuer Rekord!",
      overSub: "Punkte: {s} • Länge: {l} • Beste Serie: ×{c}",
      againBtn: "Nochmal spielen",
      modeClassic: "🏰 Klassische Wände",
      modePortal: "🌀 Portal-Modus",
      legApple: "🍎 Rubin +10",
      legCrown: "👑 Krone +50",
      legChill: "❄️ Eis +30 (Bremst)",
      chillText: "❄️ EIS",
      slowPop: "❄️ LANGSAM!",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Weiter"
    },
    pt: {
      startTitle: "Serpente Real",
      startSub: "Colete maçãs rubi, suba o combo até ×5 e pegue a maçã coroa dourada antes que ela suma!",
      startBtn: "Iniciar Jogo",
      pauseTitle: "Jogo Pausado",
      pauseSub: "Continue exatamente de onde parou quando estiver pronto.",
      resumeBtn: "Continuar",
      overTitle: "Fim de Jogo!",
      newBest: "🏆 Novo Recorde!",
      overSub: "Pontos: {s} • Comprimento: {l} • Combo máx.: ×{c}",
      againBtn: "Jogar Novamente",
      modeClassic: "🏰 Paredes Clássicas",
      modePortal: "🌀 Modo Portal",
      legApple: "🍎 Rubi +10",
      legCrown: "👑 Coroa +50",
      legChill: "❄️ Gelo +30 (Desacelera)",
      chillText: "❄️ LENTO",
      slowPop: "❄️ LENTO!",
      pauseBtn: "⏸ Pausar",
      resumeShort: "▶ Retomar"
    },
    ar: {
      startTitle: "الأفعى الملكية",
      startSub: "اجمع تفاح الياقوت، ارفع سلسلة التتابع إلى ×5، والتقط التفاحة الذهبية قبل اختفائها!",
      startBtn: "ابدأ اللعب",
      pauseTitle: "اللعبة متوقفة",
      pauseSub: "تابع من نفس النقطة وقتما تكون مستعداً.",
      resumeBtn: "متابعة",
      overTitle: "انتهت اللعبة!",
      newBest: "🏆 رقم قياسي جديد!",
      overSub: "النقاط: {s} • الطول: {l} • أعلى تتابع: ×{c}",
      againBtn: "العب مجدداً",
      modeClassic: "🏰 جدران كلاسيكية",
      modePortal: "🌀 عبور البوابات",
      legApple: "🍎 ياقوت +10",
      legCrown: "👑 تاج +50",
      legChill: "❄️ ثلج +30 (إبطاء)",
      chillText: "❄️ بطء",
      slowPop: "❄️ إبطاء!",
      pauseBtn: "⏸ إيقاف",
      resumeShort: "▶ استئناف"
    },
    fr: {
      startTitle: "Serpent Royal",
      startSub: "Collectez les pommes rubis, montez votre série jusqu'à ×5 et attrapez la couronne dorée avant qu'elle ne disparaisse !",
      startBtn: "Jouer",
      pauseTitle: "Jeu en Pause",
      pauseSub: "Reprenez exactement où vous vous êtes arrêté.",
      resumeBtn: "Reprendre",
      overTitle: "Partie Terminée !",
      newBest: "🏆 Nouveau Record !",
      overSub: "Score : {s} • Longueur : {l} • Série max : ×{c}",
      againBtn: "Rejouer",
      modeClassic: "🏰 Murs Classiques",
      modePortal: "🌀 Mode Portail",
      legApple: "🍎 Rubis +10",
      legCrown: "👑 Couronne +50",
      legChill: "❄️ Glace +30 (Ralentit)",
      chillText: "❄️ LENT",
      slowPop: "❄️ RALENTI !",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Reprendre"
    },
    ja: {
      startTitle: "ロイヤルスネーク",
      startSub: "ルビーリンゴを集めて×5コンボを繋ぎ、消える前に黄金の王冠をキャッチしよう！",
      startBtn: "ゲーム開始",
      pauseTitle: "一時停止中",
      pauseSub: "準備ができたらそのまま続きから再開できます。",
      resumeBtn: "再開",
      overTitle: "ゲームオーバー！",
      newBest: "🏆 新記録達成！",
      overSub: "スコア: {s} • 長さ: {l} • 最大コンボ: ×{c}",
      againBtn: "もう一度遊ぶ",
      modeClassic: "🏰 クラシック壁",
      modePortal: "🌀 ポータル",
      legApple: "🍎 ルビー +10",
      legCrown: "👑 王冠 +50",
      legChill: "❄️ 氷 +30 (減速)",
      chillText: "❄️ スロー",
      slowPop: "❄️ スロー発動！",
      pauseBtn: "⏸ 一時停止",
      resumeShort: "▶ 再開"
    },
    ru: {
      startTitle: "Королевская Змейка",
      startSub: "Собирайте рубиновые яблоки, разгоняйте комбо до ×5 и ловите золотую корону, пока она не исчезла!",
      startBtn: "Начать игру",
      pauseTitle: "Пауза",
      pauseSub: "Продолжите с того же места, когда будете готовы.",
      resumeBtn: "Продолжить",
      overTitle: "Игра окончена!",
      newBest: "🏆 Новый рекорд!",
      overSub: "Счёт: {s} • Длина: {l} • Макс. комбо: ×{c}",
      againBtn: "Играть снова",
      modeClassic: "🏰 Классика",
      modePortal: "🌀 Порталы",
      legApple: "🍎 Рубин +10",
      legCrown: "👑 Корона +50",
      legChill: "❄️ Лёд +30 (Замедление)",
      chillText: "❄️ МЕДЛ.",
      slowPop: "❄️ ЗАМЕДЛЕНИЕ!",
      pauseBtn: "⏸ Пауза",
      resumeShort: "▶ Далее"
    }
  };

  const DIRS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
  };

  let shell = null;
  let canvas = null;
  let ctx = null;
  let overlayEl = null;
  let scoreEl = null;
  let lenEl = null;
  let comboEl = null;
  let comboFillEl = null;
  let bestEl = null;
  let chillBadgeEl = null;
  let soundBtnEl = null;
  let pauseBtnEl = null;
  let lang = "en";

  let mode = "classic";
  let state = "idle"; // idle | running | paused | over
  let soundOn = true;
  let audioCtx = null;
  let masterComp = null;
  let masterFilter = null;
  let echoInput = null;

  let segments = [];
  let dir = { x: 1, y: 0 };
  let inputQueue = [];
  let ruby = null;
  let crown = null;
  let chill = null;

  let score = 0;
  let applesEaten = 0;
  let combo = 1;
  let maxCombo = 1;
  let lastEatAt = 0;
  let chillUntil = 0;
  let chompUntil = 0;
  let hitstopUntil = 0;
  let screenFlash = 0;
  let overAnimStart = 0;
  let overOverlayPending = false;
  let overIsBest = false;
  let shakeFrames = 0;

  let particles = [];
  let rings = [];
  let floaters = [];
  let gulpWaves = [];

  let lastTickAt = 0;
  let lastFrameAt = 0;
  let rafId = null;
  let boardPx = 560;
  let dpr = 1;

  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;

  function t(key, vars) {
    const dict = I18N[lang] || I18N.en;
    let s = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace("{" + k + "}", String(vars[k]));
      });
    }
    return s;
  }

  function bestKey(m) {
    return "dr_snake_best_" + (m || mode);
  }

  function getBest(m) {
    try {
      const v = parseInt(localStorage.getItem(bestKey(m)) || "0", 10);
      return isNaN(v) ? 0 : v;
    } catch (_) {
      return 0;
    }
  }

  function saveBest(val) {
    try {
      localStorage.setItem(bestKey(), String(val));
    } catch (_) {}
  }

  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
      try {
        masterComp = audioCtx.createDynamicsCompressor();
        masterComp.threshold.setValueAtTime(-12, audioCtx.currentTime);
        masterComp.ratio.setValueAtTime(4, audioCtx.currentTime);
        masterComp.connect(audioCtx.destination);
      } catch (_) {
        masterComp = audioCtx.destination;
      }
      try {
        if (audioCtx.createBiquadFilter) {
          masterFilter = audioCtx.createBiquadFilter();
          masterFilter.type = "lowpass";
          masterFilter.frequency.setValueAtTime(1750, audioCtx.currentTime);
          masterFilter.Q.setValueAtTime(0.7, audioCtx.currentTime);
          masterFilter.connect(masterComp || audioCtx.destination);
        } else {
          masterFilter = masterComp || audioCtx.destination;
        }
      } catch (_) {
        masterFilter = masterComp || audioCtx.destination;
      }
      try {
        if (audioCtx.createDelay && audioCtx.createBiquadFilter) {
          const delay = audioCtx.createDelay(0.5);
          delay.delayTime.setValueAtTime(0.068, audioCtx.currentTime);
          const lp = audioCtx.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.setValueAtTime(1100, audioCtx.currentTime);
          const fb = audioCtx.createGain();
          fb.gain.setValueAtTime(0.15, audioCtx.currentTime);
          const wet = audioCtx.createGain();
          wet.gain.setValueAtTime(0.16, audioCtx.currentTime);
          delay.connect(lp);
          lp.connect(fb);
          fb.connect(delay);
          lp.connect(wet);
          wet.connect(masterComp || audioCtx.destination);
          echoInput = delay;
        }
      } catch (_) {
        echoInput = null;
      }
    }
    if (audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  function playTone(freq0, freq1, dur, type, vol, delay) {
    if (!soundOn) return;
    const c = ensureAudio();
    if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const safeType = (type === "sine" || type === "triangle") ? type : "sine";
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = safeType;
    osc.frequency.setValueAtTime(freq0, t0);
    if (freq1 && freq1 !== freq0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq1), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.18, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(masterFilter || masterComp || c.destination);
    if (echoInput) { try { g.connect(echoInput); } catch (_) {} }
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function playCrunchNoise(vol) {
    if (!soundOn) return;
    const c = ensureAudio();
    if (!c || !c.createBuffer) return;
    const len = Math.floor(c.sampleRate * 0.055);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filt = c.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.value = 1350;
    filt.Q.value = 1.2;
    const g = c.createGain();
    g.gain.value = vol || 0.16;
    src.connect(filt);
    filt.connect(g);
    g.connect(masterFilter || masterComp || c.destination);
    src.start(c.currentTime);
  }

  function sfxTurn() {
    playTone(230, 295, 0.048, "sine", 0.055, 0);
  }

  function sfxEatRuby(cMult) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0];
    const root = scale[Math.min(cMult - 1, scale.length - 1)];
    playCrunchNoise(0.14);
    playTone(root, root * 1.02, 0.15, "sine", 0.2, 0);
    playTone(root * 1.5, root * 1.5, 0.12, "triangle", 0.11, 0.022);
  }

  function sfxEatCrown() {
    playCrunchNoise(0.16);
    [783.99, 987.77, 1174.66, 1567.98].forEach(function (f, i) {
      playTone(f, f, 0.2, i === 3 ? "sine" : "triangle", 0.19, i * 0.055);
    });
  }

  function sfxEatChill() {
    playTone(880, 1174.66, 0.18, "sine", 0.17, 0);
    playTone(1318.51, 1567.98, 0.22, "triangle", 0.12, 0.05);
  }

  function sfxCrash() {
    playTone(135, 68, 0.18, "sine", 0.18, 0);
    if (window.DRReflexFX && window.DRReflexFX.playSoftLoss) {
      window.DRReflexFX.playSoftLoss(soundOn);
    } else {
      [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
        playTone(f, f * 0.99, 0.26, "sine", 0.16, 0.04 + i * 0.095);
      });
    }
  }

  function sfxNewBest() {
    if (window.DRReflexFX) {
      window.DRReflexFX.playVictory(soundOn);
    } else {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        playTone(f, f, 0.22, "triangle", 0.22, i * 0.08);
      });
    }
  }

  function randomEmptyCell() {
    const occ = new Set();
    segments.forEach(function (s) { occ.add(s.x + "," + s.y); });
    if (ruby) occ.add(ruby.x + "," + ruby.y);
    if (crown) occ.add(crown.x + "," + crown.y);
    if (chill) occ.add(chill.x + "," + chill.y);

    const free = [];
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (!occ.has(x + "," + y)) free.push({ x: x, y: y });
      }
    }
    if (!free.length) return null;
    return free[Math.floor(Math.random() * free.length)];
  }

  function resetBoard() {
    const cy = Math.floor(GRID / 2);
    segments = [
      { x: 6, y: cy, prevX: 5, prevY: cy },
      { x: 5, y: cy, prevX: 4, prevY: cy },
      { x: 4, y: cy, prevX: 3, prevY: cy },
      { x: 3, y: cy, prevX: 2, prevY: cy }
    ];
    dir = { x: 1, y: 0 };
    inputQueue = [];
    score = 0;
    applesEaten = 0;
    combo = 1;
    maxCombo = 1;
    lastEatAt = 0;
    chillUntil = 0;
    chompUntil = 0;
    hitstopUntil = 0;
    screenFlash = 0;
    overAnimStart = 0;
    overOverlayPending = false;
    overIsBest = false;
    shakeFrames = 0;
    particles = [];
    rings = [];
    floaters = [];
    gulpWaves = [];
    crown = null;
    chill = null;
    ruby = randomEmptyCell() || { x: 14, y: cy };
    syncStats(Date.now());
  }

  function getTickMs(now) {
    const accel = Math.min(BASE_TICK_MS - MIN_TICK_MS, applesEaten * 2.15);
    const chillOffset = now < chillUntil ? 28 : 0;
    return Math.max(MIN_TICK_MS, BASE_TICK_MS - accel + chillOffset);
  }

  function queueDirection(cand) {
    if (!cand || state !== "running") return;
    const ref = inputQueue.length > 0 ? inputQueue[inputQueue.length - 1] : dir;
    if (cand.x === ref.x && cand.y === ref.y) return;
    if (cand.x === -ref.x && cand.y === -ref.y) return;
    if (inputQueue.length < 2) {
      inputQueue.push({ x: cand.x, y: cand.y });
      sfxTurn();
    }
  }

  function spawnBurst(gx, gy, colorA, colorB, count) {
    const cell = boardPx / GRID;
    const cx = (gx + 0.5) * cell;
    const cy = (gy + 0.5) * cell;
    rings.push({ x: cx, y: cy, r: cell * 0.25, maxR: cell * 2.2, alpha: 0.95, color: colorA });
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const spd = 1.6 + Math.random() * 3.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.2 + Math.random() * 3.1,
        alpha: 1,
        color: i % 2 === 0 ? colorA : colorB
      });
    }
  }

  function addFloater(gx, gy, text, color) {
    const cell = boardPx / GRID;
    floaters.push({
      x: (gx + 0.5) * cell,
      y: (gy + 0.35) * cell,
      text: text,
      color: color || "#FFE082",
      alpha: 1,
      vy: -0.95
    });
  }

  function tickLogic(now) {
    if (inputQueue.length > 0) {
      const next = inputQueue.shift();
      if (!(next.x === -dir.x && next.y === -dir.y)) {
        dir = next;
      }
    }

    if (combo > 1 && now - lastEatAt > COMBO_WINDOW_MS) {
      combo = 1;
    }

    if (crown && now >= crown.expiresAt) crown = null;
    if (chill && now >= chill.expiresAt) chill = null;

    let nx = segments[0].x + dir.x;
    let ny = segments[0].y + dir.y;

    if (mode === "portal") {
      nx = (nx + GRID) % GRID;
      ny = (ny + GRID) % GRID;
    } else if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
      triggerGameOver(now);
      return;
    }

    const eatRuby = ruby && nx === ruby.x && ny === ruby.y;
    const eatCrown = crown && nx === crown.x && ny === crown.y;
    const eatChill = chill && nx === chill.x && ny === chill.y;
    const growing = !!(eatRuby || eatCrown || eatChill);

    // Tail-chase safety: exclude final segment when not growing
    const checkCount = growing ? segments.length : segments.length - 1;
    for (let i = 0; i < checkCount; i++) {
      if (segments[i].x === nx && segments[i].y === ny) {
        triggerGameOver(now);
        return;
      }
    }

    const tail = segments[segments.length - 1];
    const oldTail = { x: tail.x, y: tail.y, prevX: tail.prevX, prevY: tail.prevY };

    for (let i = segments.length - 1; i >= 1; i--) {
      segments[i].prevX = segments[i].x;
      segments[i].prevY = segments[i].y;
      segments[i].x = segments[i - 1].x;
      segments[i].y = segments[i - 1].y;
    }
    segments[0].prevX = segments[0].x;
    segments[0].prevY = segments[0].y;
    segments[0].x = nx;
    segments[0].y = ny;

    if (growing) {
      segments.push({ x: oldTail.x, y: oldTail.y, prevX: oldTail.x, prevY: oldTail.y });
      chompUntil = now + 220;
      gulpWaves.push({
        pos: 0.2,
        color: eatCrown ? "#FDE047" : (eatChill ? "#7DD3FC" : "#FFE082"),
        amp: eatCrown ? 0.34 : 0.24
      });

      if (lastEatAt > 0 && now - lastEatAt <= COMBO_WINDOW_MS) {
        combo = Math.min(5, combo + 1);
      } else {
        combo = 1;
      }
      if (combo > maxCombo) maxCombo = combo;
      lastEatAt = now;

      if (eatRuby) {
        applesEaten += 1;
        const pts = 10 * combo;
        score += pts;
        sfxEatRuby(combo);
        spawnBurst(nx, ny, "#FB7185", "#FFE082", 18);
        addFloater(nx, ny, "+" + pts + (combo > 1 ? " ×" + combo : ""), "#FFE082");
        ruby = randomEmptyCell();
        if (!ruby) {
          triggerGameOver(now, true);
          return;
        }
        if (applesEaten % 5 === 0 && !crown) {
          const cPos = randomEmptyCell();
          if (cPos) crown = { x: cPos.x, y: cPos.y, bornAt: now, expiresAt: now + CROWN_LIFE_MS };
        }
        if (applesEaten % 9 === 0 && !chill && getTickMs(now) < 120) {
          const sPos = randomEmptyCell();
          if (sPos) chill = { x: sPos.x, y: sPos.y, bornAt: now, expiresAt: now + CHILL_LIFE_MS };
        }
        if (applesEaten % 10 === 0 && window.DRReflexFX && canvas && canvas.parentElement) {
          (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(canvas.parentElement, 22);
        }
      }

      if (eatCrown) {
        const ptsC = 50 * combo;
        score += ptsC;
        hitstopUntil = now + 52;
        screenFlash = 0.36;
        sfxEatCrown();
        spawnBurst(nx, ny, "#FFE082", "#F59E0B", 24);
        addFloater(nx, ny, "+" + ptsC + " 👑", "#FDE047");
        crown = null;
      }

      if (eatChill) {
        const ptsS = 30 * combo;
        score += ptsS;
        chillUntil = now + CHILL_DURATION_MS;
        sfxEatChill();
        spawnBurst(nx, ny, "#38BDF8", "#E0F2FE", 20);
        addFloater(nx, ny, t("slowPop"), "#7DD3FC");
        chill = null;
      }
    }

    syncStats(now);
  }

  function triggerGameOver(now, victory) {
    state = "over";
    shakeFrames = victory ? 0 : 7;
    const prevBest = getBest();
    const isBest = score > prevBest && score > 0;
    if (isBest) saveBest(score);

    overAnimStart = now;
    overOverlayPending = true;
    overIsBest = isBest;

    if (victory || isBest) {
      sfxNewBest();
      if (window.DRReflexFX && canvas && canvas.parentElement) {
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(canvas.parentElement, 32);
      }
    } else {
      sfxCrash();
    }

    if (!victory) {
      spawnBurst(segments[0].x, segments[0].y, "#F59E0B", "#FFE082", 22);
    }
    syncStats(now);
    if (!window.requestAnimationFrame) {
      overOverlayPending = false;
      showOverlay("over", isBest);
    }
  }

  function syncStats(now) {
    if (scoreEl) scoreEl.textContent = String(score);
    if (lenEl) lenEl.textContent = String(segments.length);
    if (comboEl) comboEl.textContent = "×" + combo;
    if (bestEl) bestEl.textContent = String(Math.max(getBest(), score));
    if (chillBadgeEl) {
      const chillActive = state === "running" && now < chillUntil;
      chillBadgeEl.classList.toggle("is-active", chillActive);
    }
    if (comboFillEl) {
      if (state === "running" && lastEatAt > 0 && combo >= 1) {
        const rem = Math.max(0, 1 - (now - lastEatAt) / COMBO_WINDOW_MS);
        comboFillEl.style.width = Math.round(rem * 100) + "%";
      } else {
        comboFillEl.style.width = "0%";
      }
    }
    if (pauseBtnEl) {
      const pLbl = state === "paused" ? t("resumeShort") : t("pauseBtn");
      const pIco = state === "paused" ? "play" : "pause";
      if (window.DRIcons) window.DRIcons.set(pauseBtnEl, pIco, pLbl);
      else pauseBtnEl.textContent = pLbl;
    }
  }

  function showOverlay(kind, isBest) {
    if (!overlayEl) return;
    if (overlayEl.style) {
      overlayEl.style.position = "";
      overlayEl.style.overflow = "";
    }
    if (kind === "none") {
      overlayEl.hidden = true;
      overlayEl.innerHTML = "";
      return;
    }
    overlayEl.hidden = false;

    if (kind === "idle") {
      overlayEl.innerHTML =
        '<div class="sn-ov-title font-cinzel">' + t("startTitle") + "</div>" +
        '<p class="sn-ov-sub">' + t("startSub") + "</p>" +
        '<div class="sn-ov-legend">' +
          '<span class="sn-legend-pill">' + t("legApple") + "</span>" +
          '<span class="sn-legend-pill">' + t("legCrown") + "</span>" +
          '<span class="sn-legend-pill">' + t("legChill") + "</span>" +
        "</div>" +
        '<button type="button" class="btn-gold" onclick="snGame.start()">' + (window.DRIcons ? window.DRIcons.html("play", t("startBtn")) : t("startBtn")) + "</button>";
      return;
    }

    if (kind === "paused") {
      overlayEl.innerHTML =
        '<div class="sn-ov-title font-cinzel">' + t("pauseTitle") + "</div>" +
        '<p class="sn-ov-sub">' + t("pauseSub") + "</p>" +
        '<button type="button" class="btn-gold" onclick="snGame.togglePause()">' + (window.DRIcons ? window.DRIcons.html("play", t("resumeBtn")) : t("resumeBtn")) + "</button>";
      return;
    }

    if (kind === "over") {
      const rankHtml = isBest
        ? '<div class="sn-rank-pill dr-fx-stamp">' + t("newBest") + "</div>"
        : "";
      overlayEl.innerHTML =
        '<div class="sn-ov-title font-cinzel">' + t("overTitle") + "</div>" +
        '<div class="sn-ov-score">' + score + "</div>" +
        rankHtml +
        '<p class="sn-ov-sub">' + t("overSub", { s: score, l: segments.length, c: maxCombo }) + "</p>" +
        '<button type="button" class="btn-gold" onclick="snGame.start()">' + (window.DRIcons ? window.DRIcons.html("restart", t("againBtn")) : t("againBtn")) + "</button>";
      if (window.DRChallenge) {
        window.DRChallenge.mount(overlayEl, {
          gameId: "snake",
          rawScore: score,
          displayScore: String(score),
          unit: "pts",
          direction: "higher",
          rank: isBest ? t("newBest") : "",
          stats: [
            { label: "Length", value: String(segments.length) },
            { label: "Max Combo", value: "×" + maxCombo }
          ]
        });
      }
    }
  }

  function roundRectPath(c, x, y, w, h, r) {
    if (c.roundRect) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      return;
    }
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function lerpPos(seg, alpha) {
    const dx = seg.x - seg.prevX;
    const dy = seg.y - seg.prevY;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      return { x: seg.x, y: seg.y };
    }
    return { x: seg.prevX + dx * alpha, y: seg.prevY + dy * alpha };
  }

  function drawBackground(cell, now) {
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#0D3D24" : "#092E1B";
        ctx.fillRect(x * cell, y * cell, cell + 0.4, cell + 0.4);
      }
    }

    // Subtle radial tabletop spotlight + vignette
    const grad = ctx.createRadialGradient(
      boardPx * 0.5, boardPx * 0.45, boardPx * 0.1,
      boardPx * 0.5, boardPx * 0.5, boardPx * 0.72
    );
    grad.addColorStop(0, "rgba(52, 211, 153, 0.08)");
    grad.addColorStop(1, "rgba(2, 12, 7, 0.44)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, boardPx, boardPx);

    // Border indicator for Portal vs Classic + frost glow during Chill
    ctx.save();
    if (now < chillUntil && state === "running") {
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, boardPx - 4, boardPx - 4);
    } else if (mode === "portal") {
      ctx.strokeStyle = "rgba(246, 196, 69, 0.48)";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 8]);
      ctx.strokeRect(2, 2, boardPx - 4, boardPx - 4);
    }
    ctx.restore();
  }

  function drawRubyApple(item, cell, now) {
    if (!item) return;
    const bob = Math.sin(now * 0.0055) * (cell * 0.065);
    const cx = (item.x + 0.5) * cell;
    const cy = (item.y + 0.54) * cell + bob;
    const r = cell * 0.39;

    ctx.save();
    // Soft ruby aura
    const aura = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.95);
    aura.addColorStop(0, "rgba(244, 63, 94, 0.44)");
    aura.addColorStop(1, "rgba(244, 63, 94, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.95, 0, Math.PI * 2);
    ctx.fill();

    // Grounded drop shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.88, r * 0.72, r * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Organic sculpted two-lobed apple silhouette
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.62);
    ctx.bezierCurveTo(cx + r * 0.42, cy - r * 1.05, cx + r * 1.08, cy - r * 0.52, cx + r * 0.92, cy + r * 0.22);
    ctx.bezierCurveTo(cx + r * 0.78, cy + r * 0.88, cx + r * 0.26, cy + r * 0.96, cx, cy + r * 0.82);
    ctx.bezierCurveTo(cx - r * 0.26, cy + r * 0.96, cx - r * 0.78, cy + r * 0.88, cx - r * 0.92, cy + r * 0.22);
    ctx.bezierCurveTo(cx - r * 1.08, cy - r * 0.52, cx - r * 0.42, cy - r * 1.05, cx, cy - r * 0.62);
    ctx.closePath();

    const body = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.32, r * 0.08, cx, cy + r * 0.05, r * 1.08);
    body.addColorStop(0, "#FF99AC");
    body.addColorStop(0.28, "#E11D48");
    body.addColorStop(0.75, "#9F1239");
    body.addColorStop(1, "#5E0A22");
    ctx.fillStyle = body;
    ctx.fill();

    // Subtle warm golden bounce-light rim
    ctx.strokeStyle = "rgba(251, 191, 36, 0.78)";
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Recessed stem cleft shadow
    ctx.fillStyle = "rgba(69, 5, 22, 0.55)";
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * 0.58, r * 0.24, r * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Curved carved walnut stem
    ctx.strokeStyle = "#92400E";
    ctx.lineWidth = Math.max(1.8, r * 0.19);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.58);
    ctx.quadraticCurveTo(cx + r * 0.08, cy - r * 0.98, cx + r * 0.22, cy - r * 1.08);
    ctx.stroke();
    ctx.strokeStyle = "#F59E0B";
    ctx.lineWidth = Math.max(0.8, r * 0.06);
    ctx.stroke();

    // Layered veined emerald leaves
    ctx.save();
    ctx.translate(cx + r * 0.14, cy - r * 0.88);
    ctx.rotate(-0.42);
    const leafG = ctx.createLinearGradient(0, -r * 0.2, r * 0.65, r * 0.2);
    leafG.addColorStop(0, "#86EFAC");
    leafG.addColorStop(0.55, "#16A34A");
    leafG.addColorStop(1, "#14532D");
    ctx.fillStyle = leafG;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(r * 0.34, -r * 0.28, r * 0.66, -r * 0.02);
    ctx.quadraticCurveTo(r * 0.34, r * 0.24, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(254, 240, 138, 0.65)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(r * 0.06, 0);
    ctx.lineTo(r * 0.52, -r * 0.01);
    ctx.stroke();
    ctx.restore();

    // Small accent bud leaf
    ctx.save();
    ctx.translate(cx - r * 0.06, cy - r * 0.82);
    ctx.rotate(2.45);
    ctx.fillStyle = "#22C55E";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(r * 0.2, -r * 0.15, r * 0.38, 0);
    ctx.quadraticCurveTo(r * 0.2, r * 0.15, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Glossy lacquer specular crescent + sparkle dot
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.36, cy - r * 0.24, r * 0.22, r * 0.12, -0.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.beginPath();
    ctx.arc(cx - r * 0.2, cy - r * 0.45, r * 0.075, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCrownApple(item, cell, now) {
    if (!item) return;
    const frac = Math.max(0, (item.expiresAt - now) / CROWN_LIFE_MS);
    const pulse = 1 + Math.sin(now * 0.01) * 0.065;
    const cx = (item.x + 0.5) * cell;
    const cy = (item.y + 0.54) * cell;
    const r = cell * 0.4 * pulse;

    ctx.save();
    // Golden aura
    const aura = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.9);
    aura.addColorStop(0, "rgba(250, 204, 21, 0.38)");
    aura.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Depleting circular countdown ring
    ctx.strokeStyle = "rgba(255, 224, 130, 0.22)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, cell * 0.47, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#FDE047";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, cell * 0.47, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
    ctx.stroke();

    // Royal crimson velvet cap peeking inside the crown
    const capGrad = ctx.createRadialGradient(cx, cy - r * 0.18, r * 0.08, cx, cy + r * 0.1, r * 0.72);
    capGrad.addColorStop(0, "#F43F5E");
    capGrad.addColorStop(0.6, "#9F1239");
    capGrad.addColorStop(1, "#4C0519");
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.04, r * 0.58, Math.PI, 0);
    ctx.fill();

    // Sculpted 3-point Royal Gold Crown body
    const cw = r * 0.92;
    const baseBot = cy + r * 0.54;
    const baseTop = cy + r * 0.18;
    const crGrad = ctx.createLinearGradient(cx - cw, cy, cx + cw, cy);
    crGrad.addColorStop(0, "#92400E");
    crGrad.addColorStop(0.28, "#FDE047");
    crGrad.addColorStop(0.52, "#FEF9C3");
    crGrad.addColorStop(0.76, "#D97706");
    crGrad.addColorStop(1, "#78350F");

    ctx.fillStyle = crGrad;
    ctx.strokeStyle = "#FEF08A";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - cw * 0.78, baseBot);
    ctx.lineTo(cx - cw * 0.98, cy - r * 0.46);
    ctx.lineTo(cx - cw * 0.42, cy - r * 0.04);
    ctx.lineTo(cx, cy - r * 0.78);
    ctx.lineTo(cx + cw * 0.42, cy - r * 0.04);
    ctx.lineTo(cx + cw * 0.98, cy - r * 0.46);
    ctx.lineTo(cx + cw * 0.78, baseBot);
    ctx.quadraticCurveTo(cx, baseBot + r * 0.14, cx - cw * 0.78, baseBot);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Embossed lower gold band
    ctx.strokeStyle = "#78350F";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - cw * 0.76, baseTop + r * 0.1);
    ctx.quadraticCurveTo(cx, baseTop + r * 0.22, cx + cw * 0.76, baseTop + r * 0.1);
    ctx.stroke();

    // Golden pearl finials on crown peaks
    [[cx - cw * 0.98, cy - r * 0.48], [cx, cy - r * 0.8], [cx + cw * 0.98, cy - r * 0.48]].forEach(function (pt) {
      ctx.fillStyle = "#FEF9C3";
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], r * 0.13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#B45309";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    });

    // Embedded Ruby & Emerald jewels along the band
    const jewels = [
      { x: cx - cw * 0.44, c: "#34D399" },
      { x: cx, c: "#FB7185" },
      { x: cx + cw * 0.44, c: "#34D399" }
    ];
    jewels.forEach(function (j) {
      ctx.fillStyle = j.c;
      ctx.beginPath();
      ctx.arc(j.x, baseBot - r * 0.12, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FEF9C3";
      ctx.lineWidth = 0.7;
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawChillGem(item, cell, now) {
    if (!item) return;
    const frac = Math.max(0, (item.expiresAt - now) / CHILL_LIFE_MS);
    const cx = (item.x + 0.5) * cell;
    const cy = (item.y + 0.5) * cell + Math.sin(now * 0.007) * (cell * 0.05);
    const r = cell * 0.37;

    ctx.save();
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, cell * 0.46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
    ctx.stroke();

    // Luminous 6-pointed frost star rays
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(now * 0.0008);
    ctx.strokeStyle = "rgba(186, 230, 253, 0.8)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let s = 0; s < 3; s++) {
      const a = (s * Math.PI) / 3;
      const dx = Math.cos(a) * r * 1.05;
      const dy = Math.sin(a) * r * 1.05;
      ctx.beginPath();
      ctx.moveTo(-dx, -dy);
      ctx.lineTo(dx, dy);
      ctx.stroke();
    }
    ctx.restore();

    // Faceted 6-point sapphire crystal core
    const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    grad.addColorStop(0, "#F0F9FF");
    grad.addColorStop(0.45, "#38BDF8");
    grad.addColorStop(1, "#0369A1");
    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 3;
      const px = cx + Math.cos(a) * r * 0.78;
      const py = cy + Math.sin(a) * r * 0.78;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#E0F2FE";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Inner crown table facet
    ctx.strokeStyle = "rgba(255, 255, 255, 0.58)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 3;
      const px = cx + Math.cos(a) * r * 0.4;
      const py = cy + Math.sin(a) * r * 0.4;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function drawSnake(cell, alpha, now) {
    if (!segments.length) return;
    const pts = segments.map(function (seg) {
      const p = lerpPos(seg, alpha);
      return { x: (p.x + 0.5) * cell, y: (p.y + 0.5) * cell };
    });

    const chilled = now < chillUntil && state === "running";
    const overWaveProgress = state === "over" && overAnimStart > 0
      ? Math.min(1.25, (now - overAnimStart) / 550)
      : 0;

    // Body segments from tail to neck
    for (let i = pts.length - 1; i >= 1; i--) {
      const ratio = 1 - i / Math.max(pts.length, 4);
      let gulpBoost = 0;
      let gulpColor = null;
      for (let w = 0; w < gulpWaves.length; w++) {
        const gw = gulpWaves[w];
        const b = Math.exp(-Math.pow(i - gw.pos, 2) * 0.55) * gw.amp;
        if (b > gulpBoost) {
          gulpBoost = b;
          gulpColor = gw.color;
        }
      }
      const radius = cell * (0.24 + 0.2 * ratio) * (1 + gulpBoost);
      const segFade = overWaveProgress > 0
        ? Math.max(0.28, 1 - Math.max(0, overWaveProgress * pts.length - i) * 0.14)
        : 1;
      const isGoldFade = overWaveProgress > 0 && i <= overWaveProgress * pts.length;
      const p0 = pts[i];
      const p1 = pts[i - 1];
      const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);

      ctx.save();
      ctx.globalAlpha = segFade;

      // Draw smooth rounded bridge only if adjacent (skip across portal wraps)
      if (dist < cell * 2.1) {
        ctx.strokeStyle = isGoldFade ? "#92400E" : (chilled ? "#0284C7" : "#065F46");
        ctx.lineWidth = radius * 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      const grad = ctx.createRadialGradient(
        p0.x - radius * 0.28, p0.y - radius * 0.3, radius * 0.1,
        p0.x, p0.y, radius
      );
      if (isGoldFade) {
        grad.addColorStop(0, "#FEF3C7");
        grad.addColorStop(0.55, "#F59E0B");
        grad.addColorStop(1, "#78350F");
      } else if (chilled) {
        grad.addColorStop(0, "#BAE6FD");
        grad.addColorStop(0.55, "#0EA5E9");
        grad.addColorStop(1, "#075985");
      } else if (i % 2 === 0) {
        grad.addColorStop(0, "#6EE7B7");
        grad.addColorStop(0.55, "#10B981");
        grad.addColorStop(1, "#064E3B");
      } else {
        grad.addColorStop(0, "#FDE68A");
        grad.addColorStop(0.55, "#34D399");
        grad.addColorStop(1, "#065F46");
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p0.x, p0.y, radius, 0, Math.PI * 2);
      ctx.fill();

      if (gulpBoost > 0.08 && gulpColor) {
        ctx.strokeStyle = gulpColor;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Tapered pointed tail tip on final segment
      if (i === pts.length - 1 && dist < cell * 2.1) {
        const tailAng = Math.atan2(p0.y - p1.y, p0.x - p1.x);
        ctx.save();
        ctx.translate(p0.x, p0.y);
        ctx.rotate(tailAng);
        ctx.fillStyle = isGoldFade ? "#D97706" : (chilled ? "#0284C7" : "#064E3B");
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.82);
        ctx.quadraticCurveTo(radius * 1.4, 0, radius * 1.65, 0);
        ctx.quadraticCurveTo(radius * 1.4, 0, 0, radius * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Rotated golden-rimmed dorsal diamond scale aligned to segment direction
      if (i % 2 === 1 && i < pts.length - 1 && dist < cell * 2.1) {
        const sAng = Math.atan2(p1.y - p0.y, p1.x - p0.x);
        ctx.save();
        ctx.translate(p0.x, p0.y);
        ctx.rotate(sAng);
        ctx.fillStyle = "rgba(254, 240, 138, 0.85)";
        ctx.strokeStyle = "rgba(180, 83, 9, 0.72)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(radius * 0.55, 0);
        ctx.lineTo(0, radius * 0.34);
        ctx.lineTo(-radius * 0.45, 0);
        ctx.lineTo(0, -radius * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // Sculpted Serpent Head
    const hp = pts[0];
    const ang = Math.atan2(dir.y, dir.x);
    const chompBoost = now < chompUntil ? 1.13 : 1;
    const hr = cell * 0.47 * chompBoost;

    ctx.save();
    ctx.translate(hp.x, hp.y);
    ctx.rotate(ang);

    // Animated forked tongue when close to any food
    let nearFood = false;
    [ruby, crown, chill].forEach(function (f) {
      if (f && Math.hypot(f.x - segments[0].x, f.y - segments[0].y) <= 3.6) {
        nearFood = true;
      }
    });
    if ((nearFood || Math.sin(now * 0.006) > 0.72) && state === "running") {
      const ext = hr * (0.55 + Math.sin(now * 0.025) * 0.22);
      ctx.strokeStyle = "#FB7185";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hr * 0.85, 0);
      ctx.lineTo(hr * 0.85 + ext, 0);
      ctx.lineTo(hr * 0.85 + ext + 4, -3.5);
      ctx.moveTo(hr * 0.85 + ext, 0);
      ctx.lineTo(hr * 0.85 + ext + 4, 3.5);
      ctx.stroke();
    }

    // Head shadow + emerald-gold gradient
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(2, 3, hr * 1.08, hr * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();

    const hGrad = ctx.createRadialGradient(-hr * 0.25, -hr * 0.25, hr * 0.1, 0, 0, hr * 1.15);
    hGrad.addColorStop(0, chilled ? "#E0F2FE" : "#A7F3D0");
    hGrad.addColorStop(0.5, chilled ? "#0EA5E9" : "#10B981");
    hGrad.addColorStop(1, chilled ? "#075985" : "#064E3B");
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, hr * 1.08, hr * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#F6C445";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Royal golden brow chevron crest + twin nostril accents
    ctx.strokeStyle = "rgba(254, 240, 138, 0.85)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-hr * 0.32, -hr * 0.28);
    ctx.lineTo(hr * 0.08, 0);
    ctx.lineTo(-hr * 0.32, hr * 0.28);
    ctx.stroke();

    ctx.fillStyle = "rgba(20, 24, 33, 0.55)";
    ctx.beginPath();
    ctx.arc(hr * 0.82, -hr * 0.16, 1.3, 0, Math.PI * 2);
    ctx.arc(hr * 0.82, hr * 0.16, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    const ex = hr * 0.32;
    const ey = hr * 0.44;
    if (state === "over") {
      ctx.strokeStyle = "#FFE082";
      ctx.lineWidth = 2;
      [-ey, ey].forEach(function (yy) {
        ctx.beginPath();
        ctx.moveTo(ex - 3, yy - 3);
        ctx.lineTo(ex + 3, yy + 3);
        ctx.moveTo(ex + 3, yy - 3);
        ctx.lineTo(ex - 3, yy + 3);
        ctx.stroke();
      });
    } else {
      const lookX = ruby ? Math.max(-1, Math.min(1, (ruby.x - segments[0].x) * 0.2)) : 0.6;
      const lookY = ruby ? Math.max(-1, Math.min(1, (ruby.y - segments[0].y) * 0.2)) : 0;
      [-ey, ey].forEach(function (yy) {
        ctx.fillStyle = "#FEF08A";
        ctx.beginPath();
        ctx.arc(ex, yy, hr * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#141821";
        ctx.beginPath();
        ctx.arc(ex + 1.2 + lookX, yy + lookY, hr * 0.12, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  }

  function drawFX() {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.r += 2.2;
      r.alpha -= 0.045;
      if (r.alpha <= 0) {
        rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = r.alpha;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.alpha -= 0.032;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y += f.vy;
      f.alpha -= 0.022;
      if (f.alpha <= 0) {
        floaters.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.font = "800 " + Math.max(13, Math.round(boardPx * 0.03)) + "px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#141821";
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  function render(now, alpha, dtSec) {
    if (!ctx) return;
    const dt = dtSec || 0.016;
    for (let i = gulpWaves.length - 1; i >= 0; i--) {
      gulpWaves[i].pos += dt * 13.5;
      if (gulpWaves[i].pos > segments.length + 1.5) gulpWaves.splice(i, 1);
    }
    if (screenFlash > 0) screenFlash = Math.max(0, screenFlash - dt * 1.8);

    const cell = boardPx / GRID;
    ctx.save();
    if (shakeFrames > 0) {
      const mag = shakeFrames * 0.85;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      shakeFrames -= 1;
    }
    drawBackground(cell, now);
    drawRubyApple(ruby, cell, now);
    drawCrownApple(crown, cell, now);
    drawChillGem(chill, cell, now);
    drawSnake(cell, alpha, now);
    drawFX();
    if (screenFlash > 0.01) {
      ctx.fillStyle = "rgba(255, 224, 130, " + (screenFlash * 0.45).toFixed(3) + ")";
      ctx.fillRect(0, 0, boardPx, boardPx);
    }
    ctx.restore();
  }

  function loop(ts) {
    const now = Date.now();
    const dt = lastFrameAt ? Math.min(0.032, Math.max(0.001, (ts - lastFrameAt) / 1000)) : 0.016;
    let alpha = 1;
    if (state === "running") {
      if (now >= hitstopUntil) {
        const tickMs = getTickMs(now);
        if (now - lastTickAt >= tickMs) {
          lastTickAt = now;
          tickLogic(now);
        }
        alpha = state === "running" ? Math.min(1, (now - lastTickAt) / getTickMs(now)) : 1;
      }
      syncStats(now);
    } else if (state === "over" && overOverlayPending && now - overAnimStart >= 550) {
      overOverlayPending = false;
      showOverlay("over", overIsBest);
      if (window.DRReflexFX && window.DRReflexFX.shimmer && overlayEl && overlayEl.querySelector) {
        const badge = overlayEl.querySelector(".sn-rank-pill, .sn-ov-title");
        if (badge) window.DRReflexFX.shimmer(badge);
      }
    }
    render(now, alpha, dt);
    lastFrameAt = ts;
    rafId = window.requestAnimationFrame(loop);
  }

  function resizeCanvas() {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect ? canvas.parentElement.getBoundingClientRect() : { width: 560 };
    boardPx = Math.max(260, Math.round(rect.width || 560));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(boardPx * dpr);
    canvas.height = Math.round(boardPx * dpr);
    if (ctx && ctx.setTransform) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    render(Date.now(), 1);
  }

  function start() {
    resetBoard();
    state = "running";
    lastTickAt = Date.now();
    showOverlay("none");
    syncStats(lastTickAt);
    playTone(440, 620, 0.12, "sine", 0.14, 0);
  }

  function togglePause() {
    if (state === "running") {
      state = "paused";
      showOverlay("paused");
      syncStats(Date.now());
    } else if (state === "paused") {
      state = "running";
      lastTickAt = Date.now();
      showOverlay("none");
      syncStats(lastTickAt);
    }
  }

  function setMode(nextMode) {
    if (nextMode !== "classic" && nextMode !== "portal") return;
    mode = nextMode;
    document.querySelectorAll(".sn-mode-btn").forEach(function (b) {
      const active = b.getAttribute("data-mode") === mode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    resetBoard();
    if (state === "running" || state === "paused") {
      state = "idle";
    }
    showOverlay("idle");
    syncStats(Date.now());
    render(Date.now(), 1);
  }

  function syncSoundUi() {
    if (!soundBtnEl) return;
    if (window.DRIcons) window.DRIcons.setSound(soundBtnEl, soundOn);
    else soundBtnEl.textContent = soundOn ? "ON" : "OFF";
  }

  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem("dr_snake_sound", soundOn ? "1" : "0"); } catch (_) {}
    syncSoundUi();
    if (soundOn) sfxTurn();
  }

  function pressDir(key) {
    if (state === "idle") start();
    if (DIRS[key]) queueDirection(DIRS[key]);
  }

  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("keydown", function (e) {
      const k = e.key;
      let mapped = null;
      if (k === "ArrowUp" || k === "w" || k === "W") mapped = DIRS.up;
      else if (k === "ArrowDown" || k === "s" || k === "S") mapped = DIRS.down;
      else if (k === "ArrowLeft" || k === "a" || k === "A") mapped = DIRS.left;
      else if (k === "ArrowRight" || k === "d" || k === "D") mapped = DIRS.right;

      if (mapped) {
        if (state === "running" || (shell && shell.contains(document.activeElement))) {
          e.preventDefault();
        }
        if (state === "idle" && shell && shell.contains(document.activeElement)) {
          start();
        }
        queueDirection(mapped);
        return;
      }

      if (k === "p" || k === "P" || k === "Escape") {
        if (state === "running" || state === "paused") togglePause();
      } else if (k === " " || k === "Enter") {
        if ((state === "idle" || state === "over") && shell && shell.contains(document.activeElement)) {
          e.preventDefault();
          start();
        }
      }
    });

    if (canvas) {
      canvas.addEventListener("touchstart", function (e) {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchActive = true;
        }
      }, { passive: true });

      canvas.addEventListener("touchmove", function (e) {
        if (state === "running") e.preventDefault();
        if (!touchActive || !e.touches || !e.touches.length || state !== "running") return;
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        const thresh = 24;
        if (Math.abs(dx) < thresh && Math.abs(dy) < thresh) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          queueDirection(dx > 0 ? DIRS.right : DIRS.left);
        } else {
          queueDirection(dy > 0 ? DIRS.down : DIRS.up);
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: false });

      canvas.addEventListener("touchend", function () {
        touchActive = false;
      }, { passive: true });
    }

    document.querySelectorAll(".sn-dpad-btn[data-dir]").forEach(function (btn) {
      const d = btn.getAttribute("data-dir");
      btn.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        btn.classList.add("is-pressed");
        pressDir(d);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
        btn.addEventListener(ev, function () {
          btn.classList.remove("is-pressed");
        });
      });
    });

    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", function () {
        if (document.hidden && state === "running") togglePause();
      });
    }
  }

  function init() {
    shell = document.getElementById("snApp");
    canvas = document.getElementById("snCanvas");
    if (!shell || !canvas) return;
    ctx = canvas.getContext("2d");
    lang = (shell.getAttribute("data-lang") || "en").toLowerCase().slice(0, 2);

    overlayEl = document.getElementById("snOverlay");
    scoreEl = document.getElementById("snScore");
    lenEl = document.getElementById("snLen");
    comboEl = document.getElementById("snCombo");
    comboFillEl = document.getElementById("snComboFill");
    bestEl = document.getElementById("snBest");
    chillBadgeEl = document.getElementById("snChillBadge");
    soundBtnEl = document.getElementById("snSoundBtn");
    pauseBtnEl = document.getElementById("snPauseBtn");

    try {
      soundOn = localStorage.getItem("dr_snake_sound") !== "0";
    } catch (_) {
      soundOn = true;
    }
    syncSoundUi();

    resetBoard();
    resizeCanvas();
    showOverlay("idle");
    bindEvents();
    if (window.requestAnimationFrame) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  window.snGame = {
    start: start,
    togglePause: togglePause,
    setMode: setMode,
    toggleSound: toggleSound,
    pressDir: pressDir
  };

  window._snTest = {
    init: init,
    stepTick: function (nowMs) { tickLogic(nowMs || Date.now()); },
    renderFrame: function () { render(Date.now(), 0.5); },
    getState: function () {
      return {
        state: state,
        mode: mode,
        score: score,
        applesEaten: applesEaten,
        combo: combo,
        dir: dir,
        queueLen: inputQueue.length,
        segments: segments.map(function (s) { return { x: s.x, y: s.y, prevX: s.prevX, prevY: s.prevY }; }),
        ruby: ruby,
        crown: crown,
        chill: chill
      };
    },
    setDebugState: function (patch) {
      if (patch.segments) segments = patch.segments;
      if (patch.dir) dir = patch.dir;
      if (patch.ruby !== undefined) ruby = patch.ruby;
      if (patch.crown !== undefined) crown = patch.crown;
      if (patch.chill !== undefined) chill = patch.chill;
      if (patch.applesEaten !== undefined) applesEaten = patch.applesEaten;
      if (patch.state !== undefined) state = patch.state;
      if (patch.mode !== undefined) mode = patch.mode;
    },
    queueDir: queueDirection
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
