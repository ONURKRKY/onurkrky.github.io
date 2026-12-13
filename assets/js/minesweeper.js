(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var BEST_KEY = 'darkrock_minesweeper_best_v1';

  var LEVELS = {
    easy: { size: 9, mines: 10 },
    medium: { size: 12, mines: 24 },
    hard: { size: 16, mines: 45 }
  };

  var TXT_MAP = {
    en: { mines: 'Mines', best: 'Best', flagOn: '🚩 Flag Mode: ON', flagOff: '🚩 Flag Mode: OFF', winTitle: 'Field Cleared!', winSub: 'Solved in {t}s.', loseTitle: 'Boom! Hit a Mine', loseSub: 'Tap New Game to try again.', easy: 'Easy', medium: 'Medium', hard: 'Hard', copied: 'Result copied!', shareHeader: 'Darkrock Minesweeper' },
    es: { mines: 'Minas', best: 'Récord', flagOn: '🚩 Modo Bandera: SÍ', flagOff: '🚩 Modo Bandera: NO', winTitle: '¡Campo despejado!', winSub: 'Resuelto en {t}s.', loseTitle: '¡Bum! Tocaste una mina', loseSub: 'Pulsa Nuevo Juego para reintentar.', easy: 'Fácil', medium: 'Medio', hard: 'Difícil', copied: '¡Resultado copiado!', shareHeader: 'Darkrock Buscaminas' },
    de: { mines: 'Minen', best: 'Rekord', flagOn: '🚩 Flaggen-Modus: AN', flagOff: '🚩 Flaggen-Modus: AUS', winTitle: 'Feld geräumt!', winSub: 'Gelöst in {t}s.', loseTitle: 'Bumm! Mine getroffen', loseSub: 'Tippe auf Neues Spiel.', easy: 'Leicht', medium: 'Mittel', hard: 'Schwer', copied: 'Ergebnis kopiert!', shareHeader: 'Darkrock Minesweeper' },
    pt: { mines: 'Minas', best: 'Recorde', flagOn: '🚩 Modo Bandeira: ON', flagOff: '🚩 Modo Bandeira: OFF', winTitle: 'Campo limpo!', winSub: 'Resolvido em {t}s.', loseTitle: 'Bum! Acertou uma mina', loseSub: 'Toque em Novo Jogo para tentar.', easy: 'Fácil', medium: 'Médio', hard: 'Difícil', copied: 'Resultado copiado!', shareHeader: 'Darkrock Campo Minado' },
    ar: { mines: 'ألغام', best: 'أفضل', flagOn: '🚩 وضع العلم: مفعل', flagOff: '🚩 وضع العلم: معطل', winTitle: 'تم تنظيف الحقل!', winSub: 'تم الحل في {t} ثانية.', loseTitle: 'انفجار! أصبت لغماً', loseSub: 'اضغط لعبة جديدة للمحاولة.', easy: 'سهل', medium: 'متوسط', hard: 'صعب', copied: 'تم نسخ النتيجة!', shareHeader: 'Darkrock كانسة الألغام' },
    tr: { mines: 'Mayın', best: 'Rekor', flagOn: '🚩 Bayrak Modu: AÇIK', flagOff: '🚩 Bayrak Modu: KAPALI', winTitle: 'Tebrikler, Tarla Temizlendi!', winSub: '{t} saniyede tamamladınız.', loseTitle: 'Mayına Bastınız!', loseSub: 'Yeni Oyun ile tekrar deneyin.', easy: 'Kolay', medium: 'Orta', hard: 'Zor', copied: 'Skor kopyalandı!', shareHeader: 'Darkrock Mayın Tarlası' }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.tr;

  var st = {
    diff: 'easy',
    size: 9,
    mines: 10,
    placed: false,
    over: false,
    won: false,
    flagMode: false,
    seconds: 0,
    board: [],
    open: [],
    flagged: []
  };

  var best = { easy: null, medium: null, hard: null };
  var timerId = null;

  function loadBest() {
    try {
      var raw = localStorage.getItem(BEST_KEY);
      if (raw) best = Object.assign(best, JSON.parse(raw));
    } catch (_) {}
  }

  function saveBest() {
    try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch (_) {}
  }

  function neighbors(idx, sz) {
    var r = Math.floor(idx / sz), c = idx % sz, out = [];
    for (var dr = -1; dr <= 1; dr++) {
      for (var dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        var nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < sz && nc >= 0 && nc < sz) out.push(nr * sz + nc);
      }
    }
    return out;
  }

  function placeMines(safeIdx) {
    var sz = st.size;
    var safeSet = new Set([safeIdx].concat(neighbors(safeIdx, sz)));
    var candidates = [];
    for (var i = 0; i < sz * sz; i++) {
      if (!safeSet.has(i)) candidates.push(i);
    }
    for (var j = candidates.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = candidates[j]; candidates[j] = candidates[k]; candidates[k] = tmp;
    }
    for (var m = 0; m < st.mines && m < candidates.length; m++) {
      st.board[candidates[m]] = -1;
    }
    for (var idx = 0; idx < sz * sz; idx++) {
      if (st.board[idx] === -1) continue;
      var cnt = 0;
      neighbors(idx, sz).forEach(function (n) {
        if (st.board[n] === -1) cnt++;
      });
      st.board[idx] = cnt;
    }
    st.placed = true;
  }

  function start(diff) {
    var cfg = LEVELS[diff || st.diff] || LEVELS.easy;
    st.diff = diff || st.diff;
    st.size = cfg.size;
    st.mines = cfg.mines;
    st.placed = false;
    st.over = false;
    st.won = false;
    st.seconds = 0;
    var len = cfg.size * cfg.size;
    st.board = new Array(len).fill(0);
    st.open = new Array(len).fill(false);
    st.flagged = new Array(len).fill(false);
    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      if (st.placed && !st.over) {
        st.seconds++;
        updateHeader();
      }
    }, 1000);
    render();
  }

  function reveal(idx) {
    if (st.over || st.open[idx] || st.flagged[idx]) return;
    if (!st.placed) placeMines(idx);

    if (st.board[idx] === -1) {
      st.over = true;
      st.won = false;
      for (var i = 0; i < st.board.length; i++) {
        if (st.board[i] === -1) st.open[i] = true;
      }
      render();
      return;
    }

    var queue = [idx];
    while (queue.length) {
      var cur = queue.shift();
      if (st.open[cur] || st.flagged[cur]) continue;
      st.open[cur] = true;
      if (st.board[cur] === 0) {
        neighbors(cur, st.size).forEach(function (nb) {
          if (!st.open[nb] && !st.flagged[nb]) queue.push(nb);
        });
      }
    }

    var openedCount = st.open.filter(Boolean).length;
    if (openedCount === st.board.length - st.mines) {
      st.over = true;
      st.won = true;
      if (best[st.diff] === null || st.seconds < best[st.diff]) {
        best[st.diff] = st.seconds;
        saveBest();
      }
    }
    render();
  }

  function toggleFlag(idx) {
    if (st.over || st.open[idx]) return;
    st.flagged[idx] = !st.flagged[idx];
    render();
  }

  function chordReveal(idx) {
    if (st.over || !st.open[idx] || st.board[idx] <= 0) return;
    var nbs = neighbors(idx, st.size);
    var flagCount = 0;
    for (var i = 0; i < nbs.length; i++) {
      if (st.flagged[nbs[i]]) flagCount++;
    }
    if (flagCount !== st.board[idx]) return;
    for (var j = 0; j < nbs.length; j++) {
      var nb = nbs[j];
      if (!st.open[nb] && !st.flagged[nb]) {
        reveal(nb);
        if (st.over) return;
      }
    }
  }

  function updateHeader() {
    var flags = st.flagged.filter(Boolean).length;
    document.getElementById('msMines').textContent = '💣 ' + TXT.mines + ': ' + (st.mines - flags);
    document.getElementById('msTime').textContent = '⏱ ' + st.seconds + 's';
    var b = best[st.diff];
    document.getElementById('msBest').textContent = '🏆 ' + TXT.best + ': ' + (b === null ? '—' : (b + 's'));
  }

  function render() {
    updateHeader();
    document.querySelectorAll('.ms-diff-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-diff') === st.diff);
    });
    var fb = document.getElementById('msFlagBtn');
    fb.textContent = st.flagMode ? TXT.flagOn : TXT.flagOff;
    fb.classList.toggle('active', st.flagMode);

    var boardEl = document.getElementById('msBoard');
    boardEl.className = 'ms-board sz-' + st.size;
    boardEl.style.gridTemplateColumns = 'repeat(' + st.size + ', 1fr)';

    var html = '';
    for (var i = 0; i < st.board.length; i++) {
      var cls = ['ms-cell'];
      var label = '';
      if (st.open[i]) {
        cls.push('open');
        if (st.board[i] === -1) {
          cls.push('mine');
          label = '💣';
        } else if (st.board[i] > 0) {
          cls.push('ms-n' + st.board[i]);
          label = String(st.board[i]);
        }
      } else if (st.flagged[i]) {
        cls.push('flagged');
        label = '🚩';
      }
      html += '<button type="button" class="' + cls.join(' ') + '" data-idx="' + i + '">' + label + '</button>';
    }
    boardEl.innerHTML = html;

    var ban = document.getElementById('msBanner');
    if (st.over) {
      ban.classList.add('show');
      document.getElementById('msBanTitle').textContent = st.won ? TXT.winTitle : TXT.loseTitle;
      document.getElementById('msBanSub').textContent = st.won ? TXT.winSub.replace('{t}', st.seconds) : TXT.loseSub;
      document.getElementById('msShareBtn').style.display = st.won ? 'inline-block' : 'none';
    } else {
      ban.classList.remove('show');
    }
  }

  var lpTimer = null;
  var suppressClick = false;

  document.addEventListener('touchstart', function (e) {
    var cell = e.target.closest('.ms-cell');
    if (!cell || st.over) return;
    var idx = Number(cell.getAttribute('data-idx'));
    if (st.open[idx]) return;
    suppressClick = false;
    lpTimer = setTimeout(function () {
      lpTimer = null;
      suppressClick = true;
      toggleFlag(idx);
    }, 380);
  }, { passive: true });

  document.addEventListener('touchmove', function () {
    if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
  }, { passive: true });

  document.addEventListener('touchend', function () {
    if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
  }, { passive: true });

  document.addEventListener('click', function (e) {
    var cell = e.target.closest('.ms-cell');
    if (cell) {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      var idx = Number(cell.getAttribute('data-idx'));
      if (st.open[idx]) chordReveal(idx);
      else if (st.flagMode) toggleFlag(idx);
      else reveal(idx);
      return;
    }
    var db = e.target.closest('.ms-diff-btn');
    if (db) start(db.getAttribute('data-diff'));
  });

  document.addEventListener('contextmenu', function (e) {
    var cell = e.target.closest('.ms-cell');
    if (cell) {
      e.preventDefault();
      toggleFlag(Number(cell.getAttribute('data-idx')));
    }
  });

  window.msGame = {
    restart: function () { start(st.diff); },
    toggleFlagMode: function () { st.flagMode = !st.flagMode; render(); },
    share: function () {
      var text = TXT.shareHeader + ' (' + TXT[st.diff] + ')\n💣 ' + st.seconds + 's\n' + location.origin + location.pathname;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          document.getElementById('msBanSub').textContent = TXT.copied;
        });
      }
    }
  };

  loadBest();
  start('easy');
})();
