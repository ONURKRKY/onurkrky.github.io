(function () {
  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var STORAGE_KEY = 'darkrock_2048_v1';

  var TXT_MAP = {
    en: { wonTitle: 'You Reached 2048!', wonDesc: 'Keep pushing for 4096 or start a fresh board.', overTitle: 'Game Over!', overDesc: 'No legal moves left. Final score: {score}', copied: 'Score card copied to clipboard!', shareHeader: 'Darkrock 2048' },
    es: { wonTitle: '¡Llegaste a 2048!', wonDesc: 'Sigue hasta 4096 o empieza una nueva partida.', overTitle: '¡Juego terminado!', overDesc: 'Sin movimientos disponibles. Puntuación final: {score}', copied: '¡Puntuación copiada!', shareHeader: 'Darkrock 2048' },
    de: { wonTitle: '2048 erreicht!', wonDesc: 'Spiele weiter bis 4096 oder starte neu.', overTitle: 'Spiel vorbei!', overDesc: 'Keine Züge mehr möglich. Endstand: {score}', copied: 'Ergebnis kopiert!', shareHeader: 'Darkrock 2048' },
    pt: { wonTitle: 'Você alcançou 2048!', wonDesc: 'Continue até 4096 ou comece um novo jogo.', overTitle: 'Fim de jogo!', overDesc: 'Sem movimentos restantes. Pontuação final: {score}', copied: 'Pontuação copiada!', shareHeader: 'Darkrock 2048' },
    ar: { wonTitle: 'وصلت إلى 2048!', wonDesc: 'واصل نحو 4096 أو ابدأ لوحة جديدة.', overTitle: 'انتهت اللعبة!', overDesc: 'لا توجد حركات متبقية. النتيجة النهائية: {score}', copied: 'تم نسخ النتيجة!', shareHeader: 'Darkrock 2048' },
    tr: { wonTitle: '2048\'e Ulaştınız!', wonDesc: '4096 için devam edebilir veya yeni oyun başlatabilirsiniz.', overTitle: 'Oyun Bitti!', overDesc: 'Yapılacak hamle kalmadı. Skorunuz: {score}', copied: 'Skor kartı panoya kopyalandı!', shareHeader: 'Darkrock 2048' },
    fr: { wonTitle: '2048 Atteint !', wonDesc: 'Continuez vers 4096 ou lancez une nouvelle partie.', overTitle: 'Partie Terminée !', overDesc: 'Plus aucun coup possible. Score final : {score}', copied: 'Score copié !', shareHeader: 'Darkrock 2048' },
    ja: { wonTitle: '2048 達成！', wonDesc: '4096を目指して続けるか、新しいゲームを始めましょう。', overTitle: 'ゲームオーバー！', overDesc: '動かせるタイルがありません。最終スコア: {score}', copied: 'スコアをコピーしました！', shareHeader: 'Darkrock 2048' },
    ru: { wonTitle: 'Вы собрали 2048!', wonDesc: 'Продолжайте до 4096 или начните новую игру.', overTitle: 'Игра окончена!', overDesc: 'Ходов больше нет. Итоговый счёт: {score}', copied: 'Результат скопирован!', shareHeader: 'Darkrock 2048' }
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
    lastSpawn: -1,
    merged: []
  };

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

  function playSlideTick() { warmTone(190, 240, 0.055, 'sine', 0.055, 0); }
  function playMergeChime(maxMerged) {
    var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    var step = Math.min(scale.length - 1, Math.max(0, Math.round(Math.log2(Math.max(4, maxMerged))) - 2));
    var f = scale[step];
    warmTone(f, f * 1.01, 0.18, 'sine', 0.11, 0);
    warmTone(f * 1.5, f * 1.5, 0.14, 'triangle', 0.05, 0.022);
  }
  function playWinFanfare() {
    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      warmTone(f, f, i === 4 ? 0.36 : 0.24, i >= 3 ? 'sine' : 'triangle', 0.12, i * 0.08);
    });
  }
  function playSoftLoss() {
    [329.63, 293.66, 261.63, 220.0].forEach(function (f, i) {
      warmTone(f, f * 0.992, i === 3 ? 0.38 : 0.24, 'sine', 0.11, i * 0.095);
    });
  }

  function injectFx() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('drG2FxStyle')) return;
    var st = document.createElement('style');
    st.id = 'drG2FxStyle';
    st.textContent =
      '.g2048-tile.t-merge{animation:g2MergePop .22s cubic-bezier(.2,1.45,.4,1);box-shadow:0 0 18px rgba(246,196,69,.55);}' +
      '@keyframes g2MergePop{0%{transform:scale(.9);}50%{transform:scale(1.13);}100%{transform:scale(1);}}' +
      '.dr-pz-bloom{position:absolute;left:50%;top:50%;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(255,224,130,.52) 0%,rgba(246,196,69,.2) 48%,rgba(246,196,69,0) 75%);transform:translate(-50%,-50%) scale(.4);pointer-events:none;z-index:25;animation:drPzBloom .92s cubic-bezier(.16,.84,.3,1) forwards;}' +
      '@keyframes drPzBloom{0%{opacity:0;transform:translate(-50%,-50%) scale(.35);}25%{opacity:1;}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2);}}' +
      '.dr-pz-star{position:absolute;width:6px;height:6px;border-radius:50%;pointer-events:none;z-index:26;box-shadow:0 0 9px currentColor;animation:drPzRise 1.35s cubic-bezier(.16,.72,.3,1) forwards;}' +
      '@keyframes drPzRise{0%{opacity:0;transform:translate(0,0) scale(.4);}22%{opacity:.95;}100%{opacity:0;transform:translate(var(--tx,0px),var(--ty,-130px)) scale(.2);}}';
    document.head.appendChild(st);
  }

  function triggerBloom(container) {
    if (!container || typeof document === 'undefined' || !document.createElement) return;
    injectFx();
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
    var top = document.querySelector('.g2048-top');
    if (!top || document.getElementById('drG2SoundBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'drG2SoundBtn';
    btn.className = 'pill-btn';
    btn.setAttribute('aria-label', 'Sound');
    if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
    else btn.textContent = soundEnabled ? 'ON' : 'OFF';
    btn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
      if (window.DRIcons) window.DRIcons.setSound(btn, soundEnabled);
      else btn.textContent = soundEnabled ? 'ON' : 'OFF';
      if (soundEnabled) playSlideTick();
    });
    top.appendChild(btn);
  }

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
    state.merged = [];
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
    var mergedIndices = [];
    var maxMergedVal = 0;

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
        if (nextGrid[idx2] !== res.line[k]) {
          changed = true;
          if (res.line[k] > 0 && res.gained > 0 && res.line[k] !== line[k]) {
            mergedIndices.push(idx2);
            if (res.line[k] > maxMergedVal) maxMergedVal = res.line[k];
          }
        }
        nextGrid[idx2] = res.line[k];
      }
    }

    if (!changed) return;

    state.undo.push({ grid: prevGrid, score: prevScore, moves: state.moves });
    if (state.undo.length > 15) state.undo.shift();

    var hadWonBefore = maxTile() >= 2048;
    state.grid = nextGrid;
    state.score += totalGain;
    state.moves += 1;
    state.merged = mergedIndices;
    if (state.score > (state.best[n] || 0)) state.best[n] = state.score;
    state.lastSpawn = spawnTile(state.grid);

    if (!hasMoves(state.grid, n)) state.over = true;
    saveState();
    render();

    if (state.over) {
      playSoftLoss();
    } else if (!hadWonBefore && maxTile() >= 2048) {
      playWinFanfare();
      triggerBloom(document.getElementById('g2Frame'));
    } else if (totalGain > 0) {
      playMergeChime(maxMergedVal);
    } else {
      playSlideTick();
    }
  }

  function undo() {
    if (!state.undo.length) return;
    var last = state.undo.pop();
    state.grid = last.grid;
    state.score = last.score;
    state.moves = last.moves;
    state.over = false;
    state.lastSpawn = -1;
    state.merged = [];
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
    var mergedList = Array.isArray(state.merged) ? state.merged : [];
    gridEl.innerHTML = state.grid.map(function (v, idx) {
      var isMerged = v && mergedList.indexOf(idx) !== -1;
      var cls = 'g2048-tile' + (idx === state.lastSpawn && v ? ' t-new' : '') + (isMerged ? ' t-merge' : '');
      return '<div class="' + cls + '"' + (v ? (' data-val="' + v + '"') : '') + '>' + (v || '') + '</div>';
    }).join('');

    var ov = document.getElementById('g2Overlay');
    var reached2048 = maxTile() >= 2048 && !state.wonAck && !state.over;
    if (state.over || reached2048) {
      ov.classList.add('show');
      document.getElementById('g2OvTitle').textContent = state.over ? TXT.overTitle : TXT.wonTitle;
      document.getElementById('g2OvDesc').textContent = state.over ? TXT.overDesc.replace('{score}', state.score) : TXT.wonDesc;
      document.getElementById('g2ContBtn').style.display = reached2048 ? 'inline-block' : 'none';
      if (window.DRChallenge) {
        window.DRChallenge.mount(ov, {
          gameId: '2048',
          rawScore: state.score,
          displayScore: String(state.score),
          unit: 'pts',
          direction: 'higher',
          stats: [
            { label: 'Max Tile', value: String(maxTile()) },
            { label: 'Moves', value: String(state.moves) }
          ]
        });
      }
    } else {
      ov.classList.remove('show');
      if (window.DRChallenge) window.DRChallenge.clear(ov);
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
    keepPlaying: function () { state.wonAck = true; saveState(); render(); }
  };

  mountSoundBtn();
  loadState();
})();
