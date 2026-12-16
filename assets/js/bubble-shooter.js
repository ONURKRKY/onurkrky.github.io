/* Darkrock Royal Bubble Shooter — 60 FPS HiDPI Glossy Glass Marble Engine */
(function () {
  var canvas = document.getElementById('bsCanvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  var COLS = 11;
  var ROWS = 13;
  var DANGER_ROW = 11;
  var ORB_TYPES = 6;
  var COLLIDE_RATIO = 1.56;
  var STEP_RATIO = 0.25;
  var BEST_KEY = 'darkrock_bubble_best_v1';
  var STAGE_KEY = 'darkrock_bubble_stage_v1';
  var SOUND_KEY = 'darkrock_bubble_sound_v1';

  function isOccupied(v) {
    return typeof v === 'number' && !isNaN(v);
  }

  // Preloaded orthographic dark-warm walnut backboard texture
  var woodBg = new Image();
  var woodBgReady = false;
  woodBg.onload = function () { woodBgReady = true; };
  woodBg.src = '/assets/images/textures/bs_walnut_bg.webp';

  var lang = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
  var I18N = {
    tr: {
      winTitle: 'Aşama {n} Temizlendi!',
      winBody: '+1000 aşama bonusu dahil toplam {score} puana ulaştın!',
      loseTitle: 'Sınır Aşıldı!',
      loseBody: 'Aşama {n} üzerinde balonlar tehlike çizgisine ulaştı. Skorun: {score}.',
      dropFmt: '+{pts} DÜŞÜŞ!',
      stageBonus: '+1000 AŞAMA!',
      powerReady: '✨ Özel Küre Hazır!',
      swapped: 'Küre değiştirildi',
      pushed: 'Tavan 1 sıra aşağı indi!',
      soundOn: '🔊 Ses: AÇIK',
      soundOff: '🔇 Ses: KAPALI',
      nextLbl: 'SIRADAKİ'
    },
    en: {
      winTitle: 'Stage {n} Cleared!',
      winBody: 'Total score: {score} pts (including +1000 stage bonus)!',
      loseTitle: 'Line Crossed!',
      loseBody: 'Orbs reached the danger line on Stage {n}. Final score: {score}.',
      dropFmt: '+{pts} DROP!',
      stageBonus: '+1000 CLEAR!',
      powerReady: '✨ Power Orb Ready!',
      swapped: 'Orbs swapped',
      pushed: 'Ceiling dropped 1 row!',
      soundOn: '🔊 Sound: ON',
      soundOff: '🔇 Sound: OFF',
      nextLbl: 'NEXT'
    },
    es: {
      winTitle: '¡Nivel {n} Superado!',
      winBody: 'Puntuación total: {score} pts (¡+1000 de bonificación)!',
      loseTitle: '¡Línea Cruzada!',
      loseBody: 'Las esferas llegaron al límite en el nivel {n}. Puntos: {score}.',
      dropFmt: '+{pts} ¡CAÍDA!',
      stageBonus: '+1000 ¡LIMPIO!',
      powerReady: '✨ ¡Esfera Especial Lista!',
      swapped: 'Esferas cambiadas',
      pushed: '¡El techo bajó 1 fila!',
      soundOn: '🔊 Sonido: SÍ',
      soundOff: '🔇 Sonido: NO',
      nextLbl: 'SIG.'
    },
    de: {
      winTitle: 'Level {n} Geschafft!',
      winBody: 'Gesamtpunktzahl: {score} (inkl. +1000 Level-Bonus)!',
      loseTitle: 'Linie Überschritten!',
      loseBody: 'Kugeln erreichten die Grenzlinie in Level {n}. Punkte: {score}.',
      dropFmt: '+{pts} FALL!',
      stageBonus: '+1000 BONUS!',
      powerReady: '✨ Spezialkugel bereit!',
      swapped: 'Kugeln getauscht',
      pushed: 'Decke um 1 Reihe gesenkt!',
      soundOn: '🔊 Ton: EIN',
      soundOff: '🔇 Ton: AUS',
      nextLbl: 'NÄCHSTE'
    },
    pt: {
      winTitle: 'Fase {n} Concluída!',
      winBody: 'Pontuação total: {score} pts (com +1000 de bônus)!',
      loseTitle: 'Linha Ultrapassada!',
      loseBody: 'As esferas chegaram à linha limite na Fase {n}. Pontos: {score}.',
      dropFmt: '+{pts} QUEDA!',
      stageBonus: '+1000 BÔNUS!',
      powerReady: '✨ Esfera Especial Pronta!',
      swapped: 'Esferas trocadas',
      pushed: 'O teto desceu 1 linha!',
      soundOn: '🔊 Som: ON',
      soundOff: '🔇 Som: OFF',
      nextLbl: 'PRÓX.'
    },
    ar: {
      winTitle: 'تم اجتياز المرحلة {n}!',
      winBody: 'إجمالي النقاط: {score} (شاملة +1000 مكافأة)!',
      loseTitle: 'تم تجاوز الحد!',
      loseBody: 'وصلت الكرات إلى خط الخطر في المرحلة {n}. نتيجتك: {score}.',
      dropFmt: '+{pts} سقوط!',
      stageBonus: '+1000 مكافأة!',
      powerReady: '✨ كرة خاصة جاهزة!',
      swapped: 'تم تبديل الكرة',
      pushed: 'هبط السقف صفاً واحداً!',
      soundOn: '🔊 الصوت: مفعّل',
      soundOff: '🔇 الصوت: صامت',
      nextLbl: 'التالي'
    },
    fr: {
      winTitle: 'Niveau {n} Terminé !',
      winBody: 'Score total : {score} pts (+1000 bonus de niveau inclus) !',
      loseTitle: 'Ligne Franchie !',
      loseBody: 'Les bulles ont atteint la ligne limite au niveau {n}. Score : {score}.',
      dropFmt: '+{pts} CHUTE !',
      stageBonus: '+1000 BONUS !',
      powerReady: '✨ Sphère Spéciale Prête !',
      swapped: 'Sphères échangées',
      pushed: 'Le plafond descend de 1 rangée !',
      soundOn: '🔊 Son : OUI',
      soundOff: '🔇 Son : NON',
      nextLbl: 'SUIV.'
    },
    ja: {
      winTitle: 'ステージ {n} クリア！',
      winBody: '合計スコア: {score}点（+1000 クリアボーナス含む）！',
      loseTitle: 'ライン到達！',
      loseBody: 'ステージ {n} でバブルが危険ラインに達しました。スコア: {score}。',
      dropFmt: '+{pts} 落下！',
      stageBonus: '+1000 クリア！',
      powerReady: '✨ パワーオーブ準備完了！',
      swapped: 'オーブを入れ替えました',
      pushed: '天井が1段下がりました！',
      soundOn: '🔊 音: ON',
      soundOff: '🔇 音: OFF',
      nextLbl: '次へ'
    },
    ru: {
      winTitle: 'Этап {n} пройден!',
      winBody: 'Итоговый счёт: {score} очк. (включая бонус +1000)!',
      loseTitle: 'Линия пересечена!',
      loseBody: 'Шары достигли опасной черты на этапе {n}. Счёт: {score}.',
      dropFmt: '+{pts} СБРОС!',
      stageBonus: '+1000 БОНУС!',
      powerReady: '✨ Особый шар готов!',
      swapped: 'Шары заменены',
      pushed: 'Потолок опустился на 1 ряд!',
      soundOn: '🔊 Звук: ВКЛ',
      soundOff: '🔇 Звук: ВЫКЛ',
      nextLbl: 'СЛЕД.'
    }
  };
  var T = I18N[lang] || I18N.tr;

  var PALETTE = [
    { light: '#FF7B95', mid: '#E11D48', dark: '#6F061E', rim: '#FECDD3' }, // Ruby Red
    { light: '#93C5FD', mid: '#2563EB', dark: '#10215A', rim: '#DBEAFE' }, // Sapphire Blue
    { light: '#6EE7B7', mid: '#059669', dark: '#043F2E', rim: '#D1FAE5' }, // Emerald Green
    { light: '#FEF08A', mid: '#F59E0B', dark: '#78350F', rim: '#FEF9C3' }, // Golden Amber
    { light: '#F0ABFC', mid: '#9333EA', dark: '#3B0764', rim: '#FAE8FF' }, // Amethyst Violet
    { light: '#A5F3FC', mid: '#06B6D4', dark: '#164E63', rim: '#ECFEFF' }  // Turquoise Cyan
  ];

  // Web Audio warm acoustic synthesized foley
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
            lp.frequency.setValueAtTime(1800, audioCtx.currentTime);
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

  function playTone(freq, dur, type, vol, delay, freqEnd) {
    var ac = ensureAudio();
    if (!ac) return;
    var t0 = ac.currentTime + (delay || 0);
    var safeType = (type === 'sine' || type === 'triangle') ? type : 'sine';
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = safeType;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd && freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(audioDest || ac.destination);
    if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function playShootSound() {
    playTone(420, 0.085, 'sine', 0.065, 0, 560);
    playTone(640, 0.075, 'triangle', 0.035, 0.018);
  }

  function playPopSound(count) {
    var n = Math.min(6, Math.max(1, count));
    for (var i = 0; i < n; i++) {
      playTone(540 + i * 75, 0.13, 'sine', 0.065, i * 0.032);
    }
  }

  function playDropSound(count) {
    var n = Math.min(5, count);
    for (var i = 0; i < n; i++) {
      playTone(760 + i * 110, 0.18, 'triangle', 0.05, 0.06 + i * 0.045);
    }
  }

  function playBombSound() {
    playTone(130, 0.28, 'sine', 0.11, 0, 46);
    playTone(195, 0.22, 'triangle', 0.065, 0.015, 72);
  }

  function playGameOverSound() {
    var notes = [329.63, 293.66, 261.63, 220.0];
    notes.forEach(function (f, i) {
      playTone(f, 0.28, 'sine', 0.08, i * 0.095, f * 0.992);
      playTone(f * 2, 0.2, 'triangle', 0.025, i * 0.095 + 0.01);
    });
  }

  function playThudSound() {
    playTone(175, 0.14, 'sine', 0.065, 0, 125);
  }

  function playWinSound() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      playTone(f, i === 4 ? 0.36 : 0.26, i >= 3 ? 'sine' : 'triangle', 0.08, i * 0.08);
    });
  }

  // Geometry & HiDPI sprite cache
  var W = 440;
  var H = 528;
  var dpr = 1;
  var pad = 8;
  var R = 19;
  var D = 38;
  var rowH = 33;
  var cannonX = 220;
  var cannonY = 496;
  var nextX = 44;
  var nextY = 496;
  var dangerY = 400;
  var spriteDiam = 0;
  var orbSprites = [];
  var bombSprite = null;

  // Game state
  var grid = [];
  var rowParity = 0;
  var mode = 'level'; // 'level' | 'endless'
  var stage = Math.max(1, parseInt(localStorage.getItem(STAGE_KEY) || '1', 10) || 1);
  var bestScore = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0;
  var score = 0;
  var shotsCount = 0;
  var missesLeft = 5;
  var activeColors = 5;
  var phase = 'aim'; // 'aim' | 'flying' | 'over'
  var aimAngle = -Math.PI / 2;
  var isPointerAiming = false;
  var activeOrb = 0;
  var nextOrb = 1;
  var shot = null;
  var shakeTime = 0;
  var shakeAmp = 0;
  var toastTimer = null;

  var fallingOrbs = [];
  var particles = [];
  var waves = [];
  var popups = [];

  function buildOrbSprites(diam, scaleDpr) {
    var px = Math.max(24, Math.round(diam * scaleDpr));
    if (px === spriteDiam && orbSprites.length === ORB_TYPES && bombSprite) return;
    spriteDiam = px;
    orbSprites = [];
    var cx = px / 2;
    var cy = px / 2;
    var rad = px * 0.455;

    for (var i = 0; i < ORB_TYPES; i++) {
      var off = document.createElement('canvas');
      off.width = px;
      off.height = px;
      var g = off.getContext('2d');
      var pal = PALETTE[i];

      g.save();
      g.shadowColor = 'rgba(0,0,0,0.48)';
      g.shadowBlur = px * 0.08;
      g.shadowOffsetY = px * 0.05;

      var body = g.createRadialGradient(cx - rad * 0.3, cy - rad * 0.34, rad * 0.08, cx, cy, rad);
      body.addColorStop(0, pal.light);
      body.addColorStop(0.45, pal.mid);
      body.addColorStop(1, pal.dark);

      g.beginPath();
      g.arc(cx, cy, rad, 0, Math.PI * 2);
      g.fillStyle = body;
      g.fill();

      g.shadowColor = 'transparent';
      g.shadowBlur = 0;
      g.shadowOffsetY = 0;

      // Subtle inner lower refraction crescent
      g.beginPath();
      g.arc(cx, cy + rad * 0.06, rad * 0.78, 0.25 * Math.PI, 0.75 * Math.PI);
      g.strokeStyle = 'rgba(255, 255, 255, 0.32)';
      g.lineWidth = Math.max(1.2, px * 0.045);
      g.lineCap = 'round';
      g.stroke();

      // Glossy top-left specular crescent + glint dot
      g.beginPath();
      g.ellipse(cx - rad * 0.28, cy - rad * 0.34, rad * 0.3, rad * 0.16, -0.6, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255, 255, 255, 0.72)';
      g.fill();

      g.beginPath();
      g.arc(cx + rad * 0.16, cy - rad * 0.44, rad * 0.08, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255, 255, 255, 0.85)';
      g.fill();

      // Subtle engraved jewel symbol in center for colorblind-friendly clarity
      g.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      g.lineWidth = Math.max(1, px * 0.032);
      g.beginPath();
      if (i === 0) {
        g.moveTo(cx, cy - rad * 0.24);
        g.lineTo(cx + rad * 0.22, cy);
        g.lineTo(cx, cy + rad * 0.24);
        g.lineTo(cx - rad * 0.22, cy);
        g.closePath();
      } else if (i === 1) {
        g.rect(cx - rad * 0.17, cy - rad * 0.17, rad * 0.34, rad * 0.34);
      } else if (i === 2) {
        g.moveTo(cx, cy - rad * 0.24);
        g.lineTo(cx + rad * 0.22, cy + rad * 0.18);
        g.lineTo(cx - rad * 0.22, cy + rad * 0.18);
        g.closePath();
      } else if (i === 3) {
        g.arc(cx, cy, rad * 0.2, 0, Math.PI * 2);
      } else if (i === 4) {
        g.moveTo(cx - rad * 0.2, cy);
        g.lineTo(cx + rad * 0.2, cy);
        g.moveTo(cx, cy - rad * 0.2);
        g.lineTo(cx, cy + rad * 0.2);
      } else {
        for (var k = 0; k < 6; k++) {
          var a = (k * Math.PI) / 3;
          if (k === 0) g.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
          else g.lineTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
        }
        g.closePath();
      }
      g.stroke();

      // Thin bright rim
      g.beginPath();
      g.arc(cx, cy, rad, 0, Math.PI * 2);
      g.strokeStyle = pal.rim;
      g.lineWidth = Math.max(1, px * 0.025);
      g.stroke();

      g.restore();
      orbSprites.push(off);
    }

    // Golden Bomb Orb Sprite
    var bo = document.createElement('canvas');
    bo.width = px;
    bo.height = px;
    var bg = bo.getContext('2d');
    var bgGrad = bg.createRadialGradient(cx - rad * 0.28, cy - rad * 0.28, rad * 0.08, cx, cy, rad);
    bgGrad.addColorStop(0, '#FFFBEB');
    bgGrad.addColorStop(0.35, '#F59E0B');
    bgGrad.addColorStop(0.78, '#7C2D12');
    bgGrad.addColorStop(1, '#1C0E06');
    bg.beginPath();
    bg.arc(cx, cy, rad, 0, Math.PI * 2);
    bg.fillStyle = bgGrad;
    bg.fill();
    bg.strokeStyle = '#FDE047';
    bg.lineWidth = Math.max(1.5, px * 0.04);
    bg.stroke();
    // Glowing starburst core
    bg.beginPath();
    for (var s = 0; s < 16; s++) {
      var sa = (s * Math.PI) / 8;
      var sr = s % 2 === 0 ? rad * 0.52 : rad * 0.22;
      if (s === 0) bg.moveTo(cx + Math.cos(sa) * sr, cy + Math.sin(sa) * sr);
      else bg.lineTo(cx + Math.cos(sa) * sr, cy + Math.sin(sa) * sr);
    }
    bg.closePath();
    bg.fillStyle = '#FEF08A';
    bg.fill();
    bombSprite = bo;
  }

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    W = rect.width;
    H = rect.height;
    dpr = Math.min(2.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    pad = Math.round(W * 0.022);
    D = (W - pad * 2) / COLS;
    R = D / 2;
    rowH = R * Math.sqrt(3);
    dangerY = pad + R + DANGER_ROW * rowH - R * 0.35;
    cannonX = W / 2;
    cannonY = H - R * 1.48;
    nextX = pad + R * 1.65;
    nextY = H - R * 1.38;
    buildOrbSprites(D, dpr);
  }

  function isStaggered(r) {
    return ((r + rowParity) & 1) === 1;
  }

  function maxColsForRow(r) {
    return isStaggered(r) ? COLS - 1 : COLS;
  }

  function cellCenter(r, c) {
    var offset = isStaggered(r) ? R : 0;
    return {
      x: pad + R + offset + c * D,
      y: pad + R + r * rowH
    };
  }

  function neighbors(r, c) {
    var stag = isStaggered(r);
    var deltas = stag
      ? [[-1, 0], [-1, 1], [0, -1], [0, 1], [1, 0], [1, 1]]
      : [[-1, -1], [-1, 0], [0, -1], [0, 1], [1, -1], [1, 0]];
    var res = [];
    for (var i = 0; i < deltas.length; i++) {
      var nr = r + deltas[i][0];
      var nc = c + deltas[i][1];
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < maxColsForRow(nr)) {
        res.push([nr, nc]);
      }
    }
    return res;
  }

  function presentColors() {
    var seen = {};
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < maxColsForRow(r); c++) {
        var v = grid[r] && grid[r][c];
        if (typeof v === 'number' && !isNaN(v) && v >= 0) seen[v] = true;
      }
    }
    var list = Object.keys(seen).map(Number);
    if (!list.length) {
      for (var i = 0; i < activeColors; i++) list.push(i);
    }
    return list;
  }

  function pickNextColor(allowPower) {
    var pool = presentColors();
    if (allowPower && shotsCount > 0 && shotsCount % 8 === 0) {
      return Math.random() < 0.5 ? -1 : -2;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function updateHUD() {
    var scEl = document.getElementById('bsScore');
    var stEl = document.getElementById('bsStage');
    var lfEl = document.getElementById('bsOrbs');
    var bsEl = document.getElementById('bsBest');
    if (scEl) scEl.textContent = String(score);
    if (stEl) stEl.textContent = mode === 'level' ? String(stage) : '∞';
    if (lfEl) lfEl.textContent = String(countOrbs());
    if (bsEl) bsEl.textContent = String(bestScore);

    document.querySelectorAll('.bs-mode-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-mode') === mode);
    });
    var sb = document.getElementById('bsSoundBtn');
    if (sb) {
      if (window.DRIcons) window.DRIcons.setSound(sb, soundEnabled, soundEnabled ? T.soundOn : T.soundOff);
      else sb.textContent = soundEnabled ? T.soundOn : T.soundOff;
    }
  }

  function countOrbs() {
    var n = 0;
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < maxColsForRow(r); c++) {
        if (grid[r] && isOccupied(grid[r][c])) n++;
      }
    }
    return n;
  }

  function showToast(msg) {
    var el = document.getElementById('bsToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2200);
  }

  function showOverlay(won) {
    var ov = document.getElementById('bsOverlay');
    var ti = document.getElementById('bsOvTitle');
    var ds = document.getElementById('bsOvDesc');
    var nb = document.getElementById('bsNextBtn');
    if (!ov) return;
    if (won) {
      ti.textContent = T.winTitle.replace('{n}', stage);
      ds.textContent = T.winBody.replace('{score}', score);
      if (nb) nb.style.display = 'inline-flex';
    } else {
      ti.textContent = T.loseTitle;
      ds.textContent = T.loseBody.replace('{n}', stage).replace('{score}', score);
      if (nb) nb.style.display = 'none';
    }
    ov.classList.add('show');
    if (window.DRChallenge) {
      window.DRChallenge.mount(ov, {
        gameId: 'bubble-shooter',
        rawScore: score,
        displayScore: String(score),
        unit: 'pts',
        direction: 'higher',
        stats: [{ label: 'Stage', value: String(stage) }]
      });
    }
  }

  function hideOverlay() {
    var ov = document.getElementById('bsOverlay');
    if (ov) {
      ov.classList.remove('show');
      if (window.DRChallenge) window.DRChallenge.clear(ov);
    }
  }

  function initGrid(rowsFill) {
    grid = [];
    rowParity = 0;
    for (var r = 0; r < ROWS; r++) {
      grid[r] = new Array(COLS).fill(null);
      if (r < rowsFill) {
        var mc = maxColsForRow(r);
        for (var c = 0; c < mc; c++) {
          // Cluster colors lightly for satisfying matches
          var color = Math.floor(Math.random() * activeColors);
          if (c > 0 && grid[r][c - 1] !== null && Math.random() < 0.34) {
            color = grid[r][c - 1];
          }
          grid[r][c] = color;
        }
      }
    }
  }

  function startStage(st) {
    stage = st;
    activeColors = mode === 'level' ? Math.min(ORB_TYPES, 4 + Math.floor((stage - 1) / 2)) : 6;
    var startRows = mode === 'level' ? Math.min(8, 5 + Math.floor((stage - 1) / 2)) : 6;
    if (mode === 'level' && st === 1) score = 0;
    missesLeft = 5;
    shotsCount = 0;
    phase = 'aim';
    shot = null;
    fallingOrbs = [];
    particles = [];
    waves = [];
    popups = [];
    aimAngle = -Math.PI / 2;
    hideOverlay();
    initGrid(startRows);
    activeOrb = pickNextColor(false);
    nextOrb = pickNextColor(false);
    updateHUD();
  }

  function spawnParticles(x, y, colorIdx, count) {
    var pal = colorIdx >= 0 ? PALETTE[colorIdx] : PALETTE[Math.floor(Math.random() * ORB_TYPES)];
    for (var i = 0; i < (count || 10); i++) {
      var a = Math.random() * Math.PI * 2;
      var spd = 75 + Math.random() * 195;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 45,
        rad: 2.5 + Math.random() * 3.8,
        color: i % 3 === 0 ? '#FFFBEB' : (i % 2 === 0 ? pal.light : pal.mid),
        life: 0,
        maxLife: 0.38 + Math.random() * 0.24
      });
    }
  }

  function addWave(x, y, color, maxRad) {
    waves.push({
      x: x,
      y: y,
      color: color || '#FDE047',
      maxRad: maxRad || D * 2.8,
      life: 0,
      maxLife: 0.38
    });
  }

  function addPopup(x, y, text, color) {
    popups.push({
      x: x,
      y: y,
      text: text,
      color: color || '#FFE082',
      life: 0,
      maxLife: 0.88
    });
  }

  function addScore(pts) {
    score += pts;
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }
  }

  function bfsSameColor(sr, sc, targetColor) {
    var visited = {};
    var queue = [[sr, sc]];
    var res = [];
    visited[sr + ',' + sc] = true;
    while (queue.length) {
      var cur = queue.shift();
      res.push(cur);
      var nb = neighbors(cur[0], cur[1]);
      for (var i = 0; i < nb.length; i++) {
        var nr = nb[i][0], nc = nb[i][1];
        var k = nr + ',' + nc;
        if (!visited[k] && grid[nr][nc] === targetColor) {
          visited[k] = true;
          queue.push([nr, nc]);
        }
      }
    }
    return res;
  }

  function dropFloatingOrbs() {
    var anchored = {};
    var queue = [];
    for (var c = 0; c < maxColsForRow(0); c++) {
      if (isOccupied(grid[0][c])) {
        anchored['0,' + c] = true;
        queue.push([0, c]);
      }
    }
    while (queue.length) {
      var cur = queue.shift();
      var nb = neighbors(cur[0], cur[1]);
      for (var i = 0; i < nb.length; i++) {
        var nr = nb[i][0], nc = nb[i][1];
        var k = nr + ',' + nc;
        if (!anchored[k] && isOccupied(grid[nr][nc])) {
          anchored[k] = true;
          queue.push([nr, nc]);
        }
      }
    }

    var dropped = 0;
    var sumX = 0, sumY = 0;
    for (var r = 0; r < ROWS; r++) {
      for (var c2 = 0; c2 < maxColsForRow(r); c2++) {
        var col = grid[r][c2];
        if (isOccupied(col) && !anchored[r + ',' + c2]) {
          var pt = cellCenter(r, c2);
          grid[r][c2] = null;
          fallingOrbs.push({
            x: pt.x,
            y: pt.y,
            vx: (Math.random() - 0.5) * 90,
            vy: -40 - Math.random() * 50,
            color: col
          });
          dropped++;
          sumX += pt.x;
          sumY += pt.y;
        }
      }
    }

    if (dropped > 0) {
      var dropPts = dropped * 100;
      addScore(dropPts);
      playDropSound(dropped);
      addPopup(sumX / dropped, sumY / dropped, T.dropFmt.replace('{pts}', dropPts), '#6EE7B7');
    }
    return dropped;
  }

  function pushCeilingRow() {
    for (var r = ROWS - 1; r >= 1; r--) {
      grid[r] = grid[r - 1].slice();
    }
    rowParity ^= 1;
    var mc = maxColsForRow(0);
    grid[0] = new Array(COLS).fill(null);
    var pool = presentColors();
    for (var c = 0; c < mc; c++) {
      grid[0][c] = pool[Math.floor(Math.random() * pool.length)];
    }
    playThudSound();
    showToast(T.pushed);
  }

  function hasDangerCrossed() {
    for (var r = DANGER_ROW; r < ROWS; r++) {
      for (var c = 0; c < maxColsForRow(r); c++) {
        if (isOccupied(grid[r][c])) return true;
      }
    }
    return false;
  }

  function snapToHex(x, y, hitCell) {
    var best = null;
    var bestDist = Infinity;
    var pt, d2;

    if (hitCell) {
      var nbs = neighbors(hitCell[0], hitCell[1]);
      for (var i = 0; i < nbs.length; i++) {
        var nr = nbs[i][0], nc = nbs[i][1];
        if (isOccupied(grid[nr][nc])) continue;
        pt = cellCenter(nr, nc);
        d2 = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
        if (d2 < bestDist) {
          bestDist = d2;
          best = [nr, nc];
        }
      }
      if (best) return best;
    } else {
      for (var c0 = 0; c0 < maxColsForRow(0); c0++) {
        if (isOccupied(grid[0][c0])) continue;
        pt = cellCenter(0, c0);
        d2 = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
        if (d2 < bestDist) {
          bestDist = d2;
          best = [0, c0];
        }
      }
      if (best) return best;
    }

    for (var r = 0; r < ROWS; r++) {
      var mc = maxColsForRow(r);
      for (var c = 0; c < mc; c++) {
        if (isOccupied(grid[r][c])) continue;
        var touches = r === 0 || neighbors(r, c).some(function (n) { return isOccupied(grid[n[0]][n[1]]); });
        if (!touches) continue;
        pt = cellCenter(r, c);
        d2 = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
        if (d2 < bestDist) {
          bestDist = d2;
          best = [r, c];
        }
      }
    }
    if (!best) {
      for (var c1 = 0; c1 < maxColsForRow(0); c1++) {
        if (!isOccupied(grid[0][c1])) return [0, c1];
      }
    }
    return best;
  }

  function resolveLanding(r, c, color) {
    if (!isOccupied(color)) {
      phase = 'aim';
      updateHUD();
      return;
    }
    grid[r][c] = color;
    var pt = cellCenter(r, c);
    var poppedCount = 0;

    if (color === -2) {
      // Golden Bomb: blast 2.45 * R radius
      var blastR = R * 2.45;
      var removed = [];
      for (var rr = 0; rr < ROWS; rr++) {
        for (var cc = 0; cc < maxColsForRow(rr); cc++) {
          if (!isOccupied(grid[rr][cc])) continue;
          var cp = cellCenter(rr, cc);
          if (Math.hypot(cp.x - pt.x, cp.y - pt.y) <= blastR) {
            removed.push([rr, cc, grid[rr][cc], cp]);
          }
        }
      }
      removed.forEach(function (item) {
        grid[item[0]][item[1]] = null;
        spawnParticles(item[3].x, item[3].y, item[2], 9);
      });
      poppedCount = removed.length;
      addScore(poppedCount * 40);
      addWave(pt.x, pt.y, '#FDE047', blastR * 1.45);
      shakeAmp = 7;
      shakeTime = 0.22;
      playBombSound();
      addPopup(pt.x, pt.y, '+' + (poppedCount * 40), '#FFE082');
    } else if (color === -1) {
      // Rainbow Wild Orb: pops any adjacent color cluster >= 2, else largest neighbor color
      var nb = neighbors(r, c);
      var popMap = {};
      popMap[r + ',' + c] = color;
      var bestGroup = [];

      nb.forEach(function (n) {
        var ncColor = grid[n[0]][n[1]];
        if (ncColor === null || ncColor < 0) return;
        var grp = bfsSameColor(n[0], n[1], ncColor);
        if (grp.length >= 2) {
          grp.forEach(function (cell) { popMap[cell[0] + ',' + cell[1]] = ncColor; });
        } else if (grp.length > bestGroup.length) {
          bestGroup = grp;
        }
      });
      if (Object.keys(popMap).length === 1 && bestGroup.length) {
        bestGroup.forEach(function (cell) { popMap[cell[0] + ',' + cell[1]] = grid[cell[0]][cell[1]]; });
      }
      var keys = Object.keys(popMap);
      keys.forEach(function (k) {
        var sp = k.split(',');
        var pr = Number(sp[0]), pc = Number(sp[1]);
        var pPt = cellCenter(pr, pc);
        spawnParticles(pPt.x, pPt.y, popMap[k], 10);
        grid[pr][pc] = null;
      });
      poppedCount = keys.length;
      addScore(poppedCount * 35);
      addWave(pt.x, pt.y, '#FFFFFF', D * 2.5);
      playPopSound(poppedCount);
      addPopup(pt.x, pt.y, '+' + (poppedCount * 35), '#FFE082');
    } else {
      // Regular Orb: match >= 3
      var grp = bfsSameColor(r, c, color);
      if (grp.length >= 3) {
        grp.forEach(function (cell) {
          var pPt = cellCenter(cell[0], cell[1]);
          spawnParticles(pPt.x, pPt.y, color, 9);
          grid[cell[0]][cell[1]] = null;
        });
        poppedCount = grp.length;
        var pts = poppedCount * 30 + Math.max(0, poppedCount - 3) * 15;
        addScore(pts);
        playPopSound(poppedCount);
        addPopup(pt.x, pt.y, '+' + pts, '#FFE082');
      } else {
        playThudSound();
      }
    }

    var dropped = poppedCount > 0 ? dropFloatingOrbs() : 0;

    if (poppedCount === 0) {
      missesLeft--;
      if (missesLeft <= 0) {
        missesLeft = 5;
        pushCeilingRow();
      }
    } else if (poppedCount + dropped >= 6 && nextOrb >= 0) {
      nextOrb = Math.random() < 0.5 ? -1 : -2;
      showToast(T.powerReady);
    }

    // Check remaining / endless / danger
    if (countOrbs() === 0) {
      if (mode === 'level') {
        addScore(1000);
        localStorage.setItem(STAGE_KEY, String(stage + 1));
        addPopup(W / 2, H * 0.4, T.stageBonus, '#6EE7B7');
        playWinSound();
        phase = 'over';
        updateHUD();
        showOverlay(true);
        return;
      } else {
        initGrid(6);
      }
    } else if (mode === 'endless' && countOrbs() < 16) {
      pushCeilingRow();
    }

    if (hasDangerCrossed()) {
      phase = 'over';
      playGameOverSound();
      updateHUD();
      showOverlay(false);
      return;
    }

    // Ensure launcher orb colors stay valid on board
    var avail = presentColors();
    if (activeOrb >= 0 && avail.indexOf(activeOrb) === -1) activeOrb = avail[Math.floor(Math.random() * avail.length)];
    if (nextOrb >= 0 && avail.indexOf(nextOrb) === -1) nextOrb = avail[Math.floor(Math.random() * avail.length)];

    phase = 'aim';
    updateHUD();
  }

  function fireOrb() {
    if (phase !== 'aim') return;
    ensureAudio();
    shotsCount++;
    phase = 'flying';
    var spd = W * 2.15;
    shot = {
      x: cannonX + Math.cos(aimAngle) * (R * 1.1),
      y: cannonY + Math.sin(aimAngle) * (R * 1.1),
      vx: Math.cos(aimAngle) * spd,
      vy: Math.sin(aimAngle) * spd,
      color: activeOrb
    };
    activeOrb = nextOrb;
    nextOrb = pickNextColor(true);
    playShootSound();
    updateHUD();
  }

  function swapOrbs() {
    if (phase !== 'aim') return;
    var tmp = activeOrb;
    activeOrb = nextOrb;
    nextOrb = tmp;
    playShootSound();
    showToast(T.swapped);
  }

  function traceAim(angle) {
    var x = cannonX + Math.cos(angle) * (R * 1.1);
    var y = cannonY + Math.sin(angle) * (R * 1.1);
    var vx = Math.cos(angle);
    var vy = Math.sin(angle);
    var minX = pad + R;
    var maxX = W - pad - R;
    var step = R * STEP_RATIO;
    var hitDistSq = (R * COLLIDE_RATIO) * (R * COLLIDE_RATIO);
    var points = [{ x: x, y: y }];
    var bounces = 0;

    for (var s = 0; s < 420; s++) {
      x += vx * step;
      y += vy * step;
      if (x <= minX) {
        x = minX + (minX - x);
        vx = -vx;
        points.push({ x: minX, y: y });
        bounces++;
      } else if (x >= maxX) {
        x = maxX - (x - maxX);
        vx = -vx;
        points.push({ x: maxX, y: y });
        bounces++;
      }
      if (bounces > 2 || y <= pad + R) {
        var cyCeil = Math.max(pad + R, y);
        points.push({ x: x, y: cyCeil });
        var ceilSnap = snapToHex(x, cyCeil, null);
        var ceilPt = ceilSnap ? cellCenter(ceilSnap[0], ceilSnap[1]) : { x: x, y: cyCeil };
        return { points: points, hitX: ceilPt.x, hitY: ceilPt.y };
      }

      var hitCell = null;
      for (var r = 0; r < ROWS && !hitCell; r++) {
        for (var c = 0; c < maxColsForRow(r); c++) {
          if (!isOccupied(grid[r][c])) continue;
          var cp = cellCenter(r, c);
          if ((cp.x - x) * (cp.x - x) + (cp.y - y) * (cp.y - y) <= hitDistSq) {
            hitCell = [r, c];
            break;
          }
        }
      }
      if (hitCell) {
        points.push({ x: x, y: y });
        var snap = snapToHex(x, y, hitCell);
        var previewPt = snap ? cellCenter(snap[0], snap[1]) : { x: x, y: y };
        return { points: points, hitX: previewPt.x, hitY: previewPt.y };
      }
    }
    points.push({ x: x, y: y });
    return { points: points, hitX: x, hitY: y };
  }

  function drawOrb(colorIdx, cx, cy, rad, now) {
    var d = rad * 2;
    // Soft directional contact shadow on the walnut backboard
    ctx.save();
    var sh = ctx.createRadialGradient(cx + rad * 0.14, cy + rad * 0.22, rad * 0.25, cx + rad * 0.14, cy + rad * 0.22, rad * 1.15);
    sh.addColorStop(0, 'rgba(10, 4, 1, 0.48)');
    sh.addColorStop(1, 'rgba(10, 4, 1, 0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(cx + rad * 0.14, cy + rad * 0.22, rad * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (colorIdx === -1) {
      // Animated Rainbow Wild Orb
      ctx.save();
      ctx.translate(cx, cy);
      var hues = ['#F43F5E', '#F59E0B', '#10B981', '#06B6D4', '#3B82F6', '#A855F7'];
      for (var i = 0; i < 6; i++) {
        var a1 = (i * Math.PI) / 3 + now * 0.0025;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, rad * 0.92, a1, a1 + Math.PI / 3);
        ctx.closePath();
        ctx.fillStyle = hues[i];
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.92, 0, Math.PI * 2);
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = Math.max(1.8, rad * 0.12);
      ctx.stroke();
      ctx.restore();
    } else if (colorIdx === -2 && bombSprite) {
      ctx.drawImage(bombSprite, cx - rad, cy - rad, d, d);
    } else if (orbSprites[colorIdx]) {
      ctx.drawImage(orbSprites[colorIdx], cx - rad, cy - rad, d, d);
    }
  }

  function drawCannon(now) {
    // Launcher carved brass & walnut mechanism
    ctx.save();
    ctx.translate(cannonX, cannonY);

    // Warm antique-brass halo under launcher mount
    var bg = ctx.createRadialGradient(0, 0, R * 0.35, 0, 0, R * 2.75);
    bg.addColorStop(0, 'rgba(212, 175, 55, 0.24)');
    bg.addColorStop(0.65, 'rgba(200, 155, 75, 0.08)');
    bg.addColorStop(1, 'rgba(200, 155, 75, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(0, 0, R * 2.75, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Curved Brass Protractor Arc behind swivel cannon
    var arcRad = R * 2.52;
    var arcStart = -Math.PI * 0.87;
    var arcEnd = -Math.PI * 0.13;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, arcRad, arcStart, arcEnd);
    ctx.strokeStyle = 'rgba(12, 5, 2, 0.52)';
    ctx.lineWidth = R * 0.34;
    ctx.stroke();

    var arcGrad = ctx.createLinearGradient(-arcRad, 0, arcRad, 0);
    arcGrad.addColorStop(0, '#8E6120');
    arcGrad.addColorStop(0.5, '#E2BE67');
    arcGrad.addColorStop(1, '#8E6120');
    ctx.beginPath();
    ctx.arc(0, 0, arcRad, arcStart, arcEnd);
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = R * 0.24;
    ctx.stroke();

    // Fine brass degree ticks along the protractor arc
    ctx.strokeStyle = 'rgba(28, 14, 6, 0.58)';
    ctx.lineWidth = 1.2;
    for (var ti = 0; ti <= 8; ti++) {
      var ta = arcStart + ((arcEnd - arcStart) * ti) / 8;
      var rIn = arcRad - R * 0.09;
      var rOut = arcRad + R * 0.09;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ta) * rIn, Math.sin(ta) * rIn);
      ctx.lineTo(Math.cos(ta) * rOut, Math.sin(ta) * rOut);
      ctx.stroke();
    }
    ctx.restore();

    // Swivel antique-brass & carved walnut cannon barrel
    ctx.save();
    ctx.rotate(aimAngle + Math.PI / 2);

    // Barrel cast shadow on walnut wood
    ctx.fillStyle = 'rgba(10, 4, 1, 0.44)';
    ctx.beginPath();
    ctx.roundRect(-R * 0.50 + 3, -R * 1.98 + 4, R * 1.0, R * 1.9, R * 0.28);
    ctx.fill();

    // Main tapered brass sleeve
    var barrelGrad = ctx.createLinearGradient(-R * 0.55, 0, R * 0.55, 0);
    barrelGrad.addColorStop(0, '#6B4214');
    barrelGrad.addColorStop(0.28, '#D7B15A');
    barrelGrad.addColorStop(0.55, '#F5DC93');
    barrelGrad.addColorStop(0.8, '#B8842E');
    barrelGrad.addColorStop(1, '#58340E');
    ctx.fillStyle = barrelGrad;
    ctx.strokeStyle = '#FCE69B';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(-R * 0.46, -R * 1.94, R * 0.92, R * 1.78, R * 0.26);
    ctx.fill();
    ctx.stroke();

    // Carved dark walnut inlay grip inside barrel
    var woodGrip = ctx.createLinearGradient(-R * 0.28, 0, R * 0.28, 0);
    woodGrip.addColorStop(0, '#361B0B');
    woodGrip.addColorStop(0.5, '#683A1C');
    woodGrip.addColorStop(1, '#2B1408');
    ctx.fillStyle = woodGrip;
    ctx.beginPath();
    ctx.roundRect(-R * 0.27, -R * 1.56, R * 0.54, R * 0.94, R * 0.14);
    ctx.fill();

    // Flared brass muzzle collar ring
    ctx.fillStyle = barrelGrad;
    ctx.beginPath();
    ctx.roundRect(-R * 0.54, -R * 2.02, R * 1.08, R * 0.28, R * 0.12);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Ornate walnut & antique-brass circular pivot plate
    ctx.beginPath();
    ctx.arc(0, 2.5, R * 1.32, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(10, 4, 1, 0.52)';
    ctx.fill();

    var ringGrad = ctx.createLinearGradient(-R * 1.25, -R * 1.25, R * 1.25, R * 1.25);
    ringGrad.addColorStop(0, '#E9C872');
    ringGrad.addColorStop(0.5, '#B07D2A');
    ringGrad.addColorStop(1, '#6C4312');
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.28, 0, Math.PI * 2);
    ctx.fillStyle = ringGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, R * 1.06, 0, Math.PI * 2);
    ctx.fillStyle = '#2F1709';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 224, 130, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 4 subtle corner mounting rivets on pivot rim
    for (var rv = 0; rv < 4; rv++) {
      var ra = Math.PI * 0.25 + (rv * Math.PI) / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(ra) * R * 1.17, Math.sin(ra) * R * 1.17, Math.max(1.5, R * 0.08), 0, Math.PI * 2);
      ctx.fillStyle = '#FFF0B8';
      ctx.fill();
    }

    ctx.restore();

    // Loaded active orb
    if (phase !== 'flying') {
      drawOrb(activeOrb, cannonX, cannonY, R, now);
    }

    // Next orb recessed brass & walnut tray at bottom-left
    ctx.save();
    ctx.beginPath();
    ctx.arc(nextX, nextY, R * 1.02, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(18, 8, 3, 0.88)';
    ctx.fill();
    ctx.strokeStyle = '#C89B4B';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawOrb(nextOrb, nextX, nextY, R * 0.74, now);
    ctx.font = '800 ' + Math.max(9, Math.round(R * 0.44)) + 'px Outfit, sans-serif';
    ctx.fillStyle = '#FFE8B0';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.75)';
    ctx.shadowBlur = 3;
    ctx.fillText(T.nextLbl, nextX, nextY - R * 1.22);
    ctx.restore();

    // Brass-ringed amber miss pips at bottom-right
    ctx.save();
    var startPipX = W - pad - R * 3.85;
    for (var i = 0; i < 5; i++) {
      var px = startPipX + i * (R * 0.74);
      ctx.beginPath();
      ctx.arc(px, nextY, R * 0.25, 0, Math.PI * 2);
      if (i < missesLeft) {
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#FEF08A';
      } else {
        ctx.fillStyle = 'rgba(24, 12, 5, 0.65)';
        ctx.strokeStyle = 'rgba(200, 155, 75, 0.45)';
      }
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function render(now) {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    if (shakeTime > 0) {
      ctx.translate((Math.random() - 0.5) * shakeAmp, (Math.random() - 0.5) * shakeAmp);
    }

    // Photorealistic top-down walnut backboard texture + subtle soft vignette
    if (woodBgReady) {
      ctx.drawImage(woodBg, 0, 0, W, H);
      var vig = ctx.createRadialGradient(W / 2, H * 0.36, W * 0.16, W / 2, H * 0.48, W * 0.76);
      vig.addColorStop(0, 'rgba(18, 8, 3, 0.04)');
      vig.addColorStop(1, 'rgba(12, 5, 2, 0.28)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    } else {
      var bgFallback = ctx.createRadialGradient(W / 2, H * 0.35, W * 0.08, W / 2, H * 0.45, W * 0.8);
      bgFallback.addColorStop(0, '#442513');
      bgFallback.addColorStop(1, '#1E0E06');
      ctx.fillStyle = bgFallback;
      ctx.fillRect(0, 0, W, H);
    }

    // Delicate inlaid brass side guide rails (matching wooden tabletop mechanism)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    var railTopY = dangerY + R * 0.55;
    var railBotY = H - pad * 1.85;
    var railLeftX = pad * 1.45;
    var railRightX = W - pad * 1.45;
    var railSwing = R * 2.6;

    // Carved dark recess behind brass wires
    ctx.strokeStyle = 'rgba(12, 5, 2, 0.52)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(railLeftX, railTopY);
    ctx.lineTo(railLeftX, railBotY - R * 1.2);
    ctx.quadraticCurveTo(railLeftX, railBotY, railLeftX + railSwing, railBotY - R * 0.45);
    ctx.moveTo(railRightX, railTopY);
    ctx.lineTo(railRightX, railBotY - R * 1.2);
    ctx.quadraticCurveTo(railRightX, railBotY, railRightX - railSwing, railBotY - R * 0.45);
    ctx.stroke();

    // Antique brass inlay wire
    ctx.strokeStyle = 'rgba(216, 174, 84, 0.58)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(railLeftX, railTopY);
    ctx.lineTo(railLeftX, railBotY - R * 1.2);
    ctx.quadraticCurveTo(railLeftX, railBotY, railLeftX + railSwing, railBotY - R * 0.45);
    ctx.moveTo(railRightX, railTopY);
    ctx.lineTo(railRightX, railBotY - R * 1.2);
    ctx.quadraticCurveTo(railRightX, railBotY, railRightX - railSwing, railBotY - R * 0.45);
    ctx.stroke();
    ctx.restore();

    // Danger boundary inlaid brass-ruby dashed line
    ctx.save();
    ctx.setLineDash([7, 7]);
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.52)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad, dangerY);
    ctx.lineTo(W - pad, dangerY);
    ctx.stroke();
    ctx.restore();

    // Dotted golden aim line with wall ricochet
    if (phase === 'aim') {
      var tr = traceAim(aimAngle);
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 224, 130, 0.72)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([4, 9]);
      ctx.lineDashOffset = -(now * 0.03) % 13;
      ctx.beginPath();
      ctx.moveTo(tr.points[0].x, tr.points[0].y);
      for (var i = 1; i < tr.points.length; i++) {
        ctx.lineTo(tr.points[i].x, tr.points[i].y);
      }
      ctx.stroke();

      // Target ring preview
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(255, 224, 130, 0.5)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(tr.hitX, tr.hitY, R * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Grid orbs
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < maxColsForRow(r); c++) {
        var col = grid[r] && grid[r][c];
        if (!isOccupied(col)) continue;
        var pt = cellCenter(r, c);
        drawOrb(col, pt.x, pt.y, R, now);
      }
    }

    // Falling detached orbs
    fallingOrbs.forEach(function (fo) {
      drawOrb(fo.color, fo.x, fo.y, R * 0.94, now);
    });

    // Flying shot orb
    if (phase === 'flying' && shot) {
      drawOrb(shot.color, shot.x, shot.y, R, now);
    }

    // Shockwaves
    waves.forEach(function (w) {
      var prog = w.life / w.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - prog;
      ctx.strokeStyle = w.color;
      ctx.lineWidth = Math.max(2, (1 - prog) * 6);
      ctx.beginPath();
      ctx.arc(w.x, w.y, R * 0.5 + prog * w.maxRad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Particles
    particles.forEach(function (p) {
      var prog = p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - prog;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.rad * (1 - prog * 0.4), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Cannon + Next + Miss Pips
    drawCannon(now);

    // Popups
    popups.forEach(function (pop) {
      var prog = pop.life / pop.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - Math.pow(prog, 1.8);
      ctx.font = '800 ' + Math.round(R * 0.72) + 'px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(20, 10, 4, 0.92)';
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

    if (phase === 'flying' && shot) {
      var distStep = R * STEP_RATIO;
      var hitDistSq = (R * COLLIDE_RATIO) * (R * COLLIDE_RATIO);
      var moveLen = Math.hypot(shot.vx * dt, shot.vy * dt);
      var subSteps = Math.max(1, Math.ceil(moveLen / distStep));
      var sdt = dt / subSteps;
      var minX = pad + R;
      var maxX = W - pad - R;
      var collided = false;
      var hitCell = null;

      for (var s = 0; s < subSteps && !collided; s++) {
        shot.x += shot.vx * sdt;
        shot.y += shot.vy * sdt;
        if (shot.x <= minX) {
          shot.x = minX + (minX - shot.x);
          shot.vx = Math.abs(shot.vx);
        } else if (shot.x >= maxX) {
          shot.x = maxX - (shot.x - maxX);
          shot.vx = -Math.abs(shot.vx);
        }

        if (shot.y <= pad + R) {
          shot.y = pad + R;
          collided = true;
          hitCell = null;
          break;
        }
        for (var r = 0; r < ROWS && !collided; r++) {
          for (var c = 0; c < maxColsForRow(r); c++) {
            if (!isOccupied(grid[r][c])) continue;
            var cp = cellCenter(r, c);
            if ((cp.x - shot.x) * (cp.x - shot.x) + (cp.y - shot.y) * (cp.y - shot.y) <= hitDistSq) {
              collided = true;
              hitCell = [r, c];
              break;
            }
          }
        }
      }

      if (collided) {
        var landing = snapToHex(shot.x, shot.y, hitCell);
        var landedColor = shot.color;
        shot = null;
        if (landing) resolveLanding(landing[0], landing[1], landedColor);
        else phase = 'aim';
      }
    }

    // Update falling orbs
    fallingOrbs = fallingOrbs.filter(function (fo) {
      fo.x += fo.vx * dt;
      fo.y += fo.vy * dt;
      fo.vy += 880 * dt;
      if (fo.y >= cannonY - R * 0.5) {
        spawnParticles(fo.x, fo.y, fo.color, 6);
        return false;
      }
      return true;
    });

    particles = particles.filter(function (p) {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 280 * dt;
      return p.life < p.maxLife;
    });
    waves = waves.filter(function (w) { w.life += dt; return w.life < w.maxLife; });
    popups = popups.filter(function (pop) {
      pop.life += dt;
      pop.y -= 36 * dt;
      return pop.life < pop.maxLife;
    });

    render(now);
    requestAnimationFrame(tick);
  }

  function updateAimFromPointer(ev) {
    var rect = canvas.getBoundingClientRect();
    var px = ev.clientX - rect.left;
    var py = ev.clientY - rect.top;
    if (py > cannonY - R * 0.35) return false;
    var ang = Math.atan2(py - cannonY, px - cannonX);
    var minAng = -Math.PI + 0.21; // ~ -168 deg
    var maxAng = -0.21;           // ~ -12 deg
    aimAngle = Math.max(minAng, Math.min(maxAng, ang));
    return true;
  }

  canvas.addEventListener('pointerdown', function (ev) {
    if (phase !== 'aim') return;
    ensureAudio();
    var rect = canvas.getBoundingClientRect();
    var px = ev.clientX - rect.left;
    var py = ev.clientY - rect.top;
    if (Math.hypot(px - nextX, py - nextY) <= R * 1.45) {
      swapOrbs();
      return;
    }
    if (ev.button === 2) {
      swapOrbs();
      return;
    }
    isPointerAiming = true;
    updateAimFromPointer(ev);
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
  });

  canvas.addEventListener('pointermove', function (ev) {
    if (phase !== 'aim') return;
    if (ev.pointerType === 'mouse' || isPointerAiming) {
      updateAimFromPointer(ev);
    }
  });

  canvas.addEventListener('pointerup', function (ev) {
    if (!isPointerAiming) return;
    isPointerAiming = false;
    if (phase === 'aim' && updateAimFromPointer(ev)) {
      fireOrb();
    }
  });

  canvas.addEventListener('pointercancel', function () {
    isPointerAiming = false;
  });

  canvas.addEventListener('contextmenu', function (ev) {
    ev.preventDefault();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.code === 'Space' && document.activeElement !== document.body) return;
    if (ev.code === 'Space' && phase === 'aim') {
      ev.preventDefault();
      swapOrbs();
    }
  });

  window.addEventListener('resize', resizeCanvas);

  window.bsGame = {
    setMode: function (m) {
      mode = m === 'endless' ? 'endless' : 'level';
      if (mode === 'level') {
        stage = Math.max(1, parseInt(localStorage.getItem(STAGE_KEY) || '1', 10) || 1);
      }
      startStage(stage);
    },
    nextStage: function () {
      mode = 'level';
      startStage(stage + 1);
    },
    restart: function () {
      startStage(stage);
    },
    swap: swapOrbs,
    toggleSound: function () {
      soundEnabled = !soundEnabled;
      localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0');
      updateHUD();
      if (soundEnabled) playPopSound(2);
    }
  };

  resizeCanvas();
  startStage(stage);
  requestAnimationFrame(tick);
})();
