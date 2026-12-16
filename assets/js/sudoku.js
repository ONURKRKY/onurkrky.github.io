(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var STORAGE_KEY = 'darkrock_sudoku_v1';
  var STREAK_KEY = 'darkrock_sudoku_streak_v1';

  var TXT_MAP = {
    en: {
      easy: 'Easy', medium: 'Medium', hard: 'Hard',
      daily: 'Daily', practice: 'Practice',
      time: 'Time', mistakes: 'Mistakes', streak: 'Streak',
      undo: 'Undo', erase: 'Erase', notes: 'Notes', hint: 'Hint',
      newPractice: 'New Practice Puzzle', backDaily: 'Today\'s Daily',
      wonTitle: 'Puzzle Solved!',
      wonBody: 'Completed in {time} with {mistakes} mistakes.',
      shareBtn: 'Copy Share Card',
      copied: 'Result copied to clipboard!',
      shareHeader: 'Darkrock Daily Sudoku',
      days: 'd'
    },
    es: {
      easy: 'Fácil', medium: 'Medio', hard: 'Difícil',
      daily: 'Diario', practice: 'Práctica',
      time: 'Tiempo', mistakes: 'Errores', streak: 'Racha',
      undo: 'Deshacer', erase: 'Borrar', notes: 'Notas', hint: 'Pista',
      newPractice: 'Nuevo tablero', backDaily: 'Reto de hoy',
      wonTitle: '¡Sudoku completado!',
      wonBody: 'Completado en {time} con {mistakes} errores.',
      shareBtn: 'Copiar resultado',
      copied: '¡Resultado copiado!',
      shareHeader: 'Darkrock Sudoku Diario',
      days: 'd'
    },
    de: {
      easy: 'Leicht', medium: 'Mittel', hard: 'Schwer',
      daily: 'Täglich', practice: 'Übung',
      time: 'Zeit', mistakes: 'Fehler', streak: 'Serie',
      undo: 'Zurück', erase: 'Löschen', notes: 'Notizen', hint: 'Tipp',
      newPractice: 'Neues Rätsel', backDaily: 'Heutiges Rätsel',
      wonTitle: 'Gelöst!',
      wonBody: 'In {time} mit {mistakes} Fehlern gelöst.',
      shareBtn: 'Ergebnis teilen',
      copied: 'Ergebnis kopiert!',
      shareHeader: 'Darkrock Tägliches Sudoku',
      days: 'T'
    },
    pt: {
      easy: 'Fácil', medium: 'Médio', hard: 'Difícil',
      daily: 'Diário', practice: 'Prática',
      time: 'Tempo', mistakes: 'Erros', streak: 'Sequência',
      undo: 'Desfazer', erase: 'Apagar', notes: 'Notas', hint: 'Dica',
      newPractice: 'Novo jogo', backDaily: 'Desafio de hoje',
      wonTitle: 'Sudoku resolvido!',
      wonBody: 'Concluído em {time} com {mistakes} erros.',
      shareBtn: 'Copiar resultado',
      copied: 'Resultado copiado!',
      shareHeader: 'Darkrock Sudoku Diário',
      days: 'd'
    },
    ar: {
      easy: 'سهل', medium: 'متوسط', hard: 'صعب',
      daily: 'يومي', practice: 'تدريب',
      time: 'الوقت', mistakes: 'أخطاء', streak: 'سلسلة',
      undo: 'تراجع', erase: 'مسح', notes: 'ملاحظات', hint: 'تلميح',
      newPractice: 'لغز جديد', backDaily: 'لغز اليوم',
      wonTitle: 'تم حل اللغز!',
      wonBody: 'اكتمل في {time} مع {mistakes} أخطاء.',
      shareBtn: 'نسخ النتيجة',
      copied: 'تم نسخ النتيجة!',
      shareHeader: 'Darkrock سودوكو اليومية',
      days: 'ي'
    },
    tr: {
      easy: 'Kolay', medium: 'Orta', hard: 'Zor',
      daily: 'Günlük', practice: 'Serbest',
      time: 'Süre', mistakes: 'Hata', streak: 'Seri',
      undo: 'Geri Al', erase: 'Sil', notes: 'Notlar', hint: 'İpucu',
      newPractice: 'Yeni Serbest Bulmaca', backDaily: 'Bugünün Günlüğü',
      wonTitle: 'Tebrikler, Bulmaca Çözüldü!',
      wonBody: '{time} sürede ve {mistakes} hatayla tamamladınız.',
      shareBtn: 'Sonucu Paylaş',
      copied: 'Sonuç panoya kopyalandı!',
      shareHeader: 'Darkrock Günlük Sudoku',
      days: 'gün'
    },
    fr: {
      easy: 'Facile', medium: 'Moyen', hard: 'Difficile',
      daily: 'Quotidien', practice: 'Libre',
      time: 'Temps', mistakes: 'Erreurs', streak: 'Série',
      undo: 'Annuler', erase: 'Effacer', notes: 'Notes', hint: 'Indice',
      newPractice: 'Nouvelle Grille Libre', backDaily: 'Grille du Jour',
      wonTitle: 'Sudoku Résolu !',
      wonBody: 'Terminé en {time} avec {mistakes} erreurs.',
      shareBtn: 'Copier le résultat',
      copied: 'Résultat copié !',
      shareHeader: 'Darkrock Sudoku Quotidien',
      days: 'j'
    },
    ja: {
      easy: '初級', medium: '中級', hard: '上級',
      daily: 'デイリー', practice: 'フリー',
      time: '時間', mistakes: 'ミス', streak: '連続',
      undo: '戻す', erase: '消す', notes: 'メモ', hint: 'ヒント',
      newPractice: '新しい問題', backDaily: '今日の問題',
      wonTitle: '数独クリア！',
      wonBody: '{time}、ミス {mistakes}回でクリアしました。',
      shareBtn: '結果をコピー',
      copied: '結果をコピーしました！',
      shareHeader: 'Darkrock 毎日の数独',
      days: '日'
    },
    ru: {
      easy: 'Легко', medium: 'Средне', hard: 'Сложно',
      daily: 'Ежедневный', practice: 'Свободный',
      time: 'Время', mistakes: 'Ошибки', streak: 'Серия',
      undo: 'Отмена', erase: 'Стереть', notes: 'Заметки', hint: 'Подсказка',
      newPractice: 'Новая игра', backDaily: 'Задача дня',
      wonTitle: 'Судоку решено!',
      wonBody: 'Время: {time}, ошибок: {mistakes}.',
      shareBtn: 'Скопировать результат',
      copied: 'Результат скопирован!',
      shareHeader: 'Darkrock Ежедневное Судоку',
      days: 'дн.'
    }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.tr;

  var CLUES = { easy: 38, medium: 31, hard: 25 };

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function canPlace(board, idx, val) {
    var r = Math.floor(idx / 9), c = idx % 9;
    var br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    for (var i = 0; i < 9; i++) {
      if (board[r * 9 + i] === val || board[i * 9 + c] === val) return false;
      var bi = (br + Math.floor(i / 3)) * 9 + (bc + (i % 3));
      if (board[bi] === val) return false;
    }
    return true;
  }

  function fillBoard(board, rng) {
    var empty = board.indexOf(0);
    if (empty === -1) return true;
    var nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rng);
    for (var i = 0; i < 9; i++) {
      if (canPlace(board, empty, nums[i])) {
        board[empty] = nums[i];
        if (fillBoard(board, rng)) return true;
        board[empty] = 0;
      }
    }
    return false;
  }

  function countSolutions(board, limit) {
    var bestIdx = -1, bestCands = null;
    for (var i = 0; i < 81; i++) {
      if (board[i] !== 0) continue;
      var cands = [];
      for (var v = 1; v <= 9; v++) {
        if (canPlace(board, i, v)) cands.push(v);
      }
      if (cands.length === 0) return 0;
      if (bestIdx === -1 || cands.length < bestCands.length) {
        bestIdx = i;
        bestCands = cands;
        if (cands.length === 1) break;
      }
    }
    if (bestIdx === -1) return 1;
    var count = 0;
    for (var k = 0; k < bestCands.length; k++) {
      board[bestIdx] = bestCands[k];
      count += countSolutions(board, limit - count);
      board[bestIdx] = 0;
      if (count >= limit) return count;
    }
    return count;
  }

  function generatePuzzle(seedStr, diff) {
    var rng = makeRng(hashSeed(seedStr + ':' + diff));
    var solution = new Array(81).fill(0);
    fillBoard(solution, rng);
    var puzzle = solution.slice();
    var targetClues = CLUES[diff] || 31;
    var order = shuffle(Array.from({ length: 81 }, function (_, i) { return i; }), rng);
    var remaining = 81;
    for (var i = 0; i < order.length && remaining > targetClues; i++) {
      var idx = order[i];
      var backup = puzzle[idx];
      puzzle[idx] = 0;
      if (countSolutions(puzzle.slice(), 2) !== 1) {
        puzzle[idx] = backup;
      } else {
        remaining--;
      }
    }
    return { puzzle: puzzle, solution: solution };
  }

  var state = {
    mode: 'daily',
    diff: 'medium',
    date: todayStr(),
    seed: todayStr(),
    given: [],
    solution: [],
    board: [],
    notes: [],
    undo: [],
    selected: 0,
    notesMode: false,
    mistakes: 0,
    seconds: 0,
    won: false
  };

  var streak = { count: 0, lastDate: '', solvedDates: {} };
  var timerId = null;

  // Warm acoustic foley + Golden Bloom FX (zero BGM)
  var SOUND_KEY = 'dr_puzzle_sound';
  var soundEnabled = true;
  try { soundEnabled = localStorage.getItem(SOUND_KEY) !== '0'; } catch (_) {}
  var audioCtx = null;
  var audioDest = null;
  var echoDest = null;
  var flashCells = {};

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
            lp.frequency.setValueAtTime(1750, audioCtx.currentTime);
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
            d.connect(elp); elp.connect(fb); fb.connect(d); elp.connect(wet);
            wet.connect(audioCtx.destination);
            echoDest = d;
          }
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch (_) { audioCtx = null; }
    return audioCtx;
  }

  function warmTone(f0, f1, dur, type, vol, delay) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var t0 = ac.currentTime + (delay || 0);
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol || 0.1, t0 + 0.011);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(audioDest || ac.destination);
      if (echoDest) { try { gain.connect(echoDest); } catch (_) {} }
      osc.start(t0);
      osc.stop(t0 + dur + 0.025);
    } catch (_) {}
  }

  function playPlaceTick() { warmTone(580, 520, 0.055, 'sine', 0.08, 0); }
  function playNoteTick() { warmTone(740, 780, 0.045, 'triangle', 0.05, 0); }
  function playConflictTap() {
    warmTone(220, 185, 0.11, 'sine', 0.085, 0);
    warmTone(165, 145, 0.14, 'triangle', 0.055, 0.04);
  }
  function playGroupChime() {
    [523.25, 659.25, 783.99].forEach(function (f, i) {
      warmTone(f, f, 0.18, 'sine', 0.09, i * 0.045);
    });
  }
  function playWinFanfare() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      warmTone(f, f, i === 4 ? 0.36 : 0.25, i >= 3 ? 'sine' : 'triangle', 0.12, i * 0.085);
    });
  }

  function injectFx() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('drSdFxStyle')) return;
    var st = document.createElement('style');
    st.id = 'drSdFxStyle';
    st.textContent =
      '.sd-cell.sd-flash{background:rgba(246,196,69,.32)!important;box-shadow:inset 0 0 10px rgba(246,196,69,.55);transition:background .35s ease;}' +
      '.dr-pz-bloom{position:absolute;left:50%;top:50%;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(255,224,130,.52) 0%,rgba(246,196,69,.2) 48%,rgba(246,196,69,0) 75%);transform:translate(-50%,-50%) scale(.4);pointer-events:none;z-index:25;animation:drPzBloom .92s cubic-bezier(.16,.84,.3,1) forwards;}' +
      '@keyframes drPzBloom{0%{opacity:0;transform:translate(-50%,-50%) scale(.35);}25%{opacity:1;}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2);}}' +
      '.dr-pz-star{position:absolute;width:6px;height:6px;border-radius:50%;pointer-events:none;z-index:26;box-shadow:0 0 9px currentColor;animation:drPzRise 1.35s cubic-bezier(.16,.72,.3,1) forwards;}' +
      '@keyframes drPzRise{0%{opacity:0;transform:translate(0,0) scale(.4);}22%{opacity:.95;}100%{opacity:0;transform:translate(var(--tx,0px),var(--ty,-130px)) scale(.2);}}';
    document.head.appendChild(st);
  }

  function triggerBloom(container) {
    if (!container || typeof document === 'undefined' || !document.createElement) return;
    injectFx();
    if (container.style && (!container.style.position || container.style.position === 'static')) container.style.position = 'relative';
    var b = document.createElement('div');
    b.className = 'dr-pz-bloom';
    container.appendChild(b);
    if (typeof setTimeout === 'function') setTimeout(function () { if (b.remove) b.remove(); }, 950);
    var cols = ['#FFE082', '#FFF8E7', '#F6C445', '#6EE7B7'];
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('div');
      s.className = 'dr-pz-star';
      s.style.left = (15 + Math.random() * 70).toFixed(1) + '%';
      s.style.top = (35 + Math.random() * 45).toFixed(1) + '%';
      s.style.background = cols[i % cols.length];
      s.style.color = cols[i % cols.length];
      if (s.style.setProperty) {
        s.style.setProperty('--tx', Math.round((Math.random() - 0.5) * 80) + 'px');
        s.style.setProperty('--ty', (-Math.round(70 + Math.random() * 80)) + 'px');
      }
      container.appendChild(s);
      if (typeof setTimeout === 'function') {
        (function (el) { setTimeout(function () { if (el.remove) el.remove(); }, 1400); })(s);
      }
    }
  }

  function mountSoundBtn() {
    if (typeof document === 'undefined' || !document.querySelector) return;
    injectFx();
    var bar = document.querySelector('.sudoku-top-bar, .sudoku-topbar');
    if (!bar || document.getElementById('drSdSoundBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'drSdSoundBtn';
    btn.className = 'pill-btn';
    btn.setAttribute('aria-label', 'Sound');
    if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
    else btn.textContent = soundEnabled ? 'ON' : 'OFF';
    btn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
      if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
      else btn.textContent = soundEnabled ? 'ON' : 'OFF';
      if (soundEnabled) playPlaceTick();
    });
    bar.appendChild(btn);
  }

  function checkCompletedUnit(idx) {
    var r = Math.floor(idx / 9), c = idx % 9;
    var br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    var rowOk = true, colOk = true, boxOk = true;
    for (var i = 0; i < 9; i++) {
      if (state.board[r * 9 + i] !== state.solution[r * 9 + i]) rowOk = false;
      if (state.board[i * 9 + c] !== state.solution[i * 9 + c]) colOk = false;
      var bi = (br + Math.floor(i / 3)) * 9 + (bc + (i % 3));
      if (state.board[bi] !== state.solution[bi]) boxOk = false;
    }
    var hits = {};
    if (rowOk) for (var a = 0; a < 9; a++) hits[r * 9 + a] = true;
    if (colOk) for (var b = 0; b < 9; b++) hits[b * 9 + c] = true;
    if (boxOk) for (var k = 0; k < 9; k++) hits[(br + Math.floor(k / 3)) * 9 + (bc + (k % 3))] = true;
    return Object.keys(hits).length > 0 ? hits : null;
  }

  function loadStreak() {
    try {
      var raw = localStorage.getItem(STREAK_KEY);
      if (raw) streak = Object.assign(streak, JSON.parse(raw));
    } catch (_) {}
  }

  function saveStreak() {
    try { localStorage.setItem(STREAK_KEY, JSON.stringify(streak)); } catch (_) {}
  }

  function recordDailyWin() {
    var d = todayStr();
    if (streak.solvedDates[d]) return;
    streak.solvedDates[d] = true;
    var prev = new Date();
    prev.setDate(prev.getDate() - 1);
    var ym = prev.getFullYear() + '-' + String(prev.getMonth() + 1).padStart(2, '0') + '-' + String(prev.getDate()).padStart(2, '0');
    streak.count = (streak.lastDate === ym) ? (streak.count + 1) : 1;
    streak.lastDate = d;
    saveStreak();
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  var vicDismissed = false;

  function startPuzzle(mode, diff, customSeed) {
    vicDismissed = false;
    var d = todayStr();
    var seed = mode === 'daily' ? ('daily:' + d) : (customSeed || ('prac:' + Date.now() + ':' + Math.random()));
    var gen = generatePuzzle(seed, diff);
    state = {
      mode: mode,
      diff: diff,
      date: d,
      seed: seed,
      given: gen.puzzle,
      solution: gen.solution,
      board: gen.puzzle.slice(),
      notes: Array.from({ length: 81 }, function () { return []; }),
      undo: [],
      selected: gen.puzzle.indexOf(0) !== -1 ? gen.puzzle.indexOf(0) : 0,
      notesMode: false,
      mistakes: 0,
      seconds: 0,
      won: false
    };
    saveState();
    renderAll();
  }

  function init() {
    loadStreak();
    var restored = false;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.board) && parsed.board.length === 81) {
          if (parsed.mode !== 'daily' || parsed.date === todayStr()) {
            state = parsed;
            restored = true;
          }
        }
      }
    } catch (_) {}
    if (!restored) startPuzzle('daily', 'medium');
    else renderAll();

    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      if (!state.won && !(typeof document !== 'undefined' && document.hidden)) {
        state.seconds += 1;
        updateMeta();
        if (state.seconds % 5 === 0) saveState();
      }
    }, 1000);
  }

  function fmtTime(sec) {
    var m = String(Math.floor(sec / 60)).padStart(2, '0');
    var s = String(sec % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function hasConflict(idx, val) {
    if (!val) return false;
    return state.solution[idx] !== val;
  }

  function checkVictory() {
    for (var i = 0; i < 81; i++) {
      if (state.board[i] !== state.solution[i]) return false;
    }
    return true;
  }

  function placeNumber(num) {
    if (state.won) return;
    var idx = state.selected;
    if (state.given[idx] !== 0) return;

    state.undo.push({
      idx: idx,
      val: state.board[idx],
      notes: state.notes[idx].slice()
    });
    if (state.undo.length > 80) state.undo.shift();

    if (state.notesMode && num !== 0) {
      if (state.board[idx] !== 0) state.board[idx] = 0;
      var pos = state.notes[idx].indexOf(num);
      if (pos === -1) state.notes[idx].push(num);
      else state.notes[idx].splice(pos, 1);
      state.notes[idx].sort();
      playNoteTick();
    } else {
      state.board[idx] = num;
      state.notes[idx] = [];
      if (num !== 0 && hasConflict(idx, num)) {
        state.mistakes += 1;
        playConflictTap();
      } else if (num !== 0 && checkVictory()) {
        state.won = true;
        if (state.mode === 'daily') recordDailyWin();
        playWinFanfare();
        triggerBloom(document.getElementById('sdBoard'));
      } else if (num !== 0) {
        var unitHits = checkCompletedUnit(idx);
        if (unitHits) {
          flashCells = unitHits;
          playGroupChime();
          if (typeof setTimeout === 'function') {
            setTimeout(function () { flashCells = {}; renderAll(); }, 380);
          }
        } else {
          playPlaceTick();
        }
      } else {
        playNoteTick();
      }
    }
    saveState();
    renderAll();
  }

  function doUndo() {
    if (state.won || !state.undo.length) return;
    var last = state.undo.pop();
    state.board[last.idx] = last.val;
    state.notes[last.idx] = last.notes;
    state.selected = last.idx;
    saveState();
    renderAll();
  }

  function doHint() {
    if (state.won) return;
    var idx = state.selected;
    if (state.board[idx] === state.solution[idx]) {
      idx = state.board.findIndex(function (v, i) { return v !== state.solution[i]; });
    }
    if (idx === -1) return;
    state.selected = idx;
    state.undo.push({ idx: idx, val: state.board[idx], notes: state.notes[idx].slice() });
    state.board[idx] = state.solution[idx];
    state.notes[idx] = [];
    if (checkVictory()) {
      state.won = true;
      if (state.mode === 'daily') recordDailyWin();
      playWinFanfare();
      triggerBloom(document.getElementById('sdBoard'));
    } else {
      var unitHits = checkCompletedUnit(idx);
      if (unitHits) {
        flashCells = unitHits;
        playGroupChime();
        if (typeof setTimeout === 'function') {
          setTimeout(function () { flashCells = {}; renderAll(); }, 380);
        }
      } else {
        playPlaceTick();
      }
    }
    saveState();
    renderAll();
  }

  function updateMeta() {
    var tEl = document.getElementById('sdTime');
    var mEl = document.getElementById('sdMistakes');
    var sEl = document.getElementById('sdStreak');
    if (tEl) tEl.textContent = '⏱ ' + fmtTime(state.seconds);
    if (mEl) mEl.textContent = TXT.mistakes + ': ' + state.mistakes;
    if (sEl) sEl.textContent = '🔥 ' + TXT.streak + ': ' + streak.count + ' ' + TXT.days;
  }

  function renderAll() {
    updateMeta();
    document.querySelectorAll('.sd-diff-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-diff') === state.diff);
    });
    var modeBadge = document.getElementById('sdModeBadge');
    if (modeBadge) {
      modeBadge.textContent = (state.mode === 'daily' ? ('📅 ' + TXT.daily + ' ' + state.date) : ('🎯 ' + TXT.practice)) + ' • ' + TXT[state.diff];
    }
    var notesBtn = document.getElementById('sdNotesBtn');
    if (notesBtn) notesBtn.classList.toggle('active', state.notesMode);

    var sel = state.selected;
    var sr = Math.floor(sel / 9), sc = sel % 9;
    var sbr = Math.floor(sr / 3), sbc = Math.floor(sc / 3);
    var selVal = state.board[sel];

    var boardEl = document.getElementById('sdBoard');
    var html = '';
    for (var i = 0; i < 81; i++) {
      var r = Math.floor(i / 9), c = i % 9;
      var cls = ['sd-cell'];
      if (c === 2 || c === 5) cls.push('box-right');
      if (r === 2 || r === 5) cls.push('box-bottom');
      if (state.given[i] !== 0) cls.push('given');
      else if (state.board[i] !== 0) cls.push('user-val');

      var sameBox = Math.floor(r / 3) === sbr && Math.floor(c / 3) === sbc;
      if (i === sel) cls.push('selected');
      else if (selVal !== 0 && state.board[i] === selVal) cls.push('same-num');
      else if (r === sr || c === sc || sameBox) cls.push('peer');

      if (state.board[i] !== 0 && hasConflict(i, state.board[i])) cls.push('conflict');
      if (flashCells[i]) cls.push('sd-flash');

      var inner = '';
      if (state.board[i] !== 0) {
        inner = String(state.board[i]);
      } else if (state.notes[i].length) {
        inner = '<span class="sd-notes">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) {
          return '<span>' + (state.notes[i].indexOf(n) !== -1 ? n : '') + '</span>';
        }).join('') + '</span>';
      }
      html += '<button type="button" class="' + cls.join(' ') + '" data-idx="' + i + '" aria-label="Row ' + (r + 1) + ' Col ' + (c + 1) + '">' + inner + '</button>';
    }
    boardEl.innerHTML = html;

    var counts = new Array(10).fill(0);
    for (var k = 0; k < 81; k++) {
      if (state.board[k] !== 0 && state.board[k] === state.solution[k]) counts[state.board[k]]++;
    }
    var padHtml = '';
    for (var n = 1; n <= 9; n++) {
      var rem = Math.max(0, 9 - counts[n]);
      padHtml += '<button type="button" class="sd-num-btn" data-num="' + n + '"' + (rem === 0 ? ' disabled' : '') + '>' + n + '<span class="sd-num-rem">' + rem + '</span></button>';
    }
    document.getElementById('sdNumpad').innerHTML = padHtml;

    var vic = document.getElementById('sdVictory');
    if (state.won) {
      if (!vicDismissed) {
        vic.style.display = '';
        vic.classList.add('show');
        if (!vic.querySelector('.dr-modal-close')) {
          var closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'dr-modal-close';
          closeBtn.setAttribute('aria-label', 'Close');
          if (window.DRIcons) window.DRIcons.set(closeBtn, 'close', '');
          else closeBtn.textContent = '✕';
          closeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            vicDismissed = true;
            vic.classList.remove('show');
            vic.style.display = 'none';
          });
          vic.appendChild(closeBtn);
        }
        if (!vic.querySelector('.dr-sd-new-btn')) {
          var actionsWrap = vic.querySelector('div');
          if (actionsWrap) {
            var newBtn = document.createElement('button');
            newBtn.type = 'button';
            newBtn.className = 'btn-gold dr-sd-new-btn';
            if (window.DRIcons) window.DRIcons.set(newBtn, 'target', TXT.newPractice);
            else newBtn.textContent = TXT.newPractice;
            newBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              if (window.sudokuActions) window.sudokuActions.newPractice();
            });
            actionsWrap.insertBefore(newBtn, actionsWrap.firstChild || null);
          }
        }
      }
      document.getElementById('sdVicTitle').textContent = TXT.wonTitle;
      document.getElementById('sdVicDesc').textContent = TXT.wonBody.replace('{time}', fmtTime(state.seconds)).replace('{mistakes}', state.mistakes);
      if (window.DRChallenge) {
        window.DRChallenge.mount(vic, {
          gameId: 'sudoku',
          rawScore: state.seconds,
          displayScore: fmtTime(state.seconds),
          unit: 's',
          direction: 'lower',
          rank: state.mode === 'daily' ? (TXT.daily + ' ' + state.date) : TXT.practice,
          stats: [
            { label: TXT.mistakes, value: String(state.mistakes) },
            { label: 'Level', value: TXT[state.diff] || state.diff }
          ]
        });
      }
    } else {
      vic.classList.remove('show');
      vic.style.display = 'none';
      if (window.DRChallenge) window.DRChallenge.clear(vic);
    }
  }

  document.addEventListener('click', function (e) {
    var cell = e.target.closest('.sd-cell');
    if (cell) {
      state.selected = Number(cell.getAttribute('data-idx'));
      renderAll();
      return;
    }
    var numBtn = e.target.closest('.sd-num-btn');
    if (numBtn) {
      placeNumber(Number(numBtn.getAttribute('data-num')));
      return;
    }
    var diffBtn = e.target.closest('.sd-diff-btn');
    if (diffBtn) {
      startPuzzle(state.mode, diffBtn.getAttribute('data-diff'));
    }
  });

  document.addEventListener('keydown', function (e) {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key >= '1' && e.key <= '9') {
      placeNumber(Number(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
      placeNumber(0);
    } else if (e.key === 'n' || e.key === 'N') {
      state.notesMode = !state.notesMode;
      playNoteTick();
      renderAll();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault(); state.selected = (state.selected + 1) % 81; renderAll();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault(); state.selected = (state.selected + 80) % 81; renderAll();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault(); state.selected = (state.selected + 9) % 81; renderAll();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault(); state.selected = (state.selected + 72) % 81; renderAll();
    }
  });

  window.sudokuActions = {
    undo: doUndo,
    erase: function () { placeNumber(0); },
    toggleNotes: function () { state.notesMode = !state.notesMode; renderAll(); },
    hint: doHint,
    newPractice: function () { startPuzzle('practice', state.diff); },
    backDaily: function () { startPuzzle('daily', state.diff); }
  };

  mountSoundBtn();
  init();
})();
