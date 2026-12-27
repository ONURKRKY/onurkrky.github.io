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
      hintTap: 'Parçayı seçtin: yerleştirmek için tahtada bir kareye dokun.',
      skin1: '1 · Motifli',
      skin2: '2 · 3D Pahlı',
      skin3: '3 · Tek Kalıp'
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
      hintTap: 'Piece selected: tap any valid square on the board to place it.',
      skin1: '1 · Emblem',
      skin2: '2 · 3D Bevel',
      skin3: '3 · Moulded'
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
      hintTap: 'Pieza seleccionada: toca una casilla válida del tablero para colocarla.',
      skin1: '1 · Emblema',
      skin2: '2 · Bisel 3D',
      skin3: '3 · Bloques'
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
      hintTap: 'Teil gewählt: tippe auf ein freies Zielfeld auf dem Brett.',
      skin1: '1 · Motiv',
      skin2: '2 · 3D-Fase',
      skin3: '3 · Noppen'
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
      hintTap: 'Peça selecionada: toque em um quadrado válido no tabuleiro.',
      skin1: '1 · Emblema',
      skin2: '2 · Bisel 3D',
      skin3: '3 · Encaixe'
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
      hintTap: 'تم اختيار القطعة: المس أي خانة صالحة على اللوحة لوضعها.',
      skin1: '١ · نقش',
      skin2: '٢ · مجسم',
      skin3: '٣ · مترابط'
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
      hintTap: 'Pièce sélectionnée : touchez une case libre du plateau pour la poser.',
      skin1: '1 · Motif',
      skin2: '2 · Biseau 3D',
      skin3: '3 · Briques'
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
      hintTap: 'ピース選択中：盤面の置きたいマスをタップしてください。',
      skin1: '1 · 模様',
      skin2: '2 · 3D立体',
      skin3: '3 · ブロック'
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
      hintTap: 'Фигура выбрана: нажмите на свободную клетку поля, чтобы поставить её.',
      skin1: '1 · Узор',
      skin2: '2 · 3D грань',
      skin3: '3 · Детали'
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
  var STORAGE_SKIN = 'darkrock_bb_skin';
  var blockSkin = 'emblem';
  try {
    var savedSkin = localStorage.getItem(STORAGE_SKIN);
    if (savedSkin === 'emblem' || savedSkin === 'bevel' || savedSkin === 'lego') {
      blockSkin = savedSkin;
    }
  } catch (e) {}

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
  var spriteSkin = '';
  var sprites = [];
  var studSprites = [];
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
      pieceGroup = createEmptyGrid();
      groupSeq = 1;
      for (var gr = 0; gr < GRID; gr++) {
        for (var gc = 0; gc < GRID; gc++) {
          if (grid[gr][gc] > 0 && pieceGroup[gr][gc] === 0) {
            var gidFill = ++groupSeq;
            var colVal = grid[gr][gc];
            var stack = [[gr, gc]];
            pieceGroup[gr][gc] = gidFill;
            while (stack.length > 0) {
              var cur = stack.pop();
              var dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
              for (var di = 0; di < 4; di++) {
                var nr = cur[0] + dirs[di][0];
                var nc = cur[1] + dirs[di][1];
                if (nr >= 0 && nr < GRID && nc >= 0 && nc < GRID && grid[nr][nc] === colVal && pieceGroup[nr][nc] === 0) {
                  pieceGroup[nr][nc] = gidFill;
                  stack.push([nr, nc]);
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

  function drawEmblemPath(g, colorId, cx, cy, r) {
    g.beginPath();
    if (colorId === 1) {
      // Coral: plump rounded heart
      g.moveTo(cx, cy + r * 0.88);
      g.bezierCurveTo(cx - r * 1.18, cy + r * 0.22, cx - r * 1.05, cy - r * 0.88, cx, cy - r * 0.34);
      g.bezierCurveTo(cx + r * 1.05, cy - r * 0.88, cx + r * 1.18, cy + r * 0.22, cx, cy + r * 0.88);
      g.closePath();
    } else if (colorId === 2) {
      // Ocean: smooth water droplet
      g.moveTo(cx, cy - r * 0.96);
      g.bezierCurveTo(cx + r * 0.85, cy - r * 0.05, cx + r * 0.82, cy + r * 0.92, cx, cy + r * 0.92);
      g.bezierCurveTo(cx - r * 0.82, cy + r * 0.92, cx - r * 0.85, cy - r * 0.05, cx, cy - r * 0.96);
      g.closePath();
    } else if (colorId === 3) {
      // Sage: soft 4-leaf clover
      var d = r * 0.44;
      var pr = r * 0.44;
      g.moveTo(cx + d + pr, cy);
      g.arc(cx + d, cy, pr, 0, Math.PI * 2);
      g.moveTo(cx - d + pr, cy);
      g.arc(cx - d, cy, pr, 0, Math.PI * 2);
      g.moveTo(cx + pr, cy - d);
      g.arc(cx, cy - d, pr, 0, Math.PI * 2);
      g.moveTo(cx + pr, cy + d);
      g.arc(cx, cy + d, pr, 0, Math.PI * 2);
    } else if (colorId === 4) {
      // Mustard: soft 5-point star
      for (var si = 0; si < 10; si++) {
        var sr = (si % 2 === 0) ? r : r * 0.46;
        var ang = -Math.PI * 0.5 + (si * Math.PI) / 5;
        var sx = cx + Math.cos(ang) * sr;
        var sy = cy + Math.sin(ang) * sr;
        if (si === 0) g.moveTo(sx, sy);
        else g.lineTo(sx, sy);
      }
      g.closePath();
    } else if (colorId === 5) {
      // Lavender: rounded hexagon gem
      for (var hi = 0; hi < 6; hi++) {
        var hang = -Math.PI * 0.5 + (hi * Math.PI) / 3;
        var hx = cx + Math.cos(hang) * r * 0.94;
        var hy = cy + Math.sin(hang) * r * 0.94;
        if (hi === 0) g.moveTo(hx, hy);
        else g.lineTo(hx, hy);
      }
      g.closePath();
    } else {
      // Peach: 6-petal blossom flower
      var fp = r * 0.50;
      var fr = r * 0.38;
      for (var fi = 0; fi < 6; fi++) {
        var fang = (fi * Math.PI) / 3;
        var fx = cx + Math.cos(fang) * fp;
        var fy = cy + Math.sin(fang) * fp;
        g.moveTo(fx + fr, fy);
        g.arc(fx, fy, fr, 0, Math.PI * 2);
      }
      g.moveTo(cx + fr * 0.9, cy);
      g.arc(cx, cy, fr * 0.9, 0, Math.PI * 2);
    }
  }

  function buildBlockSprite(style, colorId, dpr, skin) {
    var size = CELL;
    var off = document.createElement('canvas');
    off.width = Math.round(size * dpr);
    off.height = Math.round(size * dpr);
    var g = off.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (skin === 'bevel') {
      // Seçenek 2 — 4-sided 3D mitred bevel tile with raised matte plateau
      var bPad = 1.9;
      var bW = size - bPad * 2;
      var bH = size - bPad * 2;
      var bX = bPad;
      var bY = bPad;
      var bRad = 6.5;
      var bLip = 2.6;
      var bFH = bH - bLip;
      var bev = 6.4;

      g.fillStyle = 'rgba(15, 23, 42, 0.14)';
      roundRectPath(g, bX, bY + 1.8, bW, bH, bRad);
      g.fill();

      g.fillStyle = style.dark;
      roundRectPath(g, bX, bY, bW, bH, bRad);
      g.fill();

      g.save();
      roundRectPath(g, bX, bY, bW, bFH, bRad);
      g.clip();

      // Top bevel facet
      g.fillStyle = style.light;
      g.beginPath();
      g.moveTo(bX, bY);
      g.lineTo(bX + bW, bY);
      g.lineTo(bX + bW - bev, bY + bev);
      g.lineTo(bX + bev, bY + bev);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(255, 255, 255, 0.16)';
      g.fill();

      // Left bevel facet
      g.fillStyle = style.light;
      g.beginPath();
      g.moveTo(bX, bY);
      g.lineTo(bX + bev, bY + bev);
      g.lineTo(bX + bev, bY + bFH - bev);
      g.lineTo(bX, bY + bFH);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(0, 0, 0, 0.03)';
      g.fill();

      // Right bevel facet
      g.fillStyle = style.mid;
      g.beginPath();
      g.moveTo(bX + bW, bY);
      g.lineTo(bX + bW, bY + bFH);
      g.lineTo(bX + bW - bev, bY + bFH - bev);
      g.lineTo(bX + bW - bev, bY + bev);
      g.closePath();
      g.fill();

      // Bottom bevel facet
      g.fillStyle = style.dark;
      g.beginPath();
      g.moveTo(bX, bY + bFH);
      g.lineTo(bX + bev, bY + bFH - bev);
      g.lineTo(bX + bW - bev, bY + bFH - bev);
      g.lineTo(bX + bW, bY + bFH);
      g.closePath();
      g.fill();

      // Diagonal mitre seams
      g.lineWidth = 0.9;
      g.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      g.beginPath();
      g.moveTo(bX, bY); g.lineTo(bX + bev, bY + bev);
      g.moveTo(bX + bW, bY); g.lineTo(bX + bW - bev, bY + bev);
      g.stroke();

      g.strokeStyle = 'rgba(0, 0, 0, 0.11)';
      g.beginPath();
      g.moveTo(bX, bY + bFH); g.lineTo(bX + bev, bY + bFH - bev);
      g.moveTo(bX + bW, bY + bFH); g.lineTo(bX + bW - bev, bY + bFH - bev);
      g.stroke();

      // Raised matte center plateau
      var pGrad = g.createLinearGradient(0, bY + bev, 0, bY + bFH - bev);
      pGrad.addColorStop(0, style.light);
      pGrad.addColorStop(1, style.base);
      g.fillStyle = pGrad;
      roundRectPath(g, bX + bev, bY + bev, bW - bev * 2, bFH - bev * 2, 3.2);
      g.fill();
      g.strokeStyle = 'rgba(0, 0, 0, 0.10)';
      g.lineWidth = 0.9;
      g.stroke();
      g.strokeStyle = 'rgba(255, 255, 255, 0.26)';
      g.lineWidth = 1;
      roundRectPath(g, bX + bev + 0.9, bY + bev + 0.9, bW - bev * 2 - 1.8, bFH - bev * 2 - 1.8, 2.5);
      g.stroke();

      g.restore();
      return off;
    }

    if (skin === 'lego') {
      // Seçenek 3 — Moulded matte brick cell (stud & seam bridges drawn on top)
      var lPad = 1.3;
      var lW = size - lPad * 2;
      var lH = size - lPad * 2;
      var lX = lPad;
      var lY = lPad;
      var lRad = 5.5;
      var lLip = 2.8;
      var lFH = lH - lLip;

      g.fillStyle = 'rgba(15, 23, 42, 0.13)';
      roundRectPath(g, lX, lY + 1.6, lW, lH, lRad);
      g.fill();

      g.fillStyle = style.dark;
      roundRectPath(g, lX, lY, lW, lH, lRad);
      g.fill();

      var lGrad = g.createLinearGradient(0, lY, 0, lY + lFH);
      lGrad.addColorStop(0, style.light);
      lGrad.addColorStop(0.6, style.base);
      lGrad.addColorStop(1, style.mid);
      g.fillStyle = lGrad;
      roundRectPath(g, lX, lY, lW, lFH, lRad * 0.92);
      g.fill();

      g.strokeStyle = style.rim;
      g.lineWidth = 1;
      roundRectPath(g, lX + 0.6, lY + 0.6, lW - 1.2, lFH - 1.2, lRad * 0.88);
      g.stroke();

      return off;
    }

    // Seçenek 1 (Default) — Toy Blast / Royal Match Embossed Emblem Matte Cushion Cube
    var pad = 1.9;
    var bw = size - pad * 2;
    var bh = size - pad * 2;
    var rx = pad;
    var ry = pad;
    var rad = 8.5;
    var lipH = 3.2;
    var fh = bh - lipH;

    // 1. Soft cool contact shadow
    g.fillStyle = 'rgba(15, 23, 42, 0.14)';
    roundRectPath(g, rx, ry + 1.8, bw, bh, rad);
    g.fill();

    // 2. 3D matte bottom lip
    g.fillStyle = style.dark;
    roundRectPath(g, rx, ry, bw, bh, rad);
    g.fill();

    // 3. Plump outer cushion rim
    var outerGrad = g.createLinearGradient(0, ry, 0, ry + fh);
    outerGrad.addColorStop(0, style.light);
    outerGrad.addColorStop(0.55, style.base);
    outerGrad.addColorStop(1, style.mid);
    g.fillStyle = outerGrad;
    roundRectPath(g, rx, ry, bw, fh, rad * 0.95);
    g.fill();

    // 4. Delicate outer cushion rim line
    g.strokeStyle = style.rim;
    g.lineWidth = 1;
    roundRectPath(g, rx + 0.6, ry + 0.6, bw - 1.2, fh - 1.2, rad * 0.9);
    g.stroke();

    // 5. Recessed inner cushion pocket
    var inset = 5.4;
    var ix = rx + inset;
    var iy = ry + inset;
    var iw = bw - inset * 2;
    var ih = fh - inset * 2;
    var irad = 5;

    var pocketGrad = g.createLinearGradient(0, iy, 0, iy + ih);
    pocketGrad.addColorStop(0, style.mid);
    pocketGrad.addColorStop(1, style.base);
    g.fillStyle = pocketGrad;
    roundRectPath(g, ix, iy, iw, ih, irad);
    g.fill();

    // Carved inner groove shadow (top/left) & soft bottom catch-light
    g.save();
    roundRectPath(g, ix, iy, iw, ih, irad);
    g.clip();
    g.strokeStyle = 'rgba(0, 0, 0, 0.13)';
    g.lineWidth = 1.6;
    roundRectPath(g, ix + 0.5, iy + 0.8, iw, ih + 1, irad);
    g.stroke();
    g.restore();

    g.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    g.lineWidth = 0.9;
    g.beginPath();
    g.moveTo(ix + irad, iy + ih + 0.5);
    g.lineTo(ix + iw - irad, iy + ih + 0.5);
    g.stroke();

    // 6. Tone-on-tone 3D embossed motif inside the pocket
    var mcx = ix + iw * 0.5;
    var mcy = iy + ih * 0.5;
    var mr = Math.min(iw, ih) * 0.33;

    g.save();
    g.globalAlpha = 0.42;
    g.fillStyle = style.dark;
    drawEmblemPath(g, colorId, mcx, mcy + 1.1, mr);
    g.fill();
    g.restore();

    g.fillStyle = 'rgba(255, 255, 255, 0.30)';
    drawEmblemPath(g, colorId, mcx, mcy - 0.6, mr);
    g.fill();

    g.fillStyle = style.light;
    drawEmblemPath(g, colorId, mcx, mcy, mr);
    g.fill();

    return off;
  }

  function buildStudSprite(style, dpr) {
    var size = CELL;
    var off = document.createElement('canvas');
    off.width = Math.round(size * dpr);
    off.height = Math.round(size * dpr);
    var g = off.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var cx = size * 0.5;
    var cy = (size - 2.8) * 0.5;
    var sr = size * 0.20;

    // Soft cast shadow
    g.fillStyle = 'rgba(15, 23, 42, 0.18)';
    g.beginPath();
    g.arc(cx, cy + 1.9, sr + 0.5, 0, Math.PI * 2);
    g.fill();

    // Cylinder side wall
    g.fillStyle = style.dark;
    g.beginPath();
    g.arc(cx, cy + 1.1, sr, 0, Math.PI * 2);
    g.fill();

    // Flat matte stud top disc
    var sg = g.createLinearGradient(0, cy - sr, 0, cy + sr);
    sg.addColorStop(0, style.light);
    sg.addColorStop(1, style.base);
    g.fillStyle = sg;
    g.beginPath();
    g.arc(cx, cy - 0.5, sr, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = 'rgba(255, 255, 255, 0.30)';
    g.lineWidth = 1;
    g.beginPath();
    g.arc(cx, cy - 0.5, sr - 0.5, 0, Math.PI * 2);
    g.stroke();

    return off;
  }

  function ensureSprites(dpr) {
    if (spriteDpr === dpr && spriteSkin === blockSkin && sprites.length === 7) return;
    spriteDpr = dpr;
    spriteSkin = blockSkin;
    sprites = [null];
    studSprites = [null];
    for (var i = 1; i <= 6; i++) {
      sprites.push(buildBlockSprite(BLOCK_STYLES[i], i, dpr, blockSkin));
      studSprites.push(buildStudSprite(BLOCK_STYLES[i], dpr));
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

  function drawLegoBridge(colorId, x, y, cellSize, dir, alpha) {
    var st = BLOCK_STYLES[colorId];
    if (!st) return;
    var s = cellSize / CELL;
    var lPad = 1.3 * s;
    var lLip = 2.8 * s;
    var lFH = cellSize - lPad * 2 - lLip;

    ctx.save();
    if (alpha !== undefined && alpha < 1) ctx.globalAlpha = alpha;
    if (dir === 'h') {
      var bx = x + cellSize - lPad - 2.2 * s;
      var bw = lPad * 2 + 4.4 * s;
      var by = y + lPad;
      // Bottom lip bridge
      ctx.fillStyle = st.dark;
      ctx.fillRect(bx, by + lFH - 1 * s, bw, lLip + 1 * s);
      // Top face bridge
      var hg = ctx.createLinearGradient(0, by, 0, by + lFH);
      hg.addColorStop(0, st.light);
      hg.addColorStop(0.6, st.base);
      hg.addColorStop(1, st.mid);
      ctx.fillStyle = hg;
      ctx.fillRect(bx, by, bw, lFH);
      // Top rim highlight
      ctx.strokeStyle = st.rim;
      ctx.lineWidth = Math.max(0.7, s);
      ctx.beginPath();
      ctx.moveTo(bx, by + 0.6 * s);
      ctx.lineTo(bx + bw, by + 0.6 * s);
      ctx.stroke();
    } else {
      var vx = x + lPad;
      var vw = cellSize - lPad * 2;
      var vy = y + cellSize - lPad - lLip - 2.2 * s;
      var vh = lPad * 2 + lLip + 4.4 * s;
      var vg = ctx.createLinearGradient(0, vy, 0, vy + vh);
      vg.addColorStop(0, st.mid);
      vg.addColorStop(0.5, st.base);
      vg.addColorStop(1, st.light);
      ctx.fillStyle = vg;
      ctx.fillRect(vx, vy, vw, vh);
    }
    ctx.restore();
  }

  function drawStudAt(colorId, x, y, cellSize, alpha) {
    var stud = studSprites[colorId];
    if (!stud) return;
    if (alpha !== undefined && alpha < 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(stud, x, y, cellSize, cellSize);
      ctx.restore();
    } else {
      ctx.drawImage(stud, x, y, cellSize, cellSize);
    }
  }

  function drawPieceCentered(piece, centerX, centerY, cellSize, alpha) {
    var shape = SHAPES[piece.shapeId];
    var totalW = shape.cols * cellSize;
    var totalH = shape.rows * cellSize;
    var startX = centerX - totalW * 0.5;
    var startY = centerY - totalH * 0.5;
    var cells = shape.cells;
    var i;
    if (blockSkin === 'lego') {
      var cellMap = {};
      for (i = 0; i < cells.length; i++) {
        cellMap[cells[i][0] + ',' + cells[i][1]] = true;
      }
      for (i = 0; i < cells.length; i++) {
        drawBlockAt(piece.color, startX + cells[i][1] * cellSize, startY + cells[i][0] * cellSize, cellSize, alpha);
      }
      for (i = 0; i < cells.length; i++) {
        var lr = cells[i][0];
        var lc = cells[i][1];
        var lx = startX + lc * cellSize;
        var ly = startY + lr * cellSize;
        if (cellMap[lr + ',' + (lc + 1)]) drawLegoBridge(piece.color, lx, ly, cellSize, 'h', alpha);
        if (cellMap[(lr + 1) + ',' + lc]) drawLegoBridge(piece.color, lx, ly, cellSize, 'v', alpha);
      }
      for (i = 0; i < cells.length; i++) {
        drawStudAt(piece.color, startX + cells[i][1] * cellSize, startY + cells[i][0] * cellSize, cellSize, alpha);
      }
      return;
    }
    for (i = 0; i < cells.length; i++) {
      drawBlockAt(piece.color, startX + cells[i][1] * cellSize, startY + cells[i][0] * cellSize, cellSize, alpha);
    }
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

    // 4. Placed Board Blocks (with placement pop, connected lego bridges & pre-clear shimmer)
    var pulseGlobal = 0.5 + 0.5 * Math.sin(now * 0.012);
    var poppingCells = {};
    for (r = 0; r < GRID; r++) {
      for (c = 0; c < GRID; c++) {
        var val = grid[r][c];
        if (val > 0) {
          var bx = BOARD_X + c * CELL;
          var by = BOARD_Y + r * CELL;
          var paKey = r + ',' + c;
          var paStart = placeAnims[paKey];
          if (paStart !== undefined) {
            var paP = (now - paStart) / 160;
            if (paP >= 1) {
              delete placeAnims[paKey];
              drawBlockAt(val, bx, by, CELL, 1);
            } else {
              poppingCells[paKey] = true;
              var pScale = 1 + 0.12 * Math.sin(paP * Math.PI);
              var pw = CELL * pScale;
              drawBlockAt(val, bx + (CELL - pw) * 0.5, by + (CELL - pw) * 0.5, pw, 1);
            }
          } else {
            drawBlockAt(val, bx, by, CELL, 1);
          }
        }
      }
    }

    if (blockSkin === 'lego') {
      for (r = 0; r < GRID; r++) {
        for (c = 0; c < GRID; c++) {
          var lv = grid[r][c];
          if (lv <= 0) continue;
          var lKey = r + ',' + c;
          if (poppingCells[lKey]) continue;
          var lbx = BOARD_X + c * CELL;
          var lby = BOARD_Y + r * CELL;
          var lgrp = pieceGroup[r][c];
          if (lgrp > 0) {
            if (c + 1 < GRID && grid[r][c + 1] === lv && pieceGroup[r][c + 1] === lgrp && !poppingCells[r + ',' + (c + 1)]) {
              drawLegoBridge(lv, lbx, lby, CELL, 'h', 1);
            }
            if (r + 1 < GRID && grid[r + 1][c] === lv && pieceGroup[r + 1][c] === lgrp && !poppingCells[(r + 1) + ',' + c]) {
              drawLegoBridge(lv, lbx, lby, CELL, 'v', 1);
            }
          }
        }
      }
      for (r = 0; r < GRID; r++) {
        for (c = 0; c < GRID; c++) {
          var sv = grid[r][c];
          if (sv <= 0) continue;
          var sKey = r + ',' + c;
          var sbx = BOARD_X + c * CELL;
          var sby = BOARD_Y + r * CELL;
          if (poppingCells[sKey] && placeAnims[sKey] !== undefined) {
            var sp = (now - placeAnims[sKey]) / 160;
            var ss = 1 + 0.12 * Math.sin(sp * Math.PI);
            var sw2 = CELL * ss;
            drawStudAt(sv, sbx + (CELL - sw2) * 0.5, sby + (CELL - sw2) * 0.5, sw2, 1);
          } else {
            drawStudAt(sv, sbx, sby, CELL, 1);
          }
        }
      }
    }

    for (r = 0; r < GRID; r++) {
      for (c = 0; c < GRID; c++) {
        if (grid[r][c] > 0 && (clearRowSet[r] || clearColSet[c])) {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.10 + pulseGlobal * 0.10) + ')';
          roundRectPath(ctx, BOARD_X + c * CELL + 2, BOARD_Y + r * CELL + 2, CELL - 4, CELL - 4, 7.5);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 5. Ghost Placement Footprint + Calm Pastel Pre-Clear Highlight
    if (activePiece && activeSnap) {
      var shapeCells = SHAPES[activePiece.shapeId].cells;
      var ghostStyle = BLOCK_STYLES[activePiece.color] || BLOCK_STYLES[2];
      var ghostCellsMap = {};
      var k;
      for (k = 0; k < shapeCells.length; k++) {
        var gr = activeSnap.row + shapeCells[k][0];
        var gc = activeSnap.col + shapeCells[k][1];
        ghostCellsMap[gr + ',' + gc] = true;
        drawBlockAt(activePiece.color, BOARD_X + gc * CELL, BOARD_Y + gr * CELL, CELL, 0.42);

        // Subtle perimeter around ghost cells
        ctx.save();
        ctx.strokeStyle = ghostStyle.dark;
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = 0.38;
        roundRectPath(ctx, BOARD_X + gc * CELL + 2.5, BOARD_Y + gr * CELL + 2.5, CELL - 5, CELL - 5, 7);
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

  function setSkin(skin) {
    if (skin !== 'emblem' && skin !== 'bevel' && skin !== 'lego') return;
    if (blockSkin === skin) return;
    blockSkin = skin;
    spriteSkin = '';
    try { localStorage.setItem(STORAGE_SKIN, skin); } catch (e) {}
    var bar = document.getElementById('bbSkinBar');
    if (bar) {
      bar.querySelectorAll('.pill-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-skin') === blockSkin);
      });
    }
    if (soundEnabled) {
      ensureAudio();
      playPlaceSound(2);
    }
  }

  function mountSkinSwitcher() {
    var top = document.querySelector('.bb-top');
    if (!top || document.getElementById('bbSkinBar')) return;
    var bar = document.createElement('div');
    bar.id = 'bbSkinBar';
    bar.className = 'pill-toggle bb-skin-toggle';
    bar.setAttribute('role', 'group');
    var opts = [
      { id: 'emblem', label: T.skin1 },
      { id: 'bevel', label: T.skin2 },
      { id: 'lego', label: T.skin3 }
    ];
    for (var i = 0; i < opts.length; i++) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn' + (blockSkin === opts[i].id ? ' active' : '');
      btn.setAttribute('data-skin', opts[i].id);
      btn.textContent = opts[i].label;
      btn.addEventListener('click', (function (id) {
        return function () { setSkin(id); };
      })(opts[i].id));
      bar.appendChild(btn);
    }
    top.appendChild(bar);
  }

  // Public Controls API
  window.bbGame = {
    restart: function () {
      restartGame(false);
    },
    setSkin: setSkin,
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
  mountSkinSwitcher();
  if (!loadState()) {
    restartGame(true);
  } else {
    updateHUD();
  }
  requestAnimationFrame(render);
})();
