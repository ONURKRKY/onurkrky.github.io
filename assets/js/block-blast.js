/* Darkrock Block Blast 8x8 — 60 FPS HiDPI Soft-Matte Pastel & Light Porcelain Engine */
(function () {
  'use strict';

  var canvas = document.getElementById('bbCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var boardWrap = canvas.closest('.bb-board-wrap');

  var LANG = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
  var I18N = {
    tr: {
      soundOn: '🔊 Ses: AÇIK',
      soundOff: '🔇 Ses: KAPALI',
      combo: 'KOMBO',
      doubleClear: 'ÇİFT HAT!',
      tripleClear: 'ÜÇLÜ HAT!',
      quadClear: 'DÖRTLÜ HAT!',
      megaClear: 'MEGA TEMİZLİK!',
      allClear: 'TAM TEMİZLİK! +500',
      noMoves: 'Hamle Kalmadı',
      gameOverTitle: 'Oyun Bitti!',
      newRecord: 'Yeni Rekor! Muhteşem blok ustalığı.',
      gameOverDesc: 'Masadaki kalan yuvalara sığacak parça kalmadı. Yeni bir parti başlatın!',
      streakTag: 'Seri',
      restarted: 'Yeni 8×8 ahşap masa hazırlandı.',
      hintTap: 'Parçayı seçtin: yerleştirmek için tahtada bir kareye dokun.'
    },
    en: {
      soundOn: '🔊 Sound: ON',
      soundOff: '🔇 Sound: OFF',
      combo: 'COMBO',
      doubleClear: 'DOUBLE!',
      tripleClear: 'TRIPLE!',
      quadClear: 'QUAD!',
      megaClear: 'MEGA CLEAR!',
      allClear: 'ALL CLEAR! +500',
      noMoves: 'No Moves Left',
      gameOverTitle: 'Game Over!',
      newRecord: 'New High Score! Masterful block strategy.',
      gameOverDesc: 'No remaining pieces can fit on the 8×8 board. Start a fresh run!',
      streakTag: 'Streak',
      restarted: 'Fresh 8×8 walnut board ready.',
      hintTap: 'Piece selected: tap any valid square on the board to place it.'
    },
    es: {
      soundOn: '🔊 Sonido: SÍ',
      soundOff: '🔇 Sonido: NO',
      combo: 'COMBO',
      doubleClear: '¡DOBLE!',
      tripleClear: '¡TRIPLE!',
      quadClear: '¡CUÁDRUPLE!',
      megaClear: '¡MEGA LIMPIEZA!',
      allClear: '¡TABLERO VACÍO! +500',
      noMoves: 'Sin movimientos',
      gameOverTitle: '¡Fin de la partida!',
      newRecord: '¡Nuevo récord! Estrategia magistral.',
      gameOverDesc: 'No quedan espacios válidos para las piezas restantes. ¡Juega otra vez!',
      streakTag: 'Racha',
      restarted: 'Nuevo tablero de nogal 8×8 listo.',
      hintTap: 'Pieza seleccionada: toca una casilla válida del tablero para colocarla.'
    },
    de: {
      soundOn: '🔊 Ton: AN',
      soundOff: '🔇 Ton: AUS',
      combo: 'KOMBO',
      doubleClear: 'DOPPELT!',
      tripleClear: 'DREIFACH!',
      quadClear: 'VIERFACH!',
      megaClear: 'MEGA-RÄUMUNG!',
      allClear: 'ALLES FREI! +500',
      noMoves: 'Keine Züge mehr',
      gameOverTitle: 'Spiel vorbei!',
      newRecord: 'Neuer Rekord! Meisterhafte Block-Taktik.',
      gameOverDesc: 'Keine der übrigen Figuren passt mehr aufs 8×8-Brett. Starte neu!',
      streakTag: 'Serie',
      restarted: 'Neues 8×8 Nussbaum-Brett bereit.',
      hintTap: 'Teil gewählt: tippe auf ein freies Zielfeld auf dem Brett.'
    },
    pt: {
      soundOn: '🔊 Som: LIG',
      soundOff: '🔇 Som: DESL',
      combo: 'COMBO',
      doubleClear: 'DUPLA!',
      tripleClear: 'TRIPLA!',
      quadClear: 'QUÁDRUPLA!',
      megaClear: 'MEGA LIMPEZA!',
      allClear: 'TUDO LIMPO! +500',
      noMoves: 'Sem jogadas',
      gameOverTitle: 'Fim de Jogo!',
      newRecord: 'Novo Recorde! Estratégia brilhante.',
      gameOverDesc: 'Nenhuma peça restante cabe no tabuleiro 8×8. Comece uma nova partida!',
      streakTag: 'Sequência',
      restarted: 'Novo tabuleiro 8×8 de nogueira pronto.',
      hintTap: 'Peça selecionada: toque em um quadrado válido no tabuleiro.'
    },
    ar: {
      soundOn: '🔊 الصوت: مفعّل',
      soundOff: '🔇 الصوت: صامت',
      combo: 'كومبو',
      doubleClear: 'صفّان!',
      tripleClear: 'ثلاثة!',
      quadClear: 'رباعي!',
      megaClear: 'تنظيف فائق!',
      allClear: 'لوحة فارغة! +500',
      noMoves: 'لا توجد حركات',
      gameOverTitle: 'انتهت اللعبة!',
      newRecord: 'رقم قياسي جديد! تكتيك رائع.',
      gameOverDesc: 'لا توجد مساحة كافية للقطع المتبقية على لوحة 8×8. ابدأ جولة جديدة!',
      streakTag: 'سلسلة',
      restarted: 'لوحة الجوز 8×8 الجديدة جاهزة.',
      hintTap: 'تم اختيار القطعة: المس أي خانة صالحة على اللوحة لوضعها.'
    },
    fr: {
      soundOn: '🔊 Son : OUI',
      soundOff: '🔇 Son : NON',
      combo: 'COMBO',
      doubleClear: 'DOUBLE !',
      tripleClear: 'TRIPLE !',
      quadClear: 'QUADRUPLE !',
      megaClear: 'MÉGA LIGNE !',
      allClear: 'PLATEAU VIDE ! +500',
      noMoves: 'Aucun coup possible',
      gameOverTitle: 'Partie Terminée !',
      newRecord: 'Nouveau Record ! Stratégie magistrale.',
      gameOverDesc: 'Aucune pièce restante ne rentre sur la grille 8×8. Rejouez !',
      streakTag: 'Série',
      restarted: 'Nouveau plateau en noyer 8×8 prêt.',
      hintTap: 'Pièce sélectionnée : touchez une case libre du plateau pour la poser.'
    },
    ja: {
      soundOn: '🔊 音: ON',
      soundOff: '🔇 音: OFF',
      combo: 'コンボ',
      doubleClear: 'ダブル！',
      tripleClear: 'トリプル！',
      quadClear: '4ライン消し！',
      megaClear: 'メガクリア！',
      allClear: '全消し！ +500',
      noMoves: '置ける場所がありません',
      gameOverTitle: 'ゲームオーバー！',
      newRecord: '新記録達成！見事なブロック戦略です。',
      gameOverDesc: '8×8ボードに置けるピースがなくなりました。もう一度挑戦！',
      streakTag: '連続',
      restarted: '新しい8×8ウォールナット盤面を用意しました。',
      hintTap: 'ピース選択中：盤面の置きたいマスをタップしてください。'
    },
    ru: {
      soundOn: '🔊 Звук: ВКЛ',
      soundOff: '🔇 Звук: ВЫКЛ',
      combo: 'КОМБО',
      doubleClear: 'ДВОЙНАЯ!',
      tripleClear: 'ТРОЙНАЯ!',
      quadClear: 'ЧЕТВЕРНАЯ!',
      megaClear: 'МЕГА ОЧИСТКА!',
      allClear: 'ВСЁ ЧИСТО! +500',
      noMoves: 'Нет ходов',
      gameOverTitle: 'Игра окончена!',
      newRecord: 'Новый рекорд! Мастерская стратегия.',
      gameOverDesc: 'Оставшиеся фигуры не помещаются на поле 8×8. Начните заново!',
      streakTag: 'Серия',
      restarted: 'Новое ореховое поле 8×8 готово.',
      hintTap: 'Фигура выбрана: нажмите на свободную клетку поля, чтобы поставить её.'
    }
  };
  var T = I18N[LANG] || I18N.en;

  // Logical canvas layout (strict ratio 440 : 566)
  var W = 440;
  var H = 566;
  var GRID = 8;
  var BOARD_X = 14;
  var BOARD_Y = 14;
  var BOARD_SIZE = 412;
  var CELL = BOARD_SIZE / GRID; // 51.5
  var TRAY_X = 14;
  var TRAY_Y = 440;
  var TRAY_W = 412;
  var TRAY_H = 114;
  var SLOT_W = TRAY_W / 3;

  var STORAGE_STATE = 'darkrock_bb_state_v1';
  var STORAGE_BEST = 'darkrock_bb_best_v1';
  var STORAGE_SOUND = 'darkrock_bb_sound';

  // 6 Soft-Matte Pastel Clay Block Palettes (index 1..6; 0 = empty)
  var BLOCK_STYLES = [
    null,
    { name: 'Coral', base: '#E26D66', mid: '#D9625B', dark: '#B84B45', light: '#EA8079', rim: 'rgba(255, 255, 255, 0.30)', glow: 'rgba(226, 109, 102, 0.28)' },
    { name: 'Ocean', base: '#5B8FD9', mid: '#4E82CC', dark: '#3B68AC', light: '#6B9CE0', rim: 'rgba(255, 255, 255, 0.30)', glow: 'rgba(91, 143, 217, 0.28)' },
    { name: 'Sage', base: '#63B482', mid: '#55A674', dark: '#3E885B', light: '#75C292', rim: 'rgba(255, 255, 255, 0.30)', glow: 'rgba(99, 180, 130, 0.28)' },
    { name: 'Mustard', base: '#E4B24B', mid: '#D9A53E', dark: '#B58426', light: '#ECC05F', rim: 'rgba(255, 255, 255, 0.34)', glow: 'rgba(228, 178, 75, 0.28)' },
    { name: 'Lavender', base: '#9578D0', mid: '#8769C3', dark: '#6B4EA6', light: '#A489DA', rim: 'rgba(255, 255, 255, 0.30)', glow: 'rgba(149, 120, 208, 0.28)' },
    { name: 'Peach', base: '#E89256', mid: '#DD8448', dark: '#BA6831', light: '#F0A26B', rim: 'rgba(255, 255, 255, 0.30)', glow: 'rgba(232, 146, 86, 0.28)' }
  ];

  // 19 Classic Polyomino Shapes (with weight & rescue flag)
  var SHAPES = [
    { id: 0, cells: [[0, 0]], weight: 5, rescue: true }, // 1x1
    { id: 1, cells: [[0, 0], [0, 1]], weight: 9, rescue: true }, // 1x2
    { id: 2, cells: [[0, 0], [1, 0]], weight: 9, rescue: true }, // 2x1
    { id: 3, cells: [[0, 0], [0, 1], [0, 2]], weight: 9, rescue: true }, // 1x3
    { id: 4, cells: [[0, 0], [1, 0], [2, 0]], weight: 9, rescue: true }, // 3x1
    { id: 5, cells: [[0, 0], [0, 1], [0, 2], [0, 3]], weight: 6, rescue: false }, // 1x4
    { id: 6, cells: [[0, 0], [1, 0], [2, 0], [3, 0]], weight: 6, rescue: false }, // 4x1
    { id: 7, cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], weight: 4, rescue: false }, // 1x5
    { id: 8, cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], weight: 4, rescue: false }, // 5x1
    { id: 9, cells: [[0, 0], [0, 1], [1, 0], [1, 1]], weight: 10, rescue: true }, // 2x2
    { id: 10, cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], weight: 4, rescue: false }, // 3x3
    // 4 small L-triominoes (2x2 minus 1 corner)
    { id: 11, cells: [[0, 0], [1, 0], [1, 1]], weight: 7, rescue: true },
    { id: 12, cells: [[0, 1], [1, 0], [1, 1]], weight: 7, rescue: true },
    { id: 13, cells: [[0, 0], [0, 1], [1, 0]], weight: 7, rescue: true },
    { id: 14, cells: [[0, 0], [0, 1], [1, 1]], weight: 7, rescue: true },
    // 4 medium L / J / T / Z tetrominoes
    { id: 15, cells: [[0, 0], [1, 0], [2, 0], [2, 1]], weight: 6, rescue: false }, // L
    { id: 16, cells: [[0, 1], [1, 1], [2, 1], [2, 0]], weight: 6, rescue: false }, // J
    { id: 17, cells: [[0, 0], [0, 1], [0, 2], [1, 1]], weight: 6, rescue: false }, // T
    { id: 18, cells: [[0, 0], [0, 1], [1, 1], [1, 2]], weight: 5, rescue: false }  // Z
  ];

  function measureShape(cells) {
    var maxR = 0, maxC = 0;
    for (var i = 0; i < cells.length; i++) {
      if (cells[i][0] > maxR) maxR = cells[i][0];
      if (cells[i][1] > maxC) maxC = cells[i][1];
    }
    return { rows: maxR + 1, cols: maxC + 1 };
  }

  for (var sIdx = 0; sIdx < SHAPES.length; sIdx++) {
    var dims = measureShape(SHAPES[sIdx].cells);
    SHAPES[sIdx].rows = dims.rows;
    SHAPES[sIdx].cols = dims.cols;
  }

  // DOM References
  var elScore = document.getElementById('bbScore');
  var elBest = document.getElementById('bbBest');
  var elStreak = document.getElementById('bbStreak');
  var elStreakCard = document.getElementById('bbStreakCard');
  var elSoundBtn = document.getElementById('bbSoundBtn');
  var elOverlay = document.getElementById('bbOverlay');
  var elOvTitle = document.getElementById('bbOvTitle');
  var elOvDesc = document.getElementById('bbOvDesc');
  var elOvScore = document.getElementById('bbOvScore');
  var elOvBest = document.getElementById('bbOvBest');
  var elToast = document.getElementById('bbToast');

  // Game State
  var grid = createEmptyGrid();
  var tray = [null, null, null]; // { shapeId, color, spawnAnim }
  var score = 0;
  var bestScore = readInt(STORAGE_BEST, 0);
  var streak = 0;
  var soundEnabled = localStorage.getItem(STORAGE_SOUND) !== '0';
  var gameOverPending = false;
  var gameOverTimer = null;
  var selectedSlot = -1; // Tap-to-select fallback
  var hoverGridPos = null; // For tap-to-select hover preview

  // Drag / Return Animation State
  var drag = null; // { slotIdx, pointerId, pointerType, startX, startY, curX, curY, moved, offsetY, snapAnchor }
  var returnAnim = null; // { slotIdx, piece, fromX, fromY, fromCellSize, toX, toY, toCellSize, startTime, duration }

  // Visual FX Arrays
  var particles = [];
  var shockwaves = [];
  var floatTexts = [];
  var clearFlashes = []; // { cells: [[r,c,color,delay],...], startTime, duration }
  var placeAnims = {}; // 'r,c' -> startTime
  var shakeAmp = 0;
  var shakeTime = 0;

  // Offscreen HiDPI Block Sprite Cache
  var spriteDpr = 0;
  var sprites = [];
  var pieceGroup = createEmptyGrid();
  var groupSeq = 1;

  // Toast timer
  var toastTimer = null;

  // AudioContext (lazily initialized on first gesture) with warm acoustic bus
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
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    } catch (err) {
      audioCtx = null;
    }
    return audioCtx;
  }

  function playPlaceSound(cellCount) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'triangle';
      var baseFreq = 165 + Math.min(cellCount, 9) * 14;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.085);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain);
      gain.connect(audioDest || ac.destination);
      if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {}
  }

  function playInvalidSound() {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.1);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(audioDest || ac.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch (e) {}
  }

  function playClearSound(linesCount, currentStreak, allClear) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var penta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      var baseStep = Math.min(penta.length - 3, Math.max(0, currentStreak - 1));
      var notesCount = Math.min(5, linesCount + (allClear ? 2 : 1));
      var now = ac.currentTime;
      for (var i = 0; i < notesCount; i++) {
        var freq = penta[Math.min(penta.length - 1, baseStep + i)];
        var start = now + i * 0.055;
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.15, start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
        osc.connect(gain);
        gain.connect(audioDest || ac.destination);
        if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
        osc.start(start);
        osc.stop(start + 0.32);
      }
      if (linesCount >= 2 || allClear) {
        var shimOsc = ac.createOscillator();
        var shimGain = ac.createGain();
        var sStart = now + notesCount * 0.05;
        shimOsc.type = 'triangle';
        shimOsc.frequency.setValueAtTime(1567.98, sStart);
        shimGain.gain.setValueAtTime(0.001, sStart);
        shimGain.gain.linearRampToValueAtTime(0.06, sStart + 0.018);
        shimGain.gain.exponentialRampToValueAtTime(0.001, sStart + 0.34);
        shimOsc.connect(shimGain);
        shimGain.connect(audioDest || ac.destination);
        if (echoDest) { try { shimGain.connect(echoDest); } catch (e) {} }
        shimOsc.start(sStart);
        shimOsc.stop(sStart + 0.36);
      }
    } catch (e) {}
  }

  function playGameOverSound() {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var freqs = [329.63, 293.66, 261.63, 220.0];
      var durs = [0.24, 0.24, 0.28, 0.4];
      var now = ac.currentTime;
      for (var i = 0; i < freqs.length; i++) {
        var start = now + i * 0.095;
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqs[i], start);
        osc.frequency.exponentialRampToValueAtTime(freqs[i] * 0.992, start + durs[i]);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, start + durs[i]);
        osc.connect(gain);
        gain.connect(audioDest || ac.destination);
        if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
        osc.start(start);
        osc.stop(start + durs[i] + 0.02);

        var osc2 = ac.createOscillator();
        var g2 = ac.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freqs[i] * 2, start + 0.008);
        g2.gain.setValueAtTime(0.001, start + 0.008);
        g2.gain.linearRampToValueAtTime(0.032, start + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.001, start + durs[i] * 0.72);
        osc2.connect(g2);
        g2.connect(audioDest || ac.destination);
        osc2.start(start + 0.008);
        osc2.stop(start + durs[i] + 0.02);
      }
    } catch (e) {}
  }

  function readInt(key, fallback) {
    try {
      var v = parseInt(localStorage.getItem(key), 10);
      return isNaN(v) ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function createEmptyGrid() {
    var g = [];
    for (var r = 0; r < GRID; r++) {
      g.push([0, 0, 0, 0, 0, 0, 0, 0]);
    }
    return g;
  }

  function countOccupied() {
    var n = 0;
    for (var r = 0; r < GRID; r++) {
      for (var c = 0; c < GRID; c++) {
        if (grid[r][c] > 0) n++;
      }
    }
    return n;
  }

  function canPlaceAt(piece, anchorRow, anchorCol) {
    if (!piece) return false;
    var cells = SHAPES[piece.shapeId].cells;
    for (var i = 0; i < cells.length; i++) {
      var r = anchorRow + cells[i][0];
      var c = anchorCol + cells[i][1];
      if (r < 0 || r >= GRID || c < 0 || c >= GRID) return false;
      if (grid[r][c] !== 0) return false;
    }
    return true;
  }

  function canPlaceAnywhere(piece) {
    if (!piece) return false;
    var shape = SHAPES[piece.shapeId];
    var maxR = GRID - shape.rows;
    var maxC = GRID - shape.cols;
    for (var r = 0; r <= maxR; r++) {
      for (var c = 0; c <= maxC; c++) {
        if (canPlaceAt(piece, r, c)) return true;
      }
    }
    return false;
  }

  function hasAnyLegalMove() {
    for (var i = 0; i < 3; i++) {
      if (tray[i] && canPlaceAnywhere(tray[i])) return true;
    }
    return false;
  }

  function pickWeightedShape(preferRescue) {
    var totalWeight = 0;
    var i;
    for (i = 0; i < SHAPES.length; i++) {
      var w = SHAPES[i].weight;
      if (preferRescue) {
        w = SHAPES[i].rescue ? w * 2.4 : Math.max(1, Math.floor(w * 0.45));
      }
      totalWeight += w;
    }
    var roll = Math.random() * totalWeight;
    for (i = 0; i < SHAPES.length; i++) {
      var wt = SHAPES[i].weight;
      if (preferRescue) {
        wt = SHAPES[i].rescue ? wt * 2.4 : Math.max(1, Math.floor(wt * 0.45));
      }
      roll -= wt;
      if (roll <= 0) return SHAPES[i].id;
    }
    return 0;
  }

  function generateBatch() {
    var occRatio = countOccupied() / (GRID * GRID);
    var preferRescue = occRatio >= 0.55;
    var usedColors = [];
    var i;

    for (i = 0; i < 3; i++) {
      var color = 1 + Math.floor(Math.random() * 6);
      if (usedColors.length < 6 && usedColors.indexOf(color) !== -1) {
        color = ((color + i) % 6) + 1;
      }
      usedColors.push(color);
      tray[i] = {
        shapeId: pickWeightedShape(preferRescue),
        color: color,
        spawnAt: performance.now() + i * 55
      };
    }

    // Smart Pity Guarantee: ensure at least 1 piece in this new 3-piece batch fits
    if (!hasAnyLegalMove()) {
      var fittingIds = [];
      for (i = 0; i < SHAPES.length; i++) {
        if (canPlaceAnywhere({ shapeId: SHAPES[i].id, color: 1 })) {
          fittingIds.push(SHAPES[i].id);
        }
      }
      if (fittingIds.length > 0) {
        // Pick a pleasant fitting piece (prefer 2-4 cell shapes over always 1x1 when available)
        var nonTiny = [];
        for (i = 0; i < fittingIds.length; i++) {
          if (SHAPES[fittingIds[i]].cells.length >= 2) nonTiny.push(fittingIds[i]);
        }
        var chosenPool = nonTiny.length > 0 ? nonTiny : fittingIds;
        var chosenId = chosenPool[Math.floor(Math.random() * chosenPool.length)];
        tray[0].shapeId = chosenId;
      }
    }
  }

  function trayIsEmpty() {
    return !tray[0] && !tray[1] && !tray[2];
  }

  function saveState() {
    if (gameOverPending) return;
    try {
      var payload = {
        grid: grid,
        groups: pieceGroup,
        tray: [
          tray[0] ? { shapeId: tray[0].shapeId, color: tray[0].color } : null,
          tray[1] ? { shapeId: tray[1].shapeId, color: tray[1].color } : null,
          tray[2] ? { shapeId: tray[2].shapeId, color: tray[2].color } : null
        ],
        score: score,
        streak: streak
      };
      localStorage.setItem(STORAGE_STATE, JSON.stringify(payload));
    } catch (e) {}
  }

  function clearSavedState() {
    try {
      localStorage.removeItem(STORAGE_STATE);
    } catch (e) {}
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_STATE);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.grid) || parsed.grid.length !== GRID) {
        clearSavedState();
        return false;
      }
      var newGrid = createEmptyGrid();
      for (var r = 0; r < GRID; r++) {
        if (!Array.isArray(parsed.grid[r]) || parsed.grid[r].length !== GRID) {
          clearSavedState();
          return false;
        }
        for (var c = 0; c < GRID; c++) {
          var v = parsed.grid[r][c];
          if (typeof v !== 'number' || isNaN(v) || v < 0 || v > 6) {
            clearSavedState();
            return false;
          }
          newGrid[r][c] = Math.floor(v);
        }
      }
      if (!Array.isArray(parsed.tray) || parsed.tray.length !== 3) {
        clearSavedState();
        return false;
      }
      var newTray = [null, null, null];
      var hasAnyPiece = false;
      for (var i = 0; i < 3; i++) {
        var p = parsed.tray[i];
        if (p !== null) {
          if (typeof p.shapeId !== 'number' || !SHAPES[p.shapeId] || typeof p.color !== 'number' || p.color < 1 || p.color > 6) {
            clearSavedState();
            return false;
          }
          newTray[i] = { shapeId: p.shapeId, color: p.color, spawnAt: 0 };
          hasAnyPiece = true;
        }
      }

      grid = newGrid;
      tray = newTray;
      placeAnims = {};
      var newGroups = createEmptyGrid();
      var maxGid = 1;
      var groupsValid = Array.isArray(parsed.groups) && parsed.groups.length === GRID;
      if (groupsValid) {
        for (var gr0 = 0; gr0 < GRID && groupsValid; gr0++) {
          if (!Array.isArray(parsed.groups[gr0]) || parsed.groups[gr0].length !== GRID) {
            groupsValid = false;
            break;
          }
          for (var gc0 = 0; gc0 < GRID; gc0++) {
            var gv = parsed.groups[gr0][gc0];
            if (typeof gv !== 'number' || isNaN(gv) || gv < 0) {
              groupsValid = false;
              break;
            }
            var gInt = Math.floor(gv);
            newGroups[gr0][gc0] = gInt;
            if (gInt > maxGid) maxGid = gInt;
          }
        }
      }
      if (groupsValid) {
        pieceGroup = newGroups;
        groupSeq = maxGid + 1;
      } else {
        // Fallback for older saved boards: flood-fill adjacent same-color cells
        pieceGroup = createEmptyGrid();
        groupSeq = 1;
        for (var fr = 0; fr < GRID; fr++) {
          for (var fc = 0; fc < GRID; fc++) {
            if (grid[fr][fc] > 0 && pieceGroup[fr][fc] === 0) {
              var fgid = ++groupSeq;
              var fcol = grid[fr][fc];
              var fstack = [[fr, fc]];
              pieceGroup[fr][fc] = fgid;
              while (fstack.length > 0) {
                var fcur = fstack.pop();
                var fdirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
                for (var fd = 0; fd < 4; fd++) {
                  var fnr = fcur[0] + fdirs[fd][0];
                  var fnc = fcur[1] + fdirs[fd][1];
                  if (fnr >= 0 && fnr < GRID && fnc >= 0 && fnc < GRID && grid[fnr][fnc] === fcol && pieceGroup[fnr][fnc] === 0) {
                    pieceGroup[fnr][fnc] = fgid;
                    fstack.push([fnr, fnc]);
                  }
                }
              }
            }
          }
        }
      }
      if (!hasAnyPiece) generateBatch();
      score = typeof parsed.score === 'number' && !isNaN(parsed.score) ? Math.max(0, Math.floor(parsed.score)) : 0;
      streak = typeof parsed.streak === 'number' && !isNaN(parsed.streak) ? Math.max(0, Math.floor(parsed.streak)) : 0;

      // Zero-Persistence-Leak Guard: never resume a dead board
      if (!hasAnyLegalMove()) {
        clearSavedState();
        return false;
      }
      return true;
    } catch (e) {
      clearSavedState();
      return false;
    }
  }

  function updateHUD() {
    if (score > bestScore) {
      bestScore = score;
      try {
        localStorage.setItem(STORAGE_BEST, String(bestScore));
      } catch (e) {}
    }
    if (elScore) elScore.textContent = String(score);
    if (elBest) elBest.textContent = String(bestScore);
    if (elStreak) elStreak.textContent = streak > 0 ? ('×' + (streak + 1)) : '×1';
    if (elStreakCard) {
      if (streak > 0) elStreakCard.classList.add('hot');
      else elStreakCard.classList.remove('hot');
    }
    if (elSoundBtn) {
      if (window.DRIcons) window.DRIcons.setSound(elSoundBtn, soundEnabled, soundEnabled ? T.soundOn : T.soundOff);
      else elSoundBtn.textContent = soundEnabled ? T.soundOn : T.soundOff;
    }
  }

  function showToast(msg) {
    if (!elToast) return;
    elToast.textContent = msg;
    elToast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elToast.classList.remove('show');
    }, 1500);
  }

  // Geometry helpers for tray slots
  function getSlotCenter(slotIdx) {
    return {
      x: TRAY_X + SLOT_W * (slotIdx + 0.5),
      y: TRAY_Y + TRAY_H * 0.5
    };
  }

  function getTrayCellSize(shape) {
    var maxSpan = Math.max(shape.rows, shape.cols);
    if (maxSpan >= 5) return 18.5;
    if (maxSpan === 4) return 21;
    if (maxSpan === 3) return 23;
    return 26;
  }

  function hitTestTray(lx, ly) {
    if (ly < TRAY_Y - 12 || ly > H) return -1;
    if (lx < TRAY_X - 8 || lx > TRAY_X + TRAY_W + 8) return -1;
    var idx = Math.floor((lx - TRAY_X) / SLOT_W);
    if (idx < 0) idx = 0;
    if (idx > 2) idx = 2;
    return tray[idx] ? idx : -1;
  }

  // Computes best snap anchor from lifted piece top-left coordinates
  function computeSnapAnchor(piece, pieceLeftX, pieceTopY) {
    var exactCol = Math.round((pieceLeftX - BOARD_X) / CELL);
    var exactRow = Math.round((pieceTopY - BOARD_Y) / CELL);
    if (canPlaceAt(piece, exactRow, exactCol)) {
      return { row: exactRow, col: exactCol };
    }
    // Gentle ±0.38 cell tolerance so near-border snaps feel crisp and responsive
    var floatCol = (pieceLeftX - BOARD_X) / CELL;
    var floatRow = (pieceTopY - BOARD_Y) / CELL;
    var best = null;
    var bestDist = 0.62 * 0.62;
    for (var dr = -1; dr <= 1; dr++) {
      for (var dc = -1; dc <= 1; dc++) {
        var r = exactRow + dr;
        var c = exactCol + dc;
        if (canPlaceAt(piece, r, c)) {
          var d2 = (r - floatRow) * (r - floatRow) + (c - floatCol) * (c - floatCol);
          if (d2 < bestDist) {
            bestDist = d2;
            best = { row: r, col: c };
          }
        }
      }
    }
    return best;
  }

  // Returns rows and cols that would become full if `piece` were placed at `(anchorRow, anchorCol)`
  function previewLinesCleared(piece, anchorRow, anchorCol) {
    var fullRows = [];
    var fullCols = [];
    var cells = SHAPES[piece.shapeId].cells;
    var tempSet = {};
    var i, r, c;
    for (i = 0; i < cells.length; i++) {
      tempSet[(anchorRow + cells[i][0]) + ',' + (anchorCol + cells[i][1])] = true;
    }
    for (r = 0; r < GRID; r++) {
      var rowOk = true;
      for (c = 0; c < GRID; c++) {
        if (grid[r][c] === 0 && !tempSet[r + ',' + c]) {
          rowOk = false;
          break;
        }
      }
      if (rowOk) fullRows.push(r);
    }
    for (c = 0; c < GRID; c++) {
      var colOk = true;
      for (r = 0; r < GRID; r++) {
        if (grid[r][c] === 0 && !tempSet[r + ',' + c]) {
          colOk = false;
          break;
        }
      }
      if (colOk) fullCols.push(c);
    }
    return { rows: fullRows, cols: fullCols };
  }

  function spawnCellParticles(r, c, colorId, count) {
    var st = BLOCK_STYLES[colorId] || BLOCK_STYLES[4];
    var cx = BOARD_X + (c + 0.5) * CELL;
    var cy = BOARD_Y + (r + 0.5) * CELL;
    for (var i = 0; i < count; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 1.4 + Math.random() * 3.6;
      particles.push({
        x: cx + (Math.random() - 0.5) * (CELL * 0.42),
        y: cy + (Math.random() - 0.5) * (CELL * 0.42),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.3,
        size: 3.2 + Math.random() * 3.6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        color: i % 2 === 0 ? st.light : st.base,
        rim: st.dark,
        shape: i % 3 === 0 ? 'chip' : 'dot',
        life: 1,
        decay: 0.025 + Math.random() * 0.015
      });
    }
  }

  function addFloatText(x, y, text, color, scale) {
    floatTexts.push({
      x: x,
      y: y,
      text: text,
      color: color || '#FFE082',
      scale: scale || 1,
      life: 1,
      vy: -0.95
    });
  }

  // Places piece, performs atomic row+col clear, spawns effects, refills tray, checks game over
  function commitPlacement(slotIdx, anchorRow, anchorCol) {
    var piece = tray[slotIdx];
    if (!piece || !canPlaceAt(piece, anchorRow, anchorCol)) return false;

    var cells = SHAPES[piece.shapeId].cells;
    var placeNow = performance.now();
    var gid = ++groupSeq;
    var i, r, c;
    for (i = 0; i < cells.length; i++) {
      r = anchorRow + cells[i][0];
      c = anchorCol + cells[i][1];
      grid[r][c] = piece.color;
      pieceGroup[r][c] = gid;
      placeAnims[r + ',' + c] = placeNow;
    }

    tray[slotIdx] = null;
    selectedSlot = -1;
    hoverGridPos = null;

    var placePts = cells.length * 10;
    score += placePts;
    playPlaceSound(cells.length);

    // 1. Atomic Row + Col Detection BEFORE mutating any cell!
    var fullRows = [];
    var fullCols = [];
    for (r = 0; r < GRID; r++) {
      var rowFull = true;
      for (c = 0; c < GRID; c++) {
        if (grid[r][c] === 0) {
          rowFull = false;
          break;
        }
      }
      if (rowFull) fullRows.push(r);
    }
    for (c = 0; c < GRID; c++) {
      var colFull = true;
      for (r = 0; r < GRID; r++) {
        if (grid[r][c] === 0) {
          colFull = false;
          break;
        }
      }
      if (colFull) fullCols.push(c);
    }

    var linesCleared = fullRows.length + fullCols.length;
    var centerX = BOARD_X + (anchorCol + SHAPES[piece.shapeId].cols * 0.5) * CELL;
    var centerY = BOARD_Y + (anchorRow + SHAPES[piece.shapeId].rows * 0.5) * CELL;
    centerX = Math.max(BOARD_X + 64, Math.min(BOARD_X + BOARD_SIZE - 64, centerX));
    centerY = Math.max(BOARD_Y + 46, Math.min(BOARD_Y + BOARD_SIZE - 46, centerY));

    if (linesCleared > 0) {
      streak += 1;
      var toClearMap = {};
      var unionCells = [];
      for (i = 0; i < fullRows.length; i++) {
        r = fullRows[i];
        shockwaves.push({
          type: 'row',
          index: r,
          startTime: performance.now(),
          duration: 360
        });
        for (c = 0; c < GRID; c++) {
          var rk = r + ',' + c;
          var rDelay = c * 22;
          if (!toClearMap[rk]) {
            var entryR = [r, c, grid[r][c], rDelay];
            toClearMap[rk] = entryR;
            unionCells.push(entryR);
          } else if (rDelay < toClearMap[rk][3]) {
            toClearMap[rk][3] = rDelay;
          }
        }
      }
      for (i = 0; i < fullCols.length; i++) {
        c = fullCols[i];
        shockwaves.push({
          type: 'col',
          index: c,
          startTime: performance.now(),
          duration: 360
        });
        for (r = 0; r < GRID; r++) {
          var ck = r + ',' + c;
          var cDelay = r * 22;
          if (!toClearMap[ck]) {
            var entryC = [r, c, grid[r][c], cDelay];
            toClearMap[ck] = entryC;
            unionCells.push(entryC);
          } else if (cDelay < toClearMap[ck][3]) {
            toClearMap[ck][3] = cDelay;
          }
        }
      }

      // Mutate grid atomically and spawn soft matte particles
      for (i = 0; i < unionCells.length; i++) {
        var uc = unionCells[i];
        grid[uc[0]][uc[1]] = 0;
        pieceGroup[uc[0]][uc[1]] = 0;
        spawnCellParticles(uc[0], uc[1], uc[2], 6);
      }

      clearFlashes.push({
        cells: unionCells,
        startTime: performance.now(),
        duration: 380
      });

      // Scoring
      var multiMult = 1;
      if (linesCleared === 2) multiMult = 1.5;
      else if (linesCleared === 3) multiMult = 2.2;
      else if (linesCleared === 4) multiMult = 3.0;
      else if (linesCleared >= 5) multiMult = 4.0;

      var streakMult = 1 + (streak - 1) * 0.5;
      var linePts = Math.round(linesCleared * 100 * multiMult * streakMult);
      var allClear = countOccupied() === 0;
      if (allClear) linePts += 500;

      score += linePts;
      shakeAmp = Math.min(7.5, 2.5 + linesCleared * 1.3 + streak * 0.4);
      shakeTime = 1;
      if (linesCleared >= 2) {
        try {
          if (navigator.vibrate) navigator.vibrate(25);
        } catch (e) {}
      }

      playClearSound(linesCleared, streak, allClear);

      addFloatText(centerX, centerY, '+' + (placePts + linePts), '#1E293B', 1.15);
      if (allClear) {
        addFloatText(BOARD_X + BOARD_SIZE * 0.5, BOARD_Y + BOARD_SIZE * 0.46, T.allClear, '#B45309', 1.28);
      } else if (linesCleared >= 4) {
        addFloatText(BOARD_X + BOARD_SIZE * 0.5, Math.max(BOARD_Y + 42, centerY - 30), T.megaClear, '#B45309', 1.2);
      } else if (linesCleared === 3) {
        addFloatText(centerX, Math.max(BOARD_Y + 42, centerY - 28), T.tripleClear, '#3E885B', 1.15);
      } else if (linesCleared === 2) {
        addFloatText(centerX, Math.max(BOARD_Y + 42, centerY - 28), T.doubleClear, '#3B68AC', 1.1);
      }
      if (streak >= 2) {
        addFloatText(BOARD_X + BOARD_SIZE * 0.5, Math.min(BOARD_Y + BOARD_SIZE - 28, centerY + 26), T.combo + ' ×' + (streak + 1) + '!', '#B84B45', 1.05);
      }
    } else {
      streak = 0;
      addFloatText(centerX, centerY, '+' + placePts, '#334155', 0.92);
    }

    if (trayIsEmpty()) {
      generateBatch();
    }

    updateHUD();

    // Check Game Over after refill
    if (!hasAnyLegalMove()) {
      triggerGameOver();
    } else {
      saveState();
    }
    return true;
  }

  function triggerGameOver() {
    if (gameOverPending) return;
    gameOverPending = true;
    clearSavedState(); // Zero-Persistence-Leak: wipe immediately
    drag = null;
    selectedSlot = -1;
    if (boardWrap) boardWrap.classList.remove('dragging');
    playGameOverSound();
    addFloatText(BOARD_X + BOARD_SIZE * 0.5, BOARD_Y + BOARD_SIZE * 0.5, T.noMoves, '#B84B45', 1.25);

    if (gameOverTimer) clearTimeout(gameOverTimer);
    gameOverTimer = setTimeout(function () {
      var isRec = score > 0 && score >= bestScore;
      if (elOvTitle) elOvTitle.textContent = T.gameOverTitle;
      if (elOvDesc) elOvDesc.textContent = isRec ? T.newRecord : T.gameOverDesc;
      if (elOvScore) elOvScore.textContent = String(score);
      if (elOvBest) elOvBest.textContent = String(bestScore);
      if (elOverlay) {
        elOverlay.hidden = false;
        if (window.DRChallenge) {
          window.DRChallenge.mount(elOverlay, {
            gameId: 'block-blast',
            rawScore: score,
            displayScore: String(score),
            unit: 'pts',
            direction: 'higher',
            rank: isRec ? T.newRecord : '',
            stats: [{ label: 'Best', value: String(bestScore) }]
          });
        }
      }
    }, 1200);
  }

  function restartGame(silent) {
    if (gameOverTimer) {
      clearTimeout(gameOverTimer);
      gameOverTimer = null;
    }
    gameOverPending = false;
    grid = createEmptyGrid();
    pieceGroup = createEmptyGrid();
    groupSeq = 1;
    score = 0;
    streak = 0;
    selectedSlot = -1;
    hoverGridPos = null;
    drag = null;
    returnAnim = null;
    particles = [];
    shockwaves = [];
    floatTexts = [];
    clearFlashes = [];
    placeAnims = {};
    shakeAmp = 0;
    shakeTime = 0;
    if (boardWrap) boardWrap.classList.remove('dragging');
    if (elOverlay) {
      elOverlay.hidden = true;
      if (window.DRChallenge) window.DRChallenge.clear(elOverlay);
    }
    generateBatch();
    updateHUD();
    saveState();
    if (!silent) showToast(T.restarted);
  }

  // Coordinate mapping helper
  function clientToLogical(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 0, y: 0 };
    return {
      x: (clientX - rect.left) * (W / rect.width),
      y: (clientY - rect.top) * (H / rect.height)
    };
  }

  function getDraggedPieceTopLeft(dragObj) {
    var piece = tray[dragObj.slotIdx];
    var shape = SHAPES[piece.shapeId];
    var pw = shape.cols * CELL;
    var ph = shape.rows * CELL;
    return {
      x: dragObj.curX - pw * 0.5,
      y: dragObj.curY + dragObj.offsetY - ph * 0.5
    };
  }

  // Pointer Events (pointerdown on canvas, pointermove/up/cancel on window!)
  function onPointerDown(e) {
    if (gameOverPending) return;
    if (e.button !== undefined && e.button !== 0) return;

    ensureAudio();
    var pt = clientToLogical(e.clientX, e.clientY);
    var slotHit = hitTestTray(pt.x, pt.y);

    if (slotHit !== -1) {
      e.preventDefault();
      var isTouch = e.pointerType === 'touch';
      drag = {
        slotIdx: slotHit,
        pointerId: e.pointerId,
        pointerType: e.pointerType || 'mouse',
        startX: pt.x,
        startY: pt.y,
        curX: pt.x,
        curY: pt.y,
        moved: false,
        offsetY: isTouch ? -82 : -14,
        snapAnchor: null
      };
      returnAnim = null;
      if (boardWrap) boardWrap.classList.add('dragging');
      return;
    }

    // Tap-to-Place fallback: if a tray piece was tap-selected and user taps the 8x8 grid
    if (selectedSlot !== -1 && tray[selectedSlot]) {
      if (pt.x >= BOARD_X && pt.x <= BOARD_X + BOARD_SIZE && pt.y >= BOARD_Y && pt.y <= BOARD_Y + BOARD_SIZE) {
        var selPiece = tray[selectedSlot];
        var selShape = SHAPES[selPiece.shapeId];
        var tlX = pt.x - (selShape.cols * CELL) * 0.5;
        var tlY = pt.y - (selShape.rows * CELL) * 0.5;
        var snap = computeSnapAnchor(selPiece, tlX, tlY);
        if (snap) {
          commitPlacement(selectedSlot, snap.row, snap.col);
        } else {
          playInvalidSound();
          selectedSlot = -1;
        }
      } else {
        selectedSlot = -1;
      }
    }
  }

  function onPointerMove(e) {
    var pt = clientToLogical(e.clientX, e.clientY);

    if (drag && e.pointerId === drag.pointerId) {
      drag.curX = pt.x;
      drag.curY = pt.y;
      var dx = pt.x - drag.startX;
      var dy = pt.y - drag.startY;
      if (dx * dx + dy * dy > 36) {
        drag.moved = true;
      }
      var piece = tray[drag.slotIdx];
      if (piece) {
        var tl = getDraggedPieceTopLeft(drag);
        drag.snapAnchor = computeSnapAnchor(piece, tl.x, tl.y);
      } else {
        drag.snapAnchor = null;
      }
      return;
    }

    // Hover feedback when tap-to-place mode is active on desktop
    if (!drag && selectedSlot !== -1 && tray[selectedSlot]) {
      if (pt.x >= BOARD_X && pt.x <= BOARD_X + BOARD_SIZE && pt.y >= BOARD_Y && pt.y <= BOARD_Y + BOARD_SIZE) {
        var sp = tray[selectedSlot];
        var sh = SHAPES[sp.shapeId];
        hoverGridPos = computeSnapAnchor(sp, pt.x - sh.cols * CELL * 0.5, pt.y - sh.rows * CELL * 0.5);
      } else {
        hoverGridPos = null;
      }
    }
  }

  function onPointerUpOrCancel(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    var activeDrag = drag;
    drag = null;
    if (boardWrap) boardWrap.classList.remove('dragging');

    var piece = tray[activeDrag.slotIdx];
    if (!piece) return;

    // Short tap on tray piece -> toggle tap selection
    if (!activeDrag.moved) {
      if (selectedSlot === activeDrag.slotIdx) {
        selectedSlot = -1;
      } else {
        selectedSlot = activeDrag.slotIdx;
        showToast(T.hintTap);
      }
      return;
    }

    var tl = getDraggedPieceTopLeft(activeDrag);
    var snap = computeSnapAnchor(piece, tl.x, tl.y);
    if (snap && commitPlacement(activeDrag.slotIdx, snap.row, snap.col)) {
      return;
    }

    // Invalid drop -> smooth spring return back to tray slot
    playInvalidSound();
    var slotC = getSlotCenter(activeDrag.slotIdx);
    var sh = SHAPES[piece.shapeId];
    returnAnim = {
      slotIdx: activeDrag.slotIdx,
      piece: piece,
      fromX: activeDrag.curX,
      fromY: activeDrag.curY + activeDrag.offsetY,
      fromCell: CELL * 0.96,
      toX: slotC.x,
      toY: slotC.y,
      toCell: getTrayCellSize(sh),
      startTime: performance.now(),
      duration: 185
    };
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUpOrCancel);
  window.addEventListener('pointercancel', onPointerUpOrCancel);

  // Offscreen HiDPI Block Sprite Builder
  function roundRectPath(c2d, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    c2d.beginPath();
    c2d.moveTo(x + rad, y);
    c2d.lineTo(x + w - rad, y);
    c2d.quadraticCurveTo(x + w, y, x + w, y + rad);
    c2d.lineTo(x + w, y + h - rad);
    c2d.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c2d.lineTo(x + rad, y + h);
    c2d.quadraticCurveTo(x, y + h, x, y + h - rad);
    c2d.lineTo(x, y + rad);
    c2d.quadraticCurveTo(x, y, x + rad, y);
    c2d.closePath();
  }

  function roundRect4(c2d, x, y, w, h, rTL, rTR, rBR, rBL) {
    var maxR = Math.min(w * 0.5, h * 0.5);
    var tl = Math.min(rTL, maxR);
    var tr = Math.min(rTR, maxR);
    var br = Math.min(rBR, maxR);
    var bl = Math.min(rBL, maxR);
    c2d.beginPath();
    c2d.moveTo(x + tl, y);
    c2d.lineTo(x + w - tr, y);
    if (tr > 0) c2d.quadraticCurveTo(x + w, y, x + w, y + tr);
    else c2d.lineTo(x + w, y);
    c2d.lineTo(x + w, y + h - br);
    if (br > 0) c2d.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    else c2d.lineTo(x + w, y + h);
    c2d.lineTo(x + bl, y + h);
    if (bl > 0) c2d.quadraticCurveTo(x, y + h, x, y + h - bl);
    else c2d.lineTo(x, y + h);
    c2d.lineTo(x, y + tl);
    if (tl > 0) c2d.quadraticCurveTo(x, y, x + tl, y);
    else c2d.lineTo(x, y);
    c2d.closePath();
  }

  function drawLegoStud(c2d, style, cx, cy, cellSize) {
    var s = cellSize / CELL;
    var sr = cellSize * 0.215;

    // 1. Soft cast shadow below stud
    c2d.fillStyle = 'rgba(15, 23, 42, 0.17)';
    c2d.beginPath();
    c2d.arc(cx, cy + 2.1 * s, sr + 0.5 * s, 0, Math.PI * 2);
    c2d.fill();

    // 2. Extruded cylinder side wall
    c2d.fillStyle = style.dark;
    c2d.fillRect(cx - sr, cy - 0.5 * s, sr * 2, 1.8 * s);
    c2d.beginPath();
    c2d.arc(cx, cy + 1.3 * s, sr, 0, Math.PI * 2);
    c2d.fill();

    // 3. Flat matte stud top disc
    var sg = c2d.createLinearGradient(0, cy - 0.6 * s - sr, 0, cy - 0.6 * s + sr);
    sg.addColorStop(0, style.light);
    sg.addColorStop(1, style.base);
    c2d.fillStyle = sg;
    c2d.beginPath();
    c2d.arc(cx, cy - 0.6 * s, sr, 0, Math.PI * 2);
    c2d.fill();

    // 4. Delicate outer hairline + inner highlight rim
    c2d.strokeStyle = 'rgba(0, 0, 0, 0.08)';
    c2d.lineWidth = Math.max(0.5, 0.7 * s);
    c2d.stroke();

    c2d.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    c2d.lineWidth = Math.max(0.6, 1.0 * s);
    c2d.beginPath();
    c2d.arc(cx, cy - 0.6 * s, Math.max(0.5, sr - 0.8 * s), 0, Math.PI * 2);
    c2d.stroke();
  }

  function drawMouldedCells(cellList, colorId, minY, maxY, alpha) {
    if (!cellList || cellList.length === 0) return;
    var st = BLOCK_STYLES[colorId];
    if (!st) return;

    var size = cellList[0].size;
    var s = size / CELL;
    var pad = 1.9 * s;
    var rad = 7.5 * s;
    var lipH = 3.2 * s;
    var isGhost = (alpha !== undefined && alpha < 1);
    var ov = isGhost ? 0 : 0.45 * s;

    var boxes = [];
    var i, item, x0, x1, y0, y1, rTL, rTR, rBR, rBL;
    for (i = 0; i < cellList.length; i++) {
      item = cellList[i];
      x0 = item.x + (item.nL ? -ov : pad);
      x1 = item.x + item.size + (item.nR ? ov : -pad);
      y0 = item.y + (item.nT ? -ov : pad);
      y1 = item.y + item.size + (item.nB ? ov : -pad);
      rTL = (!item.nT && !item.nL) ? rad : 0;
      rTR = (!item.nT && !item.nR) ? rad : 0;
      rBR = (!item.nB && !item.nR) ? rad : 0;
      rBL = (!item.nB && !item.nL) ? rad : 0;
      boxes.push({
        item: item,
        x0: x0, x1: x1, y0: y0, y1: y1,
        w: x1 - x0, h: y1 - y0,
        fy1: item.nB ? y1 : (y1 - lipH),
        rTL: rTL, rTR: rTR, rBR: rBR, rBL: rBL
      });
    }

    ctx.save();
    if (isGhost) ctx.globalAlpha = alpha;

    // Pass 1: Soft drop shadow (skip for flat ghost preview)
    if (!isGhost) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.13)';
      for (i = 0; i < boxes.length; i++) {
        var b1 = boxes[i];
        roundRect4(ctx, b1.x0, b1.y0 + 1.8 * s, b1.w, b1.h, b1.rTL, b1.rTR, b1.rBR, b1.rBL);
        ctx.fill();
      }
    }

    // Pass 2: 3D matte bottom wall (only visible on true underside/overhang edges)
    ctx.fillStyle = st.dark;
    for (i = 0; i < boxes.length; i++) {
      var b2 = boxes[i];
      roundRect4(ctx, b2.x0, b2.y0, b2.w, b2.h, b2.rTL, b2.rTR, b2.rBR, b2.rBL);
      ctx.fill();
    }

    // Pass 3: Unified piece-wide matte top face gradient
    var topG = ctx.createLinearGradient(0, minY, 0, Math.max(minY + 1, maxY));
    topG.addColorStop(0, st.light);
    topG.addColorStop(0.55, st.base);
    topG.addColorStop(1, st.mid);
    ctx.fillStyle = topG;
    for (i = 0; i < boxes.length; i++) {
      var b3 = boxes[i];
      roundRect4(ctx, b3.x0, b3.y0, b3.w, b3.fy1 - b3.y0, b3.rTL, b3.rTR, b3.rBR, b3.rBL);
      ctx.fill();
    }

    // Pass 4: Exterior edge highlights (top/left catch-light, right soft shade)
    ctx.lineWidth = Math.max(0.8, 1.1 * s);
    for (i = 0; i < boxes.length; i++) {
      var b4 = boxes[i];
      if (!b4.item.nT) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.beginPath();
        ctx.moveTo(b4.x0 + b4.rTL * 0.7, b4.y0 + 0.6 * s);
        ctx.lineTo(b4.x1 - b4.rTR * 0.7, b4.y0 + 0.6 * s);
        ctx.stroke();
      }
      if (!b4.item.nL) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.beginPath();
        ctx.moveTo(b4.x0 + 0.6 * s, b4.y0 + b4.rTL * 0.7);
        ctx.lineTo(b4.x0 + 0.6 * s, b4.fy1 - b4.rBL * 0.7);
        ctx.stroke();
      }
      if (!b4.item.nR) {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.09)';
        ctx.beginPath();
        ctx.moveTo(b4.x1 - 0.6 * s, b4.y0 + b4.rTR * 0.7);
        ctx.lineTo(b4.x1 - 0.6 * s, b4.fy1 - b4.rBR * 0.7);
        ctx.stroke();
      }
    }

    // Pass 5: 3D cylindrical matte Lego stud on every unit cell
    for (i = 0; i < boxes.length; i++) {
      var it = boxes[i].item;
      drawLegoStud(ctx, st, it.x + it.size * 0.5, it.y + it.size * 0.5 - lipH * 0.28, it.size);
    }

    ctx.restore();
  }

  // Single 1x1 moulded Lego unit sprite cache (used for fast wave-clear shrinking cells)
  function buildBlockSprite(style, dpr) {
    var size = CELL;
    var off = document.createElement('canvas');
    off.width = Math.round(size * dpr);
    off.height = Math.round(size * dpr);
    var g = off.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var pad = 1.9;
    var bw = size - pad * 2;
    var bh = size - pad * 2;
    var rx = pad;
    var ry = pad;
    var rad = 7.5;
    var lipH = 3.2;
    var fh = bh - lipH;

    g.fillStyle = 'rgba(15, 23, 42, 0.13)';
    roundRectPath(g, rx, ry + 1.8, bw, bh, rad);
    g.fill();

    g.fillStyle = style.dark;
    roundRectPath(g, rx, ry, bw, bh, rad);
    g.fill();

    var topG = g.createLinearGradient(0, ry, 0, ry + fh);
    topG.addColorStop(0, style.light);
    topG.addColorStop(0.55, style.base);
    topG.addColorStop(1, style.mid);
    g.fillStyle = topG;
    roundRectPath(g, rx, ry, bw, fh, rad);
    g.fill();

    g.strokeStyle = 'rgba(255, 255, 255, 0.30)';
    g.lineWidth = 1;
    roundRectPath(g, rx + 0.6, ry + 0.6, bw - 1.2, fh - 1.2, rad - 0.5);
    g.stroke();

    drawLegoStud(g, style, size * 0.5, size * 0.5 - lipH * 0.28, size);
    return off;
  }

  function ensureSprites(dpr) {
    if (spriteDpr === dpr && sprites.length === 7) return;
    spriteDpr = dpr;
    sprites = [null];
    for (var i = 1; i <= 6; i++) {
      sprites.push(buildBlockSprite(BLOCK_STYLES[i], dpr));
    }
  }

  function syncCanvasSize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var targetW = Math.round(W * dpr);
    var targetH = Math.round(H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ensureSprites(dpr);
    return dpr;
  }

  function drawBlockAt(colorId, x, y, cellSize, alpha) {
    var sprite = sprites[colorId];
    if (!sprite) return;
    if (alpha !== undefined && alpha < 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite, x, y, cellSize, cellSize);
      ctx.restore();
    } else {
      ctx.drawImage(sprite, x, y, cellSize, cellSize);
    }
  }

  function drawPieceCentered(piece, centerX, centerY, cellSize, alpha) {
    var shape = SHAPES[piece.shapeId];
    var totalW = shape.cols * cellSize;
    var totalH = shape.rows * cellSize;
    var startX = centerX - totalW * 0.5;
    var startY = centerY - totalH * 0.5;
    var cells = shape.cells;
    var cellMap = {};
    var i;
    for (i = 0; i < cells.length; i++) {
      cellMap[cells[i][0] + ',' + cells[i][1]] = true;
    }
    var list = [];
    for (i = 0; i < cells.length; i++) {
      var pr = cells[i][0];
      var pc = cells[i][1];
      list.push({
        x: startX + pc * cellSize,
        y: startY + pr * cellSize,
        size: cellSize,
        nT: !!cellMap[(pr - 1) + ',' + pc],
        nR: !!cellMap[pr + ',' + (pc + 1)],
        nB: !!cellMap[(pr + 1) + ',' + pc],
        nL: !!cellMap[pr + ',' + (pc - 1)]
      });
    }
    drawMouldedCells(list, piece.color, startY, startY + totalH, alpha);
  }

  // Main 60 FPS Render Loop
  function render(now) {
    var dpr = syncCanvasSize();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Subtle screen shake decay
    var sx = 0, sy = 0;
    if (shakeTime > 0.01) {
      sx = (Math.random() - 0.5) * 2 * shakeAmp * shakeTime;
      sy = (Math.random() - 0.5) * 2 * shakeAmp * shakeTime;
      shakeTime *= 0.84;
      if (shakeTime < 0.02) shakeTime = 0;
    }

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(sx, sy);

    // 1. Soft Porcelain-Slate Light Canvas Backdrop
    var bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#F1F4F9');
    bgGrad.addColorStop(1, '#E8EDF4');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Recessed 8x8 Light Board Well
    ctx.save();
    roundRectPath(ctx, BOARD_X - 4, BOARD_Y - 4, BOARD_SIZE + 8, BOARD_SIZE + 8, 12);
    ctx.fillStyle = '#E3E8F1';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#CFD7E3';
    ctx.stroke();
    ctx.restore();

    var r, c;
    for (r = 0; r < GRID; r++) {
      for (c = 0; c < GRID; c++) {
        var cx = BOARD_X + c * CELL;
        var cy = BOARD_Y + r * CELL;
        ctx.fillStyle = '#D7DFEA';
        roundRectPath(ctx, cx + 1.6, cy + 1.6, CELL - 3.2, CELL - 3.2, 6);
        ctx.fill();

        // Subtle recessed border + delicate bottom light
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + 6, cy + CELL - 2);
        ctx.lineTo(cx + CELL - 6, cy + CELL - 2);
        ctx.stroke();
      }
    }

    // 3. Determine active Ghost Preview (either dragged piece or tap-selected hovered piece)
    var activePiece = null;
    var activeSnap = null;
    if (drag && tray[drag.slotIdx] && drag.moved && drag.snapAnchor) {
      activePiece = tray[drag.slotIdx];
      activeSnap = drag.snapAnchor;
    } else if (!drag && selectedSlot !== -1 && tray[selectedSlot] && hoverGridPos) {
      activePiece = tray[selectedSlot];
      activeSnap = hoverGridPos;
    }

    var previewClear = null;
    var clearRowSet = {};
    var clearColSet = {};
    if (activePiece && activeSnap) {
      previewClear = previewLinesCleared(activePiece, activeSnap.row, activeSnap.col);
      for (var ri = 0; ri < previewClear.rows.length; ri++) clearRowSet[previewClear.rows[ri]] = true;
      for (var ci = 0; ci < previewClear.cols.length; ci++) clearColSet[previewClear.cols[ci]] = true;
    }

    // 4. Placed Board Blocks (true single-mould connected Lego polyominoes)
    var pulseGlobal = 0.5 + 0.5 * Math.sin(now * 0.012);
    var boardGroups = {};
    var groupOrder = [];
    for (r = 0; r < GRID; r++) {
      for (c = 0; c < GRID; c++) {
        var val = grid[r][c];
        if (val > 0) {
          var bgid = pieceGroup[r][c];
          var gKey = bgid > 0 ? ('g' + bgid) : ('s' + r + '_' + c);
          if (!boardGroups[gKey]) {
            boardGroups[gKey] = {
              gid: bgid,
              color: val,
              coords: [],
              minY: BOARD_Y + r * CELL,
              maxY: BOARD_Y + (r + 1) * CELL,
              minX: BOARD_X + c * CELL,
              maxX: BOARD_X + (c + 1) * CELL,
              popStart: 0
            };
            groupOrder.push(gKey);
          }
          var grp = boardGroups[gKey];
          grp.coords.push([r, c]);
          var gx0 = BOARD_X + c * CELL;
          var gy0 = BOARD_Y + r * CELL;
          if (gx0 < grp.minX) grp.minX = gx0;
          if (gx0 + CELL > grp.maxX) grp.maxX = gx0 + CELL;
          if (gy0 < grp.minY) grp.minY = gy0;
          if (gy0 + CELL > grp.maxY) grp.maxY = gy0 + CELL;
          var paKey = r + ',' + c;
          if (placeAnims[paKey] !== undefined) {
            var paP = (now - placeAnims[paKey]) / 160;
            if (paP >= 1) delete placeAnims[paKey];
            else if (placeAnims[paKey] > grp.popStart) grp.popStart = placeAnims[paKey];
          }
        }
      }
    }

    for (var gi = 0; gi < groupOrder.length; gi++) {
      var bg = boardGroups[groupOrder[gi]];
      var gList = [];
      for (var ci3 = 0; ci3 < bg.coords.length; ci3++) {
        var br = bg.coords[ci3][0];
        var bc = bg.coords[ci3][1];
        var matchG = function (nr, nc) {
          if (bg.gid <= 0) return false;
          if (nr < 0 || nr >= GRID || nc < 0 || nc >= GRID) return false;
          return grid[nr][nc] === bg.color && pieceGroup[nr][nc] === bg.gid;
        };
        gList.push({
          x: BOARD_X + bc * CELL,
          y: BOARD_Y + br * CELL,
          size: CELL,
          nT: matchG(br - 1, bc),
          nR: matchG(br, bc + 1),
          nB: matchG(br + 1, bc),
          nL: matchG(br, bc - 1)
        });
      }
      if (bg.popStart > 0) {
        var gpp = Math.min(1, (now - bg.popStart) / 160);
        var gScale = 1 + 0.08 * Math.sin(gpp * Math.PI);
        var gcx = (bg.minX + bg.maxX) * 0.5;
        var gcy = (bg.minY + bg.maxY) * 0.5;
        ctx.save();
        ctx.translate(gcx, gcy);
        ctx.scale(gScale, gScale);
        ctx.translate(-gcx, -gcy);
        drawMouldedCells(gList, bg.color, bg.minY, bg.maxY, 1);
        ctx.restore();
      } else {
        drawMouldedCells(gList, bg.color, bg.minY, bg.maxY, 1);
      }
    }

    // Subtle pre-clear lift over cells about to clear
    for (r = 0; r < GRID; r++) {
      for (c = 0; c < GRID; c++) {
        if (grid[r][c] > 0 && (clearRowSet[r] || clearColSet[c])) {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.10 + pulseGlobal * 0.10) + ')';
          roundRectPath(ctx, BOARD_X + c * CELL + 2, BOARD_Y + r * CELL + 2, CELL - 4, CELL - 4, 6.2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 5. Ghost Placement Footprint (single connected moulded preview) + Calm Pre-Clear Highlight
    if (activePiece && activeSnap) {
      var shapeCells = SHAPES[activePiece.shapeId].cells;
      var ghostStyle = BLOCK_STYLES[activePiece.color] || BLOCK_STYLES[2];
      var ghostCellsMap = {};
      var k;
      for (k = 0; k < shapeCells.length; k++) {
        ghostCellsMap[(activeSnap.row + shapeCells[k][0]) + ',' + (activeSnap.col + shapeCells[k][1])] = true;
      }
      var ghostList = [];
      var gMinY = Infinity;
      var gMaxY = -Infinity;
      for (k = 0; k < shapeCells.length; k++) {
        var gr = activeSnap.row + shapeCells[k][0];
        var gc = activeSnap.col + shapeCells[k][1];
        var gxy = BOARD_Y + gr * CELL;
        if (gxy < gMinY) gMinY = gxy;
        if (gxy + CELL > gMaxY) gMaxY = gxy + CELL;
        ghostList.push({
          x: BOARD_X + gc * CELL,
          y: gxy,
          size: CELL,
          nT: !!ghostCellsMap[(gr - 1) + ',' + gc],
          nR: !!ghostCellsMap[gr + ',' + (gc + 1)],
          nB: !!ghostCellsMap[(gr + 1) + ',' + gc],
          nL: !!ghostCellsMap[gr + ',' + (gc - 1)]
        });
      }
      drawMouldedCells(ghostList, activePiece.color, gMinY, gMaxY, 0.44);

      for (k = 0; k < shapeCells.length; k++) {
        var gcr = activeSnap.row + shapeCells[k][0];
        var gcc = activeSnap.col + shapeCells[k][1];
        ctx.save();
        ctx.strokeStyle = ghostStyle.dark;
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = 0.34;
        roundRectPath(ctx, BOARD_X + gcc * CELL + 2.5, BOARD_Y + gcr * CELL + 2.5, CELL - 5, CELL - 5, 7);
        ctx.stroke();
        ctx.restore();
      }

      // Highlight EVERY full row and column BEFORE drop!
      if (previewClear.rows.length > 0 || previewClear.cols.length > 0) {
        var pulse = pulseGlobal;
        ctx.save();
        for (r = 0; r < GRID; r++) {
          if (clearRowSet[r]) {
            ctx.fillStyle = 'rgba(91, 143, 217, ' + (0.07 + pulse * 0.05) + ')';
            roundRectPath(ctx, BOARD_X + 1, BOARD_Y + r * CELL + 1, BOARD_SIZE - 2, CELL - 2, 7);
            ctx.fill();
            ctx.save();
            ctx.globalAlpha = 0.55 + pulse * 0.25;
            ctx.strokeStyle = ghostStyle.base;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }
        }
        for (c = 0; c < GRID; c++) {
          if (clearColSet[c]) {
            ctx.fillStyle = 'rgba(91, 143, 217, ' + (0.07 + pulse * 0.05) + ')';
            roundRectPath(ctx, BOARD_X + c * CELL + 1, BOARD_Y + 1, CELL - 2, BOARD_SIZE - 2, 7);
            ctx.fill();
            ctx.save();
            ctx.globalAlpha = 0.55 + pulse * 0.25;
            ctx.strokeStyle = ghostStyle.base;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }
        }
        ctx.restore();
      }
    }

    // 6. Calm Wave Clear Choreography & Subtle Shockwave Beams
    for (var fi = clearFlashes.length - 1; fi >= 0; fi--) {
      var fl = clearFlashes[fi];
      var totalLife = fl.duration + 8 * 22;
      if (now - fl.startTime >= totalLife) {
        clearFlashes.splice(fi, 1);
      } else {
        for (var ci2 = 0; ci2 < fl.cells.length; ci2++) {
          var fc = fl.cells[ci2];
          var fcDelay = fc[3] || 0;
          var ft0 = (now - fl.startTime - fcDelay) / 300;
          var fx = BOARD_X + fc[1] * CELL;
          var fy = BOARD_Y + fc[0] * CELL;
          if (ft0 < 0) {
            drawBlockAt(fc[2], fx, fy, CELL, 1);
          } else if (ft0 < 1) {
            var popShrink = (1 + 0.10 * Math.sin(ft0 * Math.PI)) * (1 - ft0);
            var drawSz = CELL * Math.max(0.05, popShrink);
            var ox = fx + (CELL - drawSz) * 0.5;
            var oy = fy + (CELL - drawSz) * 0.5;
            drawBlockAt(fc[2], ox, oy, drawSz, Math.max(0, 1 - ft0 * 0.85));
            ctx.save();
            ctx.fillStyle = 'rgba(255, 255, 255, ' + ((1 - ft0) * 0.28) + ')';
            roundRectPath(ctx, ox + 1, oy + 1, Math.max(2, drawSz - 2), Math.max(2, drawSz - 2), 6);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }

    for (var si = shockwaves.length - 1; si >= 0; si--) {
      var sw = shockwaves[si];
      var sp2 = (now - sw.startTime) / sw.duration;
      if (sp2 >= 1) {
        shockwaves.splice(si, 1);
      } else {
        ctx.save();
        var swAlpha = (1 - sp2) * 0.32;
        ctx.strokeStyle = 'rgba(100, 116, 139, ' + swAlpha + ')';
        ctx.lineWidth = 2 * (1 - sp2 * 0.5);
        if (sw.type === 'row') {
          var sy0 = BOARD_Y + sw.index * CELL;
          roundRectPath(ctx, BOARD_X - sp2 * 10, sy0 - sp2 * 4, BOARD_SIZE + sp2 * 20, CELL + sp2 * 8, 8);
          ctx.stroke();
        } else {
          var sx0 = BOARD_X + sw.index * CELL;
          roundRectPath(ctx, sx0 - sp2 * 4, BOARD_Y - sp2 * 10, CELL + sp2 * 8, BOARD_SIZE + sp2 * 20, 8);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 7. Bottom 3-Slot Recessed Light Piece Tray
    ctx.save();
    roundRectPath(ctx, TRAY_X - 4, TRAY_Y - 4, TRAY_W + 8, TRAY_H + 8, 12);
    ctx.fillStyle = '#E4E9F2';
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = '#CFD7E3';
    ctx.stroke();

    // Soft slot dividers
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.18)';
    ctx.lineWidth = 1.1;
    for (var d = 1; d <= 2; d++) {
      var divX = TRAY_X + SLOT_W * d;
      ctx.beginPath();
      ctx.moveTo(divX, TRAY_Y + 12);
      ctx.lineTo(divX, TRAY_Y + TRAY_H - 12);
      ctx.stroke();
    }
    ctx.restore();

    // Draw Tray Pieces (excluding currently dragged or spring-returning piece)
    for (var ti = 0; ti < 3; ti++) {
      var tp = tray[ti];
      if (!tp) continue;
      if (drag && drag.slotIdx === ti && drag.moved) continue;
      if (returnAnim && returnAnim.slotIdx === ti) continue;

      var slotCenter = getSlotCenter(ti);
      var shObj = SHAPES[tp.shapeId];
      var previewCell = getTrayCellSize(shObj);

      // Spawn pop-in scale
      var scale = 1;
      if (tp.spawnAt && now < tp.spawnAt + 220) {
        var st = Math.max(0, (now - tp.spawnAt) / 220);
        scale = 0.35 + 0.65 * Math.sin(st * Math.PI * 0.5);
      }

      var placeable = canPlaceAnywhere(tp);
      var pieceAlpha = placeable ? 1 : 0.36;

      // Tap-selected slate-blue highlight
      if (selectedSlot === ti) {
        ctx.save();
        ctx.strokeStyle = '#5B8FD9';
        ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(91, 143, 217, 0.10)';
        roundRectPath(ctx, TRAY_X + ti * SLOT_W + 6, TRAY_Y + 4, SLOT_W - 12, TRAY_H - 8, 9);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      drawPieceCentered(tp, slotCenter.x, slotCenter.y, previewCell * scale, pieceAlpha);
    }

    // 8. Spring Return Animation (invalid drop)
    if (returnAnim) {
      var rp = (now - returnAnim.startTime) / returnAnim.duration;
      if (rp >= 1) {
        returnAnim = null;
      } else {
        var ease = 1 - Math.pow(1 - rp, 3);
        var rx = returnAnim.fromX + (returnAnim.toX - returnAnim.fromX) * ease;
        var ry = returnAnim.fromY + (returnAnim.toY - returnAnim.fromY) * ease;
        var rcs = returnAnim.fromCell + (returnAnim.toCell - returnAnim.fromCell) * ease;
        drawPieceCentered(returnAnim.piece, rx, ry, rcs, 0.95);
      }
    }

    // 9. Active Dragged Piece (Lifted above finger & scaled to board size)
    if (drag && drag.moved && tray[drag.slotIdx]) {
      var dp = tray[drag.slotIdx];
      var dsh = SHAPES[dp.shapeId];
      var dCenterX = drag.curX;
      var dCenterY = drag.curY + drag.offsetY;
      // Subtle lift shadow under floating piece
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
      var shCells = dsh.cells;
      var cSize = CELL * 0.96;
      var sxLeft = dCenterX - dsh.cols * cSize * 0.5;
      var syTop = dCenterY - dsh.rows * cSize * 0.5;
      for (var sci = 0; sci < shCells.length; sci++) {
        roundRectPath(
          ctx,
          sxLeft + shCells[sci][1] * cSize + 4,
          syTop + shCells[sci][0] * cSize + 8,
          cSize - 4,
          cSize - 4,
          7
        );
        ctx.fill();
      }
      ctx.restore();

      drawPieceCentered(dp, dCenterX, dCenterY, cSize, 0.98);
    }

    // 10. Soft Matte Pastel Particles (dots & rounded chips)
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var p = particles[pi];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(pi, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life * 0.88);
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.color;
        if (p.shape === 'chip') {
          ctx.rotate(p.rot);
          roundRectPath(ctx, -p.size * 0.5, -p.size * 0.4, p.size, p.size * 0.8, 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.58, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // 11. Floating Combo & Score Text (dark slate/ochre with clean white halo)
    for (var fti = floatTexts.length - 1; fti >= 0; fti--) {
      var ft = floatTexts[fti];
      ft.y += ft.vy;
      ft.vy *= 0.98;
      ft.life -= 0.017;
      if (ft.life <= 0) {
        floatTexts.splice(fti, 1);
      } else {
        var age = 1 - ft.life;
        var popFactor = 1;
        if (age < 0.075) popFactor = 0.6 + (age / 0.075) * 0.55;
        else if (age < 0.15) popFactor = 1.15 - ((age - 0.075) / 0.075) * 0.15;
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life * 1.4);
        ctx.font = '900 ' + Math.round(18 * ft.scale * popFactor) + 'px Outfit, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }

    ctx.restore();
    requestAnimationFrame(render);
  }

  // Public Controls API
  window.bbGame = {
    restart: function () {
      restartGame(false);
    },
    toggleSound: function () {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem(STORAGE_SOUND, soundEnabled ? '1' : '0');
      } catch (e) {}
      if (soundEnabled) ensureAudio();
      updateHUD();
    }
  };

  // Boot
  if (!loadState()) {
    restartGame(true);
  } else {
    updateHUD();
  }
  requestAnimationFrame(render);
})();
