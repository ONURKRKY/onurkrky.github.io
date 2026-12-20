/* Darkrock Royal Mahjong Solitaire — 60 FPS HiDPI 3D Ivory-Jade Tiles & Solvable Deal Engine */
(function () {
  'use strict';

  var canvas = document.getElementById('mjCanvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  // Preload orthographic emerald casino felt texture
  var feltBg = new Image();
  var feltBgReady = false;
  feltBg.onload = function () { feltBgReady = true; };
  feltBg.src = '/assets/images/textures/emerald_felt_bg.webp';

  var LANG = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
  var I18N = {
    tr: {
      soundOn: '🔊 Ses: AÇIK',
      soundOff: '🔇 Ses: KAPALI',
      freeOn: '✨ Açık Taşlar: AÇIK',
      freeOff: '✨ Açık Taşlar: KAPALI',
      blocked: 'Bu taş kilitli — üstü boş ve sağ/sol yanından biri açık olmalı.',
      noHints: 'Açık eşleşme kalmadı! Taşları karıştırabilirsiniz.',
      shuffled: 'Kalan taşlar çözülebilir şekilde karıştırıldı!',
      undone: 'Son eşleştirme geri alındı.',
      newDeal: 'Yeni çözülebilir masa dağıtıldı.',
      winTitle: 'Tebrikler, Masa Temizlendi!',
      winDesc: 'Tüm taşları {t} içinde {score} puanla başarıyla eşleştirdiniz!',
      deadTitle: 'Eşleşme Kalmadı',
      deadDesc: 'Şu an açık çift kalmadı. Kalan taşları çözülebilir biçimde karıştırabilir veya yeni oyun açabilirsiniz.',
      bonusTxt: '+100'
    },
    en: {
      soundOn: '🔊 Sound: ON',
      soundOff: '🔇 Sound: OFF',
      freeOn: '✨ Free Highlight: ON',
      freeOff: '✨ Free Highlight: OFF',
      blocked: 'Blocked tile — a tile must have no tile above it and at least one open side.',
      noHints: 'No open pairs left! Try shuffling the remaining tiles.',
      shuffled: 'Remaining tiles reshuffled into a solvable layout!',
      undone: 'Last match undone.',
      newDeal: 'Fresh solvable deal ready.',
      winTitle: 'Board Cleared!',
      winDesc: 'You matched every tile in {t} for a final score of {score}!',
      deadTitle: 'No Open Pairs Left',
      deadDesc: 'No matching open tiles remain right now. Reshuffle the remaining tiles cleanly or start a new deal.',
      bonusTxt: '+100'
    },
    es: {
      soundOn: '🔊 Sonido: SÍ',
      soundOff: '🔇 Sonido: NO',
      freeOn: '✨ Libres: SÍ',
      freeOff: '✨ Libres: NO',
      blocked: 'Ficha bloqueada — debe estar descubierta arriba y libre por izquierda o derecha.',
      noHints: '¡No quedan parejas libres! Prueba mezclar las fichas.',
      shuffled: '¡Fichas restantes mezcladas con solución garantizada!',
      undone: 'Última jugada deshecha.',
      newDeal: 'Nueva partida resoluble lista.',
      winTitle: '¡Tablero Completado!',
      winDesc: 'Emparejaste todas las fichas en {t} con {score} puntos.',
      deadTitle: 'Sin Parejas Libres',
      deadDesc: 'No quedan parejas abiertas ahora mismo. Mezcla las fichas restantes o empieza de nuevo.',
      bonusTxt: '+100'
    },
    de: {
      soundOn: '🔊 Ton: AN',
      soundOff: '🔇 Ton: AUS',
      freeOn: '✨ Freie Steine: AN',
      freeOff: '✨ Freie Steine: AUS',
      blocked: 'Blockierter Stein — oben frei und links oder rechts offen erforderlich.',
      noHints: 'Keine offenen Paare mehr! Mische die übrigen Steine.',
      shuffled: 'Übrige Steine wieder lösbar gemischt!',
      undone: 'Letztes Paar rückgängig gemacht.',
      newDeal: 'Neues lösbares Spiel bereit.',
      winTitle: 'Brett abgeräumt!',
      winDesc: 'Alle Steine in {t} mit {score} Punkten erfolgreich gepaart!',
      deadTitle: 'Keine offenen Paare',
      deadDesc: 'Derzeit gibt es kein freies Paar mehr. Mische die restlichen Steine lösbar neu oder starte neu.',
      bonusTxt: '+100'
    },
    pt: {
      soundOn: '🔊 Som: LIG',
      soundOff: '🔇 Som: DESL',
      freeOn: '✨ Livres: LIG',
      freeOff: '✨ Livres: DESL',
      blocked: 'Peça bloqueada — precisa estar livre em cima e com um lado aberto.',
      noHints: 'Sem pares livres! Embaralhe as peças restantes.',
      shuffled: 'Peças restantes reembaralhadas com solução garantida!',
      undone: 'Última jogada desfeita.',
      newDeal: 'Novo jogo solucionável pronto.',
      winTitle: 'Tabuleiro Limpo!',
      winDesc: 'Você combinou todas as peças em {t} somando {score} pontos!',
      deadTitle: 'Sem Pares Livres',
      deadDesc: 'Não há pares abertos no momento. Embaralhe as peças restantes ou inicie um novo jogo.',
      bonusTxt: '+100'
    },
    ar: {
      soundOn: '🔊 الصوت: مفعّل',
      soundOff: '🔇 الصوت: صامت',
      freeOn: '✨ المتاح: مفعّل',
      freeOff: '✨ المتاح: متوقف',
      blocked: 'قطعة محجوبة — يجب أن يكون فوقها فارغاً وأحد جانبيها مفتوحاً.',
      noHints: 'لا توجد أزواج مفتوحة! جرّب خلط القطع المتبقية.',
      shuffled: 'تم خلط القطع المتبقية بشكل مضمون الحل!',
      undone: 'تم التراجع عن آخر تطابق.',
      newDeal: 'تم توزيع لوحة جديدة قابلة للحل.',
      winTitle: 'تم إخلاء اللوحة!',
      winDesc: 'طابقت كل القطع خلال {t} بنتيجة {score} نقطة!',
      deadTitle: 'لا توجد أزواج متاحة',
      deadDesc: 'لا تتوفر قطع متطابقة مفتوحة حالياً. يمكنك خلط الباقي أو بدء جولة جديدة.',
      bonusTxt: '+100'
    },
    fr: {
      soundOn: '🔊 Son : OUI',
      soundOff: '🔇 Son : NON',
      freeOn: '✨ Libres : OUI',
      freeOff: '✨ Libres : NON',
      blocked: 'Tuile bloquée — elle doit être libre au-dessus et sur au moins un côté.',
      noHints: 'Aucune paire libre ! Mélangez les tuiles restantes.',
      shuffled: 'Tuiles restantes mélangées de façon résoluble !',
      undone: 'Dernière paire annulée.',
      newDeal: 'Nouvelle donne résoluble prête.',
      winTitle: 'Plateau Terminé !',
      winDesc: 'Toutes les tuiles associées en {t} avec {score} points !',
      deadTitle: 'Plus de Paires Libres',
      deadDesc: 'Aucune paire ouverte disponible pour l\'instant. Mélangez ou recommencez.',
      bonusTxt: '+100'
    },
    ja: {
      soundOn: '🔊 音: ON',
      soundOff: '🔇 音: OFF',
      freeOn: '✨ 選択可強調: ON',
      freeOff: '✨ 選択可強調: OFF',
      blocked: 'この牌はロック中 — 上に牌がなく左右どちらかが空いている必要があります。',
      noHints: '取れるペアがありません！シャッフルしてください。',
      shuffled: '残りの牌をクリア可能な配置にシャッフルしました！',
      undone: '直前の手を取り消しました。',
      newDeal: '新しいクリア可能な配置を配りました。',
      winTitle: '盤面クリア！',
      winDesc: '{t} で全牌を揃え、スコア {score}点を達成！',
      deadTitle: '手詰まりです',
      deadDesc: '現在取れるペアがありません。シャッフルするか新しく配り直してください。',
      bonusTxt: '+100'
    },
    ru: {
      soundOn: '🔊 Звук: ВКЛ',
      soundOff: '🔇 Звук: ВЫКЛ',
      freeOn: '✨ Подсветка: ВКЛ',
      freeOff: '✨ Подсветка: ВЫКЛ',
      blocked: 'Кость заблокирована — сверху должно быть пусто и хотя бы один край свободен.',
      noHints: 'Открытых пар нет! Попробуйте перемешать оставшиеся кости.',
      shuffled: 'Оставшиеся кости перемешаны с гарантией решения!',
      undone: 'Последний ход отменён.',
      newDeal: 'Новый решаемый расклад готов.',
      winTitle: 'Расклад разобран!',
      winDesc: 'Все кости собраны за {t}, ваш счёт: {score}!',
      deadTitle: 'Нет открытых пар',
      deadDesc: 'Доступных пар больше нет. Перемешайте оставшиеся кости или начните новую партию.',
      bonusTxt: '+100'
    }
  };
  var T = I18N[LANG] || I18N.en;

  var STORAGE_BEST = 'darkrock_mj_best_v1';
  var STORAGE_SOUND = 'darkrock_mj_sound_v1';

  // DOM References
  var elTiles = document.getElementById('mjTiles');
  var elPairs = document.getElementById('mjPairs');
  var elScore = document.getElementById('mjScore');
  var elTime = document.getElementById('mjTime');
  var elBest = document.getElementById('mjBest');
  var elSoundBtn = document.getElementById('mjSoundBtn');
  var elFreeBtn = document.getElementById('mjFreeBtn');
  var elToast = document.getElementById('mjToast');
  var elOverlay = document.getElementById('mjOverlay');
  var elOvTitle = document.getElementById('mjOvTitle');
  var elOvDesc = document.getElementById('mjOvDesc');
  var elOvScore = document.getElementById('mjOvScore');
  var elOvTime = document.getElementById('mjOvTime');
  var elOvShuffleBtn = document.getElementById('mjOvShuffleBtn');

  // ---------------------------------------------------------------------------
  // 1. 3 Even-Count Integer Double-Grid Layouts
  // Each tile is 2x2 units in integer grid (eliminates floating-point drift).
  // ---------------------------------------------------------------------------
  function buildLayoutCoords(layoutName) {
    var coords = [];
    var x, y;

    if (layoutName === 'pyramid') {
      // Exact 84 tiles across 4 layers
      for (y = 0; y <= 10; y += 2) for (x = 2; x <= 16; x += 2) coords.push({ x: x, y: y, z: 0 }); // 48
      for (y = 2; y <= 8; y += 2) for (x = 4; x <= 14; x += 2) coords.push({ x: x, y: y, z: 1 });  // 24
      for (y = 4; y <= 6; y += 2) for (x = 6; x <= 12; x += 2) coords.push({ x: x, y: y, z: 2 });  // 8
      for (y = 4; y <= 6; y += 2) for (x = 8; x <= 10; x += 2) coords.push({ x: x, y: y, z: 3 });  // 4
      return coords;
    }

    if (layoutName === 'fortress') {
      // Exact 108 tiles across 3 layers
      for (y = 0; y <= 10; y += 2) {
        for (x = 0; x <= 6; x += 2) coords.push({ x: x, y: y, z: 0 });   // 24
        for (x = 16; x <= 22; x += 2) coords.push({ x: x, y: y, z: 0 }); // 24
      }
      for (y = 2; y <= 8; y += 2) for (x = 8; x <= 14; x += 2) coords.push({ x: x, y: y, z: 0 }); // 16
      for (y = 2; y <= 8; y += 2) {
        for (x = 1; x <= 5; x += 2) coords.push({ x: x, y: y, z: 1 });   // 12
        for (x = 17; x <= 21; x += 2) coords.push({ x: x, y: y, z: 1 }); // 12
      }
      for (y = 4; y <= 6; y += 2) for (x = 8; x <= 14; x += 2) coords.push({ x: x, y: y, z: 1 }); // 8
      for (y = 4; y <= 6; y += 2) {
        for (x = 2; x <= 4; x += 2) coords.push({ x: x, y: y, z: 2 });   // 4
        for (x = 10; x <= 12; x += 2) coords.push({ x: x, y: y, z: 2 }); // 4
        for (x = 18; x <= 20; x += 2) coords.push({ x: x, y: y, z: 2 }); // 4
      }
      return coords;
    }

    // Classic 'turtle' — Exact 144 tiles across 5 layers
    var rowSpans = [
      { y: 0, x0: 2, x1: 24 },
      { y: 2, x0: 6, x1: 20 },
      { y: 4, x0: 4, x1: 22 },
      { y: 6, x0: 2, x1: 24 },
      { y: 8, x0: 2, x1: 24 },
      { y: 10, x0: 4, x1: 22 },
      { y: 12, x0: 6, x1: 20 },
      { y: 14, x0: 2, x1: 24 }
    ];
    for (var i = 0; i < rowSpans.length; i++) {
      var rs = rowSpans[i];
      for (x = rs.x0; x <= rs.x1; x += 2) coords.push({ x: x, y: rs.y, z: 0 });
    }
    coords.push({ x: 0, y: 7, z: 0 });
    coords.push({ x: 26, y: 7, z: 0 });
    coords.push({ x: 28, y: 7, z: 0 });

    for (y = 2; y <= 12; y += 2) for (x = 8; x <= 18; x += 2) coords.push({ x: x, y: y, z: 1 });  // 36
    for (y = 4; y <= 10; y += 2) for (x = 10; x <= 16; x += 2) coords.push({ x: x, y: y, z: 2 }); // 16
    for (y = 6; y <= 8; y += 2) for (x = 12; x <= 14; x += 2) coords.push({ x: x, y: y, z: 3 });  // 4
    coords.push({ x: 13, y: 7, z: 4 }); // 1
    return coords;
  }

  // ---------------------------------------------------------------------------
  // 2. Authentic 144-Tile Mahjong Deck (72 Pairs)
  // ---------------------------------------------------------------------------
  function buildFullPairPool() {
    var pairs = [];
    var n;
    // Dots (2 each of 9 = 18 pairs)
    for (n = 1; n <= 9; n++) {
      pairs.push(['d' + n, 'd' + n]);
      pairs.push(['d' + n, 'd' + n]);
    }
    // Bamboo (18 pairs)
    for (n = 1; n <= 9; n++) {
      pairs.push(['b' + n, 'b' + n]);
      pairs.push(['b' + n, 'b' + n]);
    }
    // Characters (18 pairs)
    for (n = 1; n <= 9; n++) {
      pairs.push(['c' + n, 'c' + n]);
      pairs.push(['c' + n, 'c' + n]);
    }
    // Winds (8 pairs)
    ['wE', 'wS', 'wW', 'wN'].forEach(function (w) {
      pairs.push([w, w]);
      pairs.push([w, w]);
    });
    // Dragons (6 pairs)
    ['drR', 'drG', 'drW'].forEach(function (dr) {
      pairs.push([dr, dr]);
      pairs.push([dr, dr]);
    });
    // Seasons & Flowers (4 pairs — any Season matches Season, any Flower matches Flower)
    pairs.push(['s1', 's2']);
    pairs.push(['s3', 's4']);
    pairs.push(['f1', 'f2']);
    pairs.push(['f3', 'f4']);
    return pairs; // 72 pairs = 144 tiles
  }

  function matchGroup(face) {
    if (face.charAt(0) === 's') return 'season';
    if (face.charAt(0) === 'f') return 'flower';
    return face;
  }

  function tilesMatch(faceA, faceB) {
    return matchGroup(faceA) === matchGroup(faceB);
  }

  function shuffleArray(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // ---------------------------------------------------------------------------
  // 3. Canonical Mahjong Blocking Check & Guaranteed Solvable Assignment
  // ---------------------------------------------------------------------------
  function isSlotFree(slot, activeList) {
    var hasLeft = false;
    var hasRight = false;
    for (var i = 0; i < activeList.length; i++) {
      var other = activeList[i];
      if (other === slot || other.removed) continue;
      if (other.z > slot.z) {
        if (Math.abs(other.x - slot.x) < 2 && Math.abs(other.y - slot.y) < 2) {
          return false;
        }
      } else if (other.z === slot.z) {
        if (Math.abs(other.y - slot.y) < 2) {
          if (other.x === slot.x - 2) hasLeft = true;
          else if (other.x === slot.x + 2) hasRight = true;
          if (hasLeft && hasRight) return false;
        }
      }
    }
    return true;
  }

  function pickWeightedPair(freeSlots) {
    // Prefer picking upper layers slightly more often early to avoid crown traps
    var totalW = 0;
    var i;
    for (i = 0; i < freeSlots.length; i++) {
      totalW += 1 + freeSlots[i].z * 1.4;
    }
    function pickIndex(excludeIdx) {
      var pool = [];
      var wSum = 0;
      for (var k = 0; k < freeSlots.length; k++) {
        if (k === excludeIdx) continue;
        var wt = 1 + freeSlots[k].z * 1.4;
        wSum += wt;
        pool.push({ idx: k, wt: wt });
      }
      var r = Math.random() * wSum;
      for (var p = 0; p < pool.length; p++) {
        r -= pool[p].wt;
        if (r <= 0) return pool[p].idx;
      }
      return pool[pool.length - 1].idx;
    }
    var i1 = pickIndex(-1);
    var i2 = pickIndex(i1);
    return [freeSlots[i1], freeSlots[i2]];
  }

  function assignSolvableFaces(slotObjs, pairList) {
    var shuffledPairs = shuffleArray(pairList.slice());
    for (var attempt = 0; attempt < 60; attempt++) {
      var rem = slotObjs.slice();
      var pairIdx = 0;
      var assignments = [];
      var failed = false;

      while (rem.length > 0) {
        var free = [];
        for (var i = 0; i < rem.length; i++) {
          if (isSlotFree(rem[i], rem)) free.push(rem[i]);
        }
        if (free.length < 2) {
          failed = true;
          break;
        }
        var chosen = pickWeightedPair(free);
        var pair = shuffledPairs[pairIdx++];
        assignments.push({ slot: chosen[0], face: pair[0] });
        assignments.push({ slot: chosen[1], face: pair[1] });
        rem = rem.filter(function (s) { return s !== chosen[0] && s !== chosen[1]; });
      }

      if (!failed) {
        for (var a = 0; a < assignments.length; a++) {
          assignments[a].slot.face = assignments[a].face;
        }
        return true;
      }
    }
    // Fallback linear pairing if somehow exhausted
    var pIdx = 0;
    for (var f = 0; f + 1 < slotObjs.length; f += 2) {
      slotObjs[f].face = shuffledPairs[pIdx][0];
      slotObjs[f + 1].face = shuffledPairs[pIdx][1];
      pIdx++;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // 4. Audio Engine (Warm Ivory Clack + Pentatonic Match Chime + Soft Loss)
  // ---------------------------------------------------------------------------
  var audioCtx = null;
  var audioDest = null;
  var echoDest = null;
  var soundEnabled = localStorage.getItem(STORAGE_SOUND) !== '0';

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
            lp.frequency.setValueAtTime(1850, audioCtx.currentTime);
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
            elp.frequency.setValueAtTime(1150, audioCtx.currentTime);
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
    } catch (e) {
      audioCtx = null;
    }
    return audioCtx;
  }

  function playTileClick() {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.048);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(audioDest || ac.destination);
      if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) {}
  }

  function playBlockedKnock() {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.linearRampToValueAtTime(112, now + 0.085);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain);
      gain.connect(audioDest || ac.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch (e) {}
  }

  function playMatchChime(combo) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      var idx = Math.min(scale.length - 2, Math.max(0, combo));
      var now = ac.currentTime;
      for (var i = 0; i < 2; i++) {
        var t = now + i * 0.055;
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(scale[idx + i], t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(audioDest || ac.destination);
        if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
        osc.start(t);
        osc.stop(t + 0.26);
      }
    } catch (e) {}
  }

  function playNoMovesSound() {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var notes = [329.63, 293.66, 261.63, 220.0];
      var now = ac.currentTime;
      for (var i = 0; i < notes.length; i++) {
        var t = now + i * 0.095;
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[i], t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        osc.connect(gain);
        gain.connect(audioDest || ac.destination);
        if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
        osc.start(t);
        osc.stop(t + 0.32);
      }
    } catch (e) {}
  }

  function playWinFanfare() {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      var now = ac.currentTime;
      for (var i = 0; i < notes.length; i++) {
        var t = now + i * 0.085;
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = i >= 3 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(notes[i], t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.13, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + (i === 4 ? 0.38 : 0.28));
        osc.connect(gain);
        gain.connect(audioDest || ac.destination);
        if (echoDest) { try { gain.connect(echoDest); } catch (e) {} }
        osc.start(t);
        osc.stop(t + 0.4);
      }
    } catch (e) {}
  }

  // ---------------------------------------------------------------------------
  // 5. Game State & Metrics
  // ---------------------------------------------------------------------------
  var layoutName = 'turtle';
  var tiles = [];
  var undoStack = [];
  var selectedTile = null;
  var hintPair = null;
  var highlightFree = false;
  var score = 0;
  var bestScore = readInt(STORAGE_BEST, 0);
  var comboCount = 0;
  var lastMatchAt = 0;
  var elapsedSec = 0;
  var timerStarted = false;
  var gameFinished = false;
  var blockedShakeTile = null;
  var blockedShakeUntil = 0;

  var particles = [];
  var floatTexts = [];
  var toastTimer = null;

  // Dynamic Canvas Layout Geometry
  var W = 800;
  var H = 500;
  var dpr = 1;
  var tileW = 46;
  var tileH = 62;
  var depthX = 5;
  var depthY = 6;
  var originX = 40;
  var originY = 40;

  // Offscreen Tile Sprite Cache
  var cacheKey = '';
  var faceSprites = {};

  function readInt(k, def) {
    try {
      var v = parseInt(localStorage.getItem(k), 10);
      return isNaN(v) ? def : v;
    } catch (e) {
      return def;
    }
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function showToast(msg) {
    if (!elToast) return;
    elToast.textContent = msg;
    elToast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elToast.classList.remove('show');
    }, 1750);
  }

  function activeTiles() {
    var out = [];
    for (var i = 0; i < tiles.length; i++) {
      if (!tiles[i].removed) out.push(tiles[i]);
    }
    return out;
  }

  function findAvailablePairs() {
    var act = activeTiles();
    var free = [];
    for (var i = 0; i < act.length; i++) {
      if (isSlotFree(act[i], act)) free.push(act[i]);
    }
    var pairs = [];
    for (var a = 0; a < free.length; a++) {
      for (var b = a + 1; b < free.length; b++) {
        if (tilesMatch(free[a].face, free[b].face)) {
          pairs.push([free[a], free[b]]);
        }
      }
    }
    return { free: free, pairs: pairs };
  }

  function updateHUD() {
    if (score > bestScore) {
      bestScore = score;
      try { localStorage.setItem(STORAGE_BEST, String(bestScore)); } catch (e) {}
    }
    var act = activeTiles();
    var avail = findAvailablePairs();
    if (elTiles) elTiles.textContent = String(act.length);
    if (elPairs) elPairs.textContent = String(avail.pairs.length);
    if (elScore) elScore.textContent = String(score);
    if (elBest) elBest.textContent = String(bestScore);
    if (elTime) elTime.textContent = formatTime(elapsedSec);
    if (elSoundBtn) {
      if (window.DRIcons) window.DRIcons.setSound(elSoundBtn, soundEnabled, soundEnabled ? T.soundOn : T.soundOff);
      else elSoundBtn.textContent = soundEnabled ? T.soundOn : T.soundOff;
    }
    if (elFreeBtn) {
      var freeTxt = highlightFree ? T.freeOn : T.freeOff;
      if (window.DRIcons) window.DRIcons.set(elFreeBtn, 'sparkles', freeTxt);
      else elFreeBtn.textContent = freeTxt;
      if (highlightFree) elFreeBtn.classList.add('active');
      else elFreeBtn.classList.remove('active');
    }
  }

  setInterval(function () {
    if (timerStarted && !gameFinished && (!elOverlay || elOverlay.hidden) && !(typeof document !== 'undefined' && document.hidden)) {
      elapsedSec++;
      if (elTime) elTime.textContent = formatTime(elapsedSec);
    }
  }, 1000);

  function computeLayoutMetrics() {
    var rect = canvas.getBoundingClientRect();
    var cssW = rect.width || 800;
    var cssH = rect.height || 500;
    W = cssW;
    H = cssH;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var targetW = Math.round(W * dpr);
    var targetH = Math.round(H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    var coords = buildLayoutCoords(layoutName);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, maxZ = 0;
    for (var i = 0; i < coords.length; i++) {
      if (coords[i].x < minX) minX = coords[i].x;
      if (coords[i].x + 2 > maxX) maxX = coords[i].x + 2;
      if (coords[i].y < minY) minY = coords[i].y;
      if (coords[i].y + 2 > maxY) maxY = coords[i].y + 2;
      if (coords[i].z > maxZ) maxZ = coords[i].z;
    }
    var spanUnitsX = (maxX - minX) / 2;
    var spanUnitsY = (maxY - minY) / 2;

    var isCompact = W <= 680;
    var padX = isCompact ? Math.max(4, Math.round(W * 0.012)) : Math.max(18, W * 0.045);
    var padY = isCompact ? Math.max(8, Math.round(H * 0.02)) : Math.max(18, H * 0.06);
    var availW = W - padX * 2;
    var availH = H - padY * 2;

    // Classic Mahjong tile aspect ratio ~ 3 : 4 (0.74)
    var tileAspect = 0.74;
    var fillW = isCompact ? 0.985 : 0.92;
    var fillH = isCompact ? 0.96 : 0.92;
    var maxTWFromW = (availW * fillW) / spanUnitsX;
    var maxTWFromH = ((availH * fillH) / spanUnitsY) * tileAspect;
    tileW = Math.max(16, Math.floor(Math.min(maxTWFromW, maxTWFromH)));
    tileH = Math.floor(tileW / tileAspect);
    depthX = Math.max(3, Math.round(tileW * (isCompact ? 0.095 : 0.11)));
    depthY = Math.max(4, Math.round(tileH * (isCompact ? 0.09 : 0.105)));

    var boardPixelW = spanUnitsX * tileW;
    var boardPixelH = spanUnitsY * tileH;
    var zShiftX = maxZ * (depthX * 0.78) * 0.5;
    var zShiftY = maxZ * (depthY * 0.85) * 0.5;
    originX = Math.round((W - boardPixelW) * 0.5 - (minX * 0.5) * tileW + zShiftX);
    originY = Math.round((H - boardPixelH) * 0.5 - (minY * 0.5) * tileH + zShiftY);

    var nextKey = tileW + 'x' + tileH + '@' + dpr;
    if (nextKey !== cacheKey) {
      cacheKey = nextKey;
      faceSprites = {};
    }
  }

  function tileScreenRect(tile) {
    var shake = 0;
    if (blockedShakeTile === tile && performance.now() < blockedShakeUntil) {
      shake = Math.sin((blockedShakeUntil - performance.now()) * 0.08) * 3.5;
    }
    var x = originX + (tile.x * 0.5) * tileW - tile.z * (depthX * 0.78) + shake;
    var y = originY + (tile.y * 0.5) * tileH - tile.z * (depthY * 0.85);
    return { x: x, y: y, w: tileW, h: tileH };
  }

  // ---------------------------------------------------------------------------
  // 6. HiDPI 3D Ivory & Jade Tile Renderer
  // ---------------------------------------------------------------------------
  function rrPath(c2d, x, y, w, h, r) {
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

  function drawCirclePip(g, cx, cy, r, ringColor, centerColor) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fillStyle = ringColor;
    g.fill();
    g.beginPath();
    g.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
    g.fillStyle = '#FFFDF5';
    g.fill();
    g.beginPath();
    g.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
    g.fillStyle = centerColor || ringColor;
    g.fill();
  }

  function drawBambooStalk(g, cx, cy, len, thick, col) {
    g.save();
    g.strokeStyle = col;
    g.fillStyle = col;
    g.lineWidth = thick;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx, cy - len * 0.5);
    g.lineTo(cx, cy + len * 0.5);
    g.stroke();
    // Bamboo nodes
    g.fillStyle = '#FFFDF5';
    g.fillRect(cx - thick * 0.85, cy - len * 0.16, thick * 1.7, thick * 0.32);
    g.fillRect(cx - thick * 0.85, cy + len * 0.14, thick * 1.7, thick * 0.32);
    g.strokeStyle = col;
    g.lineWidth = Math.max(1, thick * 0.45);
    g.beginPath();
    g.moveTo(cx - thick * 0.9, cy);
    g.lineTo(cx + thick * 0.9, cy);
    g.stroke();
    g.restore();
  }

  function drawTileArtwork(g, face, w, h) {
    var cx = w * 0.5;
    var cy = h * 0.52;
    var type = face.charAt(0);
    var sub = face.slice(1);

    var RED = '#C81E38';
    var GREEN = '#0D7A4E';
    var BLUE = '#1E40AF';
    var GOLD = '#B46905';

    // Subtle corner badge helper
    function cornerBadge(txt, col) {
      g.font = '800 ' + Math.max(8, Math.round(w * 0.21)) + 'px Outfit, sans-serif';
      g.fillStyle = col;
      g.textAlign = 'left';
      g.textBaseline = 'top';
      g.fillText(txt, w * 0.13, h * 0.08);
    }

    if (face.indexOf('dr') === 0) {
      if (face === 'drR') {
        cornerBadge('C', RED);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '800 ' + Math.round(w * 0.56) + 'px serif';
        g.fillStyle = RED;
        g.fillText('中', cx, cy + h * 0.02);
      } else if (face === 'drG') {
        cornerBadge('F', GREEN);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '800 ' + Math.round(w * 0.54) + 'px serif';
        g.fillStyle = GREEN;
        g.fillText('發', cx, cy + h * 0.02);
      } else {
        cornerBadge('P', BLUE);
        g.strokeStyle = BLUE;
        g.lineWidth = Math.max(2.2, w * 0.075);
        rrPath(g, w * 0.24, h * 0.24, w * 0.52, h * 0.54, 4);
        g.stroke();
        g.strokeStyle = GOLD;
        g.lineWidth = Math.max(1, w * 0.03);
        rrPath(g, w * 0.31, h * 0.30, w * 0.38, h * 0.42, 3);
        g.stroke();
      }
      return;
    }

    if (type === 'd') {
      var n = parseInt(sub, 10);
      cornerBadge(String(n), n === 1 ? RED : BLUE);
      var dotLayouts = {
        1: [[0, 0, 0.28, GREEN, RED]],
        2: [[0, -0.24, 0.14, GREEN, GREEN], [0, 0.24, 0.14, BLUE, BLUE]],
        3: [[-0.22, -0.24, 0.12, BLUE, BLUE], [0, 0, 0.12, RED, RED], [0.22, 0.24, 0.12, GREEN, GREEN]],
        4: [[-0.2, -0.22, 0.12, BLUE, BLUE], [0.2, -0.22, 0.12, GREEN, GREEN], [-0.2, 0.22, 0.12, GREEN, GREEN], [0.2, 0.22, 0.12, BLUE, BLUE]],
        5: [[-0.22, -0.24, 0.105, BLUE, BLUE], [0.22, -0.24, 0.105, GREEN, GREEN], [0, 0, 0.11, RED, RED], [-0.22, 0.24, 0.105, GREEN, GREEN], [0.22, 0.24, 0.105, BLUE, BLUE]],
        6: [[-0.2, -0.25, 0.105, GREEN, GREEN], [0.2, -0.25, 0.105, GREEN, GREEN], [-0.2, 0, 0.105, RED, RED], [0.2, 0, 0.105, RED, RED], [-0.2, 0.25, 0.105, RED, RED], [0.2, 0.25, 0.105, RED, RED]],
        7: [[-0.24, -0.27, 0.09, GREEN, GREEN], [0, -0.22, 0.09, GREEN, GREEN], [0.24, -0.17, 0.09, GREEN, GREEN], [-0.18, 0.07, 0.095, RED, RED], [0.18, 0.07, 0.095, RED, RED], [-0.18, 0.28, 0.095, RED, RED], [0.18, 0.28, 0.095, RED, RED]],
        8: [[-0.18, -0.28, 0.088, BLUE, BLUE], [0.18, -0.28, 0.088, BLUE, BLUE], [-0.18, -0.09, 0.088, BLUE, BLUE], [0.18, -0.09, 0.088, BLUE, BLUE], [-0.18, 0.10, 0.088, BLUE, BLUE], [0.18, 0.10, 0.088, BLUE, BLUE], [-0.18, 0.29, 0.088, BLUE, BLUE], [0.18, 0.29, 0.088, BLUE, BLUE]],
        9: [[-0.23, -0.26, 0.088, GREEN, GREEN], [0, -0.26, 0.088, GREEN, GREEN], [0.23, -0.26, 0.088, GREEN, GREEN], [-0.23, 0, 0.088, RED, RED], [0, 0, 0.088, RED, RED], [0.23, 0, 0.088, RED, RED], [-0.23, 0.26, 0.088, BLUE, BLUE], [0, 0.26, 0.088, BLUE, BLUE], [0.23, 0.26, 0.088, BLUE, BLUE]]
      };
      var dl = dotLayouts[n];
      if (!dl) return;
      for (var di = 0; di < dl.length; di++) {
        drawCirclePip(g, cx + dl[di][0] * w, cy + dl[di][1] * h, dl[di][2] * w, dl[di][3], dl[di][4]);
      }
      return;
    }

    if (type === 'b') {
      var bn = parseInt(sub, 10);
      cornerBadge(String(bn), GREEN);
      if (bn === 1) {
        // Ornate Jade & Gold Sparrow Medallion
        drawCirclePip(g, cx, cy, w * 0.25, GREEN, GOLD);
        g.strokeStyle = RED;
        g.lineWidth = Math.max(1.5, w * 0.045);
        g.beginPath();
        g.arc(cx, cy, w * 0.14, -0.4, Math.PI + 0.4);
        g.stroke();
        return;
      }
      var th = Math.max(2.2, w * 0.075);
      var bPos = {
        2: [[0, -0.17, 0.22, GREEN], [0, 0.17, 0.22, BLUE]],
        3: [[0, -0.17, 0.2, GREEN], [-0.18, 0.16, 0.2, GREEN], [0.18, 0.16, 0.2, BLUE]],
        4: [[-0.18, -0.17, 0.22, GREEN], [0.18, -0.17, 0.22, BLUE], [-0.18, 0.17, 0.22, BLUE], [0.18, 0.17, 0.22, GREEN]],
        5: [[-0.22, -0.17, 0.2, GREEN], [0.22, -0.17, 0.2, BLUE], [0, 0, 0.18, RED], [-0.22, 0.17, 0.2, BLUE], [0.22, 0.17, 0.2, GREEN]],
        6: [[-0.2, -0.17, 0.21, GREEN], [0, -0.17, 0.21, GREEN], [0.2, -0.17, 0.21, GREEN], [-0.2, 0.17, 0.21, BLUE], [0, 0.17, 0.21, BLUE], [0.2, 0.17, 0.21, BLUE]],
        7: [[0, -0.24, 0.15, RED], [-0.2, -0.02, 0.16, GREEN], [0, -0.02, 0.16, BLUE], [0.2, -0.02, 0.16, GREEN], [-0.2, 0.22, 0.16, GREEN], [0, 0.22, 0.16, BLUE], [0.2, 0.22, 0.16, GREEN]],
        8: [[-0.22, -0.22, 0.16, GREEN], [0.22, -0.22, 0.16, GREEN], [-0.1, -0.05, 0.14, RED], [0.1, -0.05, 0.14, RED], [-0.22, 0.2, 0.16, BLUE], [0.22, 0.2, 0.16, BLUE], [-0.08, 0.2, 0.16, BLUE], [0.08, 0.2, 0.16, BLUE]],
        9: [[-0.22, -0.23, 0.15, RED], [0, -0.23, 0.15, GREEN], [0.22, -0.23, 0.15, BLUE], [-0.22, 0, 0.15, RED], [0, 0, 0.15, GREEN], [0.22, 0, 0.15, BLUE], [-0.22, 0.23, 0.15, RED], [0, 0.23, 0.15, GREEN], [0.22, 0.23, 0.15, BLUE]]
      };
      var bp = bPos[bn];
      for (var bi = 0; bi < bp.length; bi++) {
        drawBambooStalk(g, cx + bp[bi][0] * w, cy + bp[bi][1] * h, bp[bi][2] * h, th, bp[bi][3]);
      }
      return;
    }

    if (type === 'c') {
      var cn = parseInt(sub, 10);
      var kanjiNums = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
      cornerBadge(String(cn), BLUE);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 ' + Math.round(w * 0.42) + 'px serif';
      g.fillStyle = '#1E293B';
      g.fillText(kanjiNums[cn], cx, cy - h * 0.15);
      g.font = '800 ' + Math.round(w * 0.42) + 'px serif';
      g.fillStyle = RED;
      g.fillText('萬', cx, cy + h * 0.19);
      return;
    }

    if (type === 'w') {
      var windChars = { E: '東', S: '南', W: '西', N: '北' };
      cornerBadge(sub, BLUE);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 ' + Math.round(w * 0.56) + 'px serif';
      g.fillStyle = BLUE;
      g.fillText(windChars[sub] || sub, cx, cy + h * 0.02);
      return;
    }

    if (type === 's') {
      var sIcons = { '1': '🌸', '2': '☀️', '3': '🍁', '4': '❄️' };
      cornerBadge('S' + sub, GOLD);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = Math.round(w * 0.46) + 'px sans-serif';
      g.fillText(sIcons[sub] || '🌸', cx, cy + h * 0.02);
      return;
    }

    if (type === 'f') {
      var fIcons = { '1': '🌺', '2': '🌷', '3': '🌼', '4': '🪷' };
      cornerBadge('F' + sub, '#9333EA');
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = Math.round(w * 0.46) + 'px sans-serif';
      g.fillText(fIcons[sub] || '🌺', cx, cy + h * 0.02);
    }
  }

  function getTileSprite(face) {
    if (faceSprites[face]) return faceSprites[face];

    var totalW = tileW + depthX;
    var totalH = tileH + depthY;
    var off = document.createElement('canvas');
    off.width = Math.round(totalW * dpr);
    off.height = Math.round(totalH * dpr);
    var g = off.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var r = Math.max(4, Math.round(tileW * 0.11));

    // Imperial Jade-Green 3D backing layer (bottom-right extrusion)
    var jadeGrad = g.createLinearGradient(0, 0, totalW, totalH);
    jadeGrad.addColorStop(0, '#1D9764');
    jadeGrad.addColorStop(0.55, '#0F6B44');
    jadeGrad.addColorStop(1, '#073D26');
    g.fillStyle = jadeGrad;
    rrPath(g, depthX * 0.45, depthY * 0.45, tileW + depthX * 0.52, tileH + depthY * 0.52, r);
    g.fill();

    // Warm ivory side thickness seam
    g.fillStyle = '#DCCBB0';
    rrPath(g, depthX * 0.2, depthY * 0.2, tileW + depthX * 0.3, tileH + depthY * 0.3, r);
    g.fill();

    // Bone-Ivory front face
    var faceGrad = g.createLinearGradient(0, 0, tileW, tileH);
    faceGrad.addColorStop(0, '#FFFDF7');
    faceGrad.addColorStop(0.65, '#FBF3E2');
    faceGrad.addColorStop(1, '#EADAC0');
    g.fillStyle = faceGrad;
    rrPath(g, 0, 0, tileW, tileH, r);
    g.fill();

    // Crisp gold-ivory top bevel & subtle outer rim
    g.strokeStyle = '#C9AC7D';
    g.lineWidth = 1.1;
    rrPath(g, 0.5, 0.5, tileW - 1, tileH - 1, r);
    g.stroke();

    g.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    g.lineWidth = 1;
    rrPath(g, 2, 2, tileW - 4, tileH - 4, Math.max(2, r - 1.5));
    g.stroke();

    drawTileArtwork(g, face, tileW, tileH);

    faceSprites[face] = off;
    return off;
  }

  // ---------------------------------------------------------------------------
  // 7. Deal / Restart / Undo / Hint / Shuffle Actions
  // ---------------------------------------------------------------------------
  function startNewDeal(newLayout, silent) {
    if (newLayout) layoutName = newLayout;
    var coords = buildLayoutCoords(layoutName);
    var fullPairs = buildFullPairPool();
    shuffleArray(fullPairs);
    var neededPairs = fullPairs.slice(0, coords.length / 2);

    tiles = coords.map(function (c, idx) {
      return {
        id: idx,
        x: c.x,
        y: c.y,
        z: c.z,
        face: '',
        removed: false
      };
    });

    // Strict Painter's Algorithm sort order (z ASC, y ASC, x ASC)
    tiles.sort(function (a, b) {
      if (a.z !== b.z) return a.z - b.z;
      if (a.y !== b.y) return a.y - b.y;
      return a.x - b.x;
    });

    assignSolvableFaces(tiles, neededPairs);

    undoStack = [];
    selectedTile = null;
    hintPair = null;
    score = 0;
    comboCount = 0;
    lastMatchAt = 0;
    elapsedSec = 0;
    timerStarted = false;
    gameFinished = false;
    particles = [];
    floatTexts = [];

    if (elOverlay) {
      elOverlay.hidden = true;
      if (window.DRChallenge) window.DRChallenge.clear(elOverlay);
    }
    computeLayoutMetrics();
    updateHUD();
    if (!silent) showToast(T.newDeal);
  }

  function shuffleRemaining() {
    var act = activeTiles();
    if (act.length < 2) return;
    selectedTile = null;
    hintPair = null;

    // Collect existing pairs from active tiles (guaranteed paired)
    var byGroup = {};
    for (var i = 0; i < act.length; i++) {
      var grp = matchGroup(act[i].face);
      if (!byGroup[grp]) byGroup[grp] = [];
      byGroup[grp].push(act[i].face);
    }
    var pairList = [];
    Object.keys(byGroup).forEach(function (k) {
      var list = byGroup[k];
      for (var p = 0; p + 1 < list.length; p += 2) {
        pairList.push([list[p], list[p + 1]]);
      }
    });

    assignSolvableFaces(act, pairList);
    if (elOverlay) {
      elOverlay.hidden = true;
      if (window.DRChallenge) window.DRChallenge.clear(elOverlay);
    }
    playTileClick();
    updateHUD();
    showToast(T.shuffled);
  }

  function undoMove() {
    if (!undoStack.length || gameFinished) return;
    var step = undoStack.pop();
    step.a.removed = false;
    step.b.removed = false;
    score = Math.max(0, score - step.pts);
    selectedTile = null;
    hintPair = null;
    if (elOverlay) {
      elOverlay.hidden = true;
      if (window.DRChallenge) window.DRChallenge.clear(elOverlay);
    }
    playTileClick();
    updateHUD();
    showToast(T.undone);
  }

  function showHint() {
    if (gameFinished) return;
    var avail = findAvailablePairs();
    if (!avail.pairs.length) {
      showToast(T.noHints);
      playBlockedKnock();
      return;
    }
    hintPair = avail.pairs[Math.floor(Math.random() * avail.pairs.length)];
    selectedTile = null;
    playTileClick();
  }

  function spawnMatchParticles(rx, ry) {
    var cols = ['#FFE082', '#34D399', '#FFFDF5', '#FBBF24'];
    for (var i = 0; i < 14; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 1.4 + Math.random() * 3.8;
      particles.push({
        x: rx + tileW * 0.5,
        y: ry + tileH * 0.5,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        size: 3 + Math.random() * 4.5,
        color: cols[i % cols.length],
        life: 1
      });
    }
  }

  function showModal(won) {
    if (!elOverlay) return;
    if (won) {
      if (elOvTitle) elOvTitle.textContent = T.winTitle;
      if (elOvDesc) elOvDesc.textContent = T.winDesc.replace('{t}', formatTime(elapsedSec)).replace('{score}', String(score));
      if (elOvShuffleBtn) elOvShuffleBtn.style.display = 'none';
    } else {
      if (elOvTitle) elOvTitle.textContent = T.deadTitle;
      if (elOvDesc) elOvDesc.textContent = T.deadDesc;
      if (elOvShuffleBtn) elOvShuffleBtn.style.display = 'inline-flex';
    }
    if (elOvScore) elOvScore.textContent = String(score);
    if (elOvTime) elOvTime.textContent = formatTime(elapsedSec);
    elOverlay.hidden = false;
    if (window.DRChallenge) {
      window.DRChallenge.mount(elOverlay, {
        gameId: 'mahjong',
        rawScore: score,
        displayScore: String(score),
        unit: 'pts',
        direction: 'higher',
        stats: [{ label: 'Time', value: formatTime(elapsedSec) }]
      });
    }
  }

  function onTilePicked(tile) {
    if (gameFinished) return;
    var act = activeTiles();
    if (!isSlotFree(tile, act)) {
      blockedShakeTile = tile;
      blockedShakeUntil = performance.now() + 260;
      playBlockedKnock();
      showToast(T.blocked);
      return;
    }

    timerStarted = true;
    hintPair = null;

    if (!selectedTile) {
      selectedTile = tile;
      playTileClick();
      return;
    }

    if (selectedTile === tile) {
      selectedTile = null;
      playTileClick();
      return;
    }

    if (tilesMatch(selectedTile.face, tile.face)) {
      var now = performance.now();
      if (lastMatchAt && now - lastMatchAt < 4500) comboCount = Math.min(8, comboCount + 1);
      else comboCount = 0;
      lastMatchAt = now;

      var pts = 100 + comboCount * 25;
      score += pts;

      var r1 = tileScreenRect(selectedTile);
      var r2 = tileScreenRect(tile);
      spawnMatchParticles(r1.x, r1.y);
      spawnMatchParticles(r2.x, r2.y);

      floatTexts.push({
        x: (r1.x + r2.x + tileW) * 0.5,
        y: (r1.y + r2.y) * 0.5,
        text: '+' + pts,
        life: 1
      });

      selectedTile.removed = true;
      tile.removed = true;
      undoStack.push({ a: selectedTile, b: tile, pts: pts });
      selectedTile = null;
      playMatchChime(comboCount);

      var left = activeTiles();
      updateHUD();

      if (left.length === 0) {
        gameFinished = true;
        playWinFanfare();
        setTimeout(function () { showModal(true); }, 550);
      } else {
        var avail = findAvailablePairs();
        if (avail.pairs.length === 0) {
          playNoMovesSound();
          setTimeout(function () { showModal(false); }, 450);
        }
      }
    } else {
      selectedTile = tile;
      playTileClick();
    }
  }

  // Reverse Z-Order Hit Testing + Invisible Smart-Tap Forgiveness for Open Tiles
  canvas.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    ensureAudio();
    var rect = canvas.getBoundingClientRect();
    var lx = e.clientX - rect.left;
    var ly = e.clientY - rect.top;
    var act = activeTiles();

    var exactHit = null;
    for (var i = tiles.length - 1; i >= 0; i--) {
      var t = tiles[i];
      if (t.removed) continue;
      var tr = tileScreenRect(t);
      if (lx >= tr.x && lx <= tr.x + tr.w && ly >= tr.y && ly <= tr.y + tr.h) {
        exactHit = t;
        break;
      }
    }

    if (exactHit && isSlotFree(exactHit, act)) {
      onTilePicked(exactHit);
      return;
    }

    // Smart-Tap Forgiveness: if finger grazed a locked neighbor or felt edge, pick closest open tile within tolerance
    var tol = (W <= 680 || e.pointerType === 'touch') ? 11 : 5;
    var bestFree = null;
    var bestDist = Infinity;
    for (var j = act.length - 1; j >= 0; j--) {
      var cand = act[j];
      if (!isSlotFree(cand, act)) continue;
      var cr = tileScreenRect(cand);
      if (lx >= cr.x - tol && lx <= cr.x + cr.w + tol && ly >= cr.y - tol && ly <= cr.y + cr.h + tol) {
        var cx = cr.x + cr.w * 0.5;
        var cy = cr.y + cr.h * 0.5;
        var dist = Math.hypot(lx - cx, ly - cy) - cand.z * 2;
        if (dist < bestDist) {
          bestDist = dist;
          bestFree = cand;
        }
      }
    }

    if (bestFree) {
      onTilePicked(bestFree);
      return;
    }

    if (exactHit) {
      onTilePicked(exactHit);
      return;
    }
    selectedTile = null;
  });

  // ---------------------------------------------------------------------------
  // 8. 60 FPS Render Loop
  // ---------------------------------------------------------------------------
  function render(now) {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Emerald Casino Felt Backdrop
    if (feltBgReady) {
      ctx.drawImage(feltBg, 0, 0, W, H);
      var vig = ctx.createRadialGradient(W * 0.5, H * 0.45, W * 0.15, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, 'rgba(14, 75, 51, 0.05)');
      vig.addColorStop(1, 'rgba(4, 22, 14, 0.34)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    } else {
      var feltGrad = ctx.createRadialGradient(W * 0.5, H * 0.42, W * 0.1, W * 0.5, H * 0.5, W * 0.7);
      feltGrad.addColorStop(0, '#145C3E');
      feltGrad.addColorStop(1, '#072719');
      ctx.fillStyle = feltGrad;
      ctx.fillRect(0, 0, W, H);
    }

    var act = activeTiles();
    var freeSet = {};
    if (highlightFree) {
      for (var fi = 0; fi < act.length; fi++) {
        if (isSlotFree(act[fi], act)) freeSet[act[fi].id] = true;
      }
    }

    // Painter's Algorithm Render (tiles sorted z ASC, y ASC, x ASC)
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      if (t.removed) continue;
      var tr = tileScreenRect(t);

      // Soft cast shadow onto emerald felt / lower layers
      ctx.save();
      ctx.fillStyle = 'rgba(5, 16, 10, 0.44)';
      rrPath(ctx, tr.x + depthX * 0.85, tr.y + depthY * 0.9, tr.w, tr.h, Math.max(4, tileW * 0.11));
      ctx.fill();
      ctx.restore();

      var sprite = getTileSprite(t.face);
      ctx.drawImage(sprite, tr.x, tr.y, tileW + depthX, tileH + depthY);

      // Dim blocked tiles gently if "Free Highlight" is active
      if (highlightFree && !freeSet[t.id]) {
        ctx.save();
        ctx.fillStyle = 'rgba(12, 24, 18, 0.34)';
        rrPath(ctx, tr.x, tr.y, tileW, tileH, Math.max(4, tileW * 0.11));
        ctx.fill();
        ctx.restore();
      }

      // Selection or Hint Golden Halo
      var isHint = hintPair && (hintPair[0] === t || hintPair[1] === t);
      if (selectedTile === t || isHint) {
        var pulse = isHint ? (0.55 + 0.45 * Math.sin(now * 0.012)) : 0.95;
        ctx.save();
        ctx.strokeStyle = isHint ? ('rgba(110, 231, 183, ' + pulse + ')') : '#FBBF24';
        ctx.lineWidth = Math.max(2.4, tileW * 0.075);
        rrPath(ctx, tr.x + 1, tr.y + 1, tileW - 2, tileH - 2, Math.max(4, tileW * 0.11));
        ctx.stroke();

        ctx.fillStyle = isHint ? 'rgba(52, 211, 153, 0.16)' : 'rgba(251, 191, 36, 0.18)';
        ctx.fill();
        ctx.restore();
      }
    }

    // Match Particles
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var p = particles[pi];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      p.life -= 0.028;
      if (p.life <= 0) {
        particles.splice(pi, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Floating Score Texts
    for (var fti = floatTexts.length - 1; fti >= 0; fti--) {
      var ft = floatTexts[fti];
      ft.y -= 0.9;
      ft.life -= 0.022;
      if (ft.life <= 0) {
        floatTexts.splice(fti, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life * 1.4);
        ctx.font = '800 18px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(18, 9, 3, 0.9)';
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = '#FFE082';
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }

    ctx.restore();
    requestAnimationFrame(render);
  }

  window.addEventListener('resize', computeLayoutMetrics);

  // Public Controls API
  window.mjGame = {
    setLayout: function (name) {
      var btns = document.querySelectorAll('.mj-layout-btn');
      for (var i = 0; i < btns.length; i++) {
        if (btns[i].getAttribute('data-layout') === name) btns[i].classList.add('active');
        else btns[i].classList.remove('active');
      }
      startNewDeal(name, false);
    },
    hint: showHint,
    undo: undoMove,
    shuffle: shuffleRemaining,
    toggleFree: function () {
      highlightFree = !highlightFree;
      playTileClick();
      updateHUD();
    },
    toggleSound: function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(STORAGE_SOUND, soundEnabled ? '1' : '0'); } catch (e) {}
      if (soundEnabled) ensureAudio();
      updateHUD();
    },
    restart: function () {
      startNewDeal(layoutName, false);
    }
  };

  var initialLayout = (window.innerWidth && window.innerWidth <= 768) ? 'pyramid' : 'turtle';
  if (initialLayout !== 'turtle') {
    var initBtns = document.querySelectorAll('.mj-layout-btn');
    for (var ib = 0; ib < initBtns.length; ib++) {
      if (initBtns[ib].getAttribute('data-layout') === initialLayout) initBtns[ib].classList.add('active');
      else initBtns[ib].classList.remove('active');
    }
  }
  startNewDeal(initialLayout, true);
  requestAnimationFrame(render);
})();
