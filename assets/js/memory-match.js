(function () {
  var IS_EN = (document.documentElement.lang || 'tr').toLowerCase().startsWith('en');
  var BEST_KEY = 'darkrock_memory_best_v1';

  var CARDS_POOL = [
    { rank: 'A', suit: '♠', red: false },
    { rank: 'K', suit: '♥', red: true },
    { rank: 'Q', suit: '♦', red: true },
    { rank: 'J', suit: '♣', red: false },
    { rank: '10', suit: '♦', red: true },
    { rank: '2', suit: '♣', red: false },
    { rank: 'A', suit: '♥', red: true },
    { rank: 'K', suit: '♠', red: false },
    { rank: 'Q', suit: '♣', red: false },
    { rank: 'J', suit: '♦', red: true },
    { rank: '9', suit: '♠', red: false },
    { rank: '8', suit: '♥', red: true }
  ];

  var LEVELS = {
    easy: { pairs: 6, cols: 4 },
    medium: { pairs: 8, cols: 4 },
    hard: { pairs: 12, cols: 6 }
  };

  var TXT = IS_EN ? {
    moves: 'Moves', combo: 'Combo', best: 'Best',
    winTitle: 'All Pairs Matched!',
    winSub: 'Finished in {m} moves ({t}s).',
    easy: '4×3', medium: '4×4', hard: '6×4',
    copied: 'Result copied!', shareHeader: 'Darkrock Card Memory'
  } : {
    moves: 'Hamle', combo: 'Seri', best: 'Rekor',
    winTitle: 'Tüm Çiftler Eşleşti!',
    winSub: '{m} hamlede ({t} saniye) tamamladınız.',
    easy: '4×3', medium: '4×4', hard: '6×4',
    copied: 'Sonuç kopyalandı!', shareHeader: 'Darkrock İskambil Hafıza'
  };

  var st = {
    diff: 'medium',
    deck: [],
    flipped: [],
    matched: [],
    locked: false,
    moves: 0,
    combo: 0,
    seconds: 0,
    started: false,
    won: false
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

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function start(diff) {
    st.diff = diff || st.diff;
    var cfg = LEVELS[st.diff] || LEVELS.medium;
    var chosen = shuffle(CARDS_POOL.slice()).slice(0, cfg.pairs);
    var doubled = [];
    chosen.forEach(function (c, i) {
      doubled.push(Object.assign({ id: i }, c));
      doubled.push(Object.assign({ id: i }, c));
    });
    st.deck = shuffle(doubled);
    st.flipped = [];
    st.matched = new Array(st.deck.length).fill(false);
    st.locked = false;
    st.moves = 0;
    st.combo = 0;
    st.seconds = 0;
    st.started = false;
    st.won = false;

    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      if (st.started && !st.won) {
        st.seconds++;
        updateStats();
      }
    }, 1000);
    buildGrid();
    render();
  }

  function updateStats() {
    document.getElementById('mmMoves').textContent = TXT.moves + ': ' + st.moves;
    document.getElementById('mmTime').textContent = '⏱ ' + st.seconds + 's';
    document.getElementById('mmCombo').textContent = '🔥 ' + TXT.combo + ': ×' + st.combo;
    var b = best[st.diff];
    document.getElementById('mmBest').textContent = '🏆 ' + TXT.best + ': ' + (b === null ? '—' : (b + ' ' + TXT.moves.toLowerCase()));
  }

  function flip(idx) {
    if (st.locked || st.won || st.matched[idx] || st.flipped.indexOf(idx) !== -1) return;
    st.started = true;
    st.flipped.push(idx);
    render();

    if (st.flipped.length === 2) {
      st.moves++;
      var a = st.flipped[0], b = st.flipped[1];
      if (st.deck[a].id === st.deck[b].id) {
        st.matched[a] = true;
        st.matched[b] = true;
        st.combo++;
        st.flipped = [];
        if (st.matched.every(Boolean)) {
          st.won = true;
          if (best[st.diff] === null || st.moves < best[st.diff]) {
            best[st.diff] = st.moves;
            saveBest();
          }
        }
        render();
      } else {
        st.combo = 0;
        st.locked = true;
        setTimeout(function () {
          st.flipped = [];
          st.locked = false;
          render();
        }, 720);
      }
    }
  }

  function courtSvg(rank) {
    if (rank === 'K') {
      return '<svg class="mm-court-icon" viewBox="0 0 32 32" aria-hidden="true">' +
        '<path d="M5 23h22l2-12-7 5-6-9-6 9-7-5 2 12z" fill="#D4AF37" stroke="#78350F" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<rect x="5" y="25" width="22" height="3" rx="1.2" fill="#B45309"/>' +
        '</svg>';
    }
    if (rank === 'Q') {
      return '<svg class="mm-court-icon" viewBox="0 0 32 32" aria-hidden="true">' +
        '<path d="M6 23h20l2-10-6 4-6-8-6 8-6-4 2 10z" fill="#F59E0B" stroke="#78350F" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<circle cx="16" cy="7" r="2" fill="#FFE082"/><circle cx="7" cy="11" r="1.6" fill="#FFE082"/><circle cx="25" cy="11" r="1.6" fill="#FFE082"/>' +
        '</svg>';
    }
    return '<svg class="mm-court-icon" viewBox="0 0 32 32" aria-hidden="true">' +
      '<path d="M16 4l8 5v7c0 6-3.5 10-8 12-4.5-2-8-6-8-12V9l8-5z" fill="#D4AF37" stroke="#78350F" stroke-width="1.4"/>' +
      '<path d="M16 9l3 5-3 5-3-5 3-5z" fill="#FFFDF8"/>' +
      '</svg>';
  }

  function renderCenter(c) {
    if (c.rank === 'K' || c.rank === 'Q' || c.rank === 'J') {
      return '<span class="mm-center court">' + courtSvg(c.rank) + '<span class="mm-center-suit">' + c.suit + '</span></span>';
    }
    if (c.rank === 'A') {
      return '<span class="mm-center ace"><span class="mm-center-suit">' + c.suit + '</span></span>';
    }
    var count = parseInt(c.rank, 10) || 2;
    var pipsCount = count === 2 ? 2 : (count >= 8 ? 6 : 4);
    var pips = '';
    for (var p = 0; p < pipsCount; p++) pips += '<span>' + c.suit + '</span>';
    return '<span class="mm-center"><span class="mm-pips' + (pipsCount === 2 ? ' pips-2' : '') + '">' + pips + '</span></span>';
  }

  function buildGrid() {
    var cfg = LEVELS[st.diff] || LEVELS.medium;
    var grid = document.getElementById('mmGrid');
    grid.className = 'mm-grid cols-' + cfg.cols;

    grid.innerHTML = st.deck.map(function (c, i) {
      var corner = '<span class="mm-corner-rank">' + c.rank + '</span><span class="mm-corner-suit">' + c.suit + '</span>';
      return '<button type="button" class="mm-card" data-idx="' + i + '" aria-label="Card ' + (i + 1) + '">' +
        '<span class="mm-inner">' +
        '<span class="mm-face mm-back"><span class="mm-back-frame"><span class="mm-back-medallion">✦</span></span></span>' +
        '<span class="mm-face mm-front' + (c.red ? ' red' : '') + '">' +
        '<span class="mm-corner tl">' + corner + '</span>' +
        renderCenter(c) +
        '<span class="mm-corner br">' + corner + '</span>' +
        '</span></span></button>';
    }).join('');
  }

  function render() {
    updateStats();
    document.querySelectorAll('.mm-diff-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-diff') === st.diff);
    });

    var cards = document.querySelectorAll('#mmGrid .mm-card');
    for (var i = 0; i < cards.length; i++) {
      var isFlip = st.flipped.indexOf(i) !== -1;
      var isMatch = st.matched[i];
      cards[i].classList.toggle('flipped', isFlip);
      cards[i].classList.toggle('matched', isMatch);
    }

    var ban = document.getElementById('mmBanner');
    if (st.won) {
      ban.classList.add('show');
      document.getElementById('mmBanTitle').textContent = TXT.winTitle;
      document.getElementById('mmBanSub').textContent = TXT.winSub.replace('{m}', st.moves).replace('{t}', st.seconds);
    } else {
      ban.classList.remove('show');
    }
  }

  document.addEventListener('click', function (e) {
    var card = e.target.closest('.mm-card');
    if (card) {
      flip(Number(card.getAttribute('data-idx')));
      return;
    }
    var db = e.target.closest('.mm-diff-btn');
    if (db) start(db.getAttribute('data-diff'));
  });

  window.mmGame = {
    restart: function () { start(st.diff); },
    share: function () {
      var text = TXT.shareHeader + ' (' + TXT[st.diff] + ')\n🃏 ' + st.moves + ' ' + TXT.moves + ' • ⏱ ' + st.seconds + 's\n' + location.origin + location.pathname;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          document.getElementById('mmBanSub').textContent = TXT.copied;
        });
      }
    }
  };

  loadBest();
  start('medium');
})();
