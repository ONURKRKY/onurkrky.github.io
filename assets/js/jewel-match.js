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
      combos: ['ОТЛИЧНО!', 'СУПЕР!', 'БЛЕСК!', 'ЛЕГЕНДА!', 'ШЕДЕВР!']
    }
  };
  var T = I18N[lang] || I18N.tr;

  var PALETTE = [
    { name: 'Ruby', core: '#FF9EBB', light: '#FF4D79', mid: '#E11D48', dark: '#68051D', rim: '#FFE4EC', bezel: '#F6C453', glow: 'rgba(244, 63, 94, 0.9)' },
    { name: 'Sapphire', core: '#7CF7FF', light: '#60A5FA', mid: '#2563EB', dark: '#10205A', rim: '#DBEAFE', bezel: '#E2E8F0', glow: 'rgba(59, 130, 246, 0.9)' },
    { name: 'Emerald', core: '#A7F3D0', light: '#34D399', mid: '#059669', dark: '#033A2A', rim: '#D1FAE5', bezel: '#F6C453', glow: 'rgba(16, 185, 129, 0.9)' },
    { name: 'Topaz', core: '#FFFBEB', light: '#FDE047', mid: '#F59E0B', dark: '#853205', rim: '#FEF9C3', bezel: '#FDE68A', glow: 'rgba(245, 158, 11, 0.9)' },
    { name: 'Amethyst', core: '#F9C6FF', light: '#D946EF', mid: '#8B2CF5', dark: '#3B0A70', rim: '#FAE8FF', bezel: '#E9D5FF', glow: 'rgba(168, 85, 247, 0.9)' },
    { name: 'Diamond', core: '#FFFFFF', light: '#BAE6FD', mid: '#22D3EE', dark: '#035388', rim: '#F0F9FF', bezel: '#F8FAFC', glow: 'rgba(56, 189, 248, 0.95)' }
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
  var glints = [];
  var glintClock = 0.25;

  // Canvas & HiDPI sprite cache
  var cssSize = 480;
  var dpr = 1;
  var cellSize = 60;
  var pad = 6;
  var spriteSize = 0;
  var gemSprites = [];

  function draw4PtStar(c, x, y, rOuter, rInner, rot) {
    c.save();
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = (i * Math.PI) / 4;
      var rad = i % 2 === 0 ? rOuter : rInner;
      if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  // Curved iconic silhouette paths for all 6 gemstone cuts
  function traceGemShape(c, type, cx, cy, r) {
    c.beginPath();
    if (type === 0) {
      // 0: Ruby — Royal Cushion Rhombus / Marquise-Diamond Cut
      var v0 = [
        [cx, cy - r * 1.04],
        [cx + r * 0.86, cy],
        [cx, cy + r * 1.04],
        [cx - r * 0.86, cy]
      ];
      var st0 = [v0[0][0] * 0.84 + v0[3][0] * 0.16, v0[0][1] * 0.84 + v0[3][1] * 0.16];
      c.moveTo(st0[0], st0[1]);
      for (var q = 0; q < 4; q++) {
        var curQ = v0[q];
        var nxtQ = v0[(q + 1) % 4];
        var qA = [curQ[0] * 0.84 + nxtQ[0] * 0.16, curQ[1] * 0.84 + nxtQ[1] * 0.16];
        var qB = [curQ[0] * 0.16 + nxtQ[0] * 0.84, curQ[1] * 0.16 + nxtQ[1] * 0.84];
        c.quadraticCurveTo(curQ[0], curQ[1], qA[0], qA[1]);
        var qMidX = (qA[0] + qB[0]) * 0.5, qMidY = (qA[1] + qB[1]) * 0.5;
        var qOutX = qMidX + (qMidX - cx) * 0.16, qOutY = qMidY + (qMidY - cy) * 0.16;
        c.quadraticCurveTo(qOutX, qOutY, qB[0], qB[1]);
      }
    } else if (type === 1) {
      // 1: Sapphire — Smooth Plump Teardrop / Pear Cut
      var tipY = cy - r * 1.04;
      c.moveTo(cx, tipY);
      c.bezierCurveTo(cx + r * 0.42, cy - r * 0.52, cx + r * 0.94, cy - r * 0.02, cx + r * 0.86, cy + r * 0.44);
      c.bezierCurveTo(cx + r * 0.78, cy + r * 0.88, cx + r * 0.38, cy + r * 1.04, cx, cy + r * 1.04);
      c.bezierCurveTo(cx - r * 0.38, cy + r * 1.04, cx - r * 0.78, cy + r * 0.88, cx - r * 0.86, cy + r * 0.44);
      c.bezierCurveTo(cx - r * 0.94, cy - r * 0.02, cx - r * 0.42, cy - r * 0.52, cx, tipY);
    } else if (type === 2) {
      // 2: Emerald — Cushioned Bevelled Emerald Cut
      var w = r * 0.84, h = r * 0.96, ch = r * 0.32;
      c.moveTo(cx - w + ch, cy - h);
      c.lineTo(cx + w - ch, cy - h);
      c.quadraticCurveTo(cx + w, cy - h, cx + w, cy - h + ch);
      c.lineTo(cx + w, cy + h - ch);
      c.quadraticCurveTo(cx + w, cy + h, cx + w - ch, cy + h);
      c.lineTo(cx - w + ch, cy + h);
      c.quadraticCurveTo(cx - w, cy + h, cx - w, cy + h - ch);
      c.lineTo(cx - w, cy - h + ch);
      c.quadraticCurveTo(cx - w, cy - h, cx - w + ch, cy - h);
    } else if (type === 3) {
      // 3: Topaz — Chubby Rounded 5-Point Star
      var pts = [];
      for (var i = 0; i < 10; i++) {
        var ang = -Math.PI / 2 + (i * Math.PI) / 5;
        var rad = i % 2 === 0 ? r * 1.05 : r * 0.54;
        pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad + r * 0.04]);
      }
      for (var j = 0; j < 10; j++) {
        var pPrev = pts[(j + 9) % 10];
        var pCur = pts[j];
        var pNext = pts[(j + 1) % 10];
        var m1x = (pPrev[0] + pCur[0]) * 0.5, m1y = (pPrev[1] + pCur[1]) * 0.5;
        var m2x = (pCur[0] + pNext[0]) * 0.5, m2y = (pCur[1] + pNext[1]) * 0.5;
        if (j === 0) c.moveTo(m1x, m1y);
        else c.lineTo(m1x, m1y);
        c.quadraticCurveTo(pCur[0], pCur[1], m2x, m2y);
      }
    } else if (type === 4) {
      // 4: Amethyst — Plump Convex Trillion Cushion Triangle
      var v = [];
      for (var k = 0; k < 3; k++) {
        var a3 = -Math.PI / 2 + (k * Math.PI * 2) / 3;
        v.push([cx + Math.cos(a3) * r * 1.04, cy + Math.sin(a3) * r * 1.04 + r * 0.08]);
      }
      var s0 = [v[0][0] * 0.82 + v[2][0] * 0.18, v[0][1] * 0.82 + v[2][1] * 0.18];
      c.moveTo(s0[0], s0[1]);
      for (var k2 = 0; k2 < 3; k2++) {
        var curV = v[k2];
        var nxtV = v[(k2 + 1) % 3];
        var pA = [curV[0] * 0.82 + nxtV[0] * 0.18, curV[1] * 0.82 + nxtV[1] * 0.18];
        var pB = [curV[0] * 0.18 + nxtV[0] * 0.82, curV[1] * 0.18 + nxtV[1] * 0.82];
        c.quadraticCurveTo(curV[0], curV[1], pA[0], pA[1]);
        // Outward bowed convex cushion edge
        var midX = (pA[0] + pB[0]) * 0.5, midY = (pA[1] + pB[1]) * 0.5;
        var outX = midX + (midX - cx) * 0.24, outY = midY + (midY - (cy + r * 0.08)) * 0.24;
        c.quadraticCurveTo(outX, outY, pB[0], pB[1]);
      }
    } else {
      // 5: Diamond — Brilliant Round Cut Circle
      c.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    }
    c.closePath();
  }

  function buildGemSprites(sz, scaleDpr) {
    var px = Math.max(40, Math.round(sz * scaleDpr));
    if (px === spriteSize && gemSprites.length === GEM_TYPES) return;
    spriteSize = px;
    gemSprites = [];

    for (var t = 0; t < GEM_TYPES; t++) {
      var off = document.createElement('canvas');
      off.width = px;
      off.height = px;
      var g = off.getContext('2d');
      var cx = px / 2;
      var cy = px * 0.485;
      var r = px * 0.395;
      var pal = PALETTE[t];
      var lip = px * 0.045; // 3D bottom cushion depth

      g.save();

      // 1. 3D Extruded Deep Jewel Base + Metallic Bezel Rim
      traceGemShape(g, t, cx, cy + lip, r * 1.03);
      var baseG = g.createLinearGradient(0, cy - r, 0, cy + r + lip);
      baseG.addColorStop(0, pal.bezel);
      baseG.addColorStop(0.45, pal.dark);
      baseG.addColorStop(1, '#090402');
      g.fillStyle = baseG;
      g.fill();

      // Thin luxury metallic bezel outline
      traceGemShape(g, t, cx, cy + lip * 0.45, r * 1.03);
      var rimG = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      rimG.addColorStop(0, '#FFF8DC');
      rimG.addColorStop(0.5, pal.bezel);
      rimG.addColorStop(1, 'rgba(30, 14, 4, 0.85)');
      g.strokeStyle = rimG;
      g.lineWidth = Math.max(1.4, px * 0.028);
      g.stroke();

      // 2. Main Translucent Domed Gemstone Body
      g.save();
      traceGemShape(g, t, cx, cy, r);
      g.clip();

      var bodyG = g.createLinearGradient(cx - r * 0.8, cy - r, cx + r * 0.8, cy + r);
      bodyG.addColorStop(0, pal.light);
      bodyG.addColorStop(0.45, pal.mid);
      bodyG.addColorStop(1, pal.dark);
      g.fillStyle = bodyG;
      g.fillRect(0, 0, px, px);

      // 3. Subsurface Caustic Inner Glow (light refracting out of the lower belly!)
      var causticY = (t === 1) ? cy + r * 0.42 : cy + r * 0.24;
      var causG = g.createRadialGradient(cx, causticY, r * 0.04, cx, causticY, r * 0.78);
      causG.addColorStop(0, pal.core);
      causG.addColorStop(0.42, pal.light);
      causG.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = 0.72;
      g.fillStyle = causG;
      g.fillRect(0, 0, px, px);
      g.globalAlpha = 1;

      // 4. Shape-Specific Crystalline Master Facets
      if (t === 3) {
        // Topaz Star: 3D pyramid ridge lines from center to all 5 tips & valleys
        for (var si = 0; si < 5; si++) {
          var aTip = -Math.PI / 2 + (si * Math.PI * 2) / 5;
          var aVal = aTip + Math.PI / 5;
          var tx = cx + Math.cos(aTip) * r * 1.02, ty = cy + Math.sin(aTip) * r * 1.02 + r * 0.04;
          var vx = cx + Math.cos(aVal) * r * 0.52, vy = cy + Math.sin(aVal) * r * 0.52 + r * 0.04;
          g.beginPath();
          g.moveTo(cx, cy + r * 0.04);
          g.lineTo(tx, ty);
          g.lineTo(vx, vy);
          g.closePath();
          g.fillStyle = si < 2 || si === 4 ? 'rgba(255,255,255,0.26)' : 'rgba(0,0,0,0.18)';
          g.fill();
        }
      } else if (t === 5) {
        // Brilliant Round Diamond: 8-point crown star facet web + prismatic fire
        for (var di = 0; di < 8; di++) {
          var da1 = (di * Math.PI) / 4;
          var da2 = da1 + Math.PI / 4;
          g.beginPath();
          g.moveTo(cx, cy);
          g.lineTo(cx + Math.cos(da1) * r, cy + Math.sin(da1) * r);
          g.lineTo(cx + Math.cos(da2) * r, cy + Math.sin(da2) * r);
          g.closePath();
          var prismColors = ['rgba(255,255,255,0.34)', 'rgba(56,189,248,0.22)', 'rgba(244,114,182,0.18)', 'rgba(253,224,71,0.18)'];
          g.fillStyle = prismColors[di % 4];
          g.fill();
        }
        // Octagonal crown table
        g.beginPath();
        for (var d2 = 0; d2 < 8; d2++) {
          var da = (d2 * Math.PI) / 4 + Math.PI / 8;
          var dx = cx + Math.cos(da) * r * 0.54, dy = cy + Math.sin(da) * r * 0.54;
          if (d2 === 0) g.moveTo(dx, dy); else g.lineTo(dx, dy);
        }
        g.closePath();
        var dtG = g.createLinearGradient(cx - r * 0.5, cy - r * 0.5, cx + r * 0.5, cy + r * 0.5);
        dtG.addColorStop(0, 'rgba(255,255,255,0.82)');
        dtG.addColorStop(0.5, 'rgba(224,242,254,0.35)');
        dtG.addColorStop(1, 'rgba(2,132,199,0.25)');
        g.fillStyle = dtG;
        g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.75)';
        g.lineWidth = Math.max(1, px * 0.018);
        g.stroke();
      } else {
        // Scaled inner crown table facet + step-cut depth for Rhombus Ruby, Teardrop, Emerald, Amethyst
        if (t === 0) {
          var rv = [
            [cx, cy - r * 1.04],
            [cx + r * 0.86, cy],
            [cx, cy + r * 1.04],
            [cx - r * 0.86, cy]
          ];
          var rfCols = ['rgba(255,255,255,0.22)', 'rgba(0,0,0,0.16)', 'rgba(0,0,0,0.22)', 'rgba(255,255,255,0.16)'];
          for (var qi = 0; qi < 4; qi++) {
            var qNext = (qi + 1) % 4;
            g.beginPath();
            g.moveTo(cx, cy);
            g.lineTo(rv[qi][0], rv[qi][1]);
            g.lineTo(rv[qNext][0], rv[qNext][1]);
            g.closePath();
            g.fillStyle = rfCols[qi];
            g.fill();
          }
        }
        if (t === 2) {
          traceGemShape(g, t, cx, cy, r * 0.77);
          g.strokeStyle = 'rgba(255,255,255,0.34)';
          g.lineWidth = Math.max(1, px * 0.016);
          g.stroke();
        }
        traceGemShape(g, t, cx, cy - r * 0.02, r * 0.56);
        var tblG = g.createLinearGradient(cx - r * 0.4, cy - r * 0.55, cx + r * 0.4, cy + r * 0.5);
        tblG.addColorStop(0, 'rgba(255,255,255,0.56)');
        tblG.addColorStop(0.48, 'rgba(255,255,255,0.12)');
        tblG.addColorStop(1, 'rgba(0,0,0,0.15)');
        g.fillStyle = tblG;
        g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.48)';
        g.lineWidth = Math.max(1, px * 0.017);
        g.stroke();
      }

      // 5. Curved Glossy Candy/Crystal Top Highlight Arc
      var glossG = g.createLinearGradient(0, cy - r, 0, cy + r * 0.05);
      glossG.addColorStop(0, 'rgba(255,255,255,0.72)');
      glossG.addColorStop(0.55, 'rgba(255,255,255,0.18)');
      glossG.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = glossG;
      g.beginPath();
      g.ellipse(cx - r * 0.08, cy - r * 0.48, r * 0.72, r * 0.42, -0.18, 0, Math.PI * 2);
      g.fill();

      // Inner Fresnel shadow ring for rounded 3D volume
      traceGemShape(g, t, cx, cy, r);
      g.strokeStyle = 'rgba(0, 0, 0, 0.28)';
      g.lineWidth = px * 0.05;
      g.stroke();

      g.restore(); // end body clip

      // 6. Crisp Fresnel Highlight Rim
      traceGemShape(g, t, cx, cy, r * 0.99);
      var fresG = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      fresG.addColorStop(0, '#FFFFFF');
      fresG.addColorStop(0.45, pal.rim);
      fresG.addColorStop(1, 'rgba(255,255,255,0.15)');
      g.strokeStyle = fresG;
      g.lineWidth = Math.max(1.2, px * 0.024);
      g.stroke();

      // Emerald corner gold prongs for extra jewelry craftsmanship
      if (t === 2) {
        var pw2 = r * 0.74, ph2 = r * 0.86;
        g.fillStyle = '#FFE082';
        g.strokeStyle = '#78350F';
        g.lineWidth = Math.max(0.8, px * 0.012);
        [[-pw2, -ph2], [pw2, -ph2], [pw2, ph2], [-pw2, ph2]].forEach(function (pt) {
          g.beginPath();
          g.arc(cx + pt[0], cy + pt[1], px * 0.036, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        });
      }

      // 7. Crisp Specular Pill & 4-Point Star Glint
      g.fillStyle = 'rgba(255,255,255,0.92)';
      var spX = t === 0 ? cx - r * 0.42 : (t === 1 ? cx - r * 0.22 : cx - r * 0.28);
      var spY = t === 0 ? cy - r * 0.52 : (t === 1 ? cy - r * 0.26 : cy - r * 0.36);
      g.beginPath();
      g.ellipse(spX, spY, r * 0.16, r * 0.085, -0.55, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#FFFFFF';
      draw4PtStar(g, spX + r * 0.1, spY - r * 0.06, r * 0.18, r * 0.042, 0.2);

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
      vy: 0,
      landT: 0,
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
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var g = board[r][c];
        if (!g) continue;
        g.x += (c - g.x) * Math.min(1, dt * 18);
        if (Math.abs(c - g.x) < 0.01) g.x = c;
        if (g.y < r) {
          g.vy = Math.min(24, (g.vy || 7) + 42 * dt);
          g.y = g.y + g.vy * dt;
          if (g.y >= r) {
            g.y = r;
            g.vy = 0;
            g.landT = 1; // trigger tactile squash & bounce
          } else {
            settled = false;
          }
        } else {
          g.y = r;
          g.vy = 0;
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
      var p1 = 0.85 + 0.15 * Math.sin(now * 0.01);
      var grad = ctx.createLinearGradient(-sz * 0.42, 0, sz * 0.42, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,253,220,0.96)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-sz * 0.42, -sz * 0.07 * p1, sz * 0.84, sz * 0.14 * p1);
      // Glowing directional arrow tips
      ctx.fillStyle = '#FFFFFF';
      [-1, 1].forEach(function (dir) {
        var tip = dir * sz * 0.42;
        ctx.beginPath();
        ctx.moveTo(tip, 0);
        ctx.lineTo(tip - dir * sz * 0.13, -sz * 0.12);
        ctx.lineTo(tip - dir * sz * 0.13, sz * 0.12);
        ctx.closePath();
        ctx.fill();
      });
      draw4PtStar(ctx, 0, 0, sz * 0.18 * p1, sz * 0.05, now * 0.003);
    } else if (gem.special === 'bomb') {
      var pulse = 1 + Math.sin(now * 0.009) * 0.08;
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);
      // Outer fiery golden corona ring
      var aura = ctx.createRadialGradient(0, 0, sz * 0.14, 0, 0, sz * 0.48);
      aura.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
      aura.addColorStop(0.55, 'rgba(253, 224, 71, 0.35)');
      aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, sz * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      for (var i = 0; i < 16; i++) {
        var ang = (i * Math.PI) / 8 + now * 0.0018;
        var rad = i % 2 === 0 ? sz * 0.43 : sz * 0.27;
        if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      ctx.closePath();
      ctx.strokeStyle = '#FFFBEB';
      ctx.lineWidth = Math.max(1.8, sz * 0.048);
      ctx.stroke();
    } else if (gem.special === 'prism') {
      ctx.translate(cx, cy);
      var r = sz * 0.39;
      var hues = ['#FF2E63', '#FF8A00', '#FFD600', '#10E882', '#00D8FF', '#3B82F6', '#A855F7', '#F472B6'];
      // Outer rainbow glow
      var pg = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.28);
      pg.addColorStop(0, 'rgba(255,255,255,0.9)');
      pg.addColorStop(0.6, 'rgba(253,224,71,0.35)');
      pg.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // 8-facet spinning rainbow crystal sphere
      for (var p = 0; p < 8; p++) {
        var a1 = (p * Math.PI) / 4 + now * 0.0022;
        var a2 = a1 + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
        ctx.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
        ctx.closePath();
        ctx.fillStyle = hues[p];
        ctx.fill();
      }
      // Glossy glass dome over prism
      var dg = ctx.createRadialGradient(-r * 0.25, -r * 0.28, r * 0.05, 0, 0, r);
      dg.addColorStop(0, 'rgba(255,255,255,0.85)');
      dg.addColorStop(0.45, 'rgba(255,255,255,0.18)');
      dg.addColorStop(1, 'rgba(0,0,0,0.22)');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFF8DC';
      ctx.lineWidth = Math.max(2, sz * 0.05);
      ctx.stroke();

      // Bright spinning 4-point star core
      ctx.fillStyle = '#FFFFFF';
      draw4PtStar(ctx, 0, 0, r * 0.62, r * 0.16, -now * 0.003);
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

    // Hint glow (rounded golden pulse)
    if (hintMove && phase === 'idle') {
      var ha = 0.22 + 0.22 * Math.sin(now * 0.008);
      [
        [hintMove.r1, hintMove.c1],
        [hintMove.r2, hintMove.c2]
      ].forEach(function (pt) {
        var hx = pad + pt[1] * cellSize + 2.5, hy = pad + pt[0] * cellSize + 2.5;
        ctx.fillStyle = 'rgba(253, 224, 71, ' + ha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.roundRect(hx, hy, cellSize - 5, cellSize - 5, 8);
        ctx.fill();
      });
    }

    // Selection highlight (rounded luminous gold ring)
    if (selected && phase === 'idle') {
      var sx0 = pad + selected.c * cellSize;
      var sy0 = pad + selected.r * cellSize;
      ctx.fillStyle = 'rgba(255, 214, 60, 0.24)';
      ctx.beginPath();
      ctx.roundRect(sx0 + 2, sy0 + 2, cellSize - 4, cellSize - 4, 9);
      ctx.fill();
      ctx.strokeStyle = '#FFE082';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    // Gems (with landing squash/bounce, selection float/tilt, and ambient 4-pt star sparkles)
    for (var r2 = 0; r2 < N; r2++) {
      for (var c2 = 0; c2 < N; c2++) {
        var g = board[r2][c2];
        if (!g) continue;
        var gx = pad + g.x * cellSize;
        var gy = pad + g.y * cellSize;
        var gcx = gx + cellSize / 2;
        var gcy = gy + cellSize / 2;

        var isSel = selected && selected.r === r2 && selected.c === c2 && phase === 'idle';
        var baseScale = (g.scale !== undefined ? g.scale : 1) * (isSel ? (1.1 + 0.035 * Math.sin(now * 0.011)) : 1);
        var tilt = isSel ? Math.sin(now * 0.008) * 0.07 : 0;
        var sxScale = baseScale, syScale = baseScale;
        if (g.landT > 0) {
          var wv = Math.sin(g.landT * Math.PI) * g.landT;
          sxScale *= (1 + 0.14 * wv);
          syScale *= (1 - 0.12 * wv);
        }
        var drawSz = cellSize * baseScale;

        // Soft directional contact shadow under each faceted gem on the walnut tray
        ctx.save();
        ctx.globalAlpha = g.alpha !== undefined ? g.alpha : 1;
        var shGrad = ctx.createRadialGradient(gcx + drawSz * 0.07, gcy + drawSz * 0.14, drawSz * 0.1, gcx + drawSz * 0.07, gcy + drawSz * 0.14, drawSz * 0.46);
        shGrad.addColorStop(0, 'rgba(8, 3, 1, 0.5)');
        shGrad.addColorStop(1, 'rgba(8, 3, 1, 0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.arc(gcx + drawSz * 0.07, gcy + drawSz * 0.14, drawSz * 0.46, 0, Math.PI * 2);
        ctx.fill();

        if (g.special !== 'prism' && gemSprites[g.color]) {
          ctx.save();
          ctx.translate(gcx, gcy - (isSel ? cellSize * 0.04 : 0));
          if (tilt) ctx.rotate(tilt);
          ctx.scale(sxScale, syScale);
          ctx.drawImage(gemSprites[g.color], -cellSize / 2, -cellSize / 2, cellSize, cellSize);
          ctx.restore();
        }
        drawSpecialOverlay(g, gcx, gcy - (isSel ? cellSize * 0.04 : 0), drawSz, now);
        ctx.restore();
      }
    }

    // Live 4-point star sparkles twinkling across settled gems (Bejeweled lens-flare signature)
    glints.forEach(function (gl) {
      var gm = board[gl.r] && board[gl.r][gl.c];
      if (!gm) return;
      var p = gl.t / gl.dur;
      var a = Math.sin(p * Math.PI);
      var x = pad + (gm.x + 0.34) * cellSize;
      var y = pad + (gm.y + 0.3) * cellSize;
      ctx.save();
      ctx.globalAlpha = a * 0.92;
      ctx.fillStyle = '#FFFFFF';
      draw4PtStar(ctx, x, y, cellSize * 0.19 * a, cellSize * 0.042 * a, p * 1.1);
      ctx.restore();
    });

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

    // Decay tactile landing bounce & spawn ambient 4-pt star glints
    for (var br = 0; br < N; br++) {
      for (var bc = 0; bc < N; bc++) {
        var bgm = board[br] && board[br][bc];
        if (bgm && bgm.landT > 0) bgm.landT = Math.max(0, bgm.landT - dt * 5.2);
      }
    }
    glintClock -= dt;
    if (glintClock <= 0 && glints.length < 5) {
      glintClock = 0.22 + Math.random() * 0.35;
      glints.push({
        r: Math.floor(Math.random() * N),
        c: Math.floor(Math.random() * N),
        t: 0,
        dur: 0.65 + Math.random() * 0.35
      });
    }
    for (var gi = glints.length - 1; gi >= 0; gi--) {
      glints[gi].t += dt;
      if (glints[gi].t >= glints[gi].dur) glints.splice(gi, 1);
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
