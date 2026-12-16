/* Darkrock Studio — Royal Aim Trainer Engine (30 Targets, 6 Languages) */
(function () {
  const I18N = {
    tr: {
      startTitle: "Hedef & İsabet Testi",
      startSub: "Masada rastgele beliren 30 altın hedefi en kısa sürede ve yüksek isabetle vur! Hedef başına ortalama hızın (ms) ve isabet oranın ölçülür.",
      startBtn: "🎯 Teste Başla",
      doneTitle: "30 Hedef Tamamlandı!",
      doneBtn: "🔄 Tekrar Dene",
      accWord: "İsabet",
      soundOn: "🔊 Ses: AÇIK",
      soundOff: "🔇 Ses: KAPALI",
      ranks: [
        [360, "🎯 Keskin Nişancı / Pro", "Üst %3"],
        [450, "⚡ Çok Hızlı Koordinasyon", "Üst %15"],
        [560, "✨ Ortalama Üstü", "Üst %40"],
        [700, "👍 Dengeli İsabet", "Ortalama %55"],
        [99999, "🔥 Isınma Aşaması", "Pratikle hızlan!"]
      ]
    },
    en: {
      startTitle: "Precision Aim Trainer",
      startSub: "Hit 30 randomly appearing golden bullseyes as fast and accurately as possible! Measures your average time per target (ms) and accuracy %.",
      startBtn: "🎯 Start Test",
      doneTitle: "30 Targets Cleared!",
      doneBtn: "🔄 Try Again",
      accWord: "Accuracy",
      soundOn: "🔊 Sound: ON",
      soundOff: "🔇 Sound: OFF",
      ranks: [
        [360, "🎯 Pro Sharpshooter", "Top 3%"],
        [450, "⚡ Rapid Coordination", "Top 15%"],
        [560, "✨ Above Average", "Top 40%"],
        [700, "👍 Solid Precision", "Top 55%"],
        [99999, "🔥 Warming Up", "Keep practicing!"]
      ]
    },
    es: {
      startTitle: "Entrenador de Puntería",
      startSub: "¡Acierta 30 dianas doradas lo más rápido y preciso posible! Mide tu tiempo medio por objetivo (ms) y tu porcentaje de precisión.",
      startBtn: "🎯 Iniciar Test",
      doneTitle: "¡30 Objetivos Completados!",
      doneBtn: "🔄 Reintentar",
      accWord: "Precisión",
      soundOn: "🔊 Sonido: SÍ",
      soundOff: "🔇 Sonido: NO",
      ranks: [
        [360, "🎯 Francotirador Pro", "Top 3%"],
        [450, "⚡ Muy Rápido", "Top 15%"],
        [560, "✨ Sobre la Media", "Top 40%"],
        [700, "👍 Buena Precisión", "Top 55%"],
        [99999, "🔥 Calentando", "¡Sigue practicando!"]
      ]
    },
    de: {
      startTitle: "Aim Trainer — Zieltest",
      startSub: "Triff 30 zufällig erscheinende goldene Zielscheiben so schnell und präzise wie möglich! Misst deine Durchschnittszeit pro Ziel (ms).",
      startBtn: "🎯 Test starten",
      doneTitle: "30 Ziele getroffen!",
      doneBtn: "🔄 Nochmal",
      accWord: "Trefferquote",
      soundOn: "🔊 Ton: AN",
      soundOff: "🔇 Ton: AUS",
      ranks: [
        [360, "🎯 Profi-Schütze", "Top 3 %"],
        [450, "⚡ Blitzschnell", "Top 15 %"],
        [560, "✨ Überdurchschnittlich", "Top 40 %"],
        [700, "👍 Solide Präzision", "Top 55 %"],
        [99999, "🔥 Aufwärmphase", "Weiter üben!"]
      ]
    },
    pt: {
      startTitle: "Treino de Mira e Precisão",
      startSub: "Acerte 30 alvos dourados o mais rápido e preciso possível! Mede seu tempo médio por alvo (ms) e sua precisão.",
      startBtn: "🎯 Iniciar Teste",
      doneTitle: "30 Alvos Concluídos!",
      doneBtn: "🔄 Tentar Novamente",
      accWord: "Precisão",
      soundOn: "🔊 Som: ON",
      soundOff: "🔇 Som: OFF",
      ranks: [
        [360, "🎯 Atirador Pro", "Top 3%"],
        [450, "⚡ Muito Rápido", "Top 15%"],
        [560, "✨ Acima da Média", "Top 40%"],
        [700, "👍 Boa Precisão", "Top 55%"],
        [99999, "🔥 Aquecendo", "Continue treinando!"]
      ]
    },
    ar: {
      startTitle: "اختبار التصويب والدقة",
      startSub: "أصِب 30 هدفاً ذهنياً وذهبياً بأسرع وقت وأعلى دقة ممكنة! يقيس متوسط زمن كل هدف بالمللي ثانية ونسبة إصابتك.",
      startBtn: "🎯 ابدأ الاختبار",
      doneTitle: "اكتملت 30 إصابة!",
      doneBtn: "🔄 حاول مجدداً",
      accWord: "الدقة",
      soundOn: "🔊 الصوت: يعمل",
      soundOff: "🔇 الصوت: صامت",
      ranks: [
        [360, "🎯 قناص محترف", "أفضل 3%"],
        [450, "⚡ تنسيق فائق السرعة", "أفضل 15%"],
        [560, "✨ فوق المتوسط", "أفضل 40%"],
        [700, "👍 دقة متوازنة", "متوسط 55%"],
        [99999, "🔥 مرحلة الإحماء", "تدرب لتتحسن!"]
      ]
    },
    fr: {
      startTitle: "Entraîneur de Visée",
      startSub: "Touchez 30 cibles dorées aléatoires le plus vite et précisément possible ! Mesure le temps moyen (ms) et la précision.",
      startBtn: "🎯 Démarrer",
      doneTitle: "30 Cibles Touchées !",
      doneBtn: "🔄 Rejouer",
      accWord: "Précision",
      soundOn: "🔊 Son : OUI",
      soundOff: "🔇 Son : NON",
      ranks: [
        [360, "🎯 Tireur d'Élite Pro", "Top 3 %"],
        [450, "⚡ Coordination Rapide", "Top 15 %"],
        [560, "✨ Au-dessus de la moyenne", "Top 40 %"],
        [700, "👍 Bonne Précision", "Top 55 %"],
        [99999, "🔥 Échauffement", "Continuez à pratiquer !"]
      ]
    },
    ja: {
      startTitle: "精密エイムトレーナー",
      startSub: "ランダムに現れる30個の黄金ターゲットを最速かつ正確に撃ち抜け！平均反応(ms)と命中率を計測します。",
      startBtn: "🎯 テスト開始",
      doneTitle: "30ターゲット達成！",
      doneBtn: "🔄 もう一度",
      accWord: "命中率",
      soundOn: "🔊 音: ON",
      soundOff: "🔇 音: OFF",
      ranks: [
        [360, "🎯 プロ・スナイパー", "上位 3%"],
        [450, "⚡ 高速エイム", "上位 15%"],
        [560, "✨ 平均以上", "上位 40%"],
        [700, "👍 安定した精度", "上位 55%"],
        [99999, "🔥 ウォームアップ", "練習で上達しよう！"]
      ]
    },
    ru: {
      startTitle: "Тренажёр точности (Aim)",
      startSub: "Поразите 30 золотых мишеней как можно быстрее и точнее! Замеряет среднее время на цель (мс) и точность.",
      startBtn: "🎯 Начать тест",
      doneTitle: "Все 30 целей поражены!",
      doneBtn: "🔄 Ещё раз",
      accWord: "Точность",
      soundOn: "🔊 Звук: ВКЛ",
      soundOff: "🔇 Звук: ВЫКЛ",
      ranks: [
        [360, "🎯 Про-снайпер", "Топ 3%"],
        [450, "⚡ Быстрая координация", "Топ 15%"],
        [560, "✨ Выше среднего", "Топ 40%"],
        [700, "👍 Хорошая точность", "Топ 55%"],
        [99999, "🔥 Разминка", "Тренируйтесь дальше!"]
      ]
    }
  };

  const STORAGE_KEY = "dr_aim_trainer_best_ms_v1";
  const TOTAL_TARGETS = 30;

  let lang = "tr";
  let t = I18N.tr;
  let running = false;
  let remaining = TOTAL_TARGETS;
  let hits = 0;
  let shots = 0;
  let startTime = 0;
  let lastHitTime = 0;
  let bestAvg = null;
  let soundOn = true;
  let lastX = 50;
  let lastY = 50;

  let elArena, elRem, elAvg, elAcc, elBest, elOverlay, elSoundBtn;

  function loadBest() {
    try {
      const v = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
      if (v >= 120 && v <= 5000) bestAvg = v;
    } catch (_) {}
  }

  function saveBest(v) {
    if (bestAvg === null || v < bestAvg) {
      bestAvg = v;
      try { localStorage.setItem(STORAGE_KEY, String(v)); } catch (_) {}
    }
  }

  function getRank(ms) {
    for (let i = 0; i < t.ranks.length; i++) {
      if (ms <= t.ranks[i][0]) return t.ranks[i];
    }
    return t.ranks[t.ranks.length - 1];
  }

  function updateStats(avgMs) {
    if (elRem) elRem.textContent = String(remaining);
    if (elAvg) elAvg.textContent = avgMs ? avgMs + " ms" : "—";
    if (elAcc) elAcc.textContent = (shots > 0 ? Math.round((hits / shots) * 100) : 100) + "%";
    if (elBest) elBest.textContent = bestAvg !== null ? bestAvg + " ms" : "—";
  }

  function clearTargets() {
    if (!elArena) return;
    elArena.querySelectorAll(".at-target").forEach(function (el) { el.remove(); });
  }

  function spawnRipple(xPct, yPct, hitMs) {
    if (!elArena) return;
    const r = document.createElement("div");
    r.className = "at-ripple";
    r.style.left = xPct + "%";
    r.style.top = yPct + "%";
    elArena.appendChild(r);
    setTimeout(function () { r.remove(); }, 360);

    // 8 golden spark particles
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + (Math.random() * 0.35 - 0.17);
      const dist = 26 + Math.random() * 24;
      const sp = document.createElement("div");
      sp.className = "at-spark";
      sp.style.left = xPct + "%";
      sp.style.top = yPct + "%";
      sp.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "px");
      sp.style.setProperty("--dy", Math.round(Math.sin(ang) * dist) + "px");
      elArena.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 440);
    }

    if (hitMs && hitMs > 0) {
      const fl = document.createElement("div");
      fl.className = "at-float-ms";
      fl.style.left = xPct + "%";
      fl.style.top = yPct + "%";
      fl.textContent = hitMs + " ms";
      elArena.appendChild(fl);
      setTimeout(function () { fl.remove(); }, 580);
    }
  }

  function spawnTarget() {
    clearTargets();
    if (!elArena) return;
    let x = 50, y = 50;
    for (let tries = 0; tries < 10; tries++) {
      x = 12 + Math.random() * 76;
      y = 14 + Math.random() * 72;
      if (Math.hypot(x - lastX, y - lastY) > 22) break;
    }
    lastX = x;
    lastY = y;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "at-target";
    btn.style.left = x.toFixed(1) + "%";
    btn.style.top = y.toFixed(1) + "%";
    btn.setAttribute("aria-label", "Target");
    btn.innerHTML =
      '<svg class="at-target-svg" viewBox="0 0 80 80" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="atBrass" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#FFF0A8"/>' +
            '<stop offset="35%" stop-color="#D49B2A"/>' +
            '<stop offset="70%" stop-color="#F6D57A"/>' +
            '<stop offset="100%" stop-color="#7A4F0B"/>' +
          '</linearGradient>' +
          '<radialGradient id="atRuby" cx="38%" cy="34%" r="68%">' +
            '<stop offset="0%" stop-color="#FDA4AF"/>' +
            '<stop offset="40%" stop-color="#EF4444"/>' +
            '<stop offset="100%" stop-color="#7F1D1D"/>' +
          '</radialGradient>' +
          '<radialGradient id="atIvory" cx="40%" cy="35%" r="70%">' +
            '<stop offset="0%" stop-color="#FFFDF7"/>' +
            '<stop offset="100%" stop-color="#DDD0B4"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<circle cx="40" cy="40" r="37" fill="url(#atBrass)" stroke="#5A3706" stroke-width="1.5"/>' +
        '<circle cx="40" cy="40" r="32.5" fill="#2A1508" stroke="#FFE8A3" stroke-width="0.9" stroke-opacity="0.55"/>' +
        '<circle cx="40" cy="40" r="30" fill="#991B1B" stroke="#E5BA54" stroke-width="1.1"/>' +
        '<circle cx="40" cy="40" r="22.5" fill="url(#atIvory)" stroke="#B58122" stroke-width="1.1"/>' +
        '<circle cx="40" cy="40" r="15" fill="#B91C1C" stroke="#E5BA54" stroke-width="1"/>' +
        '<circle cx="40" cy="40" r="8.2" fill="url(#atRuby)" stroke="#FFE082" stroke-width="1.2"/>' +
        '<polygon points="40,34.5 44.5,40 40,45.5 35.5,40" fill="#FECDD3" fill-opacity="0.45"/>' +
        '<ellipse cx="37.8" cy="36.8" rx="3" ry="1.6" transform="rotate(-28 37.8 36.8)" fill="#FFFFFF" fill-opacity="0.78"/>' +
        '<g stroke="#FFE082" stroke-width="1.6" stroke-linecap="round">' +
          '<line x1="40" y1="6" x2="40" y2="14"/><line x1="40" y1="66" x2="40" y2="74"/>' +
          '<line x1="6" y1="40" x2="14" y2="40"/><line x1="66" y1="40" x2="74" y2="40"/>' +
        '</g>' +
        '<g fill="#452804" stroke="#FFF0A8" stroke-width="0.7">' +
          '<circle cx="40" cy="5.5" r="1.7"/><circle cx="40" cy="74.5" r="1.7"/>' +
          '<circle cx="5.5" cy="40" r="1.7"/><circle cx="74.5" cy="40" r="1.7"/>' +
        '</g>' +
      '</svg>';
    btn.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      e.stopPropagation();
      handleHit(x, y);
    });
    elArena.appendChild(btn);
  }

  function handleHit(x, y) {
    if (!running) return;
    const now = performance.now();
    let hitMs = 0;
    if (hits === 0) {
      startTime = now;
      lastHitTime = now;
    } else {
      hitMs = Math.round(now - lastHitTime);
      lastHitTime = now;
    }
    shots++;
    hits++;
    remaining--;
    spawnRipple(x, y, hitMs);
    if (window.DRReflexFX) window.DRReflexFX.playClick(soundOn, Math.min(hits * 12, 320));
    if (elArena) {
      elArena.classList.remove("dr-fx-kick");
      void elArena.offsetWidth;
      elArena.classList.add("dr-fx-kick");
    }

    const avgMs = hits > 1 ? Math.round((now - startTime) / (hits - 1)) : 0;
    if (remaining <= 0) {
      finishGame(Math.round((now - startTime) / TOTAL_TARGETS));
    } else {
      updateStats(avgMs);
      spawnTarget();
    }
  }

  function showStartOverlay() {
    if (!elOverlay) return;
    elOverlay.hidden = false;
    elOverlay.innerHTML =
      '<div style="font-size:2.6rem;margin-bottom:8px;">🎯</div>' +
      '<h2 class="at-ov-title font-cinzel">' + t.startTitle + "</h2>" +
      '<p class="at-ov-sub">' + t.startSub + "</p>" +
      '<button type="button" class="btn-gold" onclick="atGame.start()">' + (window.DRIcons ? window.DRIcons.html("target", t.startBtn) : t.startBtn) + "</button>";
  }

  function finishGame(finalAvg) {
    running = false;
    clearTargets();
    saveBest(finalAvg);
    updateStats(finalAvg);
    if (window.DRReflexFX) window.DRReflexFX.playVictory(soundOn);

    if (!elOverlay) return;
    const rank = getRank(finalAvg);
    const acc = shots > 0 ? Math.round((hits / shots) * 100) : 100;
    elOverlay.hidden = false;
    elOverlay.innerHTML =
      '<div class="at-ov-title font-cinzel">' + t.doneTitle + "</div>" +
      '<div class="at-ov-score" id="atFinalScore">0 ms</div>' +
      '<div class="at-rank-pill dr-fx-stamp">' + rank[1] + " • " + rank[2] + "</div>" +
      '<p class="at-ov-sub">' + t.accWord + ": " + acc + "% (" + hits + "/" + shots + ")</p>" +
      '<button type="button" class="btn-gold" onclick="atGame.start()">' + (window.DRIcons ? window.DRIcons.html("restart", t.doneBtn) : t.doneBtn) + "</button>";
    if (window.DRReflexFX) {
      window.DRReflexFX.countUp(document.getElementById("atFinalScore"), finalAvg, " ms", 580);
      (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(elOverlay, 34);
      if (window.DRReflexFX.shimmer) {
        const pill = elOverlay.querySelector(".at-rank-pill");
        if (pill) window.DRReflexFX.shimmer(pill);
      }
    } else {
      const fs = document.getElementById("atFinalScore");
      if (fs) fs.textContent = finalAvg + " ms";
    }
    if (window.DRChallenge) {
      window.DRChallenge.mount(elOverlay, {
        gameId: "aim-trainer",
        rawScore: finalAvg,
        displayScore: finalAvg + " ms",
        unit: "ms",
        direction: "lower",
        rank: rank[1] + " • " + rank[2],
        stats: [
          { label: t.accWord || "Acc", value: acc + "%" },
          { label: "Hits", value: hits + "/" + shots }
        ]
      });
    }
  }

  window.atGame = {
    start: function () {
      running = true;
      remaining = TOTAL_TARGETS;
      hits = 0;
      shots = 0;
      startTime = performance.now();
      if (elOverlay) elOverlay.hidden = true;
      updateStats(0);
      spawnTarget();
      if (window.DRReflexFX) window.DRReflexFX.playReady(soundOn);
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
    const app = document.getElementById("atApp");
    if (!app) return;
    lang = (app.getAttribute("data-lang") || "tr").toLowerCase();
    t = I18N[lang] || I18N.en;

    elArena = document.getElementById("atArena");
    elRem = document.getElementById("atRem");
    elAvg = document.getElementById("atAvg");
    elAcc = document.getElementById("atAcc");
    elBest = document.getElementById("atBest");
    elOverlay = document.getElementById("atOverlay");
    elSoundBtn = document.getElementById("atSoundBtn");

    loadBest();
    if (elSoundBtn) {
      if (window.DRIcons) {
        window.DRIcons.setSound(elSoundBtn, soundOn);
        elSoundBtn.setAttribute("aria-label", window.DRIcons.strip(t.soundOn));
      } else {
        elSoundBtn.textContent = t.soundOn;
      }
    }
    updateStats(0);
    showStartOverlay();

    elArena.addEventListener("pointerdown", function (e) {
      if (!running) return;
      if (e.target && e.target.classList.contains("at-target")) return;
      shots++;
      elArena.classList.add("is-miss");
      setTimeout(function () { elArena.classList.remove("is-miss"); }, 160);
      if (window.DRReflexFX) window.DRReflexFX.playMiss(soundOn);
      const avgMs = hits > 1 ? Math.round((performance.now() - startTime) / (hits - 1)) : 0;
      updateStats(avgMs);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
