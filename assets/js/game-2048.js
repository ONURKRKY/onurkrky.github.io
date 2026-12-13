(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var STORAGE_KEY = 'darkrock_2048_v1';

  var TXT_MAP = {
    en: { wonTitle: 'You Reached 2048!', wonDesc: 'Keep pushing for 4096 or start a fresh board.', overTitle: 'Game Over!', overDesc: 'No legal moves left. Final score: {score}', copied: 'Score card copied to clipboard!', shareHeader: 'Darkrock 2048' },
    es: { wonTitle: '¡Llegaste a 2048!', wonDesc: 'Sigue hasta 4096 o empieza una nueva partida.', overTitle: '¡Juego terminado!', overDesc: 'Sin movimientos disponibles. Puntuación final: {score}', copied: '¡Puntuación copiada!', shareHeader: 'Darkrock 2048' },
    de: { wonTitle: '2048 erreicht!', wonDesc: 'Spiele weiter bis 4096 oder starte neu.', overTitle: 'Spiel vorbei!', overDesc: 'Keine Züge mehr möglich. Endstand: {score}', copied: 'Ergebnis kopiert!', shareHeader: 'Darkrock 2048' },
    pt: { wonTitle: 'Você alcançou 2048!', wonDesc: 'Continue até 4096 ou comece um novo jogo.', overTitle: 'Fim de jogo!', overDesc: 'Sem movimentos restantes. Pontuação final: {score}', copied: 'Pontuação copiada!', shareHeader: 'Darkrock 2048' },
    ar: { wonTitle: 'وصلت إلى 2048!', wonDesc: 'واصل نحو 4096 أو ابدأ لوحة جديدة.', overTitle: 'انتهت اللعبة!', overDesc: 'لا توجد حركات متبقية. النتيجة النهائية: {score}', copied: 'تم نسخ النتيجة!', shareHeader: 'Darkrock 2048' },
    tr: { wonTitle: '2048\'e Ulaştınız!', wonDesc: '4096 için devam edebilir veya yeni oyun başlatabilirsiniz.', overTitle: 'Oyun Bitti!', overDesc: 'Yapılacak hamle kalmadı. Skorunuz: {score}', copied: 'Skor kartı panoya kopyalandı!', shareHeader: 'Darkrock 2048' }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.tr;

  var state = {
    size: 4,
    grid: [],
    score: 0,
    best: { 4: 0, 5: 0 },
    moves: 0,
    wonAck: false,
    over: false,
    undo: [],
    lastSpawn: -1
  };

  function emptyGrid(n) {
    return new Array(n * n).fill(0);
  }

  function spawnTile(grid) {
    var empty = [];
    for (var i = 0; i < grid.length; i++) {
      if (grid[i] === 0) empty.push(i);
    }
    if (!empty.length) return -1;
    var pick = empty[Math.floor(Math.random() * empty.length)];
    grid[pick] = Math.random() < 0.9 ? 2 : 4;
    return pick;
  }

  function newGame(size) {
    var n = size || state.size || 4;
    state.size = n;
    state.grid = emptyGrid(n);
    state.score = 0;
    state.moves = 0;
    state.wonAck = false;
    state.over = false;
    state.undo = [];
    spawnTile(state.grid);
    state.lastSpawn = spawnTile(state.grid);
    saveState();
    render();
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.grid) && (parsed.size === 4 || parsed.size === 5)) {
          state = Object.assign(state, parsed);
          if (!state.best || typeof state.best !== 'object') state.best = { 4: 0, 5: 0 };
          render();
          return;
        }
      }
    } catch (_) {}
    newGame(4);
  }

  function slideLine(line) {
    var filtered = line.filter(function (v) { return v !== 0; });
    var out = [];
    var gained = 0;
    for (var i = 0; i < filtered.length; i++) {
      if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
        var merged = filtered[i] * 2;
        out.push(merged);
        gained += merged;
        i++;
      } else {
        out.push(filtered[i]);
      }
    }
    while (out.length < line.length) out.push(0);
    return { line: out, gained: gained };
  }

  function hasMoves(grid, n) {
    for (var i = 0; i < n * n; i++) {
      if (grid[i] === 0) return true;
      var r = Math.floor(i / n), c = i % n;
      if (c + 1 < n && grid[i] === grid[i + 1]) return true;
      if (r + 1 < n && grid[i] === grid[i + n]) return true;
    }
    return false;
  }

  function move(dir) {
    if (state.over) return;
    var n = state.size;
    var prevGrid = state.grid.slice();
    var prevScore = state.score;
    var nextGrid = state.grid.slice();
    var totalGain = 0;
    var changed = false;

    for (var i = 0; i < n; i++) {
      var line = [];
      for (var j = 0; j < n; j++) {
        var idx = 0;
        if (dir === 'left') idx = i * n + j;
        else if (dir === 'right') idx = i * n + (n - 1 - j);
        else if (dir === 'up') idx = j * n + i;
        else if (dir === 'down') idx = (n - 1 - j) * n + i;
        line.push(nextGrid[idx]);
      }
      var res = slideLine(line);
      totalGain += res.gained;
      for (var k = 0; k < n; k++) {
        var idx2 = 0;
        if (dir === 'left') idx2 = i * n + k;
        else if (dir === 'right') idx2 = i * n + (n - 1 - k);
        else if (dir === 'up') idx2 = k * n + i;
        else if (dir === 'down') idx2 = (n - 1 - k) * n + i;
        if (nextGrid[idx2] !== res.line[k]) changed = true;
        nextGrid[idx2] = res.line[k];
      }
    }

    if (!changed) return;

    state.undo.push({ grid: prevGrid, score: prevScore, moves: state.moves });
    if (state.undo.length > 15) state.undo.shift();

    state.grid = nextGrid;
    state.score += totalGain;
    state.moves += 1;
    if (state.score > (state.best[n] || 0)) state.best[n] = state.score;
    state.lastSpawn = spawnTile(state.grid);

    if (!hasMoves(state.grid, n)) state.over = true;
    saveState();
    render();
  }

  function undo() {
    if (!state.undo.length) return;
    var last = state.undo.pop();
    state.grid = last.grid;
    state.score = last.score;
    state.moves = last.moves;
    state.over = false;
    state.lastSpawn = -1;
    saveState();
    render();
  }

  function maxTile() {
    var m = 0;
    for (var i = 0; i < state.grid.length; i++) {
      if (state.grid[i] > m) m = state.grid[i];
    }
    return m;
  }

  function render() {
    var n = state.size;
    document.getElementById('g2Score').textContent = state.score;
    document.getElementById('g2Best').textContent = state.best[n] || 0;
    document.getElementById('g2Max').textContent = maxTile();
    document.getElementById('g2Moves').textContent = state.moves;

    document.querySelectorAll('.g2-size-btn').forEach(function (b) {
      b.classList.toggle('active', Number(b.getAttribute('data-size')) === n);
    });

    var gridEl = document.getElementById('g2Grid');
    gridEl.className = 'g2048-grid size-' + n;
    gridEl.innerHTML = state.grid.map(function (v, idx) {
      var cls = 'g2048-tile' + (idx === state.lastSpawn && v ? ' t-new' : '');
      return '<div class="' + cls + '"' + (v ? (' data-val="' + v + '"') : '') + '>' + (v || '') + '</div>';
    }).join('');

    var ov = document.getElementById('g2Overlay');
    var reached2048 = maxTile() >= 2048 && !state.wonAck && !state.over;
    if (state.over || reached2048) {
      ov.classList.add('show');
      document.getElementById('g2OvTitle').textContent = state.over ? TXT.overTitle : TXT.wonTitle;
      document.getElementById('g2OvDesc').textContent = state.over ? TXT.overDesc.replace('{score}', state.score) : TXT.wonDesc;
      document.getElementById('g2ContBtn').style.display = reached2048 ? 'inline-block' : 'none';
    } else {
      ov.classList.remove('show');
    }
  }

  document.addEventListener('keydown', function (e) {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    var map = {
      ArrowLeft: 'left', a: 'left', A: 'left',
      ArrowRight: 'right', d: 'right', D: 'right',
      ArrowUp: 'up', w: 'up', W: 'up',
      ArrowDown: 'down', s: 'down', S: 'down'
    };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]);
    }
  });

  var frame = document.getElementById('g2Frame');
  if (frame) {
    var sx = 0, sy = 0;
    frame.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    frame.addEventListener('touchend', function (e) {
      if (!e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
      else move(dy > 0 ? 'down' : 'up');
    }, { passive: true });
  }

  window.g2048 = {
    move: move,
    undo: undo,
    newGame: newGame,
    keepPlaying: function () { state.wonAck = true; saveState(); render(); },
    share: function () {
      var text = TXT.shareHeader + ' (' + state.size + 'x' + state.size + ')\n' +
        '🏆 ' + state.score + ' • Tile: ' + maxTile() + ' • Moves: ' + state.moves + '\n' +
        location.origin + location.pathname;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          document.getElementById('g2ShareMsg').textContent = TXT.copied;
        });
      }
    }
  };

  loadState();
})();
