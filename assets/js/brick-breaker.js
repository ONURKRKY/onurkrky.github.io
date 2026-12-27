/* Darkrock Studio — Royal Brick Breaker Engine (4x Sub-Stepped Physics + Foley) */
(function () {
  const LW = 600;
  const LH = 700;
  const SUBSTEPS = 4;
  const COLS = 9;
  const BRICK_W = 58;
  const BRICK_H = 24;
  const BRICK_GAP = 5;
  const GRID_LEFT = Math.round((LW - (COLS * BRICK_W + (COLS - 1) * BRICK_GAP)) / 2);
  const GRID_TOP = 64;
  const PADDLE_Y = LH - 60;
  const PADDLE_H = 16;
  const BASE_PADDLE_W = 108;
  const BALL_R = 9;
  const BASE_SPEED = 450;

  // Color themes per brick type
  const BRICK_TYPES = {
    R: { hp: 1, pts: 15, c0: "#FDA4AF", c1: "#E11D48", c2: "#881337", rim: "#FECDD3" }, // Ruby
    S: { hp: 1, pts: 15, c0: "#93C5FD", c1: "#2563EB", c2: "#1E3A8A", rim: "#DBEAFE" }, // Sapphire
    E: { hp: 1, pts: 15, c0: "#6EE7B7", c1: "#059669", c2: "#064E3B", rim: "#D1FAE5" }, // Emerald
    A: { hp: 1, pts: 20, c0: "#D8B4FE", c1: "#9333EA", c2: "#581C87", rim: "#F3E8FF" }, // Amethyst
    G: { hp: 2, pts: 35, c0: "#FEF08A", c1: "#D97706", c2: "#78350F", rim: "#FDE047" }, // Armored Gold (2 HP)
    M: { hp: 3, pts: 55, c0: "#E2E8F0", c1: "#64748B", c2: "#1E293B", rim: "#F6C445" }, // Heavy Armor (3 HP)
    B: { hp: 1, pts: 40, c0: "#FDBA74", c1: "#EA580C", c2: "#7C2D12", rim: "#FDE047", bomb: true } // Bomb Brick
  };

  // 5 handcrafted royal layouts (`.` = empty)
  const LEVELS = [
    [
      "RRRRRRRRR",
      "SSSSSSSSS",
      "EEEEBEEEE",
      "AAAAAAAAA",
      ".GGGGGGG."
    ],
    [
      "G.R.B.R.G",
      "GSSSSSSSG",
      ".EEEMEEE.",
      "..AAAAA..",
      "RRRR.RRRR",
      ".S.B.B.S."
    ],
    [
      "MMGGGGMMM",
      "R.S.B.S.R",
      "EEEEEEEEE",
      "AA.M.M.AA",
      "RRRRBRRRR",
      "..SSSSS.."
    ],
    [
      ".G.M.M.G.",
      "RRBSSSBBR",
      "EEEEEEEEE",
      "AABMMMBAA",
      "GGGG.GGGG",
      "R.S.E.S.R"
    ],
    [
      "MMBMMMBMM",
      "GGGGGGGGG",
      "RRSAAASRR",
      "E.B.M.B.E",
      "SSSSASSSS",
      "RRRRGRRRR"
    ]
  ];

  const I18N = {
    tr: {
      startTitle: "Tuğla Kırma",
      startSub: "Zümrüt masada mücevher tuğlaları kır, bomba zincirleri patlat ve ateş topu / çoklu top güçlerini yakala!",
      startBtn: "Oyunu Başlat",
      pauseTitle: "Oyun Duraklatıldı",
      pauseSub: "Raket pozisyonun hazır. Kaldığın yerden devam et.",
      resumeBtn: "Devam Et",
      lvlTitle: "Bölüm {n} Tamamlandı!",
      lvlSub: "Tebrikler! Raket hızını koru ve sonraki seviyede komboyu büyüt.",
      nextBtn: "Sonraki Bölüm",
      overTitle: "Oyun Bitti!",
      newBest: "🏆 Yeni Rekor!",
      overSub: "Skor: {s} • Ulaşılan Bölüm: {l}",
      againBtn: "Tekrar Oyna",
      tapLaunch: "👆 Fırlatmak İçin Dokun / Tıkla",
      legMulti: "×3 Çoklu Top",
      legFire: "🔥 Ateş Topu",
      legWide: "↔ Geniş Raket",
      legMagnet: "🧲 Mıknatıs",
      pwrWide: "↔ Geniş",
      pwrFire: "🔥 Ateş",
      pwrMagnet: "🧲 Mıknatıs",
      pauseBtn: "⏸ Duraklat",
      resumeShort: "▶ Devam",
      trackHint: "Kaydır & Fırlat",
      boom: "💥 PATLAMA!"
    },
    en: {
      startTitle: "Brick Breaker",
      startSub: "Shatter faceted gem bricks across emerald velvet, trigger bomb chains, and catch multi-ball & fireball capsules!",
      startBtn: "Start Game",
      pauseTitle: "Game Paused",
      pauseSub: "Paddle ready whenever you want to resume.",
      resumeBtn: "Resume",
      lvlTitle: "Level {n} Cleared!",
      lvlSub: "Brilliant clears! Carry your streak into the next stage.",
      nextBtn: "Next Level",
      overTitle: "Game Over!",
      newBest: "🏆 New High Score!",
      overSub: "Score: {s} • Level Reached: {l}",
      againBtn: "Play Again",
      tapLaunch: "👆 Tap / Click or Press Space to Launch",
      legMulti: "×3 Multi-Ball",
      legFire: "🔥 Fireball",
      legWide: "↔ Wide Paddle",
      legMagnet: "🧲 Magnet",
      pwrWide: "↔ Wide",
      pwrFire: "🔥 Fireball",
      pwrMagnet: "🧲 Magnet",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Resume",
      trackHint: "Slide to Steer • Tap to Launch",
      boom: "💥 BOOM!"
    },
    es: {
      startTitle: "Rompe Ladrillos",
      startSub: "¡Destroza gemas, provoca explosiones en cadena y atrapa cápsulas de bola múltiple y bola de fuego!",
      startBtn: "Iniciar Juego",
      pauseTitle: "Juego en Pausa",
      pauseSub: "Continúa desde el mismo nivel cuando estés listo.",
      resumeBtn: "Continuar",
      lvlTitle: "¡Nivel {n} Completado!",
      lvlSub: "¡Excelente puntería! Prepárate para la siguiente ronda.",
      nextBtn: "Siguiente Nivel",
      overTitle: "¡Fin de la Partida!",
      newBest: "🏆 ¡Nuevo Récord!",
      overSub: "Puntos: {s} • Nivel alcanzado: {l}",
      againBtn: "Jugar de Nuevo",
      tapLaunch: "👆 Toca / Haz Clic para Lanzar",
      legMulti: "×3 Multibola",
      legFire: "🔥 Bola Fuego",
      legWide: "↔ Pala Ancha",
      legMagnet: "🧲 Imán",
      pwrWide: "↔ Ancha",
      pwrFire: "🔥 Fuego",
      pwrMagnet: "🧲 Imán",
      pauseBtn: "⏸ Pausa",
      resumeShort: "▶ Seguir",
      trackHint: "Desliza para Mover • Toca para Lanzar",
      boom: "💥 ¡BUM!"
    },
    de: {
      startTitle: "Brick Breaker",
      startSub: "Zerschmettere Edelstein-Steine, zünde Bombenketten und fange Multiball- & Feuerball-Kapseln auf!",
      startBtn: "Spiel starten",
      pauseTitle: "Spiel pausiert",
      pauseSub: "Setze dein Spiel genau hier fort.",
      resumeBtn: "Fortsetzen",
      lvlTitle: "Level {n} Geschafft!",
      lvlSub: "Stark abgeräumt! Auf in die nächste Runde.",
      nextBtn: "Nächstes Level",
      overTitle: "Spiel vorbei!",
      newBest: "🏆 Neuer Rekord!",
      overSub: "Punkte: {s} • Erreichtes Level: {l}",
      againBtn: "Nochmal spielen",
      tapLaunch: "👆 Zum Starten Tippen / Klicken",
      legMulti: "×3 Multiball",
      legFire: "🔥 Feuerball",
      legWide: "↔ Breites Paddel",
      legMagnet: "🧲 Magnet",
      pwrWide: "↔ Breit",
      pwrFire: "🔥 Feuer",
      pwrMagnet: "🧲 Magnet",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Weiter",
      trackHint: "Ziehen zum Steuern • Tippen zum Start",
      boom: "💥 WUMM!"
    },
    pt: {
      startTitle: "Quebra-Tijolos",
      startSub: "Quebre blocos de joias, ative explosões em cadeia e pegue cápsulas de bola tripla e bola de fogo!",
      startBtn: "Iniciar Jogo",
      pauseTitle: "Jogo Pausado",
      pauseSub: "Continue exatamente desta fase quando quiser.",
      resumeBtn: "Continuar",
      lvlTitle: "Fase {n} Concluída!",
      lvlSub: "Excelente! Prepare-se para o próximo desafio.",
      nextBtn: "Próxima Fase",
      overTitle: "Fim de Jogo!",
      newBest: "🏆 Novo Recorde!",
      overSub: "Pontos: {s} • Fase alcançada: {l}",
      againBtn: "Jogar Novamente",
      tapLaunch: "👆 Toque / Clique para Lançar",
      legMulti: "×3 Tripla",
      legFire: "🔥 Bola Fogo",
      legWide: "↔ Barra Larga",
      legMagnet: "🧲 Ímã",
      pwrWide: "↔ Larga",
      pwrFire: "🔥 Fogo",
      pwrMagnet: "🧲 Ímã",
      pauseBtn: "⏸ Pausar",
      resumeShort: "▶ Retomar",
      trackHint: "Deslize para Mover • Toque para Lançar",
      boom: "💥 BUM!"
    },
    ar: {
      startTitle: "محطم الطوب",
      startSub: "حطّم أحجار الجواهر، وفجّر القنابل المتسلسلة، والتقط كبسولات الكرات المتعددة وكرة النار!",
      startBtn: "ابدأ اللعب",
      pauseTitle: "اللعبة متوقفة",
      pauseSub: "تابع من نفس المرحلة وقتما تكون مستعداً.",
      resumeBtn: "متابعة",
      lvlTitle: "تم اجتياز المرحلة {n}!",
      lvlSub: "أداء رائع! استعد للمرحلة التالية.",
      nextBtn: "المرحلة التالية",
      overTitle: "انتهت اللعبة!",
      newBest: "🏆 رقم قياسي جديد!",
      overSub: "النقاط: {s} • المرحلة: {l}",
      againBtn: "العب مجدداً",
      tapLaunch: "👆 المس أو انقر للإطلاق",
      legMulti: "×3 كرات",
      legFire: "🔥 كرة نار",
      legWide: "↔ مضرب عريض",
      legMagnet: "🧲 مغناطيس",
      pwrWide: "↔ عريض",
      pwrFire: "🔥 نار",
      pwrMagnet: "🧲 مغناطيس",
      pauseBtn: "⏸ إيقاف",
      resumeShort: "▶ استئناف",
      trackHint: "اسحب للتحريك • المس للإطلاق",
      boom: "💥 انفجار!"
    },
    fr: {
      startTitle: "Casse-Briques",
      startSub: "Brisez les briques de gemmes sur le velours émeraude, déclenchez des bombes et attrapez multiballes & boules de feu !",
      startBtn: "Jouer",
      pauseTitle: "Jeu en Pause",
      pauseSub: "Votre raquette est prête pour reprendre la partie.",
      resumeBtn: "Reprendre",
      lvlTitle: "Niveau {n} Terminé !",
      lvlSub: "Superbe ! Gardez le rythme pour le niveau suivant.",
      nextBtn: "Niveau Suivant",
      overTitle: "Partie Terminée !",
      newBest: "🏆 Nouveau Record !",
      overSub: "Score : {s} • Niveau atteint : {l}",
      againBtn: "Rejouer",
      tapLaunch: "👆 Touchez / Cliquez pour Lancer",
      legMulti: "×3 Multiballe",
      legFire: "🔥 Boule de Feu",
      legWide: "↔ Raquette Large",
      legMagnet: "🧲 Aimant",
      pwrWide: "↔ Large",
      pwrFire: "🔥 Feu",
      pwrMagnet: "🧲 Aimant",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Reprendre",
      trackHint: "Glissez pour Diriger • Touchez pour Lancer",
      boom: "💥 BOUM !"
    },
    ja: {
      startTitle: "ブロック崩し",
      startSub: "宝石ブロックを砕き、爆弾連鎖を起こしてマルチボールやファイアボールを獲得しよう！",
      startBtn: "ゲーム開始",
      pauseTitle: "一時停止中",
      pauseSub: "準備ができたら同じステージから再開できます。",
      resumeBtn: "再開",
      lvlTitle: "ステージ {n} クリア！",
      lvlSub: "お見事！次のステージへ進もう。",
      nextBtn: "次のステージ",
      overTitle: "ゲームオーバー！",
      newBest: "🏆 新記録達成！",
      overSub: "スコア: {s} • 到達ステージ: {l}",
      againBtn: "もう一度遊ぶ",
      tapLaunch: "👆 タップ / クリックで発射",
      legMulti: "×3 マルチ",
      legFire: "🔥 ファイア",
      legWide: "↔ ワイド",
      legMagnet: "🧲 マグネット",
      pwrWide: "↔ ワイド",
      pwrFire: "🔥 ファイア",
      pwrMagnet: "🧲 磁石",
      pauseBtn: "⏸ 一時停止",
      resumeShort: "▶ 再開",
      trackHint: "スライドで移動 • タップで発射",
      boom: "💥 ドカン！"
    },
    ru: {
      startTitle: "Классический Арканоид",
      startSub: "Разбивайте самоцветные блоки, взрывайте бомбы цепной реакцией и ловите усиления шара!",
      startBtn: "Начать игру",
      pauseTitle: "Пауза",
      pauseSub: "Продолжите с того же уровня в любой момент.",
      resumeBtn: "Продолжить",
      lvlTitle: "Уровень {n} пройден!",
      lvlSub: "Отлично! Переходите на следующий этап.",
      nextBtn: "След. уровень",
      overTitle: "Игра окончена!",
      newBest: "🏆 Новый рекорд!",
      overSub: "Счёт: {s} • Уровень: {l}",
      againBtn: "Играть снова",
      tapLaunch: "👆 Нажмите для запуска шара",
      legMulti: "×3 Мультишар",
      legFire: "🔥 Огненный шар",
      legWide: "↔ Широкая бита",
      legMagnet: "🧲 Магнит",
      pwrWide: "↔ Широкая",
      pwrFire: "🔥 Огонь",
      pwrMagnet: "🧲 Магнит",
      pauseBtn: "⏸ Пауза",
      resumeShort: "▶ Далее",
      trackHint: "Проведите для движения • Нажмите для пуска",
      boom: "💥 БУМ!"
    }
  };

  let shell = null;
  let canvas = null;
  let ctx = null;
  let overlayEl = null;
  let scoreEl = null;
  let levelEl = null;
  let livesEl = null;
  let bestEl = null;
  let powerBarEl = null;
  let soundBtnEl = null;
  let pauseBtnEl = null;
  let trackEl = null;
  let trackRailEl = null;
  let trackKnobEl = null;
  let lang = "en";

  let state = "idle"; // idle | running | paused | level_clear | over
  let soundOn = true;
  let audioCtx = null;
  let masterComp = null;
  let masterFilter = null;
  let echoInput = null;

  let score = 0;
  let level = 1;
  let lives = 3;
  let combo = 0;
  let paddle = { x: LW / 2, w: BASE_PADDLE_W, vx: 0, recoil: 0 };
  let balls = [];
  let bricks = [];
  let capsules = [];
  let particles = [];
  let rings = [];
  let floaters = [];

  let wideUntil = 0;
  let fireUntil = 0;
  let magnetUntil = 0;
  let shakeFrames = 0;
  let hitstopLeft = 0;
  let screenFlash = 0;
  let pendingOverlay = null;

  let keysHeld = { left: false, right: false };
  let dragActive = false;
  let dragLastX = 0;
  let dragMovedDist = 0;
  let trackDragActive = false;
  let trackPointerId = null;
  let trackLastX = 0;
  let trackMovedDist = 0;
  let lastFrameAt = 0;
  let rafId = null;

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

  function getBest() {
    try {
      const v = parseInt(localStorage.getItem("dr_bb_best") || "0", 10);
      return isNaN(v) ? 0 : v;
    } catch (_) {
      return 0;
    }
  }

  function saveBest(v) {
    try { localStorage.setItem("dr_bb_best", String(v)); } catch (_) {}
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

  function playTone(f0, f1, dur, type, vol, delay) {
    if (!soundOn) return;
    const c = ensureAudio();
    if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const safeType = (type === "sine" || type === "triangle") ? type : "sine";
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = safeType;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.19, t0 + 0.011);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(masterFilter || masterComp || c.destination);
    if (echoInput) { try { g.connect(echoInput); } catch (_) {} }
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function playNoiseBurst(dur, freq, vol) {
    if (!soundOn) return;
    const c = ensureAudio();
    if (!c || !c.createBuffer) return;
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filt = c.createBiquadFilter();
    filt.type = "lowpass";
    filt.frequency.value = freq;
    const g = c.createGain();
    g.gain.value = vol || 0.2;
    src.connect(filt);
    filt.connect(g);
    g.connect(masterFilter || masterComp || c.destination);
    src.start(c.currentTime);
  }

  function sfxPaddle() {
    playTone(240, 320, 0.08, "sine", 0.19, 0);
    playTone(480, 480, 0.05, "triangle", 0.07, 0.008);
  }

  function sfxWall() {
    playTone(175, 152, 0.048, "sine", 0.09, 0);
  }

  function sfxBrickHit(armorLeft, comboN) {
    if (armorLeft > 0) {
      playTone(440, 370, 0.095, "triangle", 0.14, 0);
      playTone(880, 880, 0.075, "sine", 0.08, 0.006);
      return;
    }
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
    const f = notes[Math.min(comboN, notes.length - 1)];
    playTone(f, f * 1.02, 0.14, "sine", 0.19, 0);
    playTone(f * 1.5, f * 1.5, 0.08, "triangle", 0.08, 0.012);
  }

  function sfxBomb() {
    playNoiseBurst(0.26, 460, 0.26);
    playTone(125, 44, 0.32, "sine", 0.26, 0);
    playTone(190, 68, 0.24, "triangle", 0.12, 0.015);
  }

  function sfxPowerUp() {
    [587.33, 783.99, 1046.5].forEach(function (f, i) {
      playTone(f, f, 0.15, "sine", 0.17, i * 0.045);
    });
  }

  function sfxLifeLost() {
    playTone(329.63, 293.66, 0.15, "sine", 0.18, 0);
    playTone(246.94, 220.0, 0.22, "triangle", 0.15, 0.07);
  }

  function sfxGameOver() {
    if (window.DRReflexFX && window.DRReflexFX.playSoftLoss) {
      window.DRReflexFX.playSoftLoss(soundOn);
    } else {
      [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
        playTone(f, f * 0.99, 0.28, "sine", 0.16, i * 0.095);
      });
    }
  }

  function sfxLevelClear() {
    if (window.DRReflexFX) window.DRReflexFX.playVictory(soundOn);
    else [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { playTone(f, f, 0.22, "triangle", 0.22, i * 0.08); });
  }

  function getBallSpeed() {
    const loopTier = Math.floor((level - 1) / LEVELS.length);
    const stageScale = Math.min(0.45, (level - 1) * 0.055 + loopTier * 0.06);
    return BASE_SPEED * (1 + stageScale);
  }

  function spawnDockedBall() {
    const spd = getBallSpeed();
    balls = [{
      x: paddle.x,
      y: PADDLE_Y - BALL_R - 1,
      vx: spd * 0.26,
      vy: -spd * 0.96,
      speed: spd,
      stuck: true,
      stuckOffset: 0,
      trail: []
    }];
  }

  function buildLevel(lvlNum) {
    const layout = LEVELS[(lvlNum - 1) % LEVELS.length];
    const extraArmor = lvlNum > LEVELS.length ? 1 : 0;
    bricks = [];
    for (let r = 0; r < layout.length; r++) {
      const row = layout[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === ".") continue;
        const spec = BRICK_TYPES[ch] || BRICK_TYPES.R;
        const maxHp = spec.bomb ? 1 : spec.hp + extraArmor;
        bricks.push({
          row: r,
          col: c,
          x: GRID_LEFT + c * (BRICK_W + BRICK_GAP),
          y: GRID_TOP + r * (BRICK_H + BRICK_GAP),
          w: BRICK_W,
          h: BRICK_H,
          type: ch,
          hp: maxHp,
          maxHp: maxHp,
          pts: spec.pts,
          spec: spec,
          flash: 0
        });
      }
    }
    capsules = [];
    combo = 0;
  }

  function burst(cx, cy, c0, c1, count) {
    rings.push({ x: cx, y: cy, r: 8, alpha: 0.9, color: c0 });
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() * 0.5 - 0.25);
      const spd = 70 + Math.random() * 190;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3 + Math.random() * 4,
        alpha: 1,
        color: i % 2 === 0 ? c0 : c1
      });
    }
  }

  function addFloater(x, y, text, color) {
    floaters.push({ x: x, y: y, text: text, color: color || "#FFE082", alpha: 1 });
  }

  function maybeDropCapsule(b) {
    if (Math.random() > 0.24) return;
    const pool = ["multi", "wide", "fire", "magnet"];
    if (lives < 4) pool.push("life");
    const kind = pool[Math.floor(Math.random() * pool.length)];
    capsules.push({
      x: b.x + b.w / 2,
      y: b.y + b.h / 2,
      vy: 145,
      w: 36,
      h: 18,
      kind: kind
    });
  }

  function destroyBrick(b, now, fromBomb) {
    if (b.hp <= 0) return;
    b.hp = 0;
    combo += 1;
    const mult = Math.min(4, 1 + Math.floor(combo / 4));
    const gained = b.pts * mult;
    score += gained;
    burst(b.x + b.w / 2, b.y + b.h / 2, b.spec.c0, "#FFE082", b.spec.bomb ? 24 : 14);
    addFloater(
      b.x + b.w / 2,
      b.y + b.h / 2,
      b.spec.bomb && !fromBomb ? t("boom") : "+" + gained + (mult > 1 ? " ×" + mult : ""),
      b.spec.bomb ? "#FDBA74" : "#FFE082"
    );
    if (!fromBomb) maybeDropCapsule(b);

    if (b.maxHp >= 2) {
      hitstopLeft = Math.max(hitstopLeft, 0.032);
      screenFlash = Math.max(screenFlash, 0.16);
    }

    if (b.spec.bomb) {
      sfxBomb();
      shakeFrames = 8;
      hitstopLeft = Math.max(hitstopLeft, 0.055);
      screenFlash = Math.max(screenFlash, 0.34);
      bricks.forEach(function (other) {
        if (other !== b && other.hp > 0 && Math.abs(other.row - b.row) <= 1 && Math.abs(other.col - b.col) <= 1) {
          destroyBrick(other, now, true);
        }
      });
    }
  }

  function applyPowerUp(kind, now) {
    sfxPowerUp();
    if (kind === "multi") {
      const active = balls.slice();
      for (let i = 0; i < active.length && balls.length < 6; i++) {
        const src = active[i];
        const ang = Math.atan2(src.vy, src.vx);
        const spd = src.speed || getBallSpeed();
        [-0.32, 0.32].forEach(function (off) {
          if (balls.length >= 6) return;
          balls.push({
            x: src.x,
            y: src.y,
            vx: Math.cos(ang + off) * spd,
            vy: Math.sin(ang + off) * spd,
            speed: spd,
            stuck: false,
            stuckOffset: 0,
            trail: []
          });
        });
      }
      addFloater(paddle.x, PADDLE_Y - 18, "×3!", "#FFE082");
    } else if (kind === "wide") {
      wideUntil = now + 12000;
      addFloater(paddle.x, PADDLE_Y - 18, t("pwrWide"), "#6EE7B7");
    } else if (kind === "fire") {
      fireUntil = now + 8000;
      addFloater(paddle.x, PADDLE_Y - 18, t("pwrFire"), "#FDBA74");
    } else if (kind === "magnet") {
      magnetUntil = now + 12000;
      addFloater(paddle.x, PADDLE_Y - 18, t("pwrMagnet"), "#93C5FD");
    } else if (kind === "life") {
      lives = Math.min(5, lives + 1);
      addFloater(paddle.x, PADDLE_Y - 18, "+1 ★", "#FDE68A");
    }
  }

  function clampAntiLock(ball) {
    const spd = Math.hypot(ball.vx, ball.vy) || ball.speed || getBallSpeed();
    const minVy = spd * 0.24;
    if (Math.abs(ball.vy) < minVy) {
      const signY = ball.vy >= 0 ? 1 : -1;
      const signX = ball.vx >= 0 ? 1 : -1;
      ball.vy = signY * minVy;
      ball.vx = signX * Math.sqrt(Math.max(1, spd * spd - ball.vy * ball.vy));
    }
    const cur = Math.hypot(ball.vx, ball.vy);
    if (cur > 0) {
      ball.vx = (ball.vx / cur) * spd;
      ball.vy = (ball.vy / cur) * spd;
    }
  }

  function stepPhysics(dt, now) {
    if (state !== "running") return;

    const targetW = now < wideUntil ? BASE_PADDLE_W * 1.48 : BASE_PADDLE_W;
    paddle.w += (targetW - paddle.w) * 0.22;
    if (paddle.recoil > 0) paddle.recoil = Math.max(0, paddle.recoil - dt * 6.5);

    const prevPadX = paddle.x;
    const keySpd = 540;
    if (keysHeld.left) paddle.x -= keySpd * dt;
    if (keysHeld.right) paddle.x += keySpd * dt;
    paddle.x = Math.max(paddle.w / 2 + 6, Math.min(LW - paddle.w / 2 - 6, paddle.x));
    paddle.vx = dt > 0 ? (paddle.x - prevPadX) / dt : 0;

    const fireActive = now < fireUntil;
    const magnetActive = now < magnetUntil;
    const subDt = dt / SUBSTEPS;

    for (let s = 0; s < SUBSTEPS; s++) {
      for (let bi = balls.length - 1; bi >= 0; bi--) {
        const b = balls[bi];
        if (b.stuck) {
          b.x = Math.max(BALL_R + 6, Math.min(LW - BALL_R - 6, paddle.x + (b.stuckOffset || 0)));
          b.y = PADDLE_Y - BALL_R - 1;
          continue;
        }

        b.x += b.vx * subDt;
        b.y += b.vy * subDt;

        // Arena walls
        if (b.x - BALL_R < 4) {
          b.x = 4 + BALL_R;
          b.vx = Math.abs(b.vx);
          if (s === 0) sfxWall();
          clampAntiLock(b);
        } else if (b.x + BALL_R > LW - 4) {
          b.x = LW - 4 - BALL_R;
          b.vx = -Math.abs(b.vx);
          if (s === 0) sfxWall();
          clampAntiLock(b);
        }
        if (b.y - BALL_R < 4) {
          b.y = 4 + BALL_R;
          b.vy = Math.abs(b.vy);
          if (s === 0) sfxWall();
          clampAntiLock(b);
        }

        // Paddle collision (only when descending)
        const pLeft = paddle.x - paddle.w / 2;
        const pRight = paddle.x + paddle.w / 2;
        if (b.vy > 0 && b.y + BALL_R >= PADDLE_Y && b.y - BALL_R <= PADDLE_Y + PADDLE_H && b.x + BALL_R >= pLeft && b.x - BALL_R <= pRight) {
          const hitFactor = Math.max(-1, Math.min(1, (b.x - paddle.x) / (paddle.w / 2)));
          const angle = hitFactor * (Math.PI / 3); // up to 60 deg
          const spd = b.speed || getBallSpeed();
          b.vx = Math.sin(angle) * spd + paddle.vx * 0.14;
          b.vy = -Math.cos(angle) * spd;
          clampAntiLock(b);
          b.y = PADDLE_Y - BALL_R - 1;
          combo = 0;
          paddle.recoil = 1.0;
          sfxPaddle();

          if (magnetActive) {
            b.stuck = true;
            b.stuckOffset = b.x - paddle.x;
          }
        }

        // Brick collision (closest-point circle vs AABB)
        for (let k = 0; k < bricks.length; k++) {
          const br = bricks[k];
          if (br.hp <= 0) continue;
          const cx = Math.max(br.x, Math.min(b.x, br.x + br.w));
          const cy = Math.max(br.y, Math.min(b.y, br.y + br.h));
          const dx = b.x - cx;
          const dy = b.y - cy;
          if (dx * dx + dy * dy <= BALL_R * BALL_R) {
            if (!fireActive || br.hp > 1 && !br.spec.bomb) {
              const ox = Math.min(b.x + BALL_R - br.x, br.x + br.w - (b.x - BALL_R));
              const oy = Math.min(b.y + BALL_R - br.y, br.y + br.h - (b.y - BALL_R));
              if (ox < oy) {
                b.vx = -b.vx;
                b.x += (b.x < br.x + br.w / 2 ? -ox : ox) * 0.5;
              } else {
                b.vy = -b.vy;
                b.y += (b.y < br.y + br.h / 2 ? -oy : oy) * 0.5;
              }
              clampAntiLock(b);
            }

            if (fireActive || br.hp <= 1) {
              destroyBrick(br, now, false);
              sfxBrickHit(0, combo);
            } else {
              br.hp -= 1;
              br.flash = 1;
              score += 5;
              sfxBrickHit(br.hp, combo);
              burst(cx, cy, "#FFE082", br.spec.c0, 6);
            }
            if (!fireActive) break; // Max 1 brick bounce per sub-step
          }
        }

        // Bottom drain
        if (b.y - BALL_R > LH + 8) {
          balls.splice(bi, 1);
        }
      }
    }

    // Update trails once per frame
    balls.forEach(function (b) {
      if (!b.stuck) {
        b.trail.push({ x: b.x, y: b.y });
        if (b.trail.length > 9) b.trail.shift();
      } else {
        b.trail = [];
      }
    });

    // Update falling power-up capsules
    for (let i = capsules.length - 1; i >= 0; i--) {
      const cap = capsules[i];
      cap.y += cap.vy * dt;
      if (cap.y + cap.h / 2 >= PADDLE_Y && cap.y - cap.h / 2 <= PADDLE_Y + PADDLE_H && Math.abs(cap.x - paddle.x) <= paddle.w / 2 + cap.w / 2) {
        applyPowerUp(cap.kind, now);
        capsules.splice(i, 1);
        continue;
      }
      if (cap.y - cap.h > LH) capsules.splice(i, 1);
    }

    // Check life lost
    if (balls.length === 0) {
      lives -= 1;
      wideUntil = 0;
      fireUntil = 0;
      magnetUntil = 0;
      capsules = [];
      shakeFrames = 8;
      if (lives <= 0) {
        triggerGameOver();
        return;
      }
      sfxLifeLost();
      spawnDockedBall();
    }

    // Check level cleared
    const remaining = bricks.some(function (br) { return br.hp > 0; });
    if (!remaining) {
      state = "level_clear";
      sfxLevelClear();
      if (score > getBest()) saveBest(score);
      if (window.DRReflexFX && canvas && canvas.parentElement) {
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(canvas.parentElement, 32);
      }
      if (window.requestAnimationFrame) {
        pendingOverlay = { kind: "level_clear", isBest: false, left: 0.55 };
      } else {
        showOverlay("level_clear");
      }
    }

    syncStats(now);
  }

  function triggerGameOver() {
    state = "over";
    const prev = getBest();
    const isBest = score > prev && score > 0;
    if (isBest) saveBest(score);
    if (isBest) {
      sfxLevelClear();
      if (window.DRReflexFX && canvas && canvas.parentElement) {
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(canvas.parentElement, 32);
      }
    } else {
      sfxGameOver();
    }
    syncStats(Date.now());
    if (window.requestAnimationFrame) {
      pendingOverlay = { kind: "over", isBest: isBest, left: 0.55 };
    } else {
      showOverlay("over", isBest);
    }
  }

  function syncStats(now) {
    if (scoreEl) scoreEl.textContent = String(score);
    if (levelEl) levelEl.textContent = String(level);
    if (livesEl) livesEl.textContent = "★".repeat(Math.max(0, lives)) || "0";
    if (bestEl) bestEl.textContent = String(Math.max(getBest(), score));
    if (pauseBtnEl) {
      const pLbl = state === "paused" ? t("resumeShort") : t("pauseBtn");
      const pIco = state === "paused" ? "play" : "pause";
      if (window.DRIcons) window.DRIcons.set(pauseBtnEl, pIco, pLbl);
      else pauseBtnEl.textContent = pLbl;
    }

    if (powerBarEl) {
      const pills = [];
      if (state === "running" && now < wideUntil) {
        pills.push('<span class="bk-pwr-pill is-wide">' + t("pwrWide") + " " + Math.ceil((wideUntil - now) / 1000) + "s</span>");
      }
      if (state === "running" && now < fireUntil) {
        pills.push('<span class="bk-pwr-pill is-fire">' + t("pwrFire") + " " + Math.ceil((fireUntil - now) / 1000) + "s</span>");
      }
      if (state === "running" && now < magnetUntil) {
        pills.push('<span class="bk-pwr-pill is-magnet">' + t("pwrMagnet") + " " + Math.ceil((magnetUntil - now) / 1000) + "s</span>");
      }
      powerBarEl.innerHTML = pills.join("");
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
        '<div class="bk-ov-title font-cinzel">' + t("startTitle") + "</div>" +
        '<p class="bk-ov-sub">' + t("startSub") + "</p>" +
        '<div class="bk-ov-legend">' +
          '<span class="bk-legend-pill">' + t("legMulti") + "</span>" +
          '<span class="bk-legend-pill">' + t("legFire") + "</span>" +
          '<span class="bk-legend-pill">' + t("legWide") + "</span>" +
          '<span class="bk-legend-pill">' + t("legMagnet") + "</span>" +
        "</div>" +
        '<button type="button" class="btn-gold" onclick="bkGame.start()">' + (window.DRIcons ? window.DRIcons.html("play", t("startBtn")) : t("startBtn")) + "</button>";
    } else if (kind === "paused") {
      overlayEl.innerHTML =
        '<div class="bk-ov-title font-cinzel">' + t("pauseTitle") + "</div>" +
        '<p class="bk-ov-sub">' + t("pauseSub") + "</p>" +
        '<button type="button" class="btn-gold" onclick="bkGame.togglePause()">' + (window.DRIcons ? window.DRIcons.html("play", t("resumeBtn")) : t("resumeBtn")) + "</button>";
    } else if (kind === "level_clear") {
      overlayEl.innerHTML =
        '<div class="bk-ov-title font-cinzel">' + t("lvlTitle", { n: level }) + "</div>" +
        '<div class="bk-ov-score">' + score + "</div>" +
        '<p class="bk-ov-sub">' + t("lvlSub") + "</p>" +
        '<button type="button" class="btn-gold" onclick="bkGame.nextLevel()">' + (window.DRIcons ? window.DRIcons.html("play", t("nextBtn")) : t("nextBtn")) + "</button>";
      if (window.DRChallenge) {
        window.DRChallenge.mount(overlayEl, {
          gameId: "brick-breaker",
          rawScore: score,
          displayScore: String(score),
          unit: "pts",
          direction: "higher",
          stats: [{ label: "Level", value: String(level) }]
        });
      }
    } else if (kind === "over") {
      const badge = isBest ? '<div class="bk-rank-pill dr-fx-stamp">' + t("newBest") + "</div>" : "";
      overlayEl.innerHTML =
        '<div class="bk-ov-title font-cinzel">' + t("overTitle") + "</div>" +
        '<div class="bk-ov-score">' + score + "</div>" +
        badge +
        '<p class="bk-ov-sub">' + t("overSub", { s: score, l: level }) + "</p>" +
        '<button type="button" class="btn-gold" onclick="bkGame.start()">' + (window.DRIcons ? window.DRIcons.html("restart", t("againBtn")) : t("againBtn")) + "</button>";
      if (window.DRChallenge) {
        window.DRChallenge.mount(overlayEl, {
          gameId: "brick-breaker",
          rawScore: score,
          displayScore: String(score),
          unit: "pts",
          direction: "higher",
          rank: isBest ? t("newBest") : "",
          stats: [{ label: "Level", value: String(level) }]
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

  function drawArena(now) {
    const bg = ctx.createRadialGradient(LW * 0.5, LH * 0.35, 30, LW * 0.5, LH * 0.5, LH * 0.72);
    bg.addColorStop(0, "#104428");
    bg.addColorStop(0.65, "#092B19");
    bg.addColorStop(1, "#04160C");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, LW, LH);

    // Subtle brass corner brackets
    ctx.strokeStyle = "rgba(246, 196, 69, 0.55)";
    ctx.lineWidth = 2.5;
    [[10, 10, 1, 1], [LW - 10, 10, -1, 1], [10, LH - 10, 1, -1], [LW - 10, LH - 10, -1, -1]].forEach(function (c) {
      ctx.beginPath();
      ctx.moveTo(c[0] + c[2] * 22, c[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(c[0], c[1] + c[3] * 22);
      ctx.stroke();
    });

    // Sculpted Faceted Gemstone Bricks, Riveted Armor & Cast-Iron Bombs
    bricks.forEach(function (br) {
      if (br.hp <= 0) return;
      if (br.flash > 0) br.flash = Math.max(0, br.flash - 0.14);

      ctx.save();
      roundRectPath(ctx, br.x + 1, br.y + 2.5, br.w, br.h, 5);
      ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
      ctx.fill();

      const grad = ctx.createLinearGradient(br.x, br.y, br.x, br.y + br.h);
      grad.addColorStop(0, br.spec.c0);
      grad.addColorStop(0.45, br.spec.c1);
      grad.addColorStop(1, br.spec.c2);
      roundRectPath(ctx, br.x, br.y, br.w, br.h, 5);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = br.maxHp >= 2 ? "#E5BA54" : br.spec.rim;
      ctx.lineWidth = br.hp > 1 ? 1.8 : 1.1;
      ctx.stroke();

      // Inner faceted jewel table
      if (br.w > 14 && br.h > 10) {
        roundRectPath(ctx, br.x + 4.5, br.y + 3.8, br.w - 9, br.h - 7.6, 2.8);
        ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 248, 231, 0.25)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // Top crystal chamfer gleam
      ctx.fillStyle = "rgba(255, 255, 255, 0.36)";
      roundRectPath(ctx, br.x + 3, br.y + 2, br.w - 6, br.h * 0.26, 2.5);
      ctx.fill();

      // 4 tiny brass corner rivets on armored bricks
      if (br.maxHp >= 2) {
        ctx.fillStyle = "#FDE68A";
        [[br.x + 3.5, br.y + 3.5], [br.x + br.w - 3.5, br.y + 3.5], [br.x + 3.5, br.y + br.h - 3.5], [br.x + br.w - 3.5, br.y + br.h - 3.5]].forEach(function (rv) {
          ctx.beginPath();
          ctx.arc(rv[0], rv[1], 1.25, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (br.flash > 0) {
        ctx.fillStyle = "rgba(255, 250, 232, " + (br.flash * 0.72).toFixed(3) + ")";
        roundRectPath(ctx, br.x, br.y, br.w, br.h, 5);
        ctx.fill();
      }

      // Jagged cracks on damaged armored bricks
      if (br.hp < br.maxHp) {
        ctx.strokeStyle = "rgba(20, 24, 33, 0.78)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(br.x + br.w * 0.3, br.y + 2);
        ctx.lineTo(br.x + br.w * 0.44, br.y + br.h * 0.46);
        ctx.lineTo(br.x + br.w * 0.34, br.y + br.h * 0.68);
        ctx.lineTo(br.x + br.w * 0.42, br.y + br.h - 2);
        ctx.stroke();
      }

      // Sculpted Cast-Iron Mini Bomb with lit brass fuse spark
      if (br.spec.bomb) {
        const bx = br.x + br.w / 2;
        const by = br.y + br.h / 2 + 1.2;
        const brRad = Math.min(br.h * 0.34, 6.8);
        ctx.fillStyle = "#18181B";
        ctx.beginPath();
        ctx.arc(bx, by, brRad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#F6C445";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.arc(bx - brRad * 0.32, by - brRad * 0.32, brRad * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#FDE68A";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx + brRad * 0.35, by - brRad * 0.75);
        ctx.quadraticCurveTo(bx + brRad * 0.85, by - brRad * 1.25, bx + brRad * 1.15, by - brRad * 0.95);
        ctx.stroke();
        const spR = 2.6 + Math.sin(now * 0.02) * 0.9;
        ctx.fillStyle = "#FDE047";
        ctx.beginPath();
        ctx.arc(bx + brRad * 1.18, by - brRad * 0.95, spR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    // Sculpted 3D Brass-Capped Power-Up Capsules with Canvas Vector Icons
    capsules.forEach(function (cap) {
      const colors = {
        multi: ["#FDE047", "#CA8A04"],
        wide: ["#6EE7B7", "#059669"],
        fire: ["#FDBA74", "#DC2626"],
        magnet: ["#93C5FD", "#1D4ED8"],
        life: ["#FDA4AF", "#BE123C"]
      };
      const cfg = colors[cap.kind] || colors.multi;
      const cx = cap.x, cy = cap.y, cw = cap.w, ch = cap.h;
      const x0 = cx - cw / 2, y0 = cy - ch / 2;
      ctx.save();
      roundRectPath(ctx, x0 + 1, y0 + 2, cw, ch, 9);
      ctx.fillStyle = "rgba(0,0,0,0.38)";
      ctx.fill();

      const g = ctx.createLinearGradient(cx, y0, cx, y0 + ch);
      g.addColorStop(0, cfg[0]);
      g.addColorStop(1, cfg[1]);
      roundRectPath(ctx, x0, y0, cw, ch, 9);
      ctx.fillStyle = g;
      ctx.fill();

      // Brushed brass end-caps
      ctx.fillStyle = "#F6C445";
      roundRectPath(ctx, x0, y0, 7, ch, 5);
      ctx.fill();
      roundRectPath(ctx, x0 + cw - 7, y0, 7, ch, 5);
      ctx.fill();

      // Top glass gleam
      ctx.fillStyle = "rgba(255,255,255,0.42)";
      roundRectPath(ctx, x0 + 6, y0 + 2, cw - 12, ch * 0.28, 3);
      ctx.fill();

      roundRectPath(ctx, x0, y0, cw, ch, 9);
      ctx.strokeStyle = "#FFF8E7";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Crisp vector power-up icon
      ctx.fillStyle = "#141821";
      ctx.strokeStyle = "#141821";
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (cap.kind === "multi") {
        [[cx, cy - 3.2], [cx - 3.8, cy + 2.6], [cx + 3.8, cy + 2.6]].forEach(function (pt) {
          ctx.beginPath(); ctx.arc(pt[0], pt[1], 2.3, 0, Math.PI * 2); ctx.fill();
        });
      } else if (cap.kind === "wide") {
        ctx.beginPath();
        ctx.moveTo(cx - 2, cy); ctx.lineTo(cx - 7, cy);
        ctx.moveTo(cx - 4.5, cy - 3); ctx.lineTo(cx - 7.5, cy); ctx.lineTo(cx - 4.5, cy + 3);
        ctx.moveTo(cx + 2, cy); ctx.lineTo(cx + 7, cy);
        ctx.moveTo(cx + 4.5, cy - 3); ctx.lineTo(cx + 7.5, cy); ctx.lineTo(cx + 4.5, cy + 3);
        ctx.stroke();
      } else if (cap.kind === "fire") {
        ctx.fillStyle = "#FFFBEB";
        ctx.beginPath();
        ctx.moveTo(cx, cy - 5.8);
        ctx.quadraticCurveTo(cx + 5.2, cy - 1, cx + 3.4, cy + 4);
        ctx.quadraticCurveTo(cx, cy + 6.4, cx - 3.4, cy + 4);
        ctx.quadraticCurveTo(cx - 5.2, cy - 1, cx, cy - 5.8);
        ctx.fill();
      } else if (cap.kind === "magnet") {
        ctx.strokeStyle = "#FFFBEB";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy - 0.5, 4.2, 0, Math.PI, false);
        ctx.moveTo(cx - 4.2, cy - 0.5); ctx.lineTo(cx - 4.2, cy - 4.5);
        ctx.moveTo(cx + 4.2, cy - 0.5); ctx.lineTo(cx + 4.2, cy - 4.5);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#FFFBEB";
        ctx.beginPath();
        for (let si = 0; si < 10; si++) {
          const sr = si % 2 === 0 ? 5.4 : 2.3;
          const sa = -Math.PI / 2 + (si * Math.PI) / 5;
          const sx = cx + Math.cos(sa) * sr;
          const sy = cy + Math.sin(sa) * sr;
          if (si === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    });

    // Sculpted Walnut & Brass Paddle with end-cap bumpers & elastic squash
    const sq = paddle.recoil || 0;
    const pw = paddle.w * (1 + sq * 0.06);
    const ph = PADDLE_H * (1 - sq * 0.22);
    const py = PADDLE_Y + sq * 3.5;
    const px = paddle.x - pw / 2;
    ctx.save();
    roundRectPath(ctx, px + 2, py + 4, pw, ph, 8);
    ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
    ctx.fill();

    // Soft glowing thruster light underneath
    const thrGrad = ctx.createRadialGradient(paddle.x, py + ph + 3, 2, paddle.x, py + ph + 3, pw * 0.38);
    thrGrad.addColorStop(0, now < fireUntil ? "rgba(251, 146, 60, 0.48)" : "rgba(246, 196, 69, 0.38)");
    thrGrad.addColorStop(1, "rgba(246, 196, 69, 0)");
    ctx.fillStyle = thrGrad;
    ctx.fillRect(px, py + ph - 2, pw, 12);

    const pGrad = ctx.createLinearGradient(px, py, px, py + ph);
    pGrad.addColorStop(0, "#7C4520");
    pGrad.addColorStop(0.45, "#4E2911");
    pGrad.addColorStop(1, "#261105");
    roundRectPath(ctx, px, py, pw, ph, 8);
    ctx.fillStyle = pGrad;
    ctx.fill();

    // Brushed brass end-cap bumpers with rivets
    const capW = Math.min(16, pw * 0.16);
    const capG = ctx.createLinearGradient(px, py, px, py + ph);
    capG.addColorStop(0, "#FEF08A");
    capG.addColorStop(0.5, "#D49A2A");
    capG.addColorStop(1, "#784C0C");
    ctx.fillStyle = capG;
    roundRectPath(ctx, px, py, capW, ph, 7);
    ctx.fill();
    roundRectPath(ctx, px + pw - capW, py, capW, ph, 7);
    ctx.fill();

    roundRectPath(ctx, px, py, pw, ph, 8);
    ctx.strokeStyle = now < magnetUntil ? "#60A5FA" : "#F6C445";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Rivets on brass end-caps
    ctx.fillStyle = "#3B1E08";
    ctx.beginPath();
    ctx.arc(px + capW * 0.48, py + ph * 0.5, 1.5, 0, Math.PI * 2);
    ctx.arc(px + pw - capW * 0.48, py + ph * 0.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Faceted jewel center core on paddle
    ctx.fillStyle = now < fireUntil ? "#FB923C" : (now < magnetUntil ? "#60A5FA" : "#FFE082");
    roundRectPath(ctx, paddle.x - pw * 0.18, py + ph * 0.28, pw * 0.36, Math.max(4, ph * 0.42), 3);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();

    // Balls + comet trails
    const fireActive = now < fireUntil;
    let hasStuck = false;
    balls.forEach(function (b) {
      if (b.stuck) hasStuck = true;
      for (let i = 0; i < b.trail.length; i++) {
        const tp = b.trail[i];
        const ratio = (i + 1) / (b.trail.length + 1);
        ctx.save();
        ctx.globalAlpha = ratio * (fireActive ? 0.55 : 0.36);
        ctx.fillStyle = fireActive ? "#FB923C" : "#FDE047";
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, BALL_R * ratio * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      const bGrad = ctx.createRadialGradient(b.x - 3, b.y - 3, 1, b.x, b.y, BALL_R);
      if (fireActive) {
        bGrad.addColorStop(0, "#FEF9C3");
        bGrad.addColorStop(0.45, "#FB923C");
        bGrad.addColorStop(1, "#DC2626");
      } else {
        bGrad.addColorStop(0, "#FFFFFF");
        bGrad.addColorStop(0.4, "#FFE082");
        bGrad.addColorStop(1, "#B46905");
      }
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = fireActive ? "#FEF08A" : "rgba(255, 255, 255, 0.65)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      ctx.beginPath();
      ctx.arc(b.x - BALL_R * 0.32, b.y - BALL_R * 0.34, BALL_R * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    if (hasStuck && state === "running") {
      ctx.save();
      ctx.fillStyle = "rgba(255, 248, 231, 0.86)";
      ctx.font = "700 15px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(t("tapLaunch"), LW / 2, PADDLE_Y - 36);
      ctx.restore();
    }
  }

  function drawFX(dt) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.r += 150 * dt;
      r.alpha -= 2.4 * dt;
      if (r.alpha <= 0) { rings.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = r.alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      p.alpha -= 1.8 * dt;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      ctx.restore();
    }

    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y -= 42 * dt;
      f.alpha -= 1.35 * dt;
      if (f.alpha <= 0) { floaters.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.font = "800 16px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#141821";
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  function syncTrackUi() {
    if (!trackKnobEl) return;
    const pct = Math.max(8, Math.min(92, (paddle.x / LW) * 100));
    const wPct = Math.max(15, Math.min(34, (paddle.w / LW) * 100));
    trackKnobEl.style.left = pct.toFixed(2) + "%";
    trackKnobEl.style.width = wPct.toFixed(2) + "%";
    if (trackEl && trackEl.classList) {
      let hasStuck = false;
      for (let i = 0; i < balls.length; i++) {
        if (balls[i].stuck) { hasStuck = true; break; }
      }
      trackEl.classList.toggle("is-docked", state === "running" && hasStuck);
    }
  }

  function render(now, dt) {
    syncTrackUi();
    if (!ctx) return;
    const stepDt = dt || 0.016;
    if (screenFlash > 0) screenFlash = Math.max(0, screenFlash - stepDt * 2.2);
    ctx.save();
    if (shakeFrames > 0) {
      const mag = shakeFrames * 0.85;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      shakeFrames -= 1;
    }
    drawArena(now);
    drawFX(pendingOverlay ? stepDt * 0.38 : stepDt);
    if (screenFlash > 0.01) {
      ctx.fillStyle = "rgba(255, 245, 210, " + (screenFlash * 0.55).toFixed(3) + ")";
      ctx.fillRect(0, 0, LW, LH);
    }
    ctx.restore();
  }

  function loop(ts) {
    const now = Date.now();
    const dt = lastFrameAt ? Math.min(0.032, Math.max(0.001, (ts - lastFrameAt) / 1000)) : 0.016;
    lastFrameAt = ts;
    if (hitstopLeft > 0) {
      hitstopLeft = Math.max(0, hitstopLeft - dt);
    } else {
      stepPhysics(dt, now);
    }
    if (pendingOverlay) {
      pendingOverlay.left -= dt;
      if (pendingOverlay.left <= 0) {
        const info = pendingOverlay;
        pendingOverlay = null;
        showOverlay(info.kind, info.isBest);
        if (window.DRReflexFX && window.DRReflexFX.shimmer && overlayEl && overlayEl.querySelector) {
          const badge = overlayEl.querySelector(".bk-rank-pill, .bk-ov-title");
          if (badge) window.DRReflexFX.shimmer(badge);
        }
      }
    }
    render(now, dt);
    rafId = window.requestAnimationFrame(loop);
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LW * dpr;
    canvas.height = LH * dpr;
    if (ctx && ctx.setTransform) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    render(Date.now(), 0.016);
  }

  function launch() {
    if (state !== "running") return;
    let launched = false;
    balls.forEach(function (b) {
      if (b.stuck) {
        b.stuck = false;
        const spd = b.speed || getBallSpeed();
        const hitFactor = Math.max(-0.85, Math.min(0.85, (b.stuckOffset || 0) / (paddle.w / 2)));
        const angle = hitFactor * (Math.PI / 3);
        b.vx = Math.sin(angle) * spd;
        b.vy = -Math.cos(angle) * spd;
        launched = true;
      }
    });
    if (launched) sfxPaddle();
  }

  function start() {
    score = 0;
    level = 1;
    lives = 3;
    wideUntil = 0;
    fireUntil = 0;
    magnetUntil = 0;
    hitstopLeft = 0;
    screenFlash = 0;
    pendingOverlay = null;
    particles = [];
    rings = [];
    floaters = [];
    paddle = { x: LW / 2, w: BASE_PADDLE_W, vx: 0, recoil: 0 };
    buildLevel(1);
    spawnDockedBall();
    state = "running";
    showOverlay("none");
    syncStats(Date.now());
    playTone(440, 620, 0.12, "sine", 0.14, 0);
  }

  function nextLevel() {
    level += 1;
    wideUntil = 0;
    fireUntil = 0;
    magnetUntil = 0;
    hitstopLeft = 0;
    screenFlash = 0;
    pendingOverlay = null;
    particles = [];
    rings = [];
    floaters = [];
    paddle = { x: LW / 2, w: BASE_PADDLE_W, vx: 0, recoil: 0 };
    buildLevel(level);
    spawnDockedBall();
    state = "running";
    showOverlay("none");
    syncStats(Date.now());
  }

  function togglePause() {
    if (state === "running") {
      state = "paused";
      showOverlay("paused");
      syncStats(Date.now());
    } else if (state === "paused") {
      state = "running";
      showOverlay("none");
      syncStats(Date.now());
    }
  }

  function syncSoundUi() {
    if (!soundBtnEl) return;
    if (window.DRIcons) window.DRIcons.setSound(soundBtnEl, soundOn);
    else soundBtnEl.textContent = soundOn ? "ON" : "OFF";
  }

  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem("dr_bb_sound", soundOn ? "1" : "0"); } catch (_) {}
    syncSoundUi();
    if (soundOn) sfxPaddle();
  }

  function mountTouchTrack() {
    if (!shell || typeof document === "undefined" || !document.createElement) return;
    trackEl = document.getElementById("bkTouchTrack");
    if (!trackEl) {
      trackEl = document.createElement("div");
      trackEl.id = "bkTouchTrack";
      trackEl.className = "bk-touch-track";
      trackEl.setAttribute("dir", "ltr");
      trackEl.setAttribute("role", "slider");
      trackEl.setAttribute("aria-label", t("trackHint"));
      trackEl.innerHTML =
        '<svg class="bk-track-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
        '<div class="bk-track-rail" id="bkTrackRail">' +
          '<span class="bk-track-hint">' + t("trackHint") + "</span>" +
          '<div class="bk-track-knob" id="bkTrackKnob"><span class="bk-track-grip"></span></div>' +
        "</div>" +
        '<svg class="bk-track-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
      const toolbar = shell.querySelector ? shell.querySelector(".bk-toolbar") : null;
      if (toolbar && shell.insertBefore) {
        shell.insertBefore(trackEl, toolbar);
      } else if (shell.appendChild) {
        shell.appendChild(trackEl);
      }
    }
    trackRailEl = document.getElementById("bkTrackRail") || (trackEl.querySelector && trackEl.querySelector(".bk-track-rail"));
    trackKnobEl = document.getElementById("bkTrackKnob") || (trackEl.querySelector && trackEl.querySelector(".bk-track-knob"));
    syncTrackUi();
  }

  function bindTrackEvents() {
    if (!trackEl || !trackEl.addEventListener) return;

    function getTrackScaleX() {
      const ref = trackRailEl || trackEl;
      const rect = ref && ref.getBoundingClientRect ? ref.getBoundingClientRect() : { width: 0 };
      return rect.width > 20 ? (LW / rect.width) : 1.5;
    }

    function onStart(clientX) {
      if (state === "idle") {
        start();
      }
      trackDragActive = true;
      trackLastX = clientX;
      trackMovedDist = 0;
      if (trackEl.classList) trackEl.classList.add("is-active");
    }

    function onMove(clientX) {
      if (!trackDragActive || state !== "running") return;
      const dx = (clientX - trackLastX) * getTrackScaleX() * 1.2;
      trackLastX = clientX;
      trackMovedDist += Math.abs(dx);
      paddle.x = Math.max(paddle.w / 2 + 6, Math.min(LW - paddle.w / 2 - 6, paddle.x + dx));
      syncTrackUi();
    }

    function onEnd() {
      if (!trackDragActive) return;
      if (state === "running" && trackMovedDist < 14) {
        launch();
      }
      trackDragActive = false;
      trackPointerId = null;
      if (trackEl.classList) trackEl.classList.remove("is-active");
    }

    trackEl.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 1) {
        onStart(e.touches[0].clientX);
      }
    }, { passive: true });

    trackEl.addEventListener("touchmove", function (e) {
      if (e.cancelable) e.preventDefault();
      if (!e.touches || !e.touches.length) return;
      onMove(e.touches[0].clientX);
    }, { passive: false });

    trackEl.addEventListener("touchend", function () {
      onEnd();
    }, { passive: true });

    trackEl.addEventListener("touchcancel", function () {
      trackDragActive = false;
      if (trackEl.classList) trackEl.classList.remove("is-active");
    }, { passive: true });

    // Mouse / stylus fallback for touch laptops & mobile DevTools testing
    trackEl.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return;
      trackPointerId = e.pointerId;
      if (trackEl.setPointerCapture) {
        try { trackEl.setPointerCapture(e.pointerId); } catch (_) {}
      }
      onStart(e.clientX);
    });

    trackEl.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" || !trackDragActive || (trackPointerId !== null && e.pointerId !== trackPointerId)) return;
      onMove(e.clientX);
    });

    ["pointerup", "pointercancel"].forEach(function (evName) {
      trackEl.addEventListener(evName, function (e) {
        if (e.pointerType === "touch") return;
        onEnd();
      });
    });
  }

  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysHeld.left = true;
        if (state === "running") e.preventDefault();
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysHeld.right = true;
        if (state === "running") e.preventDefault();
      } else if (e.key === " ") {
        if (state === "running") {
          e.preventDefault();
          launch();
        }
      } else if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (state === "running" || state === "paused") togglePause();
      }
    });
    window.addEventListener("keyup", function (e) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysHeld.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysHeld.right = false;
    });

    if (canvas) {
      canvas.addEventListener("mousemove", function (e) {
        if (state !== "running") return;
        const rect = canvas.getBoundingClientRect();
        if (!rect.width) return;
        const lx = ((e.clientX - rect.left) / rect.width) * LW;
        paddle.x = Math.max(paddle.w / 2 + 6, Math.min(LW - paddle.w / 2 - 6, lx));
      });
      canvas.addEventListener("click", function () {
        if (state === "running") launch();
      });

      // Relative delta-X mobile drag so player's finger doesn't occlude paddle
      canvas.addEventListener("touchstart", function (e) {
        if (e.touches && e.touches.length === 1) {
          dragActive = true;
          dragLastX = e.touches[0].clientX;
          dragMovedDist = 0;
        }
      }, { passive: true });

      canvas.addEventListener("touchmove", function (e) {
        if (state === "running") e.preventDefault();
        if (!dragActive || !e.touches || !e.touches.length || state !== "running") return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = rect.width ? LW / rect.width : 1;
        const dx = (e.touches[0].clientX - dragLastX) * scaleX * 1.15;
        dragLastX = e.touches[0].clientX;
        dragMovedDist += Math.abs(dx);
        paddle.x = Math.max(paddle.w / 2 + 6, Math.min(LW - paddle.w / 2 - 6, paddle.x + dx));
      }, { passive: false });

      canvas.addEventListener("touchend", function () {
        if (dragActive && state === "running" && dragMovedDist < 12) launch();
        dragActive = false;
      }, { passive: true });
    }

    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", function () {
        if (document.hidden && state === "running") togglePause();
      });
    }
  }

  function init() {
    shell = document.getElementById("bkApp");
    canvas = document.getElementById("bkCanvas");
    if (!shell || !canvas) return;
    ctx = canvas.getContext("2d");
    lang = (shell.getAttribute("data-lang") || "en").toLowerCase().slice(0, 2);

    overlayEl = document.getElementById("bkOverlay");
    scoreEl = document.getElementById("bkScore");
    levelEl = document.getElementById("bkLevel");
    livesEl = document.getElementById("bkLives");
    bestEl = document.getElementById("bkBest");
    powerBarEl = document.getElementById("bkPowerBar");
    soundBtnEl = document.getElementById("bkSoundBtn");
    pauseBtnEl = document.getElementById("bkPauseBtn");

    try { soundOn = localStorage.getItem("dr_bb_sound") !== "0"; } catch (_) { soundOn = true; }
    syncSoundUi();

    mountTouchTrack();
    buildLevel(1);
    spawnDockedBall();
    resizeCanvas();
    showOverlay("idle");
    syncStats(Date.now());
    bindEvents();
    bindTrackEvents();
    if (window.requestAnimationFrame) rafId = window.requestAnimationFrame(loop);
  }

  window.bkGame = {
    start: start,
    nextLevel: nextLevel,
    togglePause: togglePause,
    toggleSound: toggleSound,
    launch: launch
  };

  window._bkTest = {
    init: init,
    step: function (dt, nowMs) { stepPhysics(dt || 0.016, nowMs || Date.now()); },
    renderFrame: function () { render(Date.now(), 0.016); },
    applyPowerUp: function (k, nowMs) { applyPowerUp(k, nowMs || Date.now()); },
    getState: function () {
      return {
        state: state,
        score: score,
        level: level,
        lives: lives,
        paddleX: paddle.x,
        paddleW: paddle.w,
        balls: balls.map(function (b) { return { x: b.x, y: b.y, vx: b.vx, vy: b.vy, speed: b.speed, stuck: b.stuck }; }),
        aliveBricks: bricks.filter(function (b) { return b.hp > 0; }).length,
        bricks: bricks
      };
    },
    setDebugState: function (patch) {
      if (patch.balls) balls = patch.balls;
      if (patch.bricks) bricks = patch.bricks;
      if (patch.paddle) paddle = patch.paddle;
      if (patch.lives !== undefined) lives = patch.lives;
      if (patch.fireUntil !== undefined) fireUntil = patch.fireUntil;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
