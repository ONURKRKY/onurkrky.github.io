/* Darkrock Studio — Hawk Eye Color Vision Test Engine (6 Languages) */
(function () {
  const I18N = {
    tr: {
      startTitle: "Şahin Gözü Renk Testi",
      startSub: "60 saniye içinde tonu hafifçe farklı olan tek taşı bul! Her seviyede ızgara büyür ve renk farkı incelir. Yanlış dokunuş -2 sn ceza verir.",
      startBtn: "👁️ Teste Başla",
      doneTitle: "Süre Doldu!",
      doneBtn: "🔄 Tekrar Dene",
      levelWord: "Seviye",
      soundOn: "🔊 Ses: AÇIK",
      soundOff: "🔇 Ses: KAPALI",
      ranks: [
        [34, "🦅 Şahin Gözü", "Üst %1"],
        [26, "🦁 Kartal Bakışı", "Üst %8"],
        [19, "🦊 Keskin Göz", "Üst %25"],
        [12, "👁️ Normal Algı", "Ortalama %50"],
        [0, "🔥 Isınma Aşaması", "Tekrar dene!"]
      ]
    },
    en: {
      startTitle: "Hawk Eye Color Vision Test",
      startSub: "Spot the single tile with a subtly different shade in 60 seconds! Each level expands the grid and narrows the tint difference. Wrong taps cost -2s.",
      startBtn: "👁️ Start Test",
      doneTitle: "Time's Up!",
      doneBtn: "🔄 Try Again",
      levelWord: "Level",
      soundOn: "🔊 Sound: ON",
      soundOff: "🔇 Sound: OFF",
      ranks: [
        [34, "🦅 Hawk Eye", "Top 1%"],
        [26, "🦁 Eagle Vision", "Top 8%"],
        [19, "🦊 Sharp Eye", "Top 25%"],
        [12, "👁️ Average Vision", "Top 50%"],
        [0, "🔥 Warming Up", "Try again!"]
      ]
    },
    es: {
      startTitle: "Test Ojo de Halcón",
      startSub: "¡Encuentra la única ficha con un tono distinto en 60 segundos! Cada nivel amplía la cuadrícula y reduce la diferencia. Error: -2s.",
      startBtn: "👁️ Iniciar Test",
      doneTitle: "¡Tiempo Agotado!",
      doneBtn: "🔄 Reintentar",
      levelWord: "Nivel",
      soundOn: "🔊 Sonido: SÍ",
      soundOff: "🔇 Sonido: NO",
      ranks: [
        [34, "🦅 Ojo de Halcón", "Top 1%"],
        [26, "🦁 Vista de Águila", "Top 8%"],
        [19, "🦊 Vista Aguda", "Top 25%"],
        [12, "👁️ Visión Media", "Top 50%"],
        [0, "🔥 Calentando", "¡Intenta otra vez!"]
      ]
    },
    de: {
      startTitle: "Adlerauge Farbtest",
      startSub: "Finde in 60 Sekunden das eine Feld mit leicht anderem Farbton! Jedes Level vergrößert das Raster und verfeinert den Unterschied. Fehler: -2s.",
      startBtn: "👁️ Test starten",
      doneTitle: "Zeit abgelaufen!",
      doneBtn: "🔄 Nochmal",
      levelWord: "Level",
      soundOn: "🔊 Ton: AN",
      soundOff: "🔇 Ton: AUS",
      ranks: [
        [34, "🦅 Falkenauge", "Top 1 %"],
        [26, "🦁 Adlerblick", "Top 8 %"],
        [19, "🦊 Scharfer Blick", "Top 25 %"],
        [12, "👁️ Durchschnitt", "Top 50 %"],
        [0, "🔥 Aufwärmphase", "Nochmal versuchen!"]
      ]
    },
    pt: {
      startTitle: "Teste Olho de Falcão",
      startSub: "Encontre o único bloco com tom diferente em 60 segundos! A cada nível a grade cresce e a diferença fica mais sutil. Erro: -2s.",
      startBtn: "👁️ Iniciar Teste",
      doneTitle: "Tempo Esgotado!",
      doneBtn: "🔄 Tentar Novamente",
      levelWord: "Nível",
      soundOn: "🔊 Som: ON",
      soundOff: "🔇 Som: OFF",
      ranks: [
        [34, "🦅 Olho de Falcão", "Top 1%"],
        [26, "🦁 Visão de Águia", "Top 8%"],
        [19, "🦊 Olhar Afiado", "Top 25%"],
        [12, "👁️ Visão Média", "Top 50%"],
        [0, "🔥 Aquecendo", "Tente de novo!"]
      ]
    },
    ar: {
      startTitle: "اختبار عين الصقر للألوان",
      startSub: "اعثر على المربع الوحيد ذي الدرجة اللونية المختلفة خلال 60 ثانية! كل مستوى يوسع الشبكة ويقلل الفارق اللوني. الخطأ يخصم ثانيتين.",
      startBtn: "👁️ ابدأ الاختبار",
      doneTitle: "انتهى الوقت!",
      doneBtn: "🔄 حاول مجدداً",
      levelWord: "المستوى",
      soundOn: "🔊 الصوت: يعمل",
      soundOff: "🔇 الصوت: صامت",
      ranks: [
        [34, "🦅 عين الصقر", "أفضل 1%"],
        [26, "🦁 بصر النسر", "أفضل 8%"],
        [19, "🦊 نظر حاد", "أفضل 25%"],
        [12, "👁️ متوسط", "أفضل 50%"],
        [0, "🔥 مرحلة الإحماء", "حاول مرة أخرى!"]
      ]
    },
    fr: {
      startTitle: "Test Vision Œil de Faucon",
      startSub: "Repérez l'unique tuile à la teinte subtilement différente en 60 secondes ! Erreur : -2s.",
      startBtn: "👁️ Démarrer",
      doneTitle: "Temps Écoulé !",
      doneBtn: "🔄 Rejouer",
      levelWord: "Niveau",
      soundOn: "🔊 Son : OUI",
      soundOff: "🔇 Son : NON",
      ranks: [
        [34, "🦅 Œil de Faucon", "Top 1 %"],
        [26, "🦁 Vue d'Aigle", "Top 8 %"],
        [19, "🦊 Regard Aiguisé", "Top 25 %"],
        [12, "👁️ Vision Moyenne", "Top 50 %"],
        [0, "🔥 Échauffement", "Réessayez !"]
      ]
    },
    ja: {
      startTitle: "ホークアイ色彩感覚テスト",
      startSub: "60秒以内に1つだけ色味がわずかに違うタイルを見抜け！レベルごとに細かくなります。ミスは-2秒。",
      startBtn: "👁️ テスト開始",
      doneTitle: "タイムアップ！",
      doneBtn: "🔄 もう一度",
      levelWord: "レベル",
      soundOn: "🔊 音: ON",
      soundOff: "🔇 音: OFF",
      ranks: [
        [34, "🦅 ホークアイ", "上位 1%"],
        [26, "🦁 イーグルアイ", "上位 8%"],
        [19, "🦊 鋭い色彩眼", "上位 25%"],
        [12, "👁️ 平均的", "上位 50%"],
        [0, "🔥 ウォームアップ", "もう一度挑戦！"]
      ]
    },
    ru: {
      startTitle: "Тест остроты цветового зрения",
      startSub: "Найдите за 60 секунд единственную плитку с едва заметным отличием оттенка! Ошибка отнимает -2с.",
      startBtn: "👁️ Начать тест",
      doneTitle: "Время вышло!",
      doneBtn: "🔄 Ещё раз",
      levelWord: "Уровень",
      soundOn: "🔊 Звук: ВКЛ",
      soundOff: "🔇 Звук: ВЫКЛ",
      ranks: [
        [34, "🦅 Соколиный глаз", "Топ 1%"],
        [26, "🦁 Орлиное зрение", "Топ 8%"],
        [19, "🦊 Острый взгляд", "Топ 25%"],
        [12, "👁️ Среднее зрение", "Топ 50%"],
        [0, "🔥 Разминка", "Попробуйте ещё!"]
      ]
    }
  };

  const STORAGE_KEY = "dr_color_vision_best_v1";
  const DURATION = 60;

  let lang = "tr";
  let t = I18N.tr;
  let score = 0;
  let hits = 0;
  let clicks = 0;
  let timeLeft = DURATION;
  let running = false;
  let timer = null;
  let oddIndex = 0;
  let bestScore = 0;
  let soundOn = true;
  let penaltyTimeout = null;

  let elGrid, elScore, elTime, elAcc, elBest, elOverlay, elPenalty, elSoundBtn;

  function loadBest() {
    try {
      const v = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
      if (v > 0 && v < 500) bestScore = v;
    } catch (_) {}
  }

  function saveBest(v) {
    if (v > bestScore) {
      bestScore = v;
      try { localStorage.setItem(STORAGE_KEY, String(v)); } catch (_) {}
    }
  }

  function getGridSize(lvl) {
    if (lvl < 2) return 2;
    if (lvl < 5) return 3;
    if (lvl < 10) return 4;
    if (lvl < 17) return 5;
    if (lvl < 26) return 6;
    return 7;
  }

  function getDelta(lvl) {
    // Starts at 17% lightness shift, smoothly narrows down to 2.8%
    return Math.max(2.8, 17.5 * Math.pow(0.935, lvl));
  }

  function getRank(s) {
    for (let i = 0; i < t.ranks.length; i++) {
      if (s >= t.ranks[i][0]) return t.ranks[i];
    }
    return t.ranks[t.ranks.length - 1];
  }

  function updateStats() {
    if (elScore) elScore.textContent = String(score);
    if (elTime) {
      elTime.textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      elTime.className = "cv-stat-val" + (timeLeft <= 10 && running ? " is-warn" : "");
    }
    if (elAcc) {
      const pct = clicks > 0 ? Math.round((hits / clicks) * 100) : 100;
      elAcc.textContent = pct + "%";
    }
    if (elBest) elBest.textContent = String(bestScore);
  }

  function renderLevel() {
    if (!elGrid) return;
    const size = getGridSize(score);
    const total = size * size;
    oddIndex = Math.floor(Math.random() * total);

    const hue = Math.floor(Math.random() * 360);
    const sat = 46 + Math.floor(Math.random() * 34);
    const baseL = 36 + Math.floor(Math.random() * 24);
    const delta = getDelta(score);
    const dir = baseL > 50 ? -1 : 1;
    const oddL = Math.max(14, Math.min(86, baseL + dir * delta));
    const oddHue = (hue + (score > 14 ? (Math.random() < 0.5 ? 2 : -2) : 0) + 360) % 360;

    const baseColor = "hsl(" + hue + "," + sat + "%," + baseL + "%)";
    const oddColor = "hsl(" + oddHue + "," + sat + "%," + oddL.toFixed(2) + "%)";

    elGrid.style.gridTemplateColumns = "repeat(" + size + ", 1fr)";
    elGrid.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cv-tile";
      btn.style.background = i === oddIndex ? oddColor : baseColor;
      btn.setAttribute("aria-label", "Tile " + (i + 1));
      (function (idx, tileEl) {
        tileEl.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          handleTileTap(idx, tileEl);
        });
      })(i, btn);
      elGrid.appendChild(btn);
    }
  }

  function showPenalty() {
    if (!elPenalty) return;
    elPenalty.classList.add("show");
    clearTimeout(penaltyTimeout);
    penaltyTimeout = setTimeout(function () {
      elPenalty.classList.remove("show");
    }, 550);
  }

  function handleTileTap(idx, tileEl) {
    if (!running) return;
    clicks++;
    if (idx === oddIndex) {
      hits++;
      score++;
      saveBest(score);
      if (window.DRReflexFX) {
        window.DRReflexFX.playClick(soundOn, Math.min(score * 16, 360));
        const frame = elGrid && elGrid.parentElement;
        if (frame && tileEl) {
          const fr = frame.getBoundingClientRect();
          const tr = tileEl.getBoundingClientRect();
          window.DRReflexFX.burst(frame, tr.left - fr.left + tr.width / 2, tr.top - fr.top + tr.height / 2, 10, "#FFE082");
        }
      }
      updateStats();
      renderLevel();
    } else {
      timeLeft = Math.max(0, timeLeft - 2);
      tileEl.classList.remove("is-wrong");
      void tileEl.offsetWidth;
      tileEl.classList.add("is-wrong");
      if (window.DRReflexFX) window.DRReflexFX.playMiss(soundOn);
      showPenalty();
      updateStats();
      if (timeLeft <= 0) finishGame();
    }
  }

  function showStartOverlay() {
    if (!elOverlay) return;
    elOverlay.hidden = false;
    elOverlay.innerHTML =
      '<div class="cv-ov-icon">👁️</div>' +
      '<h2 class="cv-ov-title font-cinzel">' + t.startTitle + "</h2>" +
      '<p class="cv-ov-sub">' + t.startSub + "</p>" +
      '<button type="button" class="btn-gold" onclick="cvGame.start()">' + (window.DRIcons ? window.DRIcons.html("play", t.startBtn) : t.startBtn) + "</button>";
  }

  function finishGame() {
    running = false;
    clearInterval(timer);
    saveBest(score);
    updateStats();

    // Briefly highlight the missed odd tile before showing results
    if (elGrid && elGrid.children[oddIndex]) {
      elGrid.children[oddIndex].classList.add("is-reveal");
    }
    if (window.DRReflexFX) window.DRReflexFX.playVictory(soundOn);

    setTimeout(function () {
      if (!elOverlay || running) return;
      const rank = getRank(score);
      const acc = clicks > 0 ? Math.round((hits / clicks) * 100) : 100;
      elOverlay.hidden = false;
      elOverlay.innerHTML =
        '<div class="cv-ov-title font-cinzel">' + t.doneTitle + "</div>" +
        '<div class="cv-ov-score" id="cvFinalScore">0</div>' +
        '<div class="cv-rank-pill dr-fx-stamp">' + rank[1] + " • " + rank[2] + "</div>" +
        '<p class="cv-ov-sub">' + t.levelWord + ": " + score + " • " + acc + "%</p>" +
        '<button type="button" class="btn-gold" onclick="cvGame.start()">' + (window.DRIcons ? window.DRIcons.html("restart", t.doneBtn) : t.doneBtn) + "</button>";
      if (window.DRReflexFX) {
        window.DRReflexFX.countUp(document.getElementById("cvFinalScore"), score, "", 560);
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(elOverlay, 32);
        if (window.DRReflexFX.shimmer) {
          const pill = elOverlay.querySelector(".cv-rank-pill");
          if (pill) window.DRReflexFX.shimmer(pill);
        }
      } else {
        const fs = document.getElementById("cvFinalScore");
        if (fs) fs.textContent = String(score);
      }
      if (window.DRChallenge) {
        window.DRChallenge.mount(elOverlay, {
          gameId: "color-vision",
          rawScore: score,
          displayScore: t.levelWord + " " + score,
          unit: "lvl",
          direction: "higher",
          rank: rank[1] + " • " + rank[2],
          stats: [
            { label: "Acc", value: acc + "%" },
            { label: "Best", value: String(bestScore) }
          ]
        });
      }
    }, 650);
  }

  window.cvGame = {
    start: function () {
      clearInterval(timer);
      score = 0;
      hits = 0;
      clicks = 0;
      timeLeft = DURATION;
      running = true;
      if (elOverlay) elOverlay.hidden = true;
      updateStats();
      renderLevel();
      if (window.DRReflexFX) window.DRReflexFX.playReady(soundOn);
      const tickMs = 100;
      timer = setInterval(function () {
        if (typeof document !== "undefined" && document.hidden) return;
        timeLeft -= tickMs / 1000;
        if (timeLeft <= 0) {
          timeLeft = 0;
          finishGame();
        } else {
          updateStats();
        }
      }, tickMs);
    },
    toggleSound: function () {
      soundOn = !soundOn;
      if (elSoundBtn) {
        if (window.DRIcons) {
          window.DRIcons.setSound(elSoundBtn, soundOn);
          elSoundBtn.setAttribute("aria-label", window.DRIcons.strip(soundOn ? t.soundOn : t.soundOff));
        } else {
          elSoundBtn.textContent = soundOn ? t.soundOn : t.soundOff;
        }
      }
    }
  };

  function init() {
    const app = document.getElementById("cvApp");
    if (!app) return;
    lang = (app.getAttribute("data-lang") || "tr").toLowerCase();
    t = I18N[lang] || I18N.en;

    elGrid = document.getElementById("cvGrid");
    elScore = document.getElementById("cvScore");
    elTime = document.getElementById("cvTime");
    elAcc = document.getElementById("cvAcc");
    elBest = document.getElementById("cvBest");
    elOverlay = document.getElementById("cvOverlay");
    elPenalty = document.getElementById("cvPenalty");
    elSoundBtn = document.getElementById("cvSoundBtn");

    loadBest();
    if (elSoundBtn) {
      if (window.DRIcons) {
        window.DRIcons.setSound(elSoundBtn, soundOn);
        elSoundBtn.setAttribute("aria-label", window.DRIcons.strip(t.soundOn));
      } else {
        elSoundBtn.textContent = t.soundOn;
      }
    }
    updateStats();
    renderLevel();
    showStartOverlay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
