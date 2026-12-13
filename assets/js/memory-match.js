(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var IS_EN = LANG !== 'tr';
  var BEST_KEY = 'darkrock_memory_best_v1';

  var CARDS_POOL = [
    { src: '/assets/images/memory/sym_01.webp', tr: 'Altın Taç', en: 'Royal Crown' },
    { src: '/assets/images/memory/sym_02.webp', tr: 'Fildişi Zarlar', en: 'Ivory Dice' },
    { src: '/assets/images/memory/sym_03.webp', tr: 'Pirinç Pusula', en: 'Brass Compass' },
    { src: '/assets/images/memory/sym_04.webp', tr: 'Zümrüt Mücevher', en: 'Emerald Gem' },
    { src: '/assets/images/memory/sym_05.webp', tr: 'Altın Kum Saati', en: 'Gold Hourglass' },
    { src: '/assets/images/memory/sym_06.webp', tr: 'Satranç Şahı', en: 'Chess King' },
    { src: '/assets/images/memory/sym_07.webp', tr: 'Altın Anahtar', en: 'Golden Key' },
    { src: '/assets/images/memory/sym_08.webp', tr: 'Tavla Pulları', en: 'Backgammon Checkers' },
    { src: '/assets/images/memory/sym_09.webp', tr: 'Altın Kadeh', en: 'Golden Chalice' },
    { src: '/assets/images/memory/sym_10.webp', tr: 'Güneş ve Ay', en: 'Sun & Moon' },
    { src: '/assets/images/memory/sym_11.webp', tr: 'Zümrüt Yonca', en: 'Emerald Clover' },
    { src: '/assets/images/memory/sym_12.webp', tr: 'Altın Maça', en: 'Golden Spade' }
  ];

  var LEVELS = {
    easy: { pairs: 6, cols: 4 },
    medium: { pairs: 8, cols: 4 },
    hard: { pairs: 12, cols: 6 }
  };

  var TXT_MAP = {
    en: { moves: 'Moves', combo: 'Combo', best: 'Best', winTitle: 'All Pairs Matched!', winSub: 'Finished in {m} moves ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Result copied!', shareHeader: 'Darkrock Card Memory' },
    es: { moves: 'Movimientos', combo: 'Racha', best: 'Récord', winTitle: '¡Todas las parejas!', winSub: 'Completado en {m} movimientos ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: '¡Resultado copiado!', shareHeader: 'Darkrock Memoria' },
    de: { moves: 'Züge', combo: 'Serie', best: 'Rekord', winTitle: 'Alle Paare gefunden!', winSub: 'In {m} Zügen ({t}s) gelöst.', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Ergebnis kopiert!', shareHeader: 'Darkrock Memory' },
    pt: { moves: 'Jogadas', combo: 'Sequência', best: 'Recorde', winTitle: 'Todos os pares!', winSub: 'Concluído em {m} jogadas ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Resultado copiado!', shareHeader: 'Darkrock Memória' },
    ar: { moves: 'الحركات', combo: 'سلسلة', best: 'أفضل', winTitle: 'تمت مطابقة الكل!', winSub: 'اكتمل في {m} حركة ({t} ثانية).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'تم نسخ النتيجة!', shareHeader: 'Darkrock لعبة الذاكرة' },
    tr: { moves: 'Hamle', combo: 'Seri', best: 'Rekor', winTitle: 'Tüm Çiftler Eşleşti!', winSub: '{m} hamlede ({t} saniye) tamamladınız.', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Sonuç kopyalandı!', shareHeader: 'Darkrock İskambil Hafıza' }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.tr;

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

  function buildGrid() {
    var cfg = LEVELS[st.diff] || LEVELS.medium;
    var grid = document.getElementById('mmGrid');
    grid.className = 'mm-grid cols-' + cfg.cols;

    grid.innerHTML = st.deck.map(function (c, i) {
      var label = IS_EN ? c.en : c.tr;
      return '<button type="button" class="mm-card" data-idx="' + i + '" aria-label="' + label + '">' +
        '<span class="mm-inner">' +
        '<span class="mm-face mm-back"><span class="mm-back-frame"><span class="mm-back-medallion">✦</span></span></span>' +
        '<span class="mm-face mm-front">' +
        '<img class="mm-sym-img" src="' + c.src + '" alt="' + label + '" width="240" height="320" decoding="async">' +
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
