/* Darkrock Studio — Stroop Effect Focus Test Engine (6 Languages) */
(function () {
  const COLORS = [
    { key: "red", hex: "#EF4444" },
    { key: "blue", hex: "#3B82F6" },
    { key: "green", hex: "#10B981" },
    { key: "yellow", hex: "#FACC15" }
  ];

  const I18N = {
    tr: {
      names: { red: "KIRMIZI", blue: "MAVİ", green: "YEŞİL", yellow: "SARI" },
      rule: "KELİMEYİ DEĞİL, YAZI RENGİNİ SEÇ!",
      startTitle: "Stroop Odak Testi",
      startSub: "60 saniye içinde ekrandaki yazının anlamını değil, YAZI RENGİNİ seç! Yanlış seçim -2 sn ceza verir. Klavyede 1-4 tuşlarını da kullanabilirsin.",
      startBtn: "🧠 Teste Başla",
      doneTitle: "Süre Doldu!",
      doneBtn: "🔄 Tekrar Dene",
      streakPrefix: "🔥 Seri: ×",
      avgWord: "Ort. Tepki",
      soundOn: "🔊 Ses: AÇIK",
      soundOff: "🔇 Ses: KAPALI",
      ranks: [
        [45, "🧠 Zihin Ustası", "Üst %2"],
        [33, "⚡ Lazer Odak", "Üst %12"],
        [22, "✨ Keskin Dikkat", "Üst %35"],
        [12, "👍 Dengeli Odak", "Ortalama %50"],
        [0, "🔥 Isınma Aşaması", "Tekrar dene!"]
      ]
    },
    en: {
      names: { red: "RED", blue: "BLUE", green: "GREEN", yellow: "YELLOW" },
      rule: "SELECT THE INK COLOR, NOT THE WORD!",
      startTitle: "Stroop Focus Test",
      startSub: "In 60 seconds, tap the INK COLOR of each word — ignore what the word says! Wrong answers cost -2s. Desktop shortcut: keys 1–4.",
      startBtn: "🧠 Start Test",
      doneTitle: "Time's Up!",
      doneBtn: "🔄 Try Again",
      streakPrefix: "🔥 Streak: ×",
      avgWord: "Avg Speed",
      soundOn: "🔊 Sound: ON",
      soundOff: "🔇 Sound: OFF",
      ranks: [
        [45, "🧠 Mind Master", "Top 2%"],
        [33, "⚡ Laser Focus", "Top 12%"],
        [22, "✨ Sharp Attention", "Top 35%"],
        [12, "👍 Balanced Focus", "Top 50%"],
        [0, "🔥 Warming Up", "Try again!"]
      ]
    },
    es: {
      names: { red: "ROJO", blue: "AZUL", green: "VERDE", yellow: "AMARILLO" },
      rule: "¡ELIGE EL COLOR DE LA TINTA, NO LA PALABRA!",
      startTitle: "Test de Enfoque Stroop",
      startSub: "En 60 segundos elige el COLOR con el que está escrita la palabra, ignorando lo que dice. Cada error resta -2s.",
      startBtn: "🧠 Iniciar Test",
      doneTitle: "¡Tiempo Agotado!",
      doneBtn: "🔄 Reintentar",
      streakPrefix: "🔥 Racha: ×",
      avgWord: "Media",
      soundOn: "🔊 Sonido: SÍ",
      soundOff: "🔇 Sonido: NO",
      ranks: [
        [45, "🧠 Maestro Mental", "Top 2%"],
        [33, "⚡ Enfoque Láser", "Top 12%"],
        [22, "✨ Atención Aguda", "Top 35%"],
        [12, "👍 Enfoque Medio", "Top 50%"],
        [0, "🔥 Calentando", "¡Intenta otra vez!"]
      ]
    },
    de: {
      names: { red: "ROT", blue: "BLAU", green: "GRÜN", yellow: "GELB" },
      rule: "WÄHLE DIE SCHRIFTFARBE, NICHT DAS WORT!",
      startTitle: "Stroop Fokus-Test",
      startSub: "Wähle in 60 Sekunden die SCHRIFTFARBE des Wortes — ignoriere die Bedeutung! Fehler kosten -2s. Tastatur: Tasten 1–4.",
      startBtn: "🧠 Test starten",
      doneTitle: "Zeit abgelaufen!",
      doneBtn: "🔄 Nochmal",
      streakPrefix: "🔥 Serie: ×",
      avgWord: "Schnitt",
      soundOn: "🔊 Ton: AN",
      soundOff: "🔇 Ton: AUS",
      ranks: [
        [45, "🧠 Fokus-Meister", "Top 2 %"],
        [33, "⚡ Laser-Fokus", "Top 12 %"],
        [22, "✨ Scharfe Aufmerksamkeit", "Top 35 %"],
        [12, "👍 Durchschnitt", "Top 50 %"],
        [0, "🔥 Aufwärmphase", "Nochmal versuchen!"]
      ]
    },
    pt: {
      names: { red: "VERMELHO", blue: "AZUL", green: "VERDE", yellow: "AMARELO" },
      rule: "ESCOLHA A COR DA TINTA, NÃO A PALAVRA!",
      startTitle: "Teste de Foco Stroop",
      startSub: "Em 60 segundos toque na COR em que a palavra está escrita, ignorando o texto! Erros descontam -2s.",
      startBtn: "🧠 Iniciar Teste",
      doneTitle: "Tempo Esgotado!",
      doneBtn: "🔄 Tentar Novamente",
      streakPrefix: "🔥 Sequência: ×",
      avgWord: "Média",
      soundOn: "🔊 Som: ON",
      soundOff: "🔇 Som: OFF",
      ranks: [
        [45, "🧠 Mestre do Foco", "Top 2%"],
        [33, "⚡ Foco a Laser", "Top 12%"],
        [22, "✨ Atenção Afiada", "Top 35%"],
        [12, "👍 Foco Equilibrado", "Top 50%"],
        [0, "🔥 Aquecendo", "Tente de novo!"]
      ]
    },
    ar: {
      names: { red: "أحمر", blue: "أزرق", green: "أخضر", yellow: "أصفر" },
      rule: "اختر لون الخط وليس الكلمة المكتوبة!",
      startTitle: "اختبار ستروب للتركيز",
      startSub: "خلال 60 ثانية اختر لون الحبر الذي كُتبت به الكلمة وتجاهل معناها! كل خطأ يخصم ثانيتين.",
      startBtn: "🧠 ابدأ الاختبار",
      doneTitle: "انتهى الوقت!",
      doneBtn: "🔄 حاول مجدداً",
      streakPrefix: "🔥 سلسلة: ×",
      avgWord: "المتوسط",
      soundOn: "🔊 الصوت: يعمل",
      soundOff: "🔇 الصوت: صامت",
      ranks: [
        [45, "🧠 سيد التركيز", "أفضل 2%"],
        [33, "⚡ تركيز ليزري", "أفضل 12%"],
        [22, "✨ انتباه حاد", "أفضل 35%"],
        [12, "👍 تركيز متوازن", "متوسط 50%"],
        [0, "🔥 مرحلة الإحماء", "حاول مجدداً!"]
      ]
    },
    fr: {
      names: { red: "ROUGE", blue: "BLEU", green: "VERT", yellow: "JAUNE" },
      rule: "CHOISISSEZ LA COULEUR DE L'ENCRE, PAS LE MOT !",
      startTitle: "Test de Concentration Stroop",
      startSub: "En 60 secondes, choisissez la COULEUR d'écriture du mot en ignorant sa signification ! Erreur : -2s. Touches 1–4.",
      startBtn: "🧠 Démarrer",
      doneTitle: "Temps Écoulé !",
      doneBtn: "🔄 Rejouer",
      streakPrefix: "🔥 Série : ×",
      avgWord: "Moy.",
      soundOn: "🔊 Son : OUI",
      soundOff: "🔇 Son : NON",
      ranks: [
        [45, "🧠 Maître de l'Esprit", "Top 2 %"],
        [33, "⚡ Focus Laser", "Top 12 %"],
        [22, "✨ Attention Vive", "Top 35 %"],
        [12, "👍 Focus Moyen", "Top 50 %"],
        [0, "🔥 Échauffement", "Réessayez !"]
      ]
    },
    ja: {
      names: { red: "あか", blue: "あお", green: "みどり", yellow: "きいろ" },
      rule: "文字の意味ではなく「文字の色」を選ぼう！",
      startTitle: "ストループ集中力テスト",
      startSub: "60秒以内に言葉の意味に惑わされず文字の「色」を選択！ミスは-2秒。キー1〜4でも操作可能。",
      startBtn: "🧠 テスト開始",
      doneTitle: "タイムアップ！",
      doneBtn: "🔄 もう一度",
      streakPrefix: "🔥 連続: ×",
      avgWord: "平均",
      soundOn: "🔊 音: ON",
      soundOff: "🔇 音: OFF",
      ranks: [
        [45, "🧠 集中の達人", "上位 2%"],
        [33, "⚡ レーザー集中", "上位 12%"],
        [22, "✨ 鋭い注意力", "上位 35%"],
        [12, "👍 標準バランス", "上位 50%"],
        [0, "🔥 ウォームアップ", "もう一度挑戦！"]
      ]
    },
    ru: {
      names: { red: "КРАСНЫЙ", blue: "СИНИЙ", green: "ЗЕЛЁНЫЙ", yellow: "ЖЁЛТЫЙ" },
      rule: "ВЫБЕРИТЕ ЦВЕТ ШРИФТА, А НЕ СЛОВО!",
      startTitle: "Тест внимания Струпа",
      startSub: "За 60 секунд выбирайте ЦВЕТ текста, игнорируя смысл слова! Ошибка отнимает -2с. Клавиши 1–4.",
      startBtn: "🧠 Начать тест",
      doneTitle: "Время вышло!",
      doneBtn: "🔄 Ещё раз",
      streakPrefix: "🔥 Серия: ×",
      avgWord: "Средн.",
      soundOn: "🔊 Звук: ВКЛ",
      soundOff: "🔇 Звук: ВЫКЛ",
      ranks: [
        [45, "🧠 Мастер разума", "Топ 2%"],
        [33, "⚡ Лазерный фокус", "Топ 12%"],
        [22, "✨ Острое внимание", "Топ 35%"],
        [12, "👍 Хороший фокус", "Топ 50%"],
        [0, "🔥 Разминка", "Попробуйте ещё!"]
      ]
    }
  };

  const STORAGE_KEY = "dr_stroop_best_v1";
  const DURATION = 60;

  let lang = "tr";
  let t = I18N.tr;
  let running = false;
  let score = 0;
  let streak = 0;
  let hits = 0;
  let clicks = 0;
  let totalRt = 0;
  let itemStart = 0;
  let timeLeft = DURATION;
  let timer = null;
  let currentInk = "red";
  let bestScore = 0;
  let soundOn = true;
  let penaltyTimer = null;

  let elScore, elTime, elAcc, elBest, elRule, elWordCard, elWord, elStreak, elChoices, elOverlay, elPenalty, elSoundBtn;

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
      elTime.className = "st-stat-val" + (timeLeft <= 10 && running ? " is-warn" : "");
    }
    if (elAcc) elAcc.textContent = (clicks > 0 ? Math.round((hits / clicks) * 100) : 100) + "%";
    if (elBest) elBest.textContent = String(bestScore);
    if (elStreak) elStreak.textContent = streak >= 2 ? (t.streakPrefix + streak) : "";
    if (elWordCard) elWordCard.classList.toggle("is-hot", streak >= 3);
  }

  function nextPrompt() {
    const inkObj = COLORS[Math.floor(Math.random() * COLORS.length)];
    let wordObj = COLORS[Math.floor(Math.random() * COLORS.length)];
    // 80% incongruent Stroop conflict
    if (Math.random() < 0.82) {
      const others = COLORS.filter(function (c) { return c.key !== inkObj.key; });
      wordObj = others[Math.floor(Math.random() * others.length)];
    }
    currentInk = inkObj.key;
    if (elWord) {
      elWord.textContent = t.names[wordObj.key];
      elWord.style.color = inkObj.hex;
    }
    if (elWordCard) {
      elWordCard.classList.remove("dr-fx-pop");
      void elWordCard.offsetWidth;
      elWordCard.classList.add("dr-fx-pop");
    }
    itemStart = performance.now();
  }

  function buildChoices() {
    if (!elChoices) return;
    elChoices.innerHTML = "";
    COLORS.forEach(function (c) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "st-choice-btn";
      btn.innerHTML = '<span class="st-dot" style="background:' + c.hex + ';"></span><span>' + t.names[c.key] + "</span>";
      btn.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        handleAnswer(c.key);
      });
      elChoices.appendChild(btn);
    });
  }

  function handleAnswer(chosenKey) {
    if (!running) return;
    clicks++;
    if (chosenKey === currentInk) {
      hits++;
      score++;
      streak++;
      totalRt += Math.min(4000, performance.now() - itemStart);
      saveBest(score);
      if (window.DRReflexFX) {
        window.DRReflexFX.playClick(soundOn, Math.min(streak * 22, 340));
        if (streak >= 3 && elWordCard && elWordCard.parentElement) {
          const stg = elWordCard.parentElement;
          window.DRReflexFX.burst(stg, stg.clientWidth / 2, stg.clientHeight / 2, 10, "#FFE082");
        }
      }
      updateStats();
      nextPrompt();
    } else {
      streak = 0;
      timeLeft = Math.max(0, timeLeft - 2);
      if (elWordCard) {
        elWordCard.classList.remove("is-wrong");
        void elWordCard.offsetWidth;
        elWordCard.classList.add("is-wrong");
      }
      if (elPenalty) {
        elPenalty.classList.add("show");
        clearTimeout(penaltyTimer);
        penaltyTimer = setTimeout(function () { elPenalty.classList.remove("show"); }, 550);
      }
      if (window.DRReflexFX) window.DRReflexFX.playMiss(soundOn);
      updateStats();
      if (timeLeft <= 0) finishGame();
    }
  }

  function showStartOverlay() {
    if (!elOverlay) return;
    elOverlay.hidden = false;
    elOverlay.innerHTML =
      '<div style="font-size:2.6rem;margin-bottom:8px;">🧠</div>' +
      '<h2 class="st-ov-title font-cinzel">' + t.startTitle + "</h2>" +
      '<p class="st-ov-sub">' + t.startSub + "</p>" +
      '<button type="button" class="btn-gold" onclick="stGame.start()">' + (window.DRIcons ? window.DRIcons.html("play", t.startBtn) : t.startBtn) + "</button>";
  }

  function finishGame() {
    running = false;
    clearInterval(timer);
    saveBest(score);
    updateStats();
    if (window.DRReflexFX) window.DRReflexFX.playVictory(soundOn);

    if (!elOverlay) return;
    const rank = getRank(score);
    const acc = clicks > 0 ? Math.round((hits / clicks) * 100) : 100;
    const avgMs = hits > 0 ? Math.round(totalRt / hits) : 0;
    elOverlay.hidden = false;
    elOverlay.innerHTML =
      '<div class="st-ov-title font-cinzel">' + t.doneTitle + "</div>" +
      '<div class="st-ov-score" id="stFinalScore">0</div>' +
      '<div class="st-rank-pill dr-fx-stamp">' + rank[1] + " • " + rank[2] + "</div>" +
      '<p class="st-ov-sub">' + acc + "% • " + t.avgWord + ": " + (avgMs ? avgMs + " ms" : "—") + "</p>" +
      '<button type="button" class="btn-gold" onclick="stGame.start()">' + (window.DRIcons ? window.DRIcons.html("restart", t.doneBtn) : t.doneBtn) + "</button>";
    if (window.DRReflexFX) {
      window.DRReflexFX.countUp(document.getElementById("stFinalScore"), score, "", 560);
      (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(elOverlay, 34);
      if (window.DRReflexFX.shimmer) {
        const pill = elOverlay.querySelector(".st-rank-pill");
        if (pill) window.DRReflexFX.shimmer(pill);
      }
    } else {
      const fs = document.getElementById("stFinalScore");
      if (fs) fs.textContent = String(score);
    }
    if (window.DRChallenge) {
      window.DRChallenge.mount(elOverlay, {
        gameId: "stroop",
        rawScore: score,
        displayScore: String(score),
        unit: "pts",
        direction: "higher",
        rank: rank[1] + " • " + rank[2],
        stats: [
          { label: "Acc", value: acc + "%" },
          { label: t.avgWord || "Avg", value: avgMs ? avgMs + " ms" : "—" }
        ]
      });
    }
  }

  window.stGame = {
    start: function () {
      clearInterval(timer);
      score = 0;
      streak = 0;
      hits = 0;
      clicks = 0;
      totalRt = 0;
      timeLeft = DURATION;
      running = true;
      if (elOverlay) elOverlay.hidden = true;
      updateStats();
      nextPrompt();
      if (window.DRReflexFX) window.DRReflexFX.playReady(soundOn);
      timer = setInterval(function () {
        if (typeof document !== "undefined" && document.hidden) return;
        timeLeft -= 0.1;
        if (timeLeft <= 0) {
          timeLeft = 0;
          finishGame();
        } else {
          updateStats();
        }
      }, 100);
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
    const app = document.getElementById("stApp");
    if (!app) return;
    lang = (app.getAttribute("data-lang") || "tr").toLowerCase();
    t = I18N[lang] || I18N.en;

    elScore = document.getElementById("stScore");
    elTime = document.getElementById("stTime");
    elAcc = document.getElementById("stAcc");
    elBest = document.getElementById("stBest");
    elRule = document.getElementById("stRule");
    elWordCard = document.getElementById("stWordCard");
    elWord = document.getElementById("stWord");
    elStreak = document.getElementById("stStreak");
    elChoices = document.getElementById("stChoices");
    elOverlay = document.getElementById("stOverlay");
    elPenalty = document.getElementById("stPenalty");
    elSoundBtn = document.getElementById("stSoundBtn");

    loadBest();
    if (elRule) elRule.textContent = t.rule;
    if (elSoundBtn) {
      if (window.DRIcons) {
        window.DRIcons.setSound(elSoundBtn, soundOn);
        elSoundBtn.setAttribute("aria-label", window.DRIcons.strip(t.soundOn));
      } else {
        elSoundBtn.textContent = t.soundOn;
      }
    }
    buildChoices();
    updateStats();
    nextPrompt();
    showStartOverlay();

    document.addEventListener("keydown", function (e) {
      if (!running) return;
      if (e.key === "1") handleAnswer("red");
      else if (e.key === "2") handleAnswer("blue");
      else if (e.key === "3") handleAnswer("green");
      else if (e.key === "4") handleAnswer("yellow");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
