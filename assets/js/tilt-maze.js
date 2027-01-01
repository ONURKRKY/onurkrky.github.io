/* Darkrock Tilt Maze — slide-until-wall logic puzzle (seeded levels, BFS-verified par, soft-matte ice theme) */
(function () {
  'use strict';

  var LANG = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  var STORAGE_KEY = 'darkrock_tilt_maze_v1';
  var SOUND_KEY = 'dr_puzzle_sound';

  var TXT_MAP = {
    en: { winTitle: 'Level Complete!', winDesc: 'Solved in {m} moves — par {p}.', perfect: 'Perfect route!', hinted: 'Hint used: max 2 stars.', level: 'Level' },
    tr: { winTitle: 'Seviye Tamam!', winDesc: '{m} hamlede çözdün — par {p}.', perfect: 'Kusursuz rota!', hinted: 'İpucu kullanıldı: en fazla 2 yıldız.', level: 'Seviye' },
    es: { winTitle: '¡Nivel completado!', winDesc: 'Resuelto en {m} movimientos — par {p}.', perfect: '¡Ruta perfecta!', hinted: 'Pista usada: máximo 2 estrellas.', level: 'Nivel' },
    de: { winTitle: 'Level geschafft!', winDesc: 'In {m} Zügen gelöst — Par {p}.', perfect: 'Perfekte Route!', hinted: 'Hinweis genutzt: max. 2 Sterne.', level: 'Level' },
    pt: { winTitle: 'Nível concluído!', winDesc: 'Resolvido em {m} movimentos — par {p}.', perfect: 'Rota perfeita!', hinted: 'Dica usada: no máximo 2 estrelas.', level: 'Nível' },
    ar: { winTitle: 'اكتمل المستوى!', winDesc: 'تم الحل في {m} حركة — الحد الأمثل {p}.', perfect: 'مسار مثالي!', hinted: 'تم استخدام تلميح: حد أقصى نجمتان.', level: 'المستوى' },
    fr: { winTitle: 'Niveau terminé !', winDesc: 'Résolu en {m} coups — par {p}.', perfect: 'Parcours parfait !', hinted: 'Indice utilisé : 2 étoiles max.', level: 'Niveau' },
    ja: { winTitle: 'レベルクリア！', winDesc: '{m}手でクリア — パーは{p}手。', perfect: 'パーフェクト！', hinted: 'ヒント使用：星は最大2つ。', level: 'レベル' },
    ru: { winTitle: 'Уровень пройден!', winDesc: 'Решено за {m} ходов — пар {p}.', perfect: 'Идеальный маршрут!', hinted: 'Подсказка: максимум 2 звезды.', level: 'Уровень' }
  };
  var TXT = TXT_MAP[LANG] || TXT_MAP.en;

  var DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
  var DIR_LIST = ['up', 'down', 'left', 'right'];

  /* ---------- Persistent progress ---------- */
  var progress = { level: 1, stars: {}, best: {} };
  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          progress.level = Math.max(1, parseInt(p.level, 10) || 1);
          progress.stars = p.stars || {};
          progress.best = p.best || {};
        }
      }
    } catch (_) {}
  }
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {}
  }
  function unlockedLevel() {
    var m = 0;
    for (var k in progress.stars) { if (progress.stars[k] > 0) m = Math.max(m, parseInt(k, 10)); }
    return m + 1;
  }
  function totalStars() {
    var t = 0;
    for (var k in progress.stars) t += progress.stars[k] || 0;
    return t;
  }

  /* ---------- Audio (soft foley) ---------- */
  var soundEnabled = true;
  try { soundEnabled = localStorage.getItem(SOUND_KEY) !== '0'; } catch (_) {}
  var audioCtx = null;
  function ensureAudio() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch (_) { audioCtx = null; }
    return audioCtx;
  }
  function tone(f0, f1, dur, type, vol, delay) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var t0 = ac.currentTime + (delay || 0);
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(ac.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.03);
    } catch (_) {}
  }
  function sfxSlide(n) { tone(420 + n * 18, 210, 0.08 + Math.min(0.2, n * 0.02), 'triangle', 0.05); }
  function sfxThud() { tone(170, 66, 0.14, 'sine', 0.13); tone(520, 300, 0.05, 'triangle', 0.04); }
  function sfxPlop() { tone(780, 240, 0.22, 'sine', 0.1); }
  function sfxWin() {
    var n = [523.25, 659.25, 783.99, 1046.5];
    for (var i = 0; i < n.length; i++) tone(n[i], n[i], 0.34, 'sine', 0.08, 0.1 + i * 0.09);
  }
  function sfxTick() { tone(640, 520, 0.05, 'triangle', 0.04); }

  /* ---------- Seeded level generation + BFS ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Slide from (r,c) in dir. goal may be null. Returns {r,c,steps,captured}
  function slideFrom(walls, N, r, c, dir, goal) {
    var d = DIRS[dir], steps = 0, captured = false;
    for (;;) {
      var nr = r + d[0], nc = c + d[1];
      if (nr < 0 || nc < 0 || nr >= N || nc >= N || walls[nr][nc]) break;
      r = nr; c = nc; steps++;
      if (goal && r === goal.r && c === goal.c) { captured = true; break; }
    }
    return { r: r, c: c, steps: steps, captured: captured };
  }

  // Solve: returns array of dirs (shortest) from start to goal, or null
  function solve(walls, N, start, goal) {
    var key = function (r, c) { return r * N + c; };
    var seen = {}; seen[key(start.r, start.c)] = null;
    var q = [{ r: start.r, c: start.c }];
    for (var qi = 0; qi < q.length; qi++) {
      var cur = q[qi];
      for (var i = 0; i < 4; i++) {
        var res = slideFrom(walls, N, cur.r, cur.c, DIR_LIST[i], goal);
        if (res.steps === 0) continue;
        var k = key(res.r, res.c);
        if (k in seen) continue;
        seen[k] = { from: key(cur.r, cur.c), dir: DIR_LIST[i] };
        if (res.captured) {
          var path = [], kk = k;
          while (seen[kk]) { path.push(seen[kk].dir); kk = seen[kk].from; }
          return path.reverse();
        }
        q.push({ r: res.r, c: res.c });
      }
    }
    return null;
  }

  // Min moves to first touch every cell (no goal capture)
  function reachMap(walls, N, start) {
    var INF = 9999, cellDist = [], stateDist = {};
    var r, c;
    for (r = 0; r < N; r++) { cellDist[r] = []; for (c = 0; c < N; c++) cellDist[r][c] = INF; }
    cellDist[start.r][start.c] = 0;
    stateDist[start.r * N + start.c] = 0;
    var q = [{ r: start.r, c: start.c }];
    for (var qi = 0; qi < q.length; qi++) {
      var cur = q[qi], dcur = stateDist[cur.r * N + cur.c];
      for (var i = 0; i < 4; i++) {
        var d = DIRS[DIR_LIST[i]], rr = cur.r, cc = cur.c;
        for (;;) {
          var nr = rr + d[0], nc = cc + d[1];
          if (nr < 0 || nc < 0 || nr >= N || nc >= N || walls[nr][nc]) break;
          rr = nr; cc = nc;
          if (dcur + 1 < cellDist[rr][cc]) cellDist[rr][cc] = dcur + 1;
        }
        if (rr === cur.r && cc === cur.c) continue;
        var k = rr * N + cc;
        if (!(k in stateDist)) { stateDist[k] = dcur + 1; q.push({ r: rr, c: cc }); }
      }
    }
    return cellDist;
  }

  function generateLevel(L) {
    var N = Math.min(9, 5 + Math.floor((L - 1) / 4));
    var want = Math.min(2 + Math.floor((L - 1) * 0.7), 15);
    var dens = Math.min(0.27, 0.15 + L * 0.006);
    var rnd = mulberry32(L * 7919 + 1013);
    var best = null;
    for (var a = 0; a < 320; a++) {
      var walls = [], free = [], r, c;
      for (r = 0; r < N; r++) {
        walls[r] = [];
        for (c = 0; c < N; c++) {
          walls[r][c] = rnd() < dens;
          if (!walls[r][c]) free.push({ r: r, c: c });
        }
      }
      if (free.length < 10) continue;
      var start = free[Math.floor(rnd() * free.length)];
      var dist = reachMap(walls, N, start);
      var pool = [], maxD = 0, maxCells = [];
      for (r = 0; r < N; r++) {
        for (c = 0; c < N; c++) {
          var dv = dist[r][c];
          if (dv >= 9999 || walls[r][c] || dv === 0) continue;
          if (dv >= want && dv <= want + 2) pool.push({ r: r, c: c, d: dv });
          if (dv > maxD) { maxD = dv; maxCells = [{ r: r, c: c, d: dv }]; }
          else if (dv === maxD) maxCells.push({ r: r, c: c, d: dv });
        }
      }
      if (pool.length) {
        var g = pool[Math.floor(rnd() * pool.length)];
        return { N: N, walls: walls, start: { r: start.r, c: start.c }, goal: { r: g.r, c: g.c }, par: g.d };
      }
      if (maxD > 0 && (!best || maxD > best.par)) {
        var gg = maxCells[Math.floor(rnd() * maxCells.length)];
        best = { N: N, walls: walls, start: { r: start.r, c: start.c }, goal: { r: gg.r, c: gg.c }, par: maxD };
      }
    }
    return best || { N: 5, walls: [[0,0,0,0,0],[0,0,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0]], start: { r: 4, c: 0 }, goal: { r: 0, c: 4 }, par: 2 };
  }

  /* ---------- Game state ---------- */
  var level = null;
  var ball = { r: 0, c: 0 };
  var moves = 0;
  var history = [];
  var hinted = false;
  var won = false;
  var anim = null;          // active slide
  var squash = null;        // impact squash
  var capture = null;       // ball falling into hole
  var hintDir = null, hintUntil = 0;
  var particles = [];
  var trail = [];

  var els = {};
  function $(id) { return document.getElementById(id); }

  function startLevel(L) {
    progress.level = Math.max(1, L);
    level = generateLevel(progress.level);
    ball = { r: level.start.r, c: level.start.c };
    moves = 0; history = []; hinted = false; won = false;
    anim = null; squash = null; capture = null; hintDir = null; particles = []; trail = [];
    saveProgress();
    hideOverlay();
    updateHUD();
  }

  function updateHUD() {
    if (els.level) els.level.textContent = String(progress.level);
    if (els.moves) els.moves.textContent = String(moves);
    if (els.par) els.par.textContent = level ? String(level.par) : '0';
    if (els.stars) els.stars.textContent = String(totalStars());
    if (els.prev) els.prev.disabled = progress.level <= 1;
    if (els.next) els.next.disabled = progress.level >= unlockedLevel();
    if (els.undoBtn) els.undoBtn.disabled = !history.length || won || !!anim;
  }

  function bump(el) {
    if (!el) return;
    var card = el.parentNode;
    if (!card || !card.classList) return;
    card.classList.remove('is-bump');
    void card.offsetWidth;
    card.classList.add('is-bump');
    setTimeout(function () { card.classList.remove('is-bump'); }, 180);
  }

  /* ---------- Moves ---------- */
  function move(dir) {
    if (!level || won || anim || capture) return false;
    var res = slideFrom(level.walls, level.N, ball.r, ball.c, dir, level.goal);
    if (res.steps === 0) {
      squash = { t0: performance.now(), dir: dir, strength: 0.5 };
      sfxTick();
      return false;
    }
    history.push({ r: ball.r, c: ball.c, moves: moves });
    hintDir = null;
    anim = {
      r0: ball.r, c0: ball.c, r1: res.r, c1: res.c, dir: dir,
      t0: performance.now(), dur: Math.min(560, 70 + res.steps * 62),
      captured: res.captured, steps: res.steps
    };
    moves++;
    sfxSlide(res.steps);
    updateHUD();
    bump(els.moves);
    return true;
  }

  function finishSlide(now) {
    ball.r = anim.r1; ball.c = anim.c1;
    var cap = anim.captured, dir = anim.dir, steps = anim.steps;
    anim = null;
    if (cap) {
      capture = { t0: now, dur: 380 };
      sfxPlop();
      burst(level.goal.r + 0.5, level.goal.c + 0.5, 26, true);
    } else {
      squash = { t0: now, dir: dir, strength: Math.min(1, 0.55 + steps * 0.08) };
      sfxThud();
      var d = DIRS[dir];
      burst(ball.r + 0.5 + d[0] * 0.38, ball.c + 0.5 + d[1] * 0.38, 7, false);
    }
    updateHUD();
  }

  function finishCapture() {
    capture = null;
    won = true;
    var par = level.par;
    var s = moves <= par ? 3 : (moves <= par + 2 ? 2 : 1);
    if (hinted) s = Math.min(s, 2);
    var L = String(progress.level);
    progress.stars[L] = Math.max(progress.stars[L] || 0, s);
    if (!progress.best[L] || moves < progress.best[L]) progress.best[L] = moves;
    saveProgress();
    updateHUD();
    bump(els.stars);
    sfxWin();
    showOverlay(s);
  }

  function undo() {
    if (!level || won || anim || capture || !history.length) return;
    var h = history.pop();
    ball.r = h.r; ball.c = h.c; moves = h.moves;
    hintDir = null; trail = [];
    sfxTick();
    updateHUD();
  }

  function restart() { startLevel(progress.level); sfxTick(); }

  function hint() {
    if (!level || won || anim || capture) return;
    var sol = solve(level.walls, level.N, ball, level.goal);
    if (!sol || !sol.length) return;
    hinted = true;
    hintDir = sol[0];
    hintUntil = performance.now() + 2600;
    sfxTick();
  }

  function nextLevel() { startLevel(progress.level + 1); }
  function prevLevel() { if (progress.level > 1) startLevel(progress.level - 1); }
  function goNext() { if (progress.level < unlockedLevel()) startLevel(progress.level + 1); }

  /* ---------- Overlay ---------- */
  function showOverlay(stars) {
    if (!els.overlay) return;
    var row = '';
    for (var i = 1; i <= 3; i++) row += '<span class="tm-star' + (i <= stars ? ' on' : '') + '" style="animation-delay:' + (i * 0.12) + 's">&#9733;</span>';
    els.ovStars.innerHTML = row;
    els.ovTitle.textContent = TXT.winTitle;
    var desc = TXT.winDesc.replace('{m}', moves).replace('{p}', level.par);
    if (stars === 3) desc += ' ' + TXT.perfect;
    else if (hinted) desc += ' ' + TXT.hinted;
    els.ovDesc.textContent = desc;
    els.overlay.classList.add('show');
  }
  function hideOverlay() { if (els.overlay) els.overlay.classList.remove('show'); }

  /* ---------- Particles ---------- */
  var PALETTE = ['#F4A6A0', '#F7D08A', '#9ED3B5', '#9CC3EC', '#C7B3EA'];
  function burst(r, c, n, colorful) {
    for (var i = 0; i < n; i++) {
      var ang = Math.random() * Math.PI * 2, sp = (colorful ? 1.6 : 0.9) * (0.4 + Math.random());
      particles.push({
        x: c, y: r, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (colorful ? 0.6 : 0),
        life: 1, decay: 0.9 + Math.random() * 0.9, size: (colorful ? 0.09 : 0.06) + Math.random() * 0.05,
        col: colorful ? PALETTE[i % PALETTE.length] : 'rgba(150,170,200,0.85)'
      });
    }
  }

  /* ---------- Rendering ---------- */
  var canvas, ctx, cssSize = 460, dpr = 1;
  function ensureCanvas() {
    if (!canvas) return;
    var w = canvas.clientWidth || 460;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cssSize = w;
    var px = Math.round(w * dpr);
    if (canvas.width !== px || canvas.height !== px) { canvas.width = px; canvas.height = px; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawBoard(u, pad) {
    var N = level.N, size = u * N;
    // porcelain base
    var g = ctx.createLinearGradient(0, pad, 0, pad + size);
    g.addColorStop(0, '#F3F7FB'); g.addColorStop(1, '#E4ECF5');
    rr(pad, pad, size, size, u * 0.22); ctx.fillStyle = g; ctx.fill();
    ctx.save();
    rr(pad, pad, size, size, u * 0.22); ctx.clip();
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (level.walls[r][c]) continue;
        ctx.fillStyle = ((r + c) % 2 === 0) ? 'rgba(206,220,236,0.42)' : 'rgba(255,255,255,0.42)';
        ctx.fillRect(pad + c * u, pad + r * u, u, u);
      }
    }
    // inner shade (recessed tray feel)
    var ig = ctx.createLinearGradient(0, pad, 0, pad + size);
    ig.addColorStop(0, 'rgba(90,112,145,0.22)'); ig.addColorStop(0.06, 'rgba(90,112,145,0)');
    ig.addColorStop(0.94, 'rgba(255,255,255,0)'); ig.addColorStop(1, 'rgba(255,255,255,0.35)');
    ctx.fillStyle = ig; ctx.fillRect(pad, pad, size, size);
    ctx.restore();
    rr(pad, pad, size, size, u * 0.22);
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(120,140,170,0.55)'; ctx.stroke();
  }

  function drawGoal(u, pad, t) {
    var cx = pad + (level.goal.c + 0.5) * u, cy = pad + (level.goal.r + 0.5) * u;
    var rad = u * 0.36;
    var pulse = 1 + 0.04 * Math.sin(t / 380);
    var gg = ctx.createRadialGradient(cx, cy - rad * 0.2, rad * 0.1, cx, cy, rad * pulse);
    gg.addColorStop(0, '#0F1B33'); gg.addColorStop(0.75, '#22365E'); gg.addColorStop(1, '#3B5482');
    ctx.beginPath(); ctx.arc(cx, cy, rad * pulse, 0, Math.PI * 2); ctx.fillStyle = gg; ctx.fill();
    ctx.lineWidth = Math.max(2, u * 0.07);
    var rg = ctx.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad);
    rg.addColorStop(0, '#F8DE95'); rg.addColorStop(1, '#D4A948');
    ctx.strokeStyle = rg; ctx.stroke();
    // inner sparkle
    ctx.beginPath(); ctx.arc(cx - rad * 0.3, cy - rad * 0.35, rad * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill();
  }

  function drawWalls(u, pad) {
    var N = level.N, lip = u * 0.1, inset = u * 0.05;
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (!level.walls[r][c]) continue;
        var x = pad + c * u + inset, y = pad + r * u + inset, s = u - inset * 2;
        // soft cast shadow
        rr(x + 1, y + lip + 3, s, s - lip, u * 0.16); ctx.fillStyle = 'rgba(60,78,110,0.22)'; ctx.fill();
        // lip (side face)
        rr(x, y + lip, s, s - lip, u * 0.16);
        ctx.fillStyle = '#6F84AC'; ctx.fill();
        // top face
        var tg = ctx.createLinearGradient(0, y, 0, y + s - lip);
        tg.addColorStop(0, '#B4C3E0'); tg.addColorStop(1, '#94A8CF');
        rr(x, y, s, s - lip, u * 0.16); ctx.fillStyle = tg; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.stroke();
        // facet highlight
        rr(x + s * 0.14, y + s * 0.12, s * 0.72, (s - lip) * 0.26, u * 0.1);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fill();
      }
    }
  }

  function drawHint(u, pad, bx, by, t) {
    if (!hintDir || t > hintUntil) return;
    var d = DIRS[hintDir];
    var off = u * (0.62 + 0.08 * Math.sin(t / 120));
    var ax = bx + d[1] * off, ay = by + d[0] * off;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(Math.atan2(d[0], d[1]));
    ctx.beginPath();
    ctx.moveTo(u * 0.16, 0); ctx.lineTo(-u * 0.1, -u * 0.17); ctx.lineTo(-u * 0.1, u * 0.17); ctx.closePath();
    ctx.fillStyle = '#E8A93B'; ctx.globalAlpha = 0.95; ctx.fill();
    ctx.restore();
  }

  function drawBall(u, bx, by, scaleX, scaleY, alpha, rotAxis) {
    var rad = u * 0.34;
    ctx.save();
    ctx.globalAlpha = alpha;
    // ground shadow
    ctx.beginPath();
    ctx.ellipse(bx, by + rad * 0.78, rad * 0.95 * scaleX, rad * 0.32 * scaleY, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(52,70,104,0.26)'; ctx.fill();
    ctx.translate(bx, by);
    ctx.scale(scaleX, scaleY);
    var bg = ctx.createRadialGradient(-rad * 0.35, -rad * 0.4, rad * 0.1, 0, 0, rad);
    bg.addColorStop(0, '#FFD9CF'); bg.addColorStop(0.35, '#F39A8A'); bg.addColorStop(1, '#D9675A');
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fillStyle = bg; ctx.fill();
    ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(150,60,50,0.4)'; ctx.stroke();
    // gloss
    ctx.beginPath(); ctx.ellipse(-rad * 0.32, -rad * 0.42, rad * 0.32, rad * 0.18, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.fill();
    ctx.restore();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!ctx || !level) return;
    ensureCanvas();
    var pad = Math.max(6, cssSize * 0.015);
    var N = level.N, u = (cssSize - pad * 2) / N;

    // advance state
    if (anim) {
      var p = Math.min(1, (now - anim.t0) / anim.dur);
      if (p >= 1) finishSlide(now);
    } else if (capture) {
      if (now - capture.t0 >= capture.dur) finishCapture();
    }

    ctx.clearRect(0, 0, cssSize, cssSize);
    drawBoard(u, pad);
    drawGoal(u, pad, now);
    drawWalls(u, pad);

    // ball position
    var br = ball.r, bc = ball.c, sx = 1, sy = 1, alpha = 1;
    if (anim) {
      var pp = Math.min(1, (now - anim.t0) / anim.dur);
      var e = Math.pow(pp, 1.55);
      br = anim.r0 + (anim.r1 - anim.r0) * e;
      bc = anim.c0 + (anim.c1 - anim.c0) * e;
      var dd = DIRS[anim.dir];
      // speed stretch along motion axis
      var stretch = 1 + 0.2 * Math.sin(Math.min(1, pp) * Math.PI * 0.5);
      if (dd[0] !== 0) { sy = stretch; sx = 1 / Math.sqrt(stretch); } else { sx = stretch; sy = 1 / Math.sqrt(stretch); }
      trail.push({ r: br, c: bc, t: now });
    } else if (capture) {
      var cp = Math.min(1, (now - capture.t0) / capture.dur);
      var sc = 1 - cp;
      sx = sy = Math.max(0.01, sc); alpha = 1 - cp * 0.3;
    } else if (squash) {
      var sp = (now - squash.t0) / 190;
      if (sp >= 1) squash = null;
      else {
        var amp = (1 - sp) * 0.26 * squash.strength * Math.cos(sp * Math.PI * 1.5);
        var sd = DIRS[squash.dir];
        if (sd[0] !== 0) { sy = 1 - amp; sx = 1 + amp * 0.8; } else { sx = 1 - amp; sy = 1 + amp * 0.8; }
      }
    }

    // trail
    for (var ti = trail.length - 1; ti >= 0; ti--) {
      var age = now - trail[ti].t;
      if (age > 170) { trail.splice(ti, 1); continue; }
      ctx.beginPath();
      ctx.arc(pad + (trail[ti].c + 0.5) * u, pad + (trail[ti].r + 0.5) * u, u * 0.3 * (1 - age / 170), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(243,154,138,' + (0.3 * (1 - age / 170)).toFixed(3) + ')';
      ctx.fill();
    }

    var bx = pad + (bc + 0.5) * u, by = pad + (br + 0.5) * u;
    // capture: pull toward hole center
    if (capture) {
      var cp2 = Math.min(1, (now - capture.t0) / capture.dur);
      bx += (pad + (level.goal.c + 0.5) * u - bx) * cp2;
      by += (pad + (level.goal.r + 0.5) * u - by) * cp2;
    }
    drawHint(u, pad, bx, by, now);
    drawBall(u, bx, by, sx, sy, alpha);

    // particles
    for (var i = particles.length - 1; i >= 0; i--) {
      var pt = particles[i];
      pt.x += pt.vx * 0.016; pt.y += pt.vy * 0.016; pt.vy += 0.03;
      pt.life -= pt.decay * 0.016;
      if (pt.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.beginPath(); ctx.arc(pad + pt.x * u, pad + pt.y * u, pt.size * u, 0, Math.PI * 2);
      ctx.fillStyle = pt.col; ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  /* ---------- Input ---------- */
  var KEYMAP = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
  function boardVisible() {
    if (!canvas) return false;
    var r = canvas.getBoundingClientRect();
    return r.bottom > 40 && r.top < (window.innerHeight || 800) - 40;
  }
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'z' || e.key === 'Z' || e.key === 'Backspace') { if (boardVisible()) { undo(); if (e.key === 'Backspace') e.preventDefault(); } return; }
    var dir = KEYMAP[e.key];
    if (!dir || !boardVisible()) return;
    e.preventDefault();
    move(dir);
  });

  function bindSwipe(target) {
    var px = 0, py = 0, active = false;
    target.addEventListener('pointerdown', function (e) { px = e.clientX; py = e.clientY; active = true; });
    target.addEventListener('pointerup', function (e) {
      if (!active) return;
      active = false;
      var dx = e.clientX - px, dy = e.clientY - py;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
      if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
      else move(dy > 0 ? 'down' : 'up');
    });
    target.addEventListener('pointercancel', function () { active = false; });
  }

  /* ---------- Sound button ---------- */
  function mountSoundBtn() {
    var top = document.querySelector('.tm-top');
    if (!top || $('tmSoundBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'tmSoundBtn';
    btn.className = 'pill-btn';
    btn.setAttribute('aria-label', 'Sound');
    function paint() {
      if (window.DRIcons && window.DRIcons.setSound) window.DRIcons.setSound(btn, soundEnabled);
      else btn.textContent = soundEnabled ? '\u266A' : '\u2715';
    }
    paint();
    btn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
      paint();
      if (soundEnabled) sfxTick();
    });
    top.appendChild(btn);
  }

  /* ---------- Init ---------- */
  function init() {
    canvas = $('tmCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    els = {
      level: $('tmLevel'), moves: $('tmMoves'), par: $('tmPar'), stars: $('tmStars'),
      prev: $('tmPrev'), next: $('tmNext'), undoBtn: $('tmUndo'),
      overlay: $('tmOverlay'), ovStars: $('tmOvStars'), ovTitle: $('tmOvTitle'), ovDesc: $('tmOvDesc')
    };
    loadProgress();
    bindSwipe(canvas);
    mountSoundBtn();
    if (window.ResizeObserver) new ResizeObserver(ensureCanvas).observe(canvas);
    window.addEventListener('resize', ensureCanvas);
    var qs = /[?&]level=(\d+)/.exec(location.search);
    startLevel(qs ? parseInt(qs[1], 10) : progress.level);
    ensureCanvas();
    requestAnimationFrame(frame);
  }

  window.tiltMaze = {
    move: move, undo: undo, restart: restart, hint: hint,
    next: nextLevel, goNext: goNext, prev: prevLevel, start: startLevel,
    solution: function () { return level ? solve(level.walls, level.N, ball, level.goal) : null; },
    info: function () { return level ? { level: progress.level, N: level.N, par: level.par, moves: moves, won: won } : null; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
