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
    tr: { mines: 'Mayın', best: 'Rekor', flagOn: '🚩 Bayrak Modu: AÇIK', flagOff: '🚩 Bayrak Modu: KAPALI', winTitle: 'Tebrikler, Tarla Temizlendi!', winSub: '{t} saniyede tamamladınız.', loseTitle: 'Mayına Bastınız!', loseSub: 'Yeni Oyun ile tekrar deneyin.', easy: 'Kolay', medium: 'Orta', hard: 'Zor', copied: 'Skor kopyalandı!', shareHeader: 'Darkrock Mayın Tarlası' },
    fr: { mines: 'Mines', best: 'Record', flagOn: '🚩 Mode Drapeau : OUI', flagOff: '🚩 Mode Drapeau : NON', winTitle: 'Champ Déminé !', winSub: 'Résolu en {t}s.', loseTitle: 'Boum ! Une Mine !', loseSub: 'Appuyez sur Nouvelle Partie.', easy: 'Facile', medium: 'Moyen', hard: 'Difficile', copied: 'Résultat copié !', shareHeader: 'Darkrock Démineur' },
    ja: { mines: '地雷', best: 'ベスト', flagOn: '🚩 旗モード: ON', flagOff: '🚩 旗モード: OFF', winTitle: 'クリアおめでとう！', winSub: '{t}秒でクリアしました。', loseTitle: '地雷を踏みました！', loseSub: '新しいゲームで再挑戦しよう。', easy: '初級', medium: '中級', hard: '上級', copied: '結果をコピーしました！', shareHeader: 'Darkrock マインスイーパー' },
    ru: { mines: 'Мины', best: 'Рекорд', flagOn: '🚩 Флажки: ВКЛ', flagOff: '🚩 Флажки: ВЫКЛ', winTitle: 'Поле разминировано!', winSub: 'Решено за {t}с.', loseTitle: 'Бум! Вы наткнулись на мину', loseSub: 'Нажмите «Новая игра», чтобы повторить.', easy: 'Легко', medium: 'Средне', hard: 'Сложно', copied: 'Результат скопирован!', shareHeader: 'Darkrock Сапёр' }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.tr;

  // Chunky 3D Naval Mine SVG (zero duplicate <defs> IDs)
  var SVG_MINE_BODY =
    '<g>' +
      '<rect x="15.9" y="2.4" width="4.2" height="31.2" rx="2.1" fill="#1E293B"/>' +
      '<rect x="2.4" y="15.9" width="31.2" height="4.2" rx="2.1" fill="#1E293B"/>' +
      '<rect x="15.9" y="3.4" width="4.2" height="29.2" rx="2.1" fill="#1E293B" transform="rotate(45 18 18)"/>' +
      '<rect x="15.9" y="3.4" width="4.2" height="29.2" rx="2.1" fill="#1E293B" transform="rotate(-45 18 18)"/>' +
    '</g>' +
    '<g fill="#94A3B8">' +
      '<circle cx="18" cy="3.8" r="1.25"/><circle cx="18" cy="32.2" r="1.25"/>' +
      '<circle cx="3.8" cy="18" r="1.25"/><circle cx="32.2" cy="18" r="1.25"/>' +
      '<circle cx="8" cy="8" r="1.1"/><circle cx="28" cy="8" r="1.1"/>' +
      '<circle cx="8" cy="28" r="1.1"/><circle cx="28" cy="28" r="1.1"/>' +
    '</g>' +
    '<circle cx="18" cy="18" r="10.2" fill="#1E293B" stroke="#0F172A" stroke-width="1.2"/>' +
    '<circle cx="16.6" cy="16.4" r="7.8" fill="#334155"/>' +
    '<ellipse cx="14.6" cy="13.6" rx="3.8" ry="2.2" transform="rotate(-28 14.6 13.6)" fill="#64748B" fill-opacity="0.55"/>' +
    '<g fill="#94A3B8">' +
      '<circle cx="18" cy="10.8" r="0.9"/><circle cx="25.2" cy="18" r="0.9"/>' +
      '<circle cx="18" cy="25.2" r="0.9"/><circle cx="10.8" cy="18" r="0.9"/>' +
    '</g>' +
    '<circle cx="18" cy="18" r="3.6" fill="#991B1B"/>' +
    '<circle cx="18" cy="18" r="2.4" fill="#EF4444"/>' +
    '<circle cx="17.3" cy="17.3" r="0.9" fill="#FECACA"/>';

  var SVG_MINE =
    '<svg class="ms-ico-svg" viewBox="0 0 36 36" aria-hidden="true">' +
      SVG_MINE_BODY +
    '</svg>';

  var SVG_MINE_BOOM =
    '<svg class="ms-ico-svg" viewBox="0 0 36 36" aria-hidden="true">' +
      '<polygon points="18,0.5 21.8,9.8 31.4,4.8 26.8,14.2 35.5,18 26.8,21.8 31.4,31.2 21.8,26.2 18,35.5 14.2,26.2 4.6,31.2 9.2,21.8 0.5,18 9.2,14.2 4.6,4.8 14.2,9.8" fill="#FDE047" stroke="#F97316" stroke-width="1" stroke-linejoin="round"/>' +
      SVG_MINE_BODY +
    '</svg>';

  // Sculpted 3D 2-Fold Pennant Flag SVG
  var SVG_FLAG_BODY =
    '<path d="M8 29.5 C10 26.2 22 26.2 24 29.5 Z" fill="#334155" stroke="#1E293B" stroke-width="1"/>' +
    '<rect x="10.2" y="6.5" width="2.6" height="22" rx="1.3" fill="#F8FAFC" stroke="#475569" stroke-width="0.9"/>' +
    '<circle cx="11.5" cy="5.8" r="2.1" fill="#F59E0B" stroke="#B45309" stroke-width="0.8"/>' +
    '<path d="M19 11.5 L28.5 14.2 L19 19.2 Z" fill="#B91C1C"/>' +
    '<path d="M12.5 7.2 C17.5 6.2 20.5 9.2 25.5 8.8 L22.5 14.2 C18.5 15.2 16.5 17.5 12.5 17.2 Z" fill="#EF4444" stroke="#FFFFFF" stroke-width="0.9" stroke-linejoin="round"/>' +
    '<path d="M13.5 8.6 C16.8 8.0 19.2 9.6 22.8 9.6 L21.8 11.5 C18.8 11.4 16.6 10.6 13.5 11.0 Z" fill="#FCA5A5" fill-opacity="0.55"/>';

  var SVG_FLAG =
    '<svg class="ms-ico-svg" viewBox="0 0 36 36" aria-hidden="true">' +
      SVG_FLAG_BODY +
    '</svg>';

  var SVG_WRONG_FLAG =
    '<svg class="ms-ico-svg" viewBox="0 0 36 36" aria-hidden="true">' +
      SVG_FLAG_BODY +
      '<g stroke-linecap="round">' +
        '<line x1="7" y1="7" x2="29" y2="29" stroke="#FFFFFF" stroke-width="4.4"/>' +
        '<line x1="29" y1="7" x2="7" y2="29" stroke="#FFFFFF" stroke-width="4.4"/>' +
        '<line x1="7" y1="7" x2="29" y2="29" stroke="#DC2626" stroke-width="2.6"/>' +
        '<line x1="29" y1="7" x2="7" y2="29" stroke="#DC2626" stroke-width="2.6"/>' +
      '</g>' +
    '</svg>';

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
    flagged: [],
    lastOpened: [],
    openDelays: {},
    mineDelays: {},
    lastFlagged: -1,
    justExploded: false,
    boomIdx: -1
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

  function playOpenSound(cnt) {
    warmTone(480, 540, 0.065, 'sine', 0.08, 0);
    if (cnt >= 5) warmTone(659.25, 783.99, 0.12, 'triangle', 0.06, 0.032);
  }
  function playFlagSound(on) { warmTone(on ? 660 : 440, on ? 784 : 360, 0.07, 'triangle', 0.075, 0); }
  function playMineSound() {
    warmTone(125, 48, 0.28, 'sine', 0.15, 0);
    [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
      warmTone(f, f * 0.992, i === 3 ? 0.36 : 0.24, 'sine', 0.1, 0.06 + i * 0.095);
    });
  }
  function playWinFanfare() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      warmTone(f, f, i === 4 ? 0.36 : 0.25, i >= 3 ? 'sine' : 'triangle', 0.12, i * 0.085);
    });
  }

  function injectFx() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('drMsFxStyle')) return;
    var st = document.createElement('style');
    st.id = 'drMsFxStyle';
    st.textContent =
      '.ms-cell.ms-just-open{animation:msWaveOpen .22s cubic-bezier(.2,1.3,.4,1) both;animation-delay:var(--ms-delay,0ms);}' +
      '@keyframes msWaveOpen{0%{transform:scale(.76);opacity:.45;}100%{transform:scale(1);opacity:1;}}' +
      '.ms-cell.ms-boom{box-shadow:0 0 18px rgba(225,29,72,.55);animation:msBoomPulse .44s ease-out both;}' +
      '@keyframes msBoomPulse{0%{transform:scale(1.22);}100%{transform:scale(1);}}' +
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
    var bar = document.querySelector('.ms-toolbar');
    if (!bar || document.getElementById('drMsSoundBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'drMsSoundBtn';
    btn.className = 'pill-btn';
    btn.setAttribute('aria-label', 'Sound');
    if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
    else btn.textContent = soundEnabled ? 'ON' : 'OFF';
    btn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
      if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
      else btn.textContent = soundEnabled ? 'ON' : 'OFF';
      if (soundEnabled) playFlagSound(true);
    });
    bar.appendChild(btn);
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

  var timerId = null;
  var loseModalTimer = null;
  var bannerDismissed = false;

  function start(diff) {
    bannerDismissed = false;
    if (loseModalTimer) { clearTimeout(loseModalTimer); loseModalTimer = null; }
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
    st.lastOpened = [];
    st.openDelays = {};
    st.mineDelays = {};
    st.lastFlagged = -1;
    st.justExploded = false;
    st.boomIdx = -1;
    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      if (st.placed && !st.over && !(typeof document !== 'undefined' && document.hidden)) {
        st.seconds++;
        updateHeader();
      }
    }, 1000);
    render();
  }

  function reveal(idx) {
    if (st.over || st.open[idx] || st.flagged[idx]) return;
    if (!st.placed) placeMines(idx);

    st.lastFlagged = -1;
    st.openDelays = {};
    st.mineDelays = {};

    var r0 = Math.floor(idx / st.size);
    var c0 = idx % st.size;

    if (st.board[idx] === -1) {
      st.over = true;
      st.won = false;
      st.boomIdx = idx;
      st.justExploded = true;
      st.lastOpened = [];
      for (var i = 0; i < st.board.length; i++) {
        if (st.board[i] === -1 && !st.flagged[i]) {
          st.open[i] = true;
          var ri = Math.floor(i / st.size);
          var ci = i % st.size;
          st.mineDelays[i] = (i === idx) ? 0 : Math.min(500, 75 + Math.round(Math.hypot(ri - r0, ci - c0) * 38));
        }
      }
      try { if (navigator.vibrate) navigator.vibrate(35); } catch (_) {}
      playMineSound();
      if (loseModalTimer) clearTimeout(loseModalTimer);
      loseModalTimer = setTimeout(function () {
        loseModalTimer = null;
        if (st.over && !st.won && !bannerDismissed) render();
      }, 650);
      render();
      return;
    }

    var openedNow = [];
    var queue = [idx];
    while (queue.length) {
      var cur = queue.shift();
      if (st.open[cur] || st.flagged[cur]) continue;
      st.open[cur] = true;
      openedNow.push(cur);
      var rc = Math.floor(cur / st.size);
      var cc = cur % st.size;
      st.openDelays[cur] = Math.min(260, Math.round(Math.hypot(rc - r0, cc - c0) * 20));
      if (st.board[cur] === 0) {
        neighbors(cur, st.size).forEach(function (nb) {
          if (!st.open[nb] && !st.flagged[nb]) queue.push(nb);
        });
      }
    }
    st.lastOpened = openedNow;

    var openedCount = st.open.filter(Boolean).length;
    if (openedCount === st.board.length - st.mines) {
      st.over = true;
      st.won = true;
      if (best[st.diff] === null || st.seconds < best[st.diff]) {
        best[st.diff] = st.seconds;
        saveBest();
      }
      playWinFanfare();
      triggerBloom(document.getElementById('msBoard'));
    } else if (openedNow.length > 0) {
      playOpenSound(openedNow.length);
    }
    render();
  }

  function toggleFlag(idx) {
    if (st.over || st.open[idx]) return;
    st.flagged[idx] = !st.flagged[idx];
    st.lastOpened = [];
    st.openDelays = {};
    st.lastFlagged = st.flagged[idx] ? idx : -1;
    playFlagSound(st.flagged[idx]);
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
    var flagLbl = st.flagMode ? TXT.flagOn : TXT.flagOff;
    if (window.DRIcons) window.DRIcons.set(fb, 'flag', flagLbl);
    else fb.textContent = flagLbl;
    fb.classList.toggle('active', st.flagMode);

    var boardEl = document.getElementById('msBoard');
    boardEl.className = 'ms-board sz-' + st.size + (st.justExploded ? ' ms-shake' : '');
    if (st.justExploded) st.justExploded = false;
    boardEl.style.gridTemplateColumns = 'repeat(' + st.size + ', 1fr)';

    var html = '';
    var openedMap = {};
    if (Array.isArray(st.lastOpened)) {
      for (var lo = 0; lo < st.lastOpened.length; lo++) openedMap[st.lastOpened[lo]] = true;
    }
    for (var i = 0; i < st.board.length; i++) {
      var cls = ['ms-cell'];
      if ((Math.floor(i / st.size) + (i % st.size)) % 2 === 1) cls.push('alt');
      var label = '';
      var styleAttr = '';
      if (st.open[i]) {
        cls.push('open');
        if (openedMap[i]) {
          cls.push('ms-just-open');
          if (st.openDelays && st.openDelays[i]) {
            styleAttr = ' style="--ms-delay:' + st.openDelays[i] + 'ms"';
          }
        }
        if (st.board[i] === -1) {
          cls.push('mine');
          if (i === st.boomIdx) {
            cls.push('ms-boom');
            label = SVG_MINE_BOOM;
          } else {
            label = SVG_MINE;
          }
          if (st.mineDelays && st.mineDelays[i]) {
            styleAttr = ' style="--ms-delay:' + st.mineDelays[i] + 'ms"';
          }
        } else if (st.board[i] > 0) {
          cls.push('ms-n' + st.board[i]);
          label = String(st.board[i]);
        }
      } else if (st.flagged[i]) {
        if (st.over && !st.won && st.board[i] !== -1) {
          cls.push('open', 'wrong-flag');
          label = SVG_WRONG_FLAG;
        } else {
          cls.push('flagged');
          if (st.over && st.board[i] === -1) cls.push('safe-flag');
          if (i === st.lastFlagged) cls.push('flag-pop');
          label = SVG_FLAG;
        }
      }
      html += '<button type="button" class="' + cls.join(' ') + '" data-idx="' + i + '"' + styleAttr + '>' + label + '</button>';
    }
    boardEl.innerHTML = html;

    var ban = document.getElementById('msBanner');
    if (st.over) {
      if (!bannerDismissed && (st.won || !loseModalTimer)) {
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
      } else if (!st.won && loseModalTimer) {
        ban.classList.remove('show');
      }
      document.getElementById('msBanTitle').textContent = st.won ? TXT.winTitle : TXT.loseTitle;
      var openedSafe = 0;
      for (var oi = 0; oi < st.open.length; oi++) {
        if (st.open[oi] && st.board[oi] !== -1) openedSafe++;
      }
      var totalSafe = st.board.length - st.mines;
      document.getElementById('msBanSub').textContent = st.won
        ? TXT.winSub.replace('{t}', st.seconds)
        : (TXT.loseSub + ' • ' + openedSafe + '/' + totalSafe + ' (' + st.seconds + 's)');
      if (window.DRChallenge) {
        if (st.won) {
          window.DRChallenge.mount(ban, {
            gameId: 'minesweeper',
            rawScore: st.seconds,
            displayScore: st.seconds + 's',
            unit: 's',
            direction: 'lower',
            stats: [
              { label: 'Mode', value: TXT[st.diff] || st.diff },
              { label: TXT.mines, value: String(st.mines) }
            ]
          });
        } else {
          window.DRChallenge.mount(ban, {
            gameId: 'minesweeper',
            rawScore: 0,
            inviteOnly: true
          });
        }
      }
    } else {
      ban.classList.remove('show');
      if (window.DRChallenge) window.DRChallenge.clear(ban);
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
    toggleFlagMode: function () { st.flagMode = !st.flagMode; render(); }
  };

  mountSoundBtn();
  loadBest();
  start('easy');
})();
