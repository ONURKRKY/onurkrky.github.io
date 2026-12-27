/* Darkrock Royal Jewels Match-3 — 60 FPS Multi-Faceted Canvas Engine */
(function () {
  var canvas = document.getElementById('jmCanvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  // Preload square orthographic walnut jewel presentation board texture
  var trayBg = new Image();
  var trayBgReady = false;
  trayBg.onload = function () { trayBgReady = true; };
  trayBg.src = '/assets/images/textures/jm_walnut_velvet_bg.webp';

  var N = 8;
  var GEM_TYPES = 6;
  var BEST_KEY = 'darkrock_jewels_best_v1';
  var LEVEL_KEY = 'darkrock_jewels_level_v1';
  var SOUND_KEY = 'darkrock_jewels_sound_v1';

  var lang = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
  var I18N = {
    tr: {
      endless: 'Sonsuz',
      targetFmt: 'Hedef: {score} / {target}',
      endlessText: 'Serbest Sonsuz Mod — Rekor İçin Eşleştir!',
      winTitle: 'Seviye {n} Tamamlandı!',
      winBody: '{bonus} hamle bonusu dahil toplam {score} puana ulaştın.',
      loseTitle: 'Hamle Kalmadı!',
      loseBody: 'Seviye {n} hedefi {target} puandı. Skorun: {score}.',
      shuffled: 'Hamle kalmadı — tahta karıştırıldı!',
      soundOn: '🔊 Ses: AÇIK',
      soundOff: '🔇 Ses: KAPALI',
      bonusFmt: '+{b} BONUS',
      combos: ['GÜZEL!', 'HARİKA!', 'SÜPER!', 'EFSANE!', 'MÜKEMMEL!']
    },
    en: {
      endless: 'Endless',
      targetFmt: 'Target: {score} / {target}',
      endlessText: 'Endless Free Play — Chase Your High Score!',
      winTitle: 'Level {n} Complete!',
      winBody: 'Reached {score} points (including +{bonus} move bonus)!',
      loseTitle: 'Out of Moves!',
      loseBody: 'Level {n} target was {target}. Final score: {score}.',
      shuffled: 'No moves left — board reshuffled!',
      soundOn: '🔊 Sound: ON',
      soundOff: '🔇 Sound: OFF',
      bonusFmt: '+{b} BONUS',
      combos: ['NICE!', 'GREAT!', 'SUPER!', 'AMAZING!', 'LEGENDARY!']
    },
    es: {
      endless: 'Infinito',
      targetFmt: 'Meta: {score} / {target}',
      endlessText: 'Modo Infinito — ¡Supera tu récord!',
      winTitle: '¡Nivel {n} Completado!',
      winBody: 'Alcanzaste {score} puntos (con +{bonus} de bonificación).',
      loseTitle: '¡Sin Movimientos!',
      loseBody: 'La meta del nivel {n} era {target}. Tu puntuación: {score}.',
      shuffled: 'Sin jugadas — ¡tablero mezclado!',
      soundOn: '🔊 Sonido: SÍ',
      soundOff: '🔇 Sonido: NO',
      bonusFmt: '+{b} EXTRA',
      combos: ['¡BIEN!', '¡GENIAL!', '¡SÚPER!', '¡ÉPICO!', '¡REAL!']
    },
    de: {
      endless: 'Endlos',
      targetFmt: 'Ziel: {score} / {target}',
      endlessText: 'Endlos-Modus — Jag deinen Highscore!',
      winTitle: 'Level {n} Geschafft!',
      winBody: '{score} Punkte erreicht (inkl. +{bonus} Züge-Bonus)!',
      loseTitle: 'Keine Züge Mehr!',
      loseBody: 'Das Ziel für Level {n} war {target}. Punkte: {score}.',
      shuffled: 'Keine Züge übrig — Brett gemischt!',
      soundOn: '🔊 Ton: EIN',
      soundOff: '🔇 Ton: AUS',
      bonusFmt: '+{b} BONUS',
      combos: ['SCHÖN!', 'STARK!', 'SUPER!', 'GENIAL!', 'LEGENDÄR!']
    },
    pt: {
      endless: 'Infinito',
      targetFmt: 'Meta: {score} / {target}',
      endlessText: 'Modo Infinito — Bata seu recorde!',
      winTitle: 'Nível {n} Concluído!',
      winBody: 'Você fez {score} pontos (incluindo +{bonus} de bônus)!',
      loseTitle: 'Sem Jogadas!',
      loseBody: 'A meta do nível {n} era {target}. Pontuação: {score}.',
      shuffled: 'Sem jogadas — tabuleiro embaralhado!',
      soundOn: '🔊 Som: ON',
      soundOff: '🔇 Som: OFF',
      bonusFmt: '+{b} BÔNUS',
      combos: ['BOA!', 'ÓTIMO!', 'SUPER!', 'INCRÍVEL!', 'REAL!']
    },
    ar: {
      endless: 'لا نهائي',
      targetFmt: 'الهدف: {score} / {target}',
      endlessText: 'الوضع اللانهائي — حطم رقمك القياسي!',
      winTitle: 'اكتمل المستوى {n}!',
      winBody: 'حققت {score} نقطة (شاملة +{bonus} مكافأة الحركات)!',
      loseTitle: 'نفدت الحركات!',
      loseBody: 'هدف المستوى {n} كان {target}. نتيجتك: {score}.',
      shuffled: 'لا توجد حركات — تم خلط الرقعة!',
      soundOn: '🔊 الصوت: مفعّل',
      soundOff: '🔇 الصوت: صامت',
      bonusFmt: '+{b}',
      combos: ['رائع!', 'ممتاز!', 'خارق!', 'مذهل!', 'ملكي!']
    },
    fr: {
      endless: 'Infini',
      targetFmt: 'Objectif : {score} / {target}',
      endlessText: 'Mode Infini — Battez votre record !',
      winTitle: 'Niveau {n} Terminé !',
      winBody: '{score} points atteints (dont +{bonus} bonus de coups) !',
      loseTitle: 'Plus de Coups !',
      loseBody: 'L\'objectif du niveau {n} était {target}. Score : {score}.',
      shuffled: 'Aucun coup — plateau mélangé !',
      soundOn: '🔊 Son : OUI',
      soundOff: '🔇 Son : NON',
      bonusFmt: '+{b} BONUS',
      combos: ['BIEN !', 'GÉNIAL !', 'SUPER !', 'ÉPIQUE !', 'LÉGENDAIRE !']
    },
    ja: {
      endless: 'エンドレス',
      targetFmt: '目標: {score} / {target}',
      endlessText: 'エンドレスモード — ハイスコアを目指そう！',
      winTitle: 'レベル {n} クリア！',
      winBody: '{score}点達成（残り手数ボーナス +{bonus}含む）！',
      loseTitle: '手数切れ！',
      loseBody: 'レベル {n} の目標は {target} でした。スコア: {score}。',
      shuffled: '手詰まり — 盤面をシャッフルしました！',
      soundOn: '🔊 音: ON',
      soundOff: '🔇 音: OFF',
      bonusFmt: '+{b} BONUS',
      combos: ['NICE!', 'GREAT!', 'SUPER!', 'AMAZING!', 'LEGENDARY!']
    },
    ru: {
      endless: 'Бесконечный',
      targetFmt: 'Цель: {score} / {target}',
      endlessText: 'Бесконечный режим — бейте свой рекорд!',
      winTitle: 'Уровень {n} пройден!',
      winBody: 'Набрано {score} очк. (включая бонус +{bonus} за ходы)!',
      loseTitle: 'Ходы закончились!',
      loseBody: 'Цель уровня {n} была {target}. Ваш счёт: {score}.',
      shuffled: 'Нет ходов — доска перемешана!',
      soundOn: '🔊 Звук: ВКЛ',
      soundOff: '🔇 Звук: ВЫКЛ',
      bonusFmt: '+{b} БОНУС',
      combos: ['ОТЛИЧНО!', 'СУПЕР!', 'БЛЕСК!', 'ЛЕГЕНДА!', 'КОРОЛЬ!']
    }
  };
  var T = I18N[lang] || I18N.tr;

  var PALETTE = [
    { name: 'Ruby', light: '#FF758F', mid: '#E11D48', dark: '#7A0621', rim: '#FECDD3', glow: 'rgba(244, 63, 94, 0.85)' },
    { name: 'Sapphire', light: '#93C5FD', mid: '#2563EB', dark: '#172554', rim: '#DBEAFE', glow: 'rgba(59, 130, 246, 0.85)' },
    { name: 'Emerald', light: '#6EE7B7', mid: '#059669', dark: '#064E3B', rim: '#D1FAE5', glow: 'rgba(16, 185, 129, 0.85)' },
    { name: 'Topaz', light: '#FEF08A', mid: '#F59E0B', dark: '#92400E', rim: '#FEF9C3', glow: 'rgba(245, 158, 11, 0.85)' },
    { name: 'Amethyst', light: '#F0ABFC', mid: '#9333EA', dark: '#4C1D95', rim: '#FAE8FF', glow: 'rgba(168, 85, 247, 0.85)' },
    { name: 'Diamond', light: '#FFFFFF', mid: '#38BDF8', dark: '#0369A1', rim: '#E0F2FE', glow: 'rgba(56, 189, 248, 0.9)' }
  ];

  // Synthesized crystalline warm acoustic audio (zero external assets)
  var audioCtx = null;
  var audioDest = null;
  var echoDest = null;
  var soundEnabled = localStorage.getItem(SOUND_KEY) !== '0';

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        audioCtx = new AC();
        try {
          if (audioCtx.createBiquadFilter) {
            var lp = audioCtx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(1850, audioCtx.currentTime);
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
            elp.frequency.setValueAtTime(1150, audioCtx.currentTime);
            var fb = audioCtx.createGain();
            fb.gain.setValueAtTime(0.15, audioCtx.currentTime);
            var wet = audioCtx.createGain();
            wet.gain.setValueAtTime(0.16, audioCtx.currentTime);
            d.connect(elp);
            elp.connect(fb);
            fb.connect(d);
            elp.connect(wet);
            wet.connect(audioCtx.destination);
            echoDest = d;
          }
        } catch (e) {
          audioDest = audioCtx.destination;
        }
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, dur, type, vol, delay) {
    var ac = ensureAudio();
    if (!ac) return;
    var t0 = ac.currentTime + (delay || 0);
    var safeType = (type === 'sine' || type === 'triangle') ? type : 'sine';
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = safeType;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(audioDest || ac.destination);
    if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function playSwapSound() {
    playTone(390, 0.085, 'sine', 0.06, 0);
    playTone(520, 0.085, 'triangle', 0.045, 0.038);
  }

  function playInvalidSound() {
    playTone(230, 0.1, 'sine', 0.05, 0);
    playTone(185, 0.12, 'sine', 0.05, 0.06);
  }

  function playSoftLossSound() {
    [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
      playTone(f, i === 3 ? 0.38 : 0.25, 'sine', 0.075, i * 0.095);
      playTone(f * 2, 0.18, 'triangle', 0.025, i * 0.095 + 0.01);
    });
  }

  function playMatchChime(chain) {
    var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    var idx = Math.min(scale.length - 1, Math.max(0, chain - 1));
    var f = scale[idx];
    playTone(f, 0.19, 'sine', 0.08, 0);
    playTone(f * 1.5, 0.2, 'triangle', 0.04, 0.036);
  }

  function playPowerSound() {
    playTone(660, 0.15, 'triangle', 0.08, 0);
    playTone(990, 0.19, 'sine', 0.07, 0.05);
    playTone(1320, 0.26, 'sine', 0.06, 0.1);
  }

  function playWinFanfare() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      playTone(f, i === 4 ? 0.38 : 0.28, i >= 3 ? 'sine' : 'triangle', 0.08, i * 0.085);
    });
  }

  // Game state
  var nextGemId = 1;
  var board = [];
  var mode = 'level'; // 'level' | 'endless'
  var level = Math.max(1, parseInt(localStorage.getItem(LEVEL_KEY) || '1', 10) || 1);
  var bestScore = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0;
  var score = 0;
  var movesLeft = 22;
  var targetScore = 1500;
  var phase = 'idle'; // 'idle' | 'swapping' | 'reverting' | 'clearing' | 'falling' | 'over'
  var swapPair = null;
  var selected = null;
  var pointerDrag = null;
  var comboChain = 0;
  var hintMove = null;
  var lastActionAt = performance.now();
  var shakeTime = 0;
  var shakeAmp = 0;
  var toastTimer = null;

  var particles = [];
  var lasers = [];
  var waves = [];
  var arcs = [];
  var popups = [];

  // Canvas & HiDPI sprite cache
  var cssSize = 480;
  var dpr = 1;
  var cellSize = 60;
  var pad = 6;
  var spriteSize = 0;
  var gemSprites = [];

  function drawGemPolygon(c, pts) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
  }

  function buildGemSprites(sz, scaleDpr) {
    var px = Math.max(32, Math.round(sz * scaleDpr));
    if (px === spriteSize && gemSprites.length === GEM_TYPES) return;
    spriteSize = px;
    gemSprites = [];

    for (var t = 0; t < GEM_TYPES; t++) {
      var off = document.createElement('canvas');
      off.width = px;
      off.height = px;
      var g = off.getContext('2d');
      var cx = px / 2;
      var cy = px / 2;
      var r = px * 0.4;
      var pal = PALETTE[t];

      g.save();
      g.shadowColor = 'rgba(0, 0, 0, 0.45)';
      g.shadowBlur = px * 0.08;
      g.shadowOffsetY = px * 0.05;

      var outer, inner;
      if (t === 0) {
        // Ruby — Kite / Brilliant Diamond Cut
        outer = [
          [cx, cy - r * 1.02],
          [cx + r * 0.94, cy - r * 0.16],
          [cx + r * 0.56, cy + r * 0.94],
          [cx - r * 0.56, cy + r * 0.94],
          [cx - r * 0.94, cy - r * 0.16]
        ];
        inner = [
          [cx, cy - r * 0.56],
          [cx + r * 0.52, cy - r * 0.08],
          [cx + r * 0.3, cy + r * 0.52],
          [cx - r * 0.3, cy + r * 0.52],
          [cx - r * 0.52, cy - r * 0.08]
        ];
      } else if (t === 1) {
        // Sapphire — Octagonal Emerald Cut
        var k = 0.88, s = 0.44;
        outer = [
          [cx - r * s, cy - r * k], [cx + r * s, cy - r * k],
          [cx + r * k, cy - r * s], [cx + r * k, cy + r * s],
          [cx + r * s, cy + r * k], [cx - r * s, cy + r * k],
          [cx - r * k, cy + r * s], [cx - r * k, cy - r * s]
        ];
        inner = outer.map(function (p) { return [cx + (p[0] - cx) * 0.56, cy + (p[1] - cy) * 0.56]; });
      } else if (t === 2) {
        // Emerald — Crisp Hexagon Cut
        outer = [];
        for (var i2 = 0; i2 < 6; i2++) {
          var a2 = -Math.PI / 2 + (i2 * Math.PI) / 3;
          outer.push([cx + Math.cos(a2) * r * 0.98, cy + Math.sin(a2) * r * 0.98]);
        }
        inner = outer.map(function (p) { return [cx + (p[0] - cx) * 0.54, cy + (p[1] - cy) * 0.54]; });
      } else if (t === 3) {
        // Topaz — Cushioned Golden Square Cut
        var q = r * 0.86;
        outer = [
          [cx - q * 0.72, cy - q], [cx + q * 0.72, cy - q],
          [cx + q, cy - q * 0.72], [cx + q, cy + q * 0.72],
          [cx + q * 0.72, cy + q], [cx - q * 0.72, cy + q],
          [cx - q, cy + q * 0.72], [cx - q, cy - q * 0.72]
        ];
        inner = [
          [cx, cy - r * 0.52],
          [cx + r * 0.52, cy],
          [cx, cy + r * 0.52],
          [cx - r * 0.52, cy]
        ];
      } else if (t === 4) {
        // Amethyst — Royal Pentagon Crystal
        outer = [];
        for (var i4 = 0; i4 < 5; i4++) {
          var a4 = -Math.PI / 2 + (i4 * Math.PI * 2) / 5;
          outer.push([cx + Math.cos(a4) * r * 1.0, cy + Math.sin(a4) * r * 1.0]);
        }
        inner = outer.map(function (p) { return [cx + (p[0] - cx) * 0.52, cy + (p[1] - cy) * 0.52]; });
      } else {
        // Diamond — Sharp Lozenge + Sparkle Cut
        outer = [
          [cx, cy - r * 1.04],
          [cx + r * 0.96, cy],
          [cx, cy + r * 1.04],
          [cx - r * 0.96, cy]
        ];
        inner = [
          [cx, cy - r * 0.54],
          [cx + r * 0.5, cy],
          [cx, cy + r * 0.54],
          [cx - r * 0.5, cy]
        ];
      }

      // Base body gradient fill
      var grad = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      grad.addColorStop(0, pal.light);
      grad.addColorStop(0.5, pal.mid);
      grad.addColorStop(1, pal.dark);
      drawGemPolygon(g, outer);
      g.fillStyle = grad;
      g.fill();

      g.shadowColor = 'transparent';
      g.shadowBlur = 0;
      g.shadowOffsetY = 0;

      // Side bevel facets (alternating light and shadow planes)
      var n = outer.length;
      if (inner.length === n) {
        for (var j = 0; j < n; j++) {
          var jNext = (j + 1) % n;
          g.beginPath();
          g.moveTo(outer[j][0], outer[j][1]);
          g.lineTo(outer[jNext][0], outer[jNext][1]);
          g.lineTo(inner[jNext][0], inner[jNext][1]);
          g.lineTo(inner[j][0], inner[j][1]);
          g.closePath();
          var shade = (j < n / 2) ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.24)';
          if (j === 0) shade = 'rgba(255,255,255,0.38)';
          g.fillStyle = shade;
          g.fill();
        }
      } else {
        // Topaz star facets from corners to inner diamond
        for (var k2 = 0; k2 < 4; k2++) {
          g.beginPath();
          g.moveTo(outer[k2 * 2][0], outer[k2 * 2][1]);
          g.lineTo(outer[(k2 * 2 + 1) % 8][0], outer[(k2 * 2 + 1) % 8][1]);
          g.lineTo(inner[k2][0], inner[k2][1]);
          g.closePath();
          g.fillStyle = k2 < 2 ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)';
          g.fill();
        }
      }

      // Center table facet
      var tableGrad = g.createRadialGradient(cx - r * 0.14, cy - r * 0.18, r * 0.04, cx, cy, r * 0.56);
      tableGrad.addColorStop(0, 'rgba(255,255,255,0.62)');
      tableGrad.addColorStop(0.55, 'rgba(255,255,255,0.1)');
      tableGrad.addColorStop(1, 'rgba(0,0,0,0.12)');
      drawGemPolygon(g, inner);
      g.fillStyle = tableGrad;
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.45)';
      g.lineWidth = Math.max(1, px * 0.018);
      g.stroke();

      // Specular highlight glint on top-left
      g.beginPath();
      g.ellipse(cx - r * 0.24, cy - r * 0.3, r * 0.18, r * 0.09, -0.5, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.fill();

      // Crisp bright outer rim
      drawGemPolygon(g, outer);
      g.strokeStyle = pal.rim;
      g.lineWidth = Math.max(1.2, px * 0.025);
      g.stroke();

      g.restore();
      gemSprites.push(off);
    }
  }

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    cssSize = rect.width;
    dpr = Math.min(2.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    pad = Math.round(cssSize * 0.015);
    cellSize = (cssSize - pad * 2) / N;
    buildGemSprites(cellSize, dpr);
  }

  function makeGem(r, c, color, special) {
    return {
      id: nextGemId++,
      color: color,
      special: special || null,
      x: c,
      y: r,
      scale: 1,
      alpha: 1
    };
  }

  function computeLevelParams(lvl) {
    return {
      target: Math.round((1500 + (lvl - 1) * 850) / 50) * 50,
      moves: Math.max(16, 24 - Math.floor((lvl - 1) / 3))
    };
  }

  function updateHUD() {
    var scEl = document.getElementById('jmScore');
    var tgEl = document.getElementById('jmTarget');
    var mvEl = document.getElementById('jmMoves');
    var bsEl = document.getElementById('jmBest');
    var lvEl = document.getElementById('jmLevel');
    var pw = document.getElementById('jmProgressWrap');
    var pf = document.getElementById('jmProgressFill');
    var pt = document.getElementById('jmProgressText');

    if (scEl) scEl.textContent = String(score);
    if (bsEl) bsEl.textContent = String(bestScore);

    if (mode === 'level') {
      if (lvEl) lvEl.textContent = String(level);
      if (tgEl) tgEl.textContent = String(targetScore);
      if (mvEl) mvEl.textContent = String(movesLeft);
      if (pw) pw.style.display = 'block';
      var pct = Math.min(100, Math.round((score / Math.max(1, targetScore)) * 100));
      if (pf) pf.style.width = pct + '%';
      if (pt) pt.textContent = T.targetFmt.replace('{score}', score).replace('{target}', targetScore);
    } else {
      if (lvEl) lvEl.textContent = '∞';
      if (tgEl) tgEl.textContent = '∞';
      if (mvEl) mvEl.textContent = '∞';
      if (pw) pw.style.display = 'block';
      if (pf) pf.style.width = '100%';
      if (pt) pt.textContent = T.endlessText;
    }

    document.querySelectorAll('.jm-mode-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-mode') === mode);
    });

    var sb = document.getElementById('jmSoundBtn');
    if (sb) {
      if (window.DRIcons) window.DRIcons.setSound(sb, soundEnabled, soundEnabled ? T.soundOn : T.soundOff);
      else sb.textContent = soundEnabled ? T.soundOn : T.soundOff;
    }
  }

  function showToast(msg) {
    var el = document.getElementById('jmToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2200);
  }

  function hideOverlay() {
    var ov = document.getElementById('jmOverlay');
    if (ov) {
      ov.classList.remove('show');
      if (window.DRChallenge) window.DRChallenge.clear(ov);
    }
  }

  function showOverlay(won, bonus) {
    var ov = document.getElementById('jmOverlay');
    var ti = document.getElementById('jmOvTitle');
    var ds = document.getElementById('jmOvDesc');
    var nb = document.getElementById('jmNextBtn');
    if (!ov) return;
    if (won) {
      ti.textContent = T.winTitle.replace('{n}', level);
      ds.textContent = T.winBody.replace('{score}', score).replace('{bonus}', bonus || 0);
      if (nb) nb.style.display = 'inline-flex';
    } else {
      ti.textContent = T.loseTitle;
      ds.textContent = T.loseBody.replace('{n}', level).replace('{target}', targetScore).replace('{score}', score);
      if (nb) nb.style.display = 'none';
    }
    ov.classList.add('show');
    if (window.DRChallenge) {
      window.DRChallenge.mount(ov, {
        gameId: 'jewel-match',
        rawScore: score,
        displayScore: String(score),
        unit: 'pts',
        direction: 'higher',
        stats: [{ label: 'Level', value: String(level) }]
      });
    }
  }

  function buildInitialGrid() {
    board = [];
    for (var r = 0; r < N; r++) {
      board[r] = [];
      for (var c = 0; c < N; c++) {
        var forbid = [];
        if (c >= 2 && board[r][c - 1].color === board[r][c - 2].color) forbid.push(board[r][c - 1].color);
        if (r >= 2 && board[r - 1][c].color === board[r - 2][c].color) forbid.push(board[r - 1][c].color);
        var choices = [];
        for (var k = 0; k < GEM_TYPES; k++) {
          if (forbid.indexOf(k) === -1) choices.push(k);
        }
        var pick = choices[Math.floor(Math.random() * choices.length)];
        board[r][c] = makeGem(r, c, pick, null);
      }
    }
    if (!findValidMove()) buildInitialGrid();
  }

  function startLevel(lvl) {
    level = lvl;
    var cfg = computeLevelParams(level);
    targetScore = cfg.target;
    movesLeft = cfg.moves;
    score = 0;
    phase = 'idle';
    selected = null;
    hintMove = null;
    comboChain = 0;
    particles = [];
    lasers = [];
    waves = [];
    arcs = [];
    popups = [];
    hideOverlay();
    buildInitialGrid();
    lastActionAt = performance.now();
    updateHUD();
  }

  function rawMatchesOnGrid() {
    var hRuns = [];
    var vRuns = [];
    var r, c, run;

    for (r = 0; r < N; r++) {
      c = 0;
      while (c < N) {
        var g = board[r][c];
        if (!g || g.color < 0) { c++; continue; }
        run = [[r, c]];
        var nc = c + 1;
        while (nc < N && board[r][nc] && board[r][nc].color === g.color) {
          run.push([r, nc]);
          nc++;
        }
        if (run.length >= 3) hRuns.push({ color: g.color, cells: run, dir: 'h' });
        c = nc;
      }
    }

    for (c = 0; c < N; c++) {
      r = 0;
      while (r < N) {
        var g2 = board[r][c];
        if (!g2 || g2.color < 0) { r++; continue; }
        run = [[r, c]];
        var nr = r + 1;
        while (nr < N && board[nr][c] && board[nr][c].color === g2.color) {
          run.push([nr, c]);
          nr++;
        }
        if (run.length >= 3) vRuns.push({ color: g2.color, cells: run, dir: 'v' });
        r = nr;
      }
    }

    if (!hRuns.length && !vRuns.length) return [];

    // Group overlapping runs of identical color (for L/T Bomb detection)
    var allRuns = hRuns.concat(vRuns);
    var used = allRuns.map(function () { return false; });
    var groups = [];

    function cellSetFor(runObj) {
      var map = {};
      runObj.cells.forEach(function (pt) { map[pt[0] + ',' + pt[1]] = true; });
      return map;
    }

    for (var i = 0; i < allRuns.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      var q = [allRuns[i]];
      var compRuns = [allRuns[i]];
      var cellMap = cellSetFor(allRuns[i]);

      while (q.length) {
        var cur = q.shift();
        for (var j = 0; j < allRuns.length; j++) {
          if (used[j] || allRuns[j].color !== cur.color) continue;
          var shares = allRuns[j].cells.some(function (pt) { return !!cellMap[pt[0] + ',' + pt[1]]; });
          if (shares) {
            used[j] = true;
            q.push(allRuns[j]);
            compRuns.push(allRuns[j]);
            allRuns[j].cells.forEach(function (pt) { cellMap[pt[0] + ',' + pt[1]] = true; });
          }
        }
      }

      var cells = Object.keys(cellMap).map(function (k) {
        var sp = k.split(',');
        return [Number(sp[0]), Number(sp[1])];
      });
      var hasH = compRuns.some(function (x) { return x.dir === 'h'; });
      var hasV = compRuns.some(function (x) { return x.dir === 'v'; });
      var maxLen = compRuns.reduce(function (m, x) { return Math.max(m, x.cells.length); }, 0);

      var special = null;
      if (maxLen >= 5) special = 'prism';
      else if (hasH && hasV) special = 'bomb';
      else if (maxLen === 4) special = hasH ? 'col' : 'row';

      groups.push({ color: allRuns[i].color, cells: cells, special: special });
    }
    return groups;
  }

  function findValidMove() {
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var g = board[r][c];
        if (!g) continue;
        var dirs = [[0, 1], [1, 0]];
        for (var d = 0; d < dirs.length; d++) {
          var nr = r + dirs[d][0];
          var nc = c + dirs[d][1];
          if (nr >= N || nc >= N) continue;
          var g2 = board[nr][nc];
          if (!g2) continue;
          if (g.special === 'prism' || g2.special === 'prism') return { r1: r, c1: c, r2: nr, c2: nc };
          if (g.special && g2.special) return { r1: r, c1: c, r2: nr, c2: nc };
          if (g.color === g2.color) continue;
          board[r][c] = g2;
          board[nr][nc] = g;
          var m = rawMatchesOnGrid();
          board[r][c] = g;
          board[nr][nc] = g2;
          if (m.length) return { r1: r, c1: c, r2: nr, c2: nc };
        }
      }
    }
    return null;
  }

  function cellCenter(r, c) {
    return {
      x: pad + (c + 0.5) * cellSize,
      y: pad + (r + 0.5) * cellSize
    };
  }

  function spawnParticles(r, c, colorIdx, count) {
    var p = cellCenter(r, c);
    var pal = colorIdx >= 0 ? PALETTE[colorIdx] : PALETTE[Math.floor(Math.random() * GEM_TYPES)];
    for (var i = 0; i < (count || 10); i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 70 + Math.random() * 190;
      particles.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 30,
        size: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 10,
        color: i % 3 === 0 ? '#FFFBEB' : (i % 2 === 0 ? pal.light : pal.mid),
        life: 0,
        maxLife: 0.35 + Math.random() * 0.25
      });
    }
  }

  function spawnLaser(r, c, isRow) {
    var pt = cellCenter(r, c);
    lasers.push({
      x: pt.x,
      y: pt.y,
      isRow: isRow,
      life: 0,
      maxLife: 0.34
    });
  }

  function spawnWave(r, c, color, maxRad) {
    var pt = cellCenter(r, c);
    waves.push({
      x: pt.x,
      y: pt.y,
      color: color || '#FFE082',
      maxRad: maxRad || cellSize * 2.2,
      life: 0,
      maxLife: 0.38
    });
  }

  function spawnArc(r1, c1, r2, c2, color) {
    var p1 = cellCenter(r1, c1);
    var p2 = cellCenter(r2, c2);
    arcs.push({
      x1: p1.x, y1: p1.y,
      x2: p2.x, y2: p2.y,
      color: color || '#FFFBEB',
      life: 0,
      maxLife: 0.35
    });
  }

  function addPopup(r, c, text, color) {
    var pt = cellCenter(r, c);
    popups.push({
      x: pt.x,
      y: pt.y,
      text: text,
      color: color || '#FFE082',
      life: 0,
      maxLife: 0.78
    });
  }

  function addShake(amp, dur) {
    shakeAmp = Math.max(shakeAmp, amp);
    shakeTime = Math.max(shakeTime, dur);
  }

  function executeClear(initialCells, spawns) {
    phase = 'clearing';
    comboChain += 1;

    var clearedMap = {};
    var queue = [];
    var spawnMap = {};
    (spawns || []).forEach(function (sp) {
      spawnMap[sp.r + ',' + sp.c] = sp;
    });

    function enqueue(r, c) {
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      var k = r + ',' + c;
      if (clearedMap[k] || !board[r][c]) return;
      clearedMap[k] = true;
      queue.push([r, c]);
    }

    initialCells.forEach(function (pt) { enqueue(pt[0], pt[1]); });

    var powerTriggered = false;
    while (queue.length) {
      var cur = queue.shift();
      var cr = cur[0], cc = cur[1];
      var gem = board[cr][cc];
      if (!gem) continue;

      if (gem.special === 'row') {
        powerTriggered = true;
        spawnLaser(cr, cc, true);
        for (var col = 0; col < N; col++) enqueue(cr, col);
      } else if (gem.special === 'col') {
        powerTriggered = true;
        spawnLaser(cr, cc, false);
        for (var row = 0; row < N; row++) enqueue(row, cc);
      } else if (gem.special === 'bomb') {
        powerTriggered = true;
        spawnWave(cr, cc, '#FDE047', cellSize * 2.4);
        addShake(5, 0.2);
        for (var dr = -1; dr <= 1; dr++) {
          for (var dc = -1; dc <= 1; dc++) enqueue(cr + dr, cc + dc);
        }
      } else if (gem.special === 'prism') {
        powerTriggered = true;
        var randColor = Math.floor(Math.random() * GEM_TYPES);
        spawnWave(cr, cc, '#FFFFFF', cellSize * 3.5);
        for (var rr = 0; rr < N; rr++) {
          for (var ccc = 0; ccc < N; ccc++) {
            if (board[rr][ccc] && board[rr][ccc].color === randColor) {
              spawnArc(cr, cc, rr, ccc, PALETTE[randColor].light);
              enqueue(rr, ccc);
            }
          }
        }
      }
    }

    var allCleared = Object.keys(clearedMap).map(function (k) {
      var p = k.split(',');
      return [Number(p[0]), Number(p[1])];
    });

    var pts = allCleared.length * 30 * comboChain;
    score += pts;
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }

    if (powerTriggered) playPowerSound();
    else playMatchChime(comboChain);

    var avgR = 0, avgC = 0;
    allCleared.forEach(function (pt) {
      var g = board[pt[0]][pt[1]];
      if (g) spawnParticles(pt[0], pt[1], g.color, 9);
      avgR += pt[0];
      avgC += pt[1];
    });
    if (allCleared.length) {
      avgR /= allCleared.length;
      avgC /= allCleared.length;
      addPopup(avgR, avgC, '+' + pts, '#FFE082');
      if (comboChain >= 2) {
        var word = T.combos[Math.min(T.combos.length - 1, comboChain - 2)];
        addPopup(Math.max(0.5, avgR - 0.7), avgC, word + ' ×' + comboChain, '#6EE7B7');
      }
    }

    // Apply removals & create special spawns immediately after short shrink pulse
    setTimeout(function () {
      allCleared.forEach(function (pt) {
        board[pt[0]][pt[1]] = null;
      });
      Object.keys(spawnMap).forEach(function (k) {
        var sp = spawnMap[k];
        board[sp.r][sp.c] = makeGem(sp.r, sp.c, sp.special === 'prism' ? -1 : sp.color, sp.special);
        spawnWave(sp.r, sp.c, '#FFFBEB', cellSize * 1.4);
      });
      updateHUD();
      applyGravity();
    }, 150);
  }

  function applyGravity() {
    phase = 'falling';
    for (var c = 0; c < N; c++) {
      var writeRow = N - 1;
      for (var r = N - 1; r >= 0; r--) {
        if (board[r][c]) {
          if (writeRow !== r) {
            board[writeRow][c] = board[r][c];
            board[r][c] = null;
          }
          writeRow--;
        }
      }
      var spawnCount = writeRow + 1;
      for (var top = writeRow; top >= 0; top--) {
        var color = Math.floor(Math.random() * GEM_TYPES);
        var gem = makeGem(top, c, color, null);
        gem.y = top - spawnCount - 0.4;
        board[top][c] = gem;
      }
    }
  }

  function pickSpawnCell(group, swapA, swapB) {
    var list = group.cells;
    for (var i = 0; i < list.length; i++) {
      if (swapA && list[i][0] === swapA[0] && list[i][1] === swapA[1]) return list[i];
      if (swapB && list[i][0] === swapB[0] && list[i][1] === swapB[1]) return list[i];
    }
    return list[Math.floor(list.length / 2)];
  }

  function finishTurnOrCascade(swapA, swapB) {
    var groups = rawMatchesOnGrid();
    if (groups.length) {
      var cells = [];
      var spawns = [];
      groups.forEach(function (gr) {
        gr.cells.forEach(function (pt) { cells.push(pt); });
        if (gr.special) {
          var anchor = pickSpawnCell(gr, swapA, swapB);
          spawns.push({ r: anchor[0], c: anchor[1], color: gr.color, special: gr.special });
        }
      });
      executeClear(cells, spawns);
      return;
    }

    comboChain = 0;
    if (mode === 'level' && score >= targetScore) {
      var bonus = movesLeft * 50;
      score += bonus;
      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem(BEST_KEY, String(bestScore));
      }
      localStorage.setItem(LEVEL_KEY, String(level + 1));
      updateHUD();
      phase = 'over';
      playWinFanfare();
      showOverlay(true, bonus);
      return;
    }

    if (mode === 'level' && movesLeft <= 0) {
      updateHUD();
      phase = 'over';
      playSoftLossSound();
      showOverlay(false, 0);
      return;
    }

    if (!findValidMove()) {
      buildInitialGrid();
      showToast(T.shuffled);
    }
    phase = 'idle';
    hintMove = null;
    lastActionAt = performance.now();
  }

  function handleSpecialCombo(g1, g2, r1, c1, r2, c2) {
    if (g1.special === 'prism' && g2.special === 'prism') {
      // Clear entire board!
      var all = [];
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) all.push([r, c]);
      addShake(9, 0.35);
      executeClear(all, []);
      return true;
    }
    if (g1.special === 'prism' || g2.special === 'prism') {
      var prismPos = g1.special === 'prism' ? [r1, c1] : [r2, c2];
      var other = g1.special === 'prism' ? g2 : g1;
      var targetColor = other.color >= 0 ? other.color : Math.floor(Math.random() * GEM_TYPES);
      var targets = [prismPos];
      for (var rr = 0; rr < N; rr++) {
        for (var cc = 0; cc < N; cc++) {
          if (board[rr][cc] && board[rr][cc].color === targetColor) {
            if (other.special && other.special !== 'prism') {
              board[rr][cc].special = other.special;
            }
            spawnArc(prismPos[0], prismPos[1], rr, cc, PALETTE[targetColor].light);
            targets.push([rr, cc]);
          }
        }
      }
      addShake(6, 0.25);
      executeClear(targets, []);
      return true;
    }
    if (g1.special && g2.special) {
      var cells = [[r1, c1], [r2, c2]];
      var isB1 = g1.special === 'bomb';
      var isB2 = g2.special === 'bomb';
      if (isB1 && isB2) {
        addShake(8, 0.28);
        spawnWave(r2, c2, '#FDE047', cellSize * 3.4);
        for (var dr = -2; dr <= 2; dr++) for (var dc = -2; dc <= 2; dc++) {
          if (r2 + dr >= 0 && r2 + dr < N && c2 + dc >= 0 && c2 + dc < N) cells.push([r2 + dr, c2 + dc]);
        }
      } else if (isB1 || isB2) {
        addShake(7, 0.28);
        for (var d = -1; d <= 1; d++) {
          if (r2 + d >= 0 && r2 + d < N) {
            spawnLaser(r2 + d, c2, true);
            for (var x = 0; x < N; x++) cells.push([r2 + d, x]);
          }
          if (c2 + d >= 0 && c2 + d < N) {
            spawnLaser(r2, c2 + d, false);
            for (var y = 0; y < N; y++) cells.push([y, c2 + d]);
          }
        }
      } else {
        // Striped + Striped cross laser
        spawnLaser(r2, c2, true);
        spawnLaser(r2, c2, false);
        for (var k = 0; k < N; k++) {
          cells.push([r2, k]);
          cells.push([k, c2]);
        }
      }
      executeClear(cells, []);
      return true;
    }
    return false;
  }

  function trySwap(r1, c1, r2, c2) {
    if (phase !== 'idle') return;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
    var g1 = board[r1][c1];
    var g2 = board[r2][c2];
    if (!g1 || !g2) return;

    selected = null;
    hintMove = null;
    phase = 'swapping';
    swapPair = { r1: r1, c1: c1, r2: r2, c2: c2, t: 0 };
    board[r1][c1] = g2;
    board[r2][c2] = g1;
    playSwapSound();
  }

  function updateSwapAnimation(dt) {
    if (!swapPair) return;
    swapPair.t += dt * 7.5;
    var p = Math.min(1, swapPair.t);
    var e = 1 - Math.pow(1 - p, 3);
    var r1 = swapPair.r1, c1 = swapPair.c1, r2 = swapPair.r2, c2 = swapPair.c2;
    var gA = board[r1][c1];
    var gB = board[r2][c2];

    if (phase === 'swapping') {
      if (gA) { gA.x = c2 + (c1 - c2) * e; gA.y = r2 + (r1 - r2) * e; }
      if (gB) { gB.x = c1 + (c2 - c1) * e; gB.y = r1 + (r2 - r1) * e; }
      if (p >= 1) {
        if (gA) { gA.x = c1; gA.y = r1; }
        if (gB) { gB.x = c2; gB.y = r2; }

        var isSpecialCombo = (gA && gB && (gA.special === 'prism' || gB.special === 'prism' || (gA.special && gB.special)));
        var groups = isSpecialCombo ? [] : rawMatchesOnGrid();

        if (isSpecialCombo || groups.length) {
          if (mode === 'level' && movesLeft > 0) movesLeft--;
          comboChain = 0;
          updateHUD();
          swapPair = null;
          if (isSpecialCombo) {
            handleSpecialCombo(gA, gB, r1, c1, r2, c2);
          } else {
            finishTurnOrCascade([r1, c1], [r2, c2]);
          }
        } else {
          // Revert invalid swap
          board[r1][c1] = gB;
          board[r2][c2] = gA;
          phase = 'reverting';
          swapPair.t = 0;
          playInvalidSound();
        }
      }
    } else if (phase === 'reverting') {
      if (gA) { gA.x = c2 + (c1 - c2) * e; gA.y = r2 + (r1 - r2) * e; }
      if (gB) { gB.x = c1 + (c2 - c1) * e; gB.y = r1 + (r2 - r1) * e; }
      if (p >= 1) {
        if (gA) { gA.x = c1; gA.y = r1; }
        if (gB) { gB.x = c2; gB.y = r2; }
        swapPair = null;
        phase = 'idle';
        lastActionAt = performance.now();
      }
    }
  }

  function updateFallingAnimation(dt) {
    var settled = true;
    var speed = 13.5 * dt;
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var g = board[r][c];
        if (!g) continue;
        g.x += (c - g.x) * Math.min(1, dt * 16);
        if (Math.abs(c - g.x) < 0.01) g.x = c;
        if (g.y < r) {
          g.y = Math.min(r, g.y + speed);
          settled = false;
        } else {
          g.y = r;
        }
      }
    }
    if (settled) {
      finishTurnOrCascade(null, null);
    }
  }

  function drawSpecialOverlay(gem, cx, cy, sz, now) {
    if (!gem.special) return;
    ctx.save();
    if (gem.special === 'row' || gem.special === 'col') {
      var isRow = gem.special === 'row';
      ctx.translate(cx, cy);
      if (!isRow) ctx.rotate(Math.PI / 2);
      var grad = ctx.createLinearGradient(-sz * 0.36, 0, sz * 0.36, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,251,210,0.92)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-sz * 0.36, -sz * 0.08, sz * 0.72, sz * 0.16);
      ctx.fillRect(-sz * 0.3, -sz * 0.19, sz * 0.6, sz * 0.05);
      ctx.fillRect(-sz * 0.3, sz * 0.14, sz * 0.6, sz * 0.05);
    } else if (gem.special === 'bomb') {
      var pulse = 1 + Math.sin(now * 0.008) * 0.09;
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);
      ctx.beginPath();
      for (var i = 0; i < 16; i++) {
        var ang = (i * Math.PI) / 8 + now * 0.0015;
        var rad = i % 2 === 0 ? sz * 0.42 : sz * 0.25;
        if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      ctx.closePath();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = Math.max(1.5, sz * 0.045);
      ctx.stroke();
    } else if (gem.special === 'prism') {
      ctx.translate(cx, cy);
      var r = sz * 0.36;
      var hues = ['#F43F5E', '#F59E0B', '#10B981', '#38BDF8', '#A855F7', '#EC4899'];
      for (var p = 0; p < 6; p++) {
        var a1 = (p * Math.PI) / 3 + now * 0.0025;
        var a2 = a1 + Math.PI / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
        ctx.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
        ctx.closePath();
        ctx.fillStyle = hues[p];
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = Math.max(2, sz * 0.055);
      ctx.stroke();
    }
    ctx.restore();
  }

  function render(now) {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssSize, cssSize);

    if (shakeTime > 0) {
      var sx = (Math.random() - 0.5) * shakeAmp;
      var sy = (Math.random() - 0.5) * shakeAmp;
      ctx.translate(sx, sy);
    }

    // Photorealistic square walnut jewel-tray background + studio vignette
    if (trayBgReady) {
      ctx.drawImage(trayBg, 0, 0, cssSize, cssSize);
      var vig = ctx.createRadialGradient(cssSize * 0.5, cssSize * 0.44, cssSize * 0.18, cssSize * 0.5, cssSize * 0.5, cssSize * 0.72);
      vig.addColorStop(0, 'rgba(18, 8, 3, 0.04)');
      vig.addColorStop(1, 'rgba(12, 5, 2, 0.24)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, cssSize, cssSize);
    } else {
      var bgFallback = ctx.createRadialGradient(cssSize * 0.5, cssSize * 0.42, cssSize * 0.1, cssSize * 0.5, cssSize * 0.5, cssSize * 0.75);
      bgFallback.addColorStop(0, '#442513');
      bgFallback.addColorStop(1, '#1E0E06');
      ctx.fillStyle = bgFallback;
      ctx.fillRect(0, 0, cssSize, cssSize);
    }

    // Translucent recessed checkerboard jewel wells (walnut woodgrain shines beneath)
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var x = pad + c * cellSize;
        var y = pad + r * cellSize;
        ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(14, 6, 2, 0.46)' : 'rgba(26, 12, 5, 0.24)';
        ctx.beginPath();
        ctx.roundRect(x + 1.5, y + 1.5, cellSize - 3, cellSize - 3, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(216, 174, 84, 0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Crisp inner top recess highlight
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.moveTo(x + 6, y + 2.5);
        ctx.lineTo(x + cellSize - 6, y + 2.5);
        ctx.stroke();
      }
    }

    // Hint glow
    if (hintMove && phase === 'idle') {
      var ha = 0.25 + 0.25 * Math.sin(now * 0.008);
      ctx.fillStyle = 'rgba(253, 224, 71, ' + ha.toFixed(2) + ')';
      [
        [hintMove.r1, hintMove.c1],
        [hintMove.r2, hintMove.c2]
      ].forEach(function (pt) {
        ctx.fillRect(pad + pt[1] * cellSize + 2, pad + pt[0] * cellSize + 2, cellSize - 4, cellSize - 4);
      });
    }

    // Selection highlight
    if (selected && phase === 'idle') {
      var sx0 = pad + selected.c * cellSize;
      var sy0 = pad + selected.r * cellSize;
      ctx.fillStyle = 'rgba(245, 158, 11, 0.28)';
      ctx.fillRect(sx0 + 2, sy0 + 2, cellSize - 4, cellSize - 4);
      ctx.strokeStyle = '#FFE082';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(sx0 + 2.5, sy0 + 2.5, cellSize - 5, cellSize - 5);
    }

    // Gems
    for (var r2 = 0; r2 < N; r2++) {
      for (var c2 = 0; c2 < N; c2++) {
        var g = board[r2][c2];
        if (!g) continue;
        var gx = pad + g.x * cellSize;
        var gy = pad + g.y * cellSize;
        var gcx = gx + cellSize / 2;
        var gcy = gy + cellSize / 2;

        var bounce = 1;
        if (selected && selected.r === r2 && selected.c === c2) {
          bounce = 1.07 + 0.03 * Math.sin(now * 0.01);
        }
        var drawSz = cellSize * bounce;
        // Soft directional contact shadow under each faceted gem on the walnut tray
        ctx.save();
        var shGrad = ctx.createRadialGradient(gcx + drawSz * 0.08, gcy + drawSz * 0.13, drawSz * 0.12, gcx + drawSz * 0.08, gcy + drawSz * 0.13, drawSz * 0.48);
        shGrad.addColorStop(0, 'rgba(10, 4, 1, 0.44)');
        shGrad.addColorStop(1, 'rgba(10, 4, 1, 0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.arc(gcx + drawSz * 0.08, gcy + drawSz * 0.13, drawSz * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (g.special !== 'prism' && gemSprites[g.color]) {
          ctx.drawImage(gemSprites[g.color], gcx - drawSz / 2, gcy - drawSz / 2, drawSz, drawSz);
        }
        drawSpecialOverlay(g, gcx, gcy, drawSz, now);
      }
    }

    // Lasers
    lasers.forEach(function (l) {
      var prog = l.life / l.maxLife;
      var a = 1 - prog;
      var w = cellSize * (0.55 * (1 - prog * 0.5));
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#FEF08A';
      if (l.isRow) ctx.fillRect(pad, l.y - w / 2, cssSize - pad * 2, w);
      else ctx.fillRect(l.x - w / 2, pad, w, cssSize - pad * 2);
      ctx.fillStyle = '#FFFFFF';
      if (l.isRow) ctx.fillRect(pad, l.y - w * 0.2, cssSize - pad * 2, w * 0.4);
      else ctx.fillRect(l.x - w * 0.2, pad, w * 0.4, cssSize - pad * 2);
      ctx.restore();
    });

    // Shockwaves
    waves.forEach(function (w) {
      var prog = w.life / w.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - prog;
      ctx.strokeStyle = w.color;
      ctx.lineWidth = Math.max(2, (1 - prog) * 6);
      ctx.beginPath();
      ctx.arc(w.x, w.y, cellSize * 0.3 + prog * w.maxRad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Prismatic lightning arcs
    arcs.forEach(function (arc) {
      var prog = arc.life / arc.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - prog;
      ctx.strokeStyle = arc.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(arc.x1, arc.y1);
      var mx = (arc.x1 + arc.x2) / 2 + (Math.random() - 0.5) * 18;
      var my = (arc.y1 + arc.y2) / 2 + (Math.random() - 0.5) * 18;
      ctx.lineTo(mx, my);
      ctx.lineTo(arc.x2, arc.y2);
      ctx.stroke();
      ctx.restore();
    });

    // Crystal shard particles
    particles.forEach(function (p) {
      var prog = p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - prog;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.lineTo(p.size * 0.8, 0);
      ctx.lineTo(0, p.size);
      ctx.lineTo(-p.size * 0.8, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Floating score & combo text
    popups.forEach(function (pop) {
      var prog = pop.life / pop.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - Math.pow(prog, 1.8);
      ctx.font = '800 ' + Math.round(cellSize * 0.34) + 'px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(24, 12, 4, 0.9)';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    });

    ctx.restore();
  }

  var lastFrame = performance.now();
  function tick(now) {
    var dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;

    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
      if (shakeTime === 0) shakeAmp = 0;
    }

    if (phase === 'swapping' || phase === 'reverting') updateSwapAnimation(dt);
    else if (phase === 'falling') updateFallingAnimation(dt);
    else if (phase === 'idle' && !hintMove && now - lastActionAt > 4500) {
      hintMove = findValidMove();
    }

    particles = particles.filter(function (p) {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
      p.rot += p.vrot * dt;
      return p.life < p.maxLife;
    });
    lasers = lasers.filter(function (l) { l.life += dt; return l.life < l.maxLife; });
    waves = waves.filter(function (w) { w.life += dt; return w.life < w.maxLife; });
    arcs = arcs.filter(function (a) { a.life += dt; return a.life < a.maxLife; });
    popups = popups.filter(function (pop) {
      pop.life += dt;
      pop.y -= 38 * dt;
      return pop.life < pop.maxLife;
    });

    render(now);
    requestAnimationFrame(tick);
  }

  // Pointer & Drag input
  function cellAtPointer(ev) {
    var rect = canvas.getBoundingClientRect();
    var px = ev.clientX - rect.left - pad;
    var py = ev.clientY - rect.top - pad;
    var c = Math.floor(px / cellSize);
    var r = Math.floor(py / cellSize);
    if (r < 0 || r >= N || c < 0 || c >= N) return null;
    return { r: r, c: c };
  }

  canvas.addEventListener('pointerdown', function (ev) {
    if (phase !== 'idle') return;
    ensureAudio();
    var cell = cellAtPointer(ev);
    if (!cell) return;
    lastActionAt = performance.now();
    hintMove = null;
    pointerDrag = { r: cell.r, c: cell.c, x: ev.clientX, y: ev.clientY, swapped: false };
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
  });

  canvas.addEventListener('pointermove', function (ev) {
    if (!pointerDrag || pointerDrag.swapped || phase !== 'idle') return;
    var dx = ev.clientX - pointerDrag.x;
    var dy = ev.clientY - pointerDrag.y;
    var threshold = Math.max(16, cellSize * 0.34);
    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

    var tr = pointerDrag.r;
    var tc = pointerDrag.c;
    if (Math.abs(dx) > Math.abs(dy)) tc += dx > 0 ? 1 : -1;
    else tr += dy > 0 ? 1 : -1;

    pointerDrag.swapped = true;
    if (tr >= 0 && tr < N && tc >= 0 && tc < N) {
      trySwap(pointerDrag.r, pointerDrag.c, tr, tc);
    }
  });

  canvas.addEventListener('pointerup', function (ev) {
    if (!pointerDrag) return;
    var wasSwapped = pointerDrag.swapped;
    var startCell = { r: pointerDrag.r, c: pointerDrag.c };
    pointerDrag = null;
    if (wasSwapped || phase !== 'idle') return;

    if (!selected) {
      selected = startCell;
    } else if (selected.r === startCell.r && selected.c === startCell.c) {
      selected = null;
    } else if (Math.abs(selected.r - startCell.r) + Math.abs(selected.c - startCell.c) === 1) {
      trySwap(selected.r, selected.c, startCell.r, startCell.c);
    } else {
      selected = startCell;
    }
  });

  canvas.addEventListener('pointercancel', function () {
    pointerDrag = null;
  });

  window.addEventListener('resize', resizeCanvas);

  window.jmGame = {
    setMode: function (m) {
      mode = m === 'endless' ? 'endless' : 'level';
      if (mode === 'level') {
        level = Math.max(1, parseInt(localStorage.getItem(LEVEL_KEY) || '1', 10) || 1);
      }
      startLevel(level);
    },
    nextLevel: function () {
      mode = 'level';
      startLevel(level + 1);
    },
    restart: function () {
      startLevel(level);
    },
    hint: function () {
      if (phase !== 'idle') return;
      hintMove = findValidMove();
      lastActionAt = performance.now();
    },
    shuffle: function () {
      if (phase !== 'idle') return;
      selected = null;
      hintMove = null;
      buildInitialGrid();
      showToast(T.shuffled);
      playSwapSound();
    },
    toggleSound: function () {
      soundEnabled = !soundEnabled;
      localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0');
      updateHUD();
      if (soundEnabled) playMatchChime(1);
    }
  };

  resizeCanvas();
  startLevel(level);
  requestAnimationFrame(tick);
})();
