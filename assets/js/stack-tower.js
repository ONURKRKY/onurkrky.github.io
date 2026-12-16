/* Darkrock Studio — Royal 3D Isometric Stack Tower Engine (60 FPS + Musical Foley) */
(function () {
  const LW = 560;
  const LH = 672;
  const BASE_SIZE = 180;
  const LAYER_H = 26;
  const ISO_X = 0.866;
  const ISO_Y = 0.45;
  const SNAP_TOLERANCE = 9;
  const SWING_BOUNDS = 195;

  const PERFECT_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];

  const I18N = {
    tr: {
      startTitle: "Kraliyet Kule Dizme",
      startSub: "Kayan kristal katları tam hizada bırakarak gökyüzüne kule dik! Peş peşe 5 Mükemmel dokunuşta kat bloğu yeniden genişler.",
      startBtn: "Oyunu Başlat",
      pauseTitle: "Oyun Duraklatıldı",
      pauseSub: "Hazır olduğunda aynı kattan devam edebilirsin.",
      resumeBtn: "Devam Et",
      overTitle: "Kule Tamamlandı!",
      newBest: "🏆 Yeni Rekor!",
      overSub: "Kat: {f} • Skor: {s} • En uzun seri: {c} Mükemmel",
      againBtn: "Tekrar Oyna",
      tapDrop: "👆 Bırakmak İçin Dokun / Boşluk",
      legPerf: "✨ Tam Hiza: Seri + Nota",
      legExpand: "💎 5× Seri: Blok Genişler",
      legSlice: "⚡ Taşan Kısım Kesilir",
      perfectPop: "✨ MÜKEMMEL! ×{c}",
      expandPop: "💎 GENİŞLEDİ!",
      pauseBtn: "⏸ Duraklat",
      resumeShort: "▶ Devam"
    },
    en: {
      startTitle: "Royal Stack Tower",
      startSub: "Drop gliding jewel slabs flush on top of your tower! Land 5 Perfect drops in a row to expand your slab wider.",
      startBtn: "Start Game",
      pauseTitle: "Game Paused",
      pauseSub: "Pick up from the exact same floor whenever you're ready.",
      resumeBtn: "Resume",
      overTitle: "Tower Complete!",
      newBest: "🏆 New High Score!",
      overSub: "Floors: {f} • Score: {s} • Peak streak: {c} Perfect",
      againBtn: "Play Again",
      tapDrop: "👆 Tap / Click or Press Space to Drop",
      legPerf: "✨ Perfect Snap: Combo + Chime",
      legExpand: "💎 5× Streak: Slab Expands",
      legSlice: "⚡ Overhang Slices Off",
      perfectPop: "✨ PERFECT! ×{c}",
      expandPop: "💎 EXPAND!",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Resume"
    },
    es: {
      startTitle: "Torre Real (Stack)",
      startSub: "Alinea los bloques de cristal con precisión milimétrica. ¡5 encajes perfectos seguidos ensanchan la base!",
      startBtn: "Iniciar Juego",
      pauseTitle: "Juego en Pausa",
      pauseSub: "Continúa desde la misma altura cuando quieras.",
      resumeBtn: "Continuar",
      overTitle: "¡Torre Completa!",
      newBest: "🏆 ¡Nuevo Récord!",
      overSub: "Pisos: {f} • Puntos: {s} • Racha máx.: {c}",
      againBtn: "Jugar de Nuevo",
      tapDrop: "👆 Toca / Espacio para Soltar",
      legPerf: "✨ Encaje Perfecto + Nota",
      legExpand: "💎 Racha ×5: Más Ancho",
      legSlice: "⚡ El Exceso Cae",
      perfectPop: "✨ ¡PERFECTO! ×{c}",
      expandPop: "💎 ¡AMPLIADO!",
      pauseBtn: "⏸ Pausa",
      resumeShort: "▶ Seguir"
    },
    de: {
      startTitle: "Königlicher Stapelturm",
      startSub: "Lass gleitende Edelstein-Platten exakt einrasten! 5 Perfekt-Treffer in Folge verbreitern deine Fläche wieder.",
      startBtn: "Spiel starten",
      pauseTitle: "Spiel pausiert",
      pauseSub: "Mach genau auf dieser Etage weiter.",
      resumeBtn: "Fortsetzen",
      overTitle: "Turm Beendet!",
      newBest: "🏆 Neuer Rekord!",
      overSub: "Etagen: {f} • Punkte: {s} • Beste Serie: {c}",
      againBtn: "Nochmal spielen",
      tapDrop: "👆 Tippen / Leertaste zum Ablegen",
      legPerf: "✨ Perfekt: Serie + Klang",
      legExpand: "💎 5× Serie: Block wächst",
      legSlice: "⚡ Überhang fällt ab",
      perfectPop: "✨ PERFEKT! ×{c}",
      expandPop: "💎 ERWEITERT!",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Weiter"
    },
    pt: {
      startTitle: "Torre Real (Stack)",
      startSub: "Empilhe blocos de joias no alinhamento exato! 5 encaixes perfeitos seguidos expandem o tamanho do bloco.",
      startBtn: "Iniciar Jogo",
      pauseTitle: "Jogo Pausado",
      pauseSub: "Retome exatamente deste andar quando estiver pronto.",
      resumeBtn: "Continuar",
      overTitle: "Torre Concluída!",
      newBest: "🏆 Novo Recorde!",
      overSub: "Andares: {f} • Pontos: {s} • Combo máx.: {c}",
      againBtn: "Jogar Novamente",
      tapDrop: "👆 Toque / Espaço para Soltar",
      legPerf: "✨ Perfeito: Combo + Nota",
      legExpand: "💎 Combo ×5: Expande",
      legSlice: "⚡ Sobra Cortada",
      perfectPop: "✨ PERFEITO! ×{c}",
      expandPop: "💎 EXPANDIU!",
      pauseBtn: "⏸ Pausar",
      resumeShort: "▶ Retomar"
    },
    ar: {
      startTitle: "برج التكديس الملكي",
      startSub: "أسقط الألواح الكريستالية بتطابق تام! 5 ضربات متتالية مثالية توسّع مساحة اللوح مجدداً.",
      startBtn: "ابدأ اللعب",
      pauseTitle: "اللعبة متوقفة",
      pauseSub: "تابع البناء من نفس الطابق وقتما تشاء.",
      resumeBtn: "متابعة",
      overTitle: "اكتمل البرج!",
      newBest: "🏆 رقم قياسي جديد!",
      overSub: "الطوابق: {f} • النقاط: {s} • أعلى سلسلة: {c}",
      againBtn: "العب مجدداً",
      tapDrop: "👆 المس أو اضغط مسافة للإسقاط",
      legPerf: "✨ تطابق تام: سلسلة ونغمة",
      legExpand: "💎 5× متتالية: توسيع اللوح",
      legSlice: "⚡ قص الجزء الزائد",
      perfectPop: "✨ مثالي! ×{c}",
      expandPop: "💎 توسيع!",
      pauseBtn: "⏸ إيقاف",
      resumeShort: "▶ استئناف"
    },
    fr: {
      startTitle: "Tour Royale (Stack 3D)",
      startSub: "Alignez les blocs de cristal avec précision ! 5 poses parfaites d'affilée agrandissent votre plateforme.",
      startBtn: "Jouer",
      pauseTitle: "Jeu en Pause",
      pauseSub: "Reprenez exactement à cet étage quand vous voulez.",
      resumeBtn: "Reprendre",
      overTitle: "Tour Terminée !",
      newBest: "🏆 Nouveau Record !",
      overSub: "Étages : {f} • Score : {s} • Série max : {c} Parfait",
      againBtn: "Rejouer",
      tapDrop: "👆 Touchez / Espace pour Poser",
      legPerf: "✨ Parfait : Combo + Note",
      legExpand: "💎 Série ×5 : Élargissement",
      legSlice: "⚡ Le Surplus Tombe",
      perfectPop: "✨ PARFAIT ! ×{c}",
      expandPop: "💎 ÉLARGI !",
      pauseBtn: "⏸ Pause",
      resumeShort: "▶ Reprendre"
    },
    ja: {
      startTitle: "ロイヤル・スタックタワー",
      startSub: "滑る宝石ブロックを正確に重ねよう！5回連続パーフェクトでブロック幅が復活します。",
      startBtn: "ゲーム開始",
      pauseTitle: "一時停止中",
      pauseSub: "いつでも同じ高さから再開できます。",
      resumeBtn: "再開",
      overTitle: "タワー完成！",
      newBest: "🏆 新記録達成！",
      overSub: "高さ: {f}階 • スコア: {s} • 連続パーフェクト: {c}",
      againBtn: "もう一度遊ぶ",
      tapDrop: "👆 タップ / スペースで落下",
      legPerf: "✨ パーフェクト：コンボ+音",
      legExpand: "💎 5連続：ブロック拡張",
      legSlice: "⚡ はみ出しはカット",
      perfectPop: "✨ PERFECT! ×{c}",
      expandPop: "💎 EXPAND!",
      pauseBtn: "⏸ 一時停止",
      resumeShort: "▶ 再開"
    },
    ru: {
      startTitle: "Королевская Башня (Stack)",
      startSub: "Складывайте кристальные блоки точно по центру! 5 идеальных попаданий подряд расширяют платформу.",
      startBtn: "Начать игру",
      pauseTitle: "Пауза",
      pauseSub: "Продолжайте стройку с того же этажа.",
      resumeBtn: "Продолжить",
      overTitle: "Башня построена!",
      newBest: "🏆 Новый рекорд!",
      overSub: "Этажей: {f} • Счёт: {s} • Макс. серия: {c}",
      againBtn: "Играть снова",
      tapDrop: "👆 Нажмите / Пробел для сброса",
      legPerf: "✨ Идеал: Комбо + Нота",
      legExpand: "💎 5× Идеал: Расширение",
      legSlice: "⚡ Лишний край отсекается",
      perfectPop: "✨ ИДЕАЛЬНО! ×{c}",
      expandPop: "💎 ШИРЕ!",
      pauseBtn: "⏸ Пауза",
      resumeShort: "▶ Далее"
    }
  };

  let shell = null;
  let canvas = null;
  let ctx = null;
  let overlayEl = null;
  let floorsEl = null;
  let streakEl = null;
  let areaEl = null;
  let bestEl = null;
  let soundBtnEl = null;
  let pauseBtnEl = null;
  let lang = "en";

  let state = "idle"; // idle | running | paused | over
  let soundOn = true;
  let audioCtx = null;
  let masterComp = null;
  let masterFilter = null;
  let echoInput = null;

  let stack = [];
  let moving = null;
  let debris = [];
  let halos = [];
  let sparks = [];
  let floaters = [];
  let motes = [];

  let score = 0;
  let floors = 0;
  let perfectStreak = 0;
  let maxStreak = 0;
  let cameraY = 0;
  let targetCameraY = 0;
  let cameraZoom = 1;
  let targetZoom = 1;
  let pendingOver = false;
  let overTimer = 0;
  let overIsBest = false;
  let baseHue = 152;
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
      const v = parseInt(localStorage.getItem("dr_stack_best") || "0", 10);
      return isNaN(v) ? 0 : v;
    } catch (_) {
      return 0;
    }
  }

  function saveBest(v) {
    try { localStorage.setItem("dr_stack_best", String(v)); } catch (_) {}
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
          fb.gain.setValueAtTime(0.16, audioCtx.currentTime);
          const wet = audioCtx.createGain();
          wet.gain.setValueAtTime(0.18, audioCtx.currentTime);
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
    g.gain.linearRampToValueAtTime(vol || 0.19, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(masterFilter || masterComp || c.destination);
    if (echoInput) { try { g.connect(echoInput); } catch (_) {} }
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function sfxSlice() {
    playTone(220, 132, 0.11, "sine", 0.2, 0);
    playTone(330, 198, 0.075, "triangle", 0.08, 0.008);
  }

  function sfxPerfect(streak) {
    const f = PERFECT_SCALE[Math.min(streak - 1, PERFECT_SCALE.length - 1)];
    playTone(f, f * 1.005, 0.26, "sine", 0.22, 0);
    playTone(f * 1.5, f * 1.5, 0.18, "triangle", 0.11, 0.018);
    playTone(f * 2, f * 2, 0.14, "sine", 0.06, 0.032);
  }

  function sfxExpand() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      playTone(f, f, 0.22, i >= 3 ? "sine" : "triangle", 0.17, i * 0.045);
    });
  }

  function sfxMiss() {
    if (window.DRReflexFX && window.DRReflexFX.playSoftLoss) {
      window.DRReflexFX.playSoftLoss(soundOn);
    } else {
      [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
        playTone(f, f * 0.992, 0.28, "sine", 0.16, i * 0.095);
      });
    }
  }

  function sfxNewBest() {
    if (window.DRReflexFX) window.DRReflexFX.playVictory(soundOn);
    else [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { playTone(f, f, 0.22, "triangle", 0.22, i * 0.08); });
  }

  function layerHue(idx) {
    return (baseHue + idx * 11) % 360;
  }

  function iso(x, y, z) {
    return {
      sx: LW * 0.5 + (x - y) * ISO_X,
      sy: LH * 0.72 + (x + y) * ISO_Y - z * LAYER_H + cameraY
    };
  }

  function initMotes() {
    motes = [];
    for (let i = 0; i < 24; i++) {
      motes.push({
        x: Math.random() * LW,
        y: Math.random() * LH,
        r: 1 + Math.random() * 2.2,
        vy: -8 - Math.random() * 14,
        alpha: 0.15 + Math.random() * 0.35
      });
    }
  }

  function spawnMovingLayer() {
    const top = stack[stack.length - 1];
    const z = stack.length;
    const axis = z % 2 === 1 ? "x" : "y";
    const speed = Math.min(390, 205 + floors * 5.2);
    const startOffset = z % 4 < 2 ? -SWING_BOUNDS : SWING_BOUNDS;
    const dirSign = startOffset < 0 ? 1 : -1;

    moving = {
      x: axis === "x" ? startOffset : top.x,
      y: axis === "y" ? startOffset : top.y,
      w: top.w,
      d: top.d,
      z: z,
      axis: axis,
      dir: dirSign,
      speed: speed,
      hue: layerHue(z)
    };
  }

  function resetTower() {
    baseHue = 150;
    stack = [
      { x: 0, y: 0, w: BASE_SIZE, d: BASE_SIZE, z: 0, hue: layerHue(0) }
    ];
    debris = [];
    halos = [];
    sparks = [];
    floaters = [];
    score = 0;
    floors = 0;
    perfectStreak = 0;
    maxStreak = 0;
    cameraY = 0;
    targetCameraY = 0;
    cameraZoom = 1;
    targetZoom = 1;
    pendingOver = false;
    overTimer = 0;
    overIsBest = false;
    spawnMovingLayer();
    syncStats();
  }

  function spawnSparks(wx, wy, wz, hue) {
    const p = iso(wx, wy, wz);
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
      const spd = 65 + Math.random() * 145;
      sparks.push({
        x: p.sx,
        y: p.sy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd * 0.65 - 25,
        r: 2.2 + Math.random() * 2.6,
        alpha: 1,
        color: i % 2 === 0 ? "#FFE082" : "hsl(" + hue + ", 85%, 72%)"
      });
    }
  }

  function addFloater(wx, wy, wz, text, color) {
    const p = iso(wx, wy, wz);
    floaters.push({ x: p.sx, y: p.sy - 14, text: text, color: color || "#FFE082", alpha: 1 });
  }

  function drop() {
    if (state !== "running" || !moving) return;

    const prev = stack[stack.length - 1];
    const axis = moving.axis;
    const sizeKey = axis === "x" ? "w" : "d";
    const diff = moving[axis] - prev[axis];

    // Check Perfect Snap tolerance
    if (Math.abs(diff) <= SNAP_TOLERANCE) {
      perfectStreak += 1;
      if (perfectStreak > maxStreak) maxStreak = perfectStreak;

      let newW = prev.w;
      let newD = prev.d;
      let expanded = false;
      if (perfectStreak >= 5) {
        if (axis === "x" && newW < BASE_SIZE) {
          newW = Math.min(BASE_SIZE, newW + 14);
          expanded = true;
        } else if (axis === "y" && newD < BASE_SIZE) {
          newD = Math.min(BASE_SIZE, newD + 14);
          expanded = true;
        } else if (newW < BASE_SIZE) {
          newW = Math.min(BASE_SIZE, newW + 14);
          expanded = true;
        } else if (newD < BASE_SIZE) {
          newD = Math.min(BASE_SIZE, newD + 14);
          expanded = true;
        }
      }

      const placed = {
        x: prev.x,
        y: prev.y,
        w: newW,
        d: newD,
        z: moving.z,
        hue: moving.hue,
        bounce: 1.0,
        perfectGlow: 1.0
      };
      stack.push(placed);
      floors += 1;
      score += 10 + perfectStreak * 5;
      targetCameraY = Math.max(0, (floors - 3) * LAYER_H);

      halos.push({
        x: placed.x,
        y: placed.y,
        z: placed.z,
        w: placed.w,
        d: placed.d,
        grow: 0,
        alpha: 0.95
      });
      spawnSparks(placed.x, placed.y, placed.z + 0.5, placed.hue);

      if (expanded) {
        sfxExpand();
        addFloater(placed.x, placed.y, placed.z + 1.2, t("expandPop"), "#6EE7B7");
      } else {
        sfxPerfect(perfectStreak);
        addFloater(placed.x, placed.y, placed.z + 1.1, t("perfectPop", { c: perfectStreak }), "#FFE082");
      }

      if (floors % 10 === 0 && window.DRReflexFX && canvas && canvas.parentElement) {
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(canvas.parentElement, 24);
      }

      spawnMovingLayer();
      syncStats();
      return;
    }

    // Compute interval overlap along active movement axis
    const prevHalf = prev[sizeKey] / 2;
    const currHalf = moving[sizeKey] / 2;
    const prevMin = prev[axis] - prevHalf;
    const prevMax = prev[axis] + prevHalf;
    const currMin = moving[axis] - currHalf;
    const currMax = moving[axis] + currHalf;

    const overlapMin = Math.max(prevMin, currMin);
    const overlapMax = Math.min(prevMax, currMax);
    const overlapSize = overlapMax - overlapMin;

    // Total miss -> full falling block & game over
    if (overlapSize <= 1) {
      debris.push({
        x: moving.x,
        y: moving.y,
        z: moving.z,
        w: moving.w,
        d: moving.d,
        hue: moving.hue,
        vx: axis === "x" ? (diff >= 0 ? 55 : -55) : 0,
        vy: axis === "y" ? (diff >= 0 ? 55 : -55) : 0,
        vz: -1.5,
        alpha: 1
      });
      moving = null;
      endGame();
      return;
    }

    // Surviving sliced slab
    perfectStreak = 0;
    const newCenter = (overlapMin + overlapMax) / 2;
    const placed = {
      x: axis === "x" ? newCenter : prev.x,
      y: axis === "y" ? newCenter : prev.y,
      w: axis === "x" ? overlapSize : prev.w,
      d: axis === "y" ? overlapSize : prev.d,
      z: moving.z,
      hue: moving.hue,
      bounce: 1.0,
      perfectGlow: 0
    };
    stack.push(placed);
    floors += 1;
    score += 10;
    targetCameraY = Math.max(0, (floors - 3) * LAYER_H);

    // Overhang debris chunk
    const overhangSize = moving[sizeKey] - overlapSize;
    if (overhangSize > 0.5) {
      const onPosSide = diff > 0;
      const debCenter = onPosSide
        ? overlapMax + overhangSize / 2
        : overlapMin - overhangSize / 2;
      debris.push({
        x: axis === "x" ? debCenter : moving.x,
        y: axis === "y" ? debCenter : moving.y,
        z: moving.z,
        w: axis === "x" ? overhangSize : moving.w,
        d: axis === "y" ? overhangSize : moving.d,
        hue: moving.hue,
        vx: axis === "x" ? (onPosSide ? 85 : -85) : 0,
        vy: axis === "y" ? (onPosSide ? 85 : -85) : 0,
        vz: -1.0,
        alpha: 1
      });
    }

    sfxSlice();
    addFloater(placed.x, placed.y, placed.z + 1, "+10", "#FFF8E7");
    spawnMovingLayer();
    syncStats();
  }

  function endGame() {
    state = "over";
    const prevBest = getBest();
    const isBest = floors > prevBest && floors > 0;
    if (isBest) saveBest(floors);

    overIsBest = isBest;
    targetZoom = Math.max(0.66, 1 - Math.min(floors, 26) * 0.011);
    targetCameraY = Math.max(0, (floors - 5) * LAYER_H * 0.62);

    if (isBest) {
      sfxNewBest();
      if (window.DRReflexFX && canvas && canvas.parentElement) {
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(canvas.parentElement, 32);
      }
    } else {
      sfxMiss();
    }
    syncStats();
    if (window.requestAnimationFrame) {
      pendingOver = true;
      overTimer = 0.65;
    } else {
      pendingOver = false;
      showOverlay("over", isBest);
    }
  }

  function syncStats() {
    const top = stack[stack.length - 1] || { w: BASE_SIZE, d: BASE_SIZE };
    const areaPct = Math.round(((top.w * top.d) / (BASE_SIZE * BASE_SIZE)) * 100);
    if (floorsEl) floorsEl.textContent = String(floors);
    if (streakEl) streakEl.textContent = "×" + perfectStreak;
    if (areaEl) areaEl.textContent = areaPct + "%";
    if (bestEl) bestEl.textContent = String(Math.max(getBest(), floors));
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
        '<div class="sk-ov-title font-cinzel">' + t("startTitle") + "</div>" +
        '<p class="sk-ov-sub">' + t("startSub") + "</p>" +
        '<div class="sk-ov-legend">' +
          '<span class="sk-legend-pill">' + t("legPerf") + "</span>" +
          '<span class="sk-legend-pill">' + t("legExpand") + "</span>" +
          '<span class="sk-legend-pill">' + t("legSlice") + "</span>" +
        "</div>" +
        '<button type="button" class="btn-gold" onclick="skGame.start()">' + (window.DRIcons ? window.DRIcons.html("play", t("startBtn")) : t("startBtn")) + "</button>";
    } else if (kind === "paused") {
      overlayEl.innerHTML =
        '<div class="sk-ov-title font-cinzel">' + t("pauseTitle") + "</div>" +
        '<p class="sk-ov-sub">' + t("pauseSub") + "</p>" +
        '<button type="button" class="btn-gold" onclick="skGame.togglePause()">' + (window.DRIcons ? window.DRIcons.html("play", t("resumeBtn")) : t("resumeBtn")) + "</button>";
    } else if (kind === "over") {
      const badge = isBest ? '<div class="sk-rank-pill dr-fx-stamp">' + t("newBest") + "</div>" : "";
      overlayEl.innerHTML =
        '<div class="sk-ov-title font-cinzel">' + t("overTitle") + "</div>" +
        '<div class="sk-ov-score">' + floors + "</div>" +
        badge +
        '<p class="sk-ov-sub">' + t("overSub", { f: floors, s: score, c: maxStreak }) + "</p>" +
        '<button type="button" class="btn-gold" onclick="skGame.start()">' + (window.DRIcons ? window.DRIcons.html("restart", t("againBtn")) : t("againBtn")) + "</button>";
      if (window.DRChallenge) {
        window.DRChallenge.mount(overlayEl, {
          gameId: "stack-tower",
          rawScore: floors,
          displayScore: String(floors),
          unit: "fl",
          direction: "higher",
          rank: isBest ? t("newBest") : "",
          stats: [
            { label: "Score", value: String(score) },
            { label: "Perfect", value: "×" + maxStreak }
          ]
        });
      }
    }
  }

  function drawIsoBlock(b, alpha) {
    const hw = b.w / 2;
    const hd = b.d / 2;
    const sq = b.bounce ? Math.sin(b.bounce * Math.PI) * 0.22 * b.bounce : 0;
    const zTop = b.z + 1 - sq;
    const zBot = b.z;

    const pTopN = iso(b.x - hw, b.y - hd, zTop);
    const pTopE = iso(b.x + hw, b.y - hd, zTop);
    const pTopS = iso(b.x + hw, b.y + hd, zTop);
    const pTopW = iso(b.x - hw, b.y + hd, zTop);

    const pBotE = iso(b.x + hw, b.y - hd, zBot);
    const pBotS = iso(b.x + hw, b.y + hd, zBot);
    const pBotW = iso(b.x - hw, b.y + hd, zBot);

    ctx.save();
    if (alpha !== undefined && alpha < 1) ctx.globalAlpha = Math.max(0, alpha);

    // Top face directional gradient (jeweled marble or carved walnut pedestal)
    const topGrad = ctx.createLinearGradient(pTopN.sx, pTopN.sy, pTopS.sx, pTopS.sy);
    if (b.isPedestal) {
      topGrad.addColorStop(0, "#6E3F20");
      topGrad.addColorStop(0.55, "#4E2A14");
      topGrad.addColorStop(1, "#351A0A");
    } else {
      topGrad.addColorStop(0, "hsl(" + b.hue + ", 78%, 67%)");
      topGrad.addColorStop(0.55, "hsl(" + b.hue + ", 72%, 57%)");
      topGrad.addColorStop(1, "hsl(" + b.hue + ", 70%, 49%)");
    }
    ctx.fillStyle = topGrad;
    ctx.beginPath();
    ctx.moveTo(pTopN.sx, pTopN.sy);
    ctx.lineTo(pTopE.sx, pTopE.sy);
    ctx.lineTo(pTopS.sx, pTopS.sy);
    ctx.lineTo(pTopW.sx, pTopW.sy);
    ctx.closePath();
    ctx.fill();

    if (b.perfectGlow > 0.01) {
      ctx.fillStyle = "rgba(255, 244, 196, " + (b.perfectGlow * 0.62).toFixed(3) + ")";
      ctx.fill();
    }

    // Outer specular / gold trim along top diamond edge
    ctx.strokeStyle = b.isPedestal ? "#F6C445" : "rgba(255, 255, 255, 0.42)";
    ctx.lineWidth = b.isPedestal ? 1.8 : 1.25;
    ctx.stroke();

    // Chamfered inner inset diamond facet
    if (b.w > 18 && b.d > 18) {
      const iScale = b.isPedestal ? 0.88 : 0.82;
      const ihw = hw * iScale;
      const ihd = hd * iScale;
      const iN = iso(b.x - ihw, b.y - ihd, zTop);
      const iE = iso(b.x + ihw, b.y - ihd, zTop);
      const iS = iso(b.x + ihw, b.y + ihd, zTop);
      const iW = iso(b.x - ihw, b.y + ihd, zTop);
      ctx.strokeStyle = b.isPedestal ? "rgba(255, 224, 130, 0.55)" : "rgba(255, 244, 214, 0.34)";
      ctx.lineWidth = b.isPedestal ? 1.15 : 0.9;
      ctx.beginPath();
      ctx.moveTo(iN.sx, iN.sy);
      ctx.lineTo(iE.sx, iE.sy);
      ctx.lineTo(iS.sx, iS.sy);
      ctx.lineTo(iW.sx, iW.sy);
      ctx.closePath();
      ctx.stroke();
    }

    // Left front face (medium beveled shade gradient)
    const leftGrad = ctx.createLinearGradient(0, pTopW.sy, 0, pBotS.sy);
    if (b.isPedestal) {
      leftGrad.addColorStop(0, "#4B2813");
      leftGrad.addColorStop(1, "#2A1408");
    } else {
      leftGrad.addColorStop(0, "hsl(" + b.hue + ", 70%, 46%)");
      leftGrad.addColorStop(1, "hsl(" + b.hue + ", 68%, 35%)");
    }
    ctx.fillStyle = leftGrad;
    ctx.beginPath();
    ctx.moveTo(pTopW.sx, pTopW.sy);
    ctx.lineTo(pTopS.sx, pTopS.sy);
    ctx.lineTo(pBotS.sx, pBotS.sy);
    ctx.lineTo(pBotW.sx, pBotW.sy);
    ctx.closePath();
    ctx.fill();

    // Right front face (deep beveled shadow gradient)
    const rightGrad = ctx.createLinearGradient(0, pTopE.sy, 0, pBotS.sy);
    if (b.isPedestal) {
      rightGrad.addColorStop(0, "#33190B");
      rightGrad.addColorStop(1, "#1B0C04");
    } else {
      rightGrad.addColorStop(0, "hsl(" + b.hue + ", 72%, 33%)");
      rightGrad.addColorStop(1, "hsl(" + b.hue + ", 72%, 22%)");
    }
    ctx.fillStyle = rightGrad;
    ctx.beginPath();
    ctx.moveTo(pTopE.sx, pTopE.sy);
    ctx.lineTo(pTopS.sx, pTopS.sy);
    ctx.lineTo(pBotS.sx, pBotS.sy);
    ctx.lineTo(pBotE.sx, pBotE.sy);
    ctx.closePath();
    ctx.fill();

    // Subtle bottom seam + front vertical ridge highlight
    ctx.strokeStyle = "rgba(0, 0, 0, 0.28)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(pBotW.sx, pBotW.sy);
    ctx.lineTo(pBotS.sx, pBotS.sy);
    ctx.lineTo(pBotE.sx, pBotE.sy);
    ctx.stroke();

    ctx.strokeStyle = b.isPedestal ? "rgba(246, 196, 69, 0.52)" : "rgba(255, 255, 255, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(pTopS.sx, pTopS.sy);
    ctx.lineTo(pBotS.sx, pBotS.sy);
    ctx.stroke();

    ctx.restore();
  }

  function update(dt) {
    cameraY += (targetCameraY - cameraY) * Math.min(1, dt * 6.5);
    cameraZoom += (targetZoom - cameraZoom) * Math.min(1, dt * 4.2);

    const startIdx = Math.max(0, stack.length - 6);
    for (let i = startIdx; i < stack.length; i++) {
      if (stack[i].bounce > 0) stack[i].bounce = Math.max(0, stack[i].bounce - dt * 4.8);
      if (stack[i].perfectGlow > 0) stack[i].perfectGlow = Math.max(0, stack[i].perfectGlow - dt * 2.8);
    }

    motes.forEach(function (m) {
      m.y += m.vy * dt;
      if (m.y < -10) {
        m.y = LH + 10;
        m.x = Math.random() * LW;
      }
    });

    if (state === "running" && moving) {
      const ax = moving.axis;
      moving[ax] += moving.dir * moving.speed * dt;
      if (moving[ax] >= SWING_BOUNDS) {
        moving[ax] = SWING_BOUNDS;
        moving.dir = -1;
      } else if (moving[ax] <= -SWING_BOUNDS) {
        moving[ax] = -SWING_BOUNDS;
        moving.dir = 1;
      }
    }

    if (state === "over" && pendingOver) {
      overTimer -= dt;
      if (overTimer <= 0) {
        pendingOver = false;
        showOverlay("over", overIsBest);
        if (window.DRReflexFX && window.DRReflexFX.shimmer && overlayEl && overlayEl.querySelector) {
          const badge = overlayEl.querySelector(".sk-rank-pill, .sk-ov-title");
          if (badge) window.DRReflexFX.shimmer(badge);
        }
      }
    }

    const debDt = state === "over" ? dt * 0.42 : dt;
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.x += d.vx * debDt;
      d.y += d.vy * debDt;
      d.vz -= 16 * debDt;
      d.z += d.vz * debDt;
      d.alpha -= 1.05 * debDt;
      if (d.alpha <= 0) debris.splice(i, 1);
    }

    for (let i = halos.length - 1; i >= 0; i--) {
      const h = halos[i];
      h.grow += 90 * dt;
      h.alpha -= 2.1 * dt;
      if (h.alpha <= 0) halos.splice(i, 1);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 180 * dt;
      s.alpha -= 1.8 * dt;
      if (s.alpha <= 0) sparks.splice(i, 1);
    }

    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y -= 44 * dt;
      f.alpha -= 1.2 * dt;
      if (f.alpha <= 0) floaters.splice(i, 1);
    }
  }

  function render() {
    if (!ctx) return;

    const topHue = layerHue(Math.max(0, floors));
    const bg = ctx.createLinearGradient(0, 0, 0, LH);
    bg.addColorStop(0, "hsl(" + ((topHue + 20) % 360) + ", 42%, 11%)");
    bg.addColorStop(0.55, "#0A2A1A");
    bg.addColorStop(1, "#04130B");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, LW, LH);

    // Ambient golden dust motes
    motes.forEach(function (m) {
      ctx.save();
      ctx.globalAlpha = m.alpha;
      ctx.fillStyle = "#FFE082";
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Subtle brass corner brackets
    ctx.strokeStyle = "rgba(246, 196, 69, 0.5)";
    ctx.lineWidth = 2.5;
    [[10, 10, 1, 1], [LW - 10, 10, -1, 1], [10, LH - 10, 1, -1], [LW - 10, LH - 10, -1, -1]].forEach(function (c) {
      ctx.beginPath();
      ctx.moveTo(c[0] + c[2] * 22, c[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(c[0], c[1] + c[3] * 22);
      ctx.stroke();
    });

    // Dark walnut & brass pedestal beneath floor 0 + world zoom
    ctx.save();
    if (Math.abs(cameraZoom - 1) > 0.002) {
      ctx.translate(LW * 0.5, LH * 0.58);
      ctx.scale(cameraZoom, cameraZoom);
      ctx.translate(-LW * 0.5, -LH * 0.58);
    }
    drawIsoBlock({ x: 0, y: 0, w: BASE_SIZE + 26, d: BASE_SIZE + 26, z: -1, hue: 30, isPedestal: true }, 0.92);

    // Render visible tower layers bottom to top
    const minVisZ = Math.max(0, Math.floor((cameraY - 260) / LAYER_H));
    for (let i = minVisZ; i < stack.length; i++) {
      drawIsoBlock(stack[i], 1);
    }

    // Expanding golden Perfect halos
    halos.forEach(function (h) {
      const hw = h.w / 2 + h.grow;
      const hd = h.d / 2 + h.grow;
      const pN = iso(h.x - hw, h.y - hd, h.z + 1);
      const pE = iso(h.x + hw, h.y - hd, h.z + 1);
      const pS = iso(h.x + hw, h.y + hd, h.z + 1);
      const pW = iso(h.x - hw, h.y + hd, h.z + 1);
      ctx.save();
      ctx.globalAlpha = h.alpha;
      ctx.strokeStyle = "#FFE082";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(pN.sx, pN.sy);
      ctx.lineTo(pE.sx, pE.sy);
      ctx.lineTo(pS.sx, pS.sy);
      ctx.lineTo(pW.sx, pW.sy);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    });

    if (moving) drawIsoBlock(moving, 1);

    debris.forEach(function (d) {
      drawIsoBlock(d, d.alpha);
    });
    ctx.restore();

    sparks.forEach(function (s) {
      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    floaters.forEach(function (f) {
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.font = "800 17px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#141821";
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    });

    if (state === "running" && floors === 0) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 248, 231, 0.85)";
      ctx.font = "700 15px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(t("tapDrop"), LW / 2, LH - 32);
      ctx.restore();
    }
  }

  function loop(ts) {
    const dt = lastFrameAt ? Math.min(0.032, Math.max(0.001, (ts - lastFrameAt) / 1000)) : 0.016;
    lastFrameAt = ts;
    update(dt);
    render();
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
    render();
  }

  function start() {
    resetTower();
    state = "running";
    showOverlay("none");
    syncStats();
    playTone(440, 620, 0.12, "sine", 0.14, 0);
  }

  function togglePause() {
    if (state === "running") {
      state = "paused";
      showOverlay("paused");
      syncStats();
    } else if (state === "paused") {
      state = "running";
      showOverlay("none");
      syncStats();
    }
  }

  function syncSoundUi() {
    if (!soundBtnEl) return;
    if (window.DRIcons) window.DRIcons.setSound(soundBtnEl, soundOn);
    else soundBtnEl.textContent = soundOn ? "ON" : "OFF";
  }

  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem("dr_stack_sound", soundOn ? "1" : "0"); } catch (_) {}
    syncSoundUi();
    if (soundOn) sfxPerfect(1);
  }

  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "ArrowDown") {
        if (state === "running") {
          e.preventDefault();
          drop();
        } else if ((state === "idle" || state === "over") && shell && shell.contains(document.activeElement)) {
          e.preventDefault();
          start();
        }
      } else if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (state === "running" || state === "paused") togglePause();
      }
    });

    if (canvas) {
      canvas.addEventListener("pointerdown", function (e) {
        if (state === "running") {
          e.preventDefault();
          drop();
        }
      });
    }

    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", function () {
        if (document.hidden && state === "running") togglePause();
      });
    }
  }

  function init() {
    shell = document.getElementById("skApp");
    canvas = document.getElementById("skCanvas");
    if (!shell || !canvas) return;
    ctx = canvas.getContext("2d");
    lang = (shell.getAttribute("data-lang") || "en").toLowerCase().slice(0, 2);

    overlayEl = document.getElementById("skOverlay");
    floorsEl = document.getElementById("skFloors");
    streakEl = document.getElementById("skStreak");
    areaEl = document.getElementById("skArea");
    bestEl = document.getElementById("skBest");
    soundBtnEl = document.getElementById("skSoundBtn");
    pauseBtnEl = document.getElementById("skPauseBtn");

    try { soundOn = localStorage.getItem("dr_stack_sound") !== "0"; } catch (_) { soundOn = true; }
    syncSoundUi();

    initMotes();
    resetTower();
    resizeCanvas();
    showOverlay("idle");
    bindEvents();
    if (window.requestAnimationFrame) rafId = window.requestAnimationFrame(loop);
  }

  window.skGame = {
    start: start,
    drop: drop,
    togglePause: togglePause,
    toggleSound: toggleSound
  };

  window._skTest = {
    init: init,
    update: function (dt) { update(dt || 0.016); },
    renderFrame: render,
    getState: function () {
      return {
        state: state,
        floors: floors,
        score: score,
        perfectStreak: perfectStreak,
        stack: stack,
        moving: moving,
        debrisCount: debris.length,
        cameraY: cameraY
      };
    },
    setMoving: function (patch) {
      if (!moving) return;
      Object.keys(patch).forEach(function (k) { moving[k] = patch[k]; });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
