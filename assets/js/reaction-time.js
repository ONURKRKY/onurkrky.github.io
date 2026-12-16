/* Darkrock Studio — Royal Reaction Time Engine (6 Languages, Sub-ms performance.now) */
(function () {
  const I18N = {
    tr: {
      idleTitle: "Tepki Süresi Testine Başla",
      idleSub: "5 turluk profesyonel refleks ölçümü. Başlamak için alana dokunun veya Boşluk tuşuna basın.",
      waitTitle: "Yeşil Işığı Bekle...",
      waitSub: "Ekran zümrüt yeşiline döndüğü an hemen dokunun!",
      goTitle: "ŞİMDİ DOKUN!",
      goSub: "Hemen tıklayın!",
      earlyTitle: "Çok Erken!",
      earlySub: "Yeşil ışık yanmadan bastınız. Bu turu tekrarlamak için dokunun.",
      roundSub: "Sonraki tur için dokunun",
      doneTitle: "5 Tur Ortalamanız",
      doneSub: "Tekrar denemek ve rekorunuzu kırmak için dokunun.",
      againBtn: "🔄 Tekrar Oyna",
      roundWord: "Tur",
      soundOn: "🔊 Ses: AÇIK",
      soundOff: "🔇 Ses: KAPALI",
      avgHuman: "İnsan Ort. 245ms",
      ranks: [
        [175, "🏆 E-Spor / F1 Refleksi", "En hızlı %3"],
        [210, "⚡ Çok Hızlı Refleks", "En hızlı %12"],
        [248, "✨ Ortalama Üstü", "En hızlı %35"],
        [295, "👍 İnsan Ortalaması", "Ortalama %50"],
        [9999, "🔥 Isınma Aşaması", "Pratikle hızlan!"]
      ]
    },
    en: {
      idleTitle: "Start Reaction Time Test",
      idleSub: "5-round pro reflex benchmark. Tap anywhere here or press Spacebar to begin.",
      waitTitle: "Wait for Green...",
      waitSub: "Tap the instant the table turns emerald green!",
      goTitle: "TAP NOW!",
      goSub: "Click immediately!",
      earlyTitle: "Too Soon!",
      earlySub: "You tapped before green appeared. Tap to retry this round.",
      roundSub: "Tap for the next round",
      doneTitle: "Your 5-Round Average",
      doneSub: "Tap anywhere to try again and beat your personal best.",
      againBtn: "🔄 Play Again",
      roundWord: "R",
      soundOn: "🔊 Sound: ON",
      soundOff: "🔇 Sound: OFF",
      avgHuman: "Human Avg 245ms",
      ranks: [
        [175, "🏆 Pro Esports / F1 Reflex", "Top 3%"],
        [210, "⚡ Lightning Fast", "Top 12%"],
        [248, "✨ Above Average", "Top 35%"],
        [295, "👍 Human Average", "Top 50%"],
        [9999, "🔥 Warming Up", "Keep practicing!"]
      ]
    },
    es: {
      idleTitle: "Iniciar Test de Reflejos",
      idleSub: "Prueba profesional de 5 rondas. Toca aquí o pulsa Espacio para comenzar.",
      waitTitle: "Espera el Verde...",
      waitSub: "¡Toca en el instante en que cambie a verde esmeralda!",
      goTitle: "¡TOCA AHORA!",
      goSub: "¡Haz clic ya!",
      earlyTitle: "¡Demasiado Pronto!",
      earlySub: "Tocaste antes del verde. Toca para repetir esta ronda.",
      roundSub: "Toca para la siguiente ronda",
      doneTitle: "Tu Promedio de 5 Rondas",
      doneSub: "Toca de nuevo para superar tu récord personal.",
      againBtn: "🔄 Jugar de nuevo",
      roundWord: "R",
      soundOn: "🔊 Sonido: SÍ",
      soundOff: "🔇 Sonido: NO",
      avgHuman: "Media 245ms",
      ranks: [
        [175, "🏆 Reflejo Pro / F1", "Top 3%"],
        [210, "⚡ Muy Rápido", "Top 12%"],
        [248, "✨ Sobre la Media", "Top 35%"],
        [295, "👍 Media Humana", "Top 50%"],
        [9999, "🔥 Calentando", "¡Sigue practicando!"]
      ]
    },
    de: {
      idleTitle: "Reaktionstest Starten",
      idleSub: "5-Runden-Profi-Messung. Hier tippen oder Leertaste drücken zum Starten.",
      waitTitle: "Auf Grün warten...",
      waitSub: "Tippe sofort, sobald das Feld smaragdgrün wird!",
      goTitle: "JETZT TIPPEN!",
      goSub: "Sofort klicken!",
      earlyTitle: "Zu Früh!",
      earlySub: "Du warst vor Grün dran. Tippe, um die Runde zu wiederholen.",
      roundSub: "Tippen für die nächste Runde",
      doneTitle: "Dein 5-Runden-Schnitt",
      doneSub: "Tippe erneut, um deinen Bestwert zu schlagen.",
      againBtn: "🔄 Nochmal spielen",
      roundWord: "R",
      soundOn: "🔊 Ton: AN",
      soundOff: "🔇 Ton: AUS",
      avgHuman: "Schnitt 245ms",
      ranks: [
        [175, "🏆 E-Sport / F1 Reflex", "Top 3%"],
        [210, "⚡ Blitzschnell", "Top 12%"],
        [248, "✨ Überdurchschnittlich", "Top 35%"],
        [295, "👍 Durchschnitt", "Top 50%"],
        [9999, "🔥 Aufwärmphase", "Weiter üben!"]
      ]
    },
    pt: {
      idleTitle: "Iniciar Teste de Reflexo",
      idleSub: "Medição profissional de 5 rodadas. Toque aqui ou pressione Espaço.",
      waitTitle: "Aguarde o Verde...",
      waitSub: "Toque no exato instante em que ficar verde esmeralda!",
      goTitle: "TOQUE AGORA!",
      goSub: "Clique já!",
      earlyTitle: "Cedo Demais!",
      earlySub: "Você tocou antes do verde. Toque para repetir esta rodada.",
      roundSub: "Toque para a próxima rodada",
      doneTitle: "Sua Média em 5 Rodadas",
      doneSub: "Toque para tentar novamente e bater seu recorde.",
      againBtn: "🔄 Jogar de novo",
      roundWord: "R",
      soundOn: "🔊 Som: ON",
      soundOff: "🔇 Som: OFF",
      avgHuman: "Média 245ms",
      ranks: [
        [175, "🏆 Reflexo Pro / F1", "Top 3%"],
        [210, "⚡ Muito Rápido", "Top 12%"],
        [248, "✨ Acima da Média", "Top 35%"],
        [295, "👍 Média Humana", "Top 50%"],
        [9999, "🔥 Aquecendo", "Continue treinando!"]
      ]
    },
    ar: {
      idleTitle: "ابدأ اختبار سرعة رد الفعل",
      idleSub: "قياس احترافي من 5 جولات. اضغط هنا أو على مفتاح المسافة للبدء.",
      waitTitle: "انتظر اللون الأخضر...",
      waitSub: "اضغط فوراً لحظة تحول اللوحة إلى الأخضر الزمردي!",
      goTitle: "اضغط الآن!",
      goSub: "انقر فوراً!",
      earlyTitle: "مبكر جداً!",
      earlySub: "ضغطت قبل ظهور الأخضر. اضغط لإعادة هذه الجولة.",
      roundSub: "اضغط للجولة التالية",
      doneTitle: "متوسطك في 5 جولات",
      doneSub: "اضغط مرة أخرى لتحطيم رقمك القياسي.",
      againBtn: "🔄 العب مجدداً",
      roundWord: "ج",
      soundOn: "🔊 الصوت: يعمل",
      soundOff: "🔇 الصوت: صامت",
      avgHuman: "المتوسط 245ms",
      ranks: [
        [175, "🏆 رد فعل احترافي / F1", "أسرع 3%"],
        [210, "⚡ سريع جداً", "أسرع 12%"],
        [248, "✨ فوق المتوسط", "أسرع 35%"],
        [295, "👍 المتوسط البشري", "متوسط 50%"],
        [9999, "🔥 مرحلة الإحماء", "تدرب لتتحسن!"]
      ]
    },
    fr: {
      idleTitle: "Démarrer le Test de Réflexes",
      idleSub: "Mesure pro en 5 manches. Touchez ici ou appuyez sur Espace pour commencer.",
      waitTitle: "Attendez le Vert...",
      waitSub: "Cliquez dès que la table devient vert émeraude !",
      goTitle: "CLIQUEZ !",
      goSub: "Maintenant !",
      earlyTitle: "Trop Tôt !",
      earlySub: "Vous avez cliqué avant le vert. Touchez pour réessayer cette manche.",
      roundSub: "Touchez pour la manche suivante",
      doneTitle: "Votre Moyenne sur 5 Manches",
      doneSub: "Touchez pour rejouer et battre votre record personnel.",
      againBtn: "🔄 Rejouer",
      roundWord: "M",
      soundOn: "🔊 Son : OUI",
      soundOff: "🔇 Son : NON",
      avgHuman: "Moy. 245ms",
      ranks: [
        [175, "🏆 Réflexe Pro / F1", "Top 3 %"],
        [210, "⚡ Éclair", "Top 12 %"],
        [248, "✨ Au-dessus de la moyenne", "Top 35 %"],
        [295, "👍 Moyenne humaine", "Top 50 %"],
        [9999, "🔥 Échauffement", "Continuez à pratiquer !"]
      ]
    },
    ja: {
      idleTitle: "反応速度テストを開始",
      idleSub: "5ラウンドのプロ仕様計測。ここをタップするかスペースキーで開始します。",
      waitTitle: "緑を待って…",
      waitSub: "画面がエメラルドグリーンになった瞬間にタップ！",
      goTitle: "今すぐタップ！",
      goSub: "すぐクリック！",
      earlyTitle: "フライング！",
      earlySub: "緑になる前に押しました。タップしてやり直してください。",
      roundSub: "タップして次のラウンドへ",
      doneTitle: "5ラウンド平均タイム",
      doneSub: "もう一度挑戦して自己ベストを更新しよう。",
      againBtn: "🔄 もう一度プレイ",
      roundWord: "R",
      soundOn: "🔊 音: ON",
      soundOff: "🔇 音: OFF",
      avgHuman: "平均 245ms",
      ranks: [
        [175, "🏆 プロ / F1級反射", "上位 3%"],
        [210, "⚡ 電光石火", "上位 12%"],
        [248, "✨ 平均以上", "上位 35%"],
        [295, "👍 一般平均", "上位 50%"],
        [9999, "🔥 ウォームアップ", "練習でさらに速く！"]
      ]
    },
    ru: {
      idleTitle: "Начать тест на реакцию",
      idleSub: "Про-замер из 5 раундов. Нажмите сюда или пробел, чтобы начать.",
      waitTitle: "Ждите зелёного...",
      waitSub: "Нажмите мгновенно, как только поле станет изумрудным!",
      goTitle: "ЖМИ СЕЙЧАС!",
      goSub: "Кликай быстрее!",
      earlyTitle: "Слишком рано!",
      earlySub: "Вы нажали до зелёного сигнала. Нажмите, чтобы повторить раунд.",
      roundSub: "Нажмите для следующего раунда",
      doneTitle: "Среднее за 5 раундов",
      doneSub: "Нажмите ещё раз, чтобы побить личный рекорд.",
      againBtn: "🔄 Играть снова",
      roundWord: "Р",
      soundOn: "🔊 Звук: ВКЛ",
      soundOff: "🔇 Звук: ВЫКЛ",
      avgHuman: "Средн. 245мс",
      ranks: [
        [175, "🏆 Про / Реакция F1", "Топ 3%"],
        [210, "⚡ Молниеносно", "Топ 12%"],
        [248, "✨ Выше среднего", "Топ 35%"],
        [295, "👍 Средняя реакция", "Топ 50%"],
        [9999, "🔥 Разминка", "Тренируйтесь дальше!"]
      ]
    }
  };

  const STORAGE_KEY = "dr_reaction_best_avg_v1";
  const TOTAL_ROUNDS = 5;

  let lang = "tr";
  let t = I18N.tr;
  let state = "idle"; // idle | wait | go | early | round | done
  let timerId = null;
  let goTimestamp = 0;
  let results = [];
  let bestAvg = null;
  let soundEnabled = true;

  let elPad, elRound, elAvg, elBestRun, elBestEver, elRoundsWrap, elSoundBtn;

  function loadBest() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const n = parseInt(raw, 10);
        if (n >= 80 && n <= 2000) bestAvg = n;
      }
    } catch (_) {}
  }

  function saveBest(val) {
    if (bestAvg === null || val < bestAvg) {
      bestAvg = val;
      try { localStorage.setItem(STORAGE_KEY, String(val)); } catch (_) {}
    }
  }

  function getRank(ms) {
    for (let i = 0; i < t.ranks.length; i++) {
      if (ms <= t.ranks[i][0]) return t.ranks[i];
    }
    return t.ranks[t.ranks.length - 1];
  }

  function updateStats() {
    if (elRound) elRound.textContent = Math.min(results.length + (state === "done" ? 0 : 1), TOTAL_ROUNDS) + "/" + TOTAL_ROUNDS;
    if (results.length > 0) {
      const avg = Math.round(results.reduce((a, b) => a + b, 0) / results.length);
      const minVal = Math.min.apply(null, results);
      if (elAvg) elAvg.textContent = avg + " ms";
      if (elBestRun) elBestRun.textContent = minVal + " ms";
    } else {
      if (elAvg) elAvg.textContent = "—";
      if (elBestRun) elBestRun.textContent = "—";
    }
    if (elBestEver) elBestEver.textContent = bestAvg !== null ? bestAvg + " ms" : "—";

    if (elRoundsWrap) {
      let html = "";
      for (let i = 0; i < TOTAL_ROUNDS; i++) {
        const val = results[i];
        const cls = val !== undefined ? "is-done" : (i === results.length && state !== "done" ? "is-current" : "");
        html += '<div class="rt-round-chip ' + cls + '">' + t.roundWord + (i + 1) + ": " + (val !== undefined ? val + "ms" : "—") + "</div>";
      }
      elRoundsWrap.innerHTML = html;
    }
  }

  function lensMarkup(cls, innerHtml) {
    const dialSvg =
      '<svg class="rt-dial-svg" viewBox="0 0 104 104" aria-hidden="true">' +
        '<g stroke="rgba(255,232,163,0.75)" stroke-linecap="round">' +
          '<line x1="52" y1="5" x2="52" y2="11" stroke-width="2.2"/>' +
          '<line x1="52" y1="93" x2="52" y2="99" stroke-width="2.2"/>' +
          '<line x1="5" y1="52" x2="11" y2="52" stroke-width="2.2"/>' +
          '<line x1="93" y1="52" x2="99" y2="52" stroke-width="2.2"/>' +
          '<line x1="75" y1="12" x2="72.5" y2="16.2" stroke-width="1.3"/>' +
          '<line x1="92" y1="29" x2="87.8" y2="31.5" stroke-width="1.3"/>' +
          '<line x1="92" y1="75" x2="87.8" y2="72.5" stroke-width="1.3"/>' +
          '<line x1="75" y1="92" x2="72.5" y2="87.8" stroke-width="1.3"/>' +
          '<line x1="29" y1="92" x2="31.5" y2="87.8" stroke-width="1.3"/>' +
          '<line x1="12" y1="75" x2="16.2" y2="72.5" stroke-width="1.3"/>' +
          '<line x1="12" y1="29" x2="16.2" y2="31.5" stroke-width="1.3"/>' +
          '<line x1="29" y1="12" x2="31.5" y2="16.2" stroke-width="1.3"/>' +
        '</g>' +
      '</svg>';
    return '<div class="rt-lens-wrap"><div class="rt-brass-ring">' + dialSvg + '<div class="rt-crystal ' + cls + '">' + (innerHtml || "") + "</div></div></div>";
  }

  function renderPad(lastMs) {
    if (!elPad) return;
    elPad.className = "rt-pad state-" + state;

    if (state === "idle") {
      elPad.innerHTML =
        lensMarkup("lens-idle") +
        '<div class="rt-title font-cinzel">' + t.idleTitle + "</div>" +
        '<p class="rt-sub">' + t.idleSub + "</p>";
    } else if (state === "wait") {
      elPad.innerHTML =
        lensMarkup("lens-wait", '<div class="rt-sweep"></div>') +
        '<div class="rt-title font-cinzel">' + t.waitTitle + "</div>" +
        '<p class="rt-sub">' + t.waitSub + "</p>";
    } else if (state === "go") {
      elPad.innerHTML =
        lensMarkup("lens-go") +
        '<div class="rt-title font-cinzel">' + t.goTitle + "</div>" +
        '<p class="rt-sub">' + t.goSub + "</p>";
    } else if (state === "early") {
      elPad.innerHTML =
        lensMarkup("lens-early") +
        '<div class="rt-title font-cinzel">' + t.earlyTitle + "</div>" +
        '<p class="rt-sub">' + t.earlySub + "</p>";
    } else if (state === "round") {
      const rank = getRank(lastMs);
      elPad.innerHTML =
        '<div class="rt-big-ms dr-fx-pop">' + lastMs + " ms</div>" +
        '<div class="rt-rank-pill dr-fx-stamp">' + rank[1] + "</div>" +
        '<p class="rt-sub" style="margin-top:12px;">' + t.roundSub + " (" + (results.length + 1) + "/" + TOTAL_ROUNDS + ")</p>";
    } else if (state === "done") {
      const avg = Math.round(results.reduce((a, b) => a + b, 0) / results.length);
      const rank = getRank(avg);
      const pct = Math.max(2, Math.min(98, ((avg - 135) / (380 - 135)) * 100));
      elPad.innerHTML =
        '<div class="rt-sub" style="text-transform:uppercase;letter-spacing:1px;font-weight:700;color:#FFE082;">' + t.doneTitle + "</div>" +
        '<div class="rt-big-ms" id="rtFinalMs">0 ms</div>' +
        '<div class="rt-rank-pill dr-fx-stamp">' + rank[1] + " • " + rank[2] + "</div>" +
        '<div class="rt-bench" dir="ltr">' +
          '<div class="rt-bench-track"><div class="rt-bench-pin" style="left:' + pct.toFixed(1) + '%;"></div></div>' +
          '<div class="rt-bench-labels"><span>140ms F1</span><span>' + t.avgHuman + "</span><span>380ms</span></div>" +
        "</div>" +
        '<p class="rt-sub" style="margin-top:10px;">' + t.doneSub + "</p>" +
        '<button type="button" class="btn-gold" id="rtReplayBtn" style="margin-top:8px;">' + (window.DRIcons ? window.DRIcons.html("restart", t.againBtn || "Play Again") : (t.againBtn || "Play Again")) + "</button>";
      const replayBtn = document.getElementById("rtReplayBtn");
      if (replayBtn) {
        replayBtn.addEventListener("pointerdown", function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); });
        replayBtn.addEventListener("click", function (ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          if (window.rtGame) window.rtGame.reset();
        });
      }
      if (window.DRReflexFX) {
        window.DRReflexFX.countUp(document.getElementById("rtFinalMs"), avg, " ms", 580);
        (window.DRReflexFX.bloom || window.DRReflexFX.confetti)(elPad, 34);
        if (window.DRReflexFX.shimmer) {
          const pill = elPad.querySelector(".rt-rank-pill");
          if (pill) window.DRReflexFX.shimmer(pill);
        }
      } else {
        const fm = document.getElementById("rtFinalMs");
        if (fm) fm.textContent = avg + " ms";
      }
      if (window.DRChallenge) {
        const minMs = Math.min.apply(null, results);
        window.DRChallenge.mount(elPad, {
          gameId: "reaction",
          rawScore: avg,
          displayScore: avg + " ms",
          unit: "ms",
          direction: "lower",
          rank: rank[1] + " • " + rank[2],
          stats: [
            { label: "Best", value: minMs + " ms" },
            { label: "Rounds", value: results.length + "/" + TOTAL_ROUNDS }
          ]
        });
      }
    }
    updateStats();
  }

  function startWait() {
    clearTimeout(timerId);
    state = "wait";
    renderPad();
    if (window.DRReflexFX) window.DRReflexFX.playReady(soundEnabled);
    const delay = 1650 + Math.random() * 2850;
    timerId = setTimeout(function () {
      state = "go";
      goTimestamp = performance.now();
      renderPad();
      if (window.DRReflexFX) {
        window.DRReflexFX.playGo(soundEnabled);
        window.DRReflexFX.shockwave(elPad);
      }
    }, delay);
  }

  function handleTrigger() {
    if (state === "idle" || state === "done") {
      results = [];
      startWait();
      return;
    }
    if (state === "early" || state === "round") {
      startWait();
      return;
    }
    if (state === "wait") {
      clearTimeout(timerId);
      state = "early";
      if (window.DRReflexFX) window.DRReflexFX.playMiss(soundEnabled);
      renderPad();
      return;
    }
    if (state === "go") {
      const elapsed = Math.max(85, Math.round(performance.now() - goTimestamp));
      results.push(elapsed);
      if (results.length >= TOTAL_ROUNDS) {
        const avg = Math.round(results.reduce((a, b) => a + b, 0) / results.length);
        saveBest(avg);
        state = "done";
        if (window.DRReflexFX) window.DRReflexFX.playVictory(soundEnabled);
        renderPad(elapsed);
      } else {
        state = "round";
        if (window.DRReflexFX) window.DRReflexFX.playClick(soundEnabled, results.length * 35);
        renderPad(elapsed);
      }
    }
  }

  window.rtGame = {
    reset: function () {
      clearTimeout(timerId);
      results = [];
      state = "idle";
      renderPad();
    },
    toggleSound: function () {
      soundEnabled = !soundEnabled;
      if (elSoundBtn) {
        if (window.DRIcons) {
          window.DRIcons.setSound(elSoundBtn, soundEnabled);
          elSoundBtn.setAttribute("aria-label", window.DRIcons.strip(soundEnabled ? t.soundOn : t.soundOff));
        } else {
          elSoundBtn.textContent = soundEnabled ? t.soundOn : t.soundOff;
        }
      }
    }
  };

  function init() {
    const app = document.getElementById("rtApp");
    if (!app) return;
    lang = (app.getAttribute("data-lang") || "tr").toLowerCase();
    t = I18N[lang] || I18N.en;

    elPad = document.getElementById("rtPad");
    elRound = document.getElementById("rtRound");
    elAvg = document.getElementById("rtAvg");
    elBestRun = document.getElementById("rtBestRun");
    elBestEver = document.getElementById("rtBestEver");
    elRoundsWrap = document.getElementById("rtRounds");
    elSoundBtn = document.getElementById("rtSoundBtn");

    loadBest();
    if (elSoundBtn) {
      if (window.DRIcons) {
        window.DRIcons.setSound(elSoundBtn, soundEnabled);
        elSoundBtn.setAttribute("aria-label", window.DRIcons.strip(t.soundOn));
      } else {
        elSoundBtn.textContent = t.soundOn;
      }
    }
    renderPad();

    elPad.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      handleTrigger();
    });

    document.addEventListener("keydown", function (e) {
      if (e.code === "Space" && !e.repeat) {
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") return;
        e.preventDefault();
        handleTrigger();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
