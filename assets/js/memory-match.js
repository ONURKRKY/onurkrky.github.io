(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var BEST_KEY = 'darkrock_memory_best_v1';

  var CARDS_POOL = [
    { src: '/assets/images/memory/sym_01.webp', tr: 'Altın Taç', en: 'Golden Crown' },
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
    en: { moves: 'Moves', combo: 'Combo', best: 'Best', winTitle: 'All Pairs Matched!', winSub: 'Finished in {m} moves ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Result copied!', shareHeader: 'Darkrock Memory Match 3D' },
    es: { moves: 'Movimientos', combo: 'Racha', best: 'Récord', winTitle: '¡Todas las parejas!', winSub: 'Completado en {m} movimientos ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: '¡Resultado copiado!', shareHeader: 'Darkrock Memoria' },
    de: { moves: 'Züge', combo: 'Serie', best: 'Rekord', winTitle: 'Alle Paare gefunden!', winSub: 'In {m} Zügen ({t}s) gelöst.', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Ergebnis kopiert!', shareHeader: 'Darkrock Memory' },
    pt: { moves: 'Jogadas', combo: 'Sequência', best: 'Recorde', winTitle: 'Todos os pares!', winSub: 'Concluído em {m} jogadas ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Resultado copiado!', shareHeader: 'Darkrock Memória' },
    ar: { moves: 'الحركات', combo: 'سلسلة', best: 'أفضل', winTitle: 'تمت مطابقة الكل!', winSub: 'اكتمل في {m} حركة ({t} ثانية).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'تم نسخ النتيجة!', shareHeader: 'Darkrock لعبة الذاكرة' },
    tr: { moves: 'Hamle', combo: 'Seri', best: 'Rekor', winTitle: 'Tüm Çiftler Eşleşti!', winSub: '{m} hamlede ({t} saniye) tamamladınız.', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Sonuç kopyalandı!', shareHeader: 'Darkrock 3D Hafıza' },
    fr: { moves: 'Coups', combo: 'Série', best: 'Record', winTitle: 'Toutes les Paires Trouvées !', winSub: 'Terminé en {m} coups ({t}s).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Résultat copié !', shareHeader: 'Darkrock Mémoire 3D' },
    ja: { moves: '手数', combo: 'コンボ', best: 'ベスト', winTitle: '全ペア達成！', winSub: '{m}手（{t}秒）でクリアしました！', easy: '4×3', medium: '4×4', hard: '6×4', copied: '結果をコピーしました！', shareHeader: 'Darkrock 3Dメモリー' },
    ru: { moves: 'Ходы', combo: 'Серия', best: 'Рекорд', winTitle: 'Все пары найдены!', winSub: 'Пройдено за {m} ходов ({t}с).', easy: '4×3', medium: '4×4', hard: '6×4', copied: 'Результат скопирован!', shareHeader: 'Darkrock Память 3D' }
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

  // Warm acoustic foley + Golden Bloom FX (zero BGM)
  var SOUND_KEY = 'dr_puzzle_sound';
  var soundEnabled = true;
  try { soundEnabled = localStorage.getItem(SOUND_KEY) !== '0'; } catch (_) {}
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

  function playFlipSound() { warmTone(320, 480, 0.06, 'sine', 0.065, 0); }
  function playMatchChime(combo) {
    var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    var f = scale[Math.min(scale.length - 1, Math.max(0, combo - 1))];
    warmTone(f, f, 0.18, 'sine', 0.11, 0);
    warmTone(f * 1.5, f * 1.5, 0.18, 'triangle', 0.055, 0.04);
  }
  function playMismatchKnock() {
    warmTone(240, 210, 0.09, 'sine', 0.07, 0);
    warmTone(185, 165, 0.12, 'triangle', 0.055, 0.06);
  }
  function playWinFanfare() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      warmTone(f, f, i === 4 ? 0.36 : 0.25, i >= 3 ? 'sine' : 'triangle', 0.12, i * 0.085);
    });
  }

  function injectFx() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('drMmFxStyle')) return;
    var st = document.createElement('style');
    st.id = 'drMmFxStyle';
    st.textContent =
      '.mm-card.just-matched .mm-front{box-shadow:0 0 22px rgba(246,196,69,.78);animation:mmMatchPulse .45s cubic-bezier(.2,1.4,.4,1);}' +
      '@keyframes mmMatchPulse{0%{transform:rotateY(180deg) scale(1);}50%{transform:rotateY(180deg) scale(1.08);}100%{transform:rotateY(180deg) scale(1);}}' +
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
    var top = document.querySelector('.mm-top');
    if (!top || document.getElementById('drMmSoundBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'drMmSoundBtn';
    btn.className = 'pill-btn';
    btn.setAttribute('aria-label', 'Sound');
    if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
    else btn.textContent = soundEnabled ? 'ON' : 'OFF';
    btn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
      if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
      else btn.textContent = soundEnabled ? 'ON' : 'OFF';
      if (soundEnabled) playFlipSound();
    });
    top.appendChild(btn);
  }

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

  var bannerDismissed = false;

  function start(diff) {
    bannerDismissed = false;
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
      if (st.started && !st.won && !(typeof document !== 'undefined' && document.hidden)) {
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
    playFlipSound();
    render();

    if (st.flipped.length === 2) {
      st.moves++;
      var a = st.flipped[0], b = st.flipped[1];
      if (st.deck[a].id === st.deck[b].id) {
        st.matched[a] = true;
        st.matched[b] = true;
        st.combo++;
        st.flipped = [];
        var cards = document.querySelectorAll('#mmGrid .mm-card');
        if (cards[a]) cards[a].classList.add('just-matched');
        if (cards[b]) cards[b].classList.add('just-matched');
        if (st.matched.every(Boolean)) {
          st.won = true;
          if (best[st.diff] === null || st.moves < best[st.diff]) {
            best[st.diff] = st.moves;
            saveBest();
          }
          playWinFanfare();
          triggerBloom(document.getElementById('mmGrid'));
        } else {
          playMatchChime(st.combo);
        }
        render();
      } else {
        st.combo = 0;
        st.locked = true;
        playMismatchKnock();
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
      var label = LANG === 'tr' ? c.tr : c.en;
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
      if (!bannerDismissed) {
        ban.classList.add('show');
        if (!ban.querySelector('.dr-modal-close')) {
          var closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'dr-modal-close';
          closeBtn.setAttribute('aria-label', 'Close');
          if (window.DRIcons) window.DRIcons.set(closeBtn, 'close', '');
          else closeBtn.textContent = '✕';
          closeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            bannerDismissed = true;
            ban.classList.remove('show');
          });
          ban.appendChild(closeBtn);
        }
      }
      document.getElementById('mmBanTitle').textContent = TXT.winTitle;
      document.getElementById('mmBanSub').textContent = TXT.winSub.replace('{m}', st.moves).replace('{t}', st.seconds);
      if (window.DRChallenge) {
        window.DRChallenge.mount(ban, {
          gameId: 'memory',
          rawScore: st.moves,
          displayScore: st.moves + ' ' + TXT.moves,
          unit: 'moves',
          direction: 'lower',
          stats: [
            { label: 'Time', value: st.seconds + 's' },
            { label: 'Grid', value: TXT[st.diff] || st.diff }
          ]
        });
      }
    } else {
      ban.classList.remove('show');
      if (window.DRChallenge) window.DRChallenge.clear(ban);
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
    restart: function () { start(st.diff); }
  };

  mountSoundBtn();
  loadBest();
  start('medium');
})();
