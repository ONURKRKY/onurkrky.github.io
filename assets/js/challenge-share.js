/* Darkrock Studio — Challenge a Friend (?beat=), Native Web Share & 1080x1080 PNG Score Card Engine */
(function () {
  var LANG = (typeof document !== "undefined" && document.documentElement && document.documentElement.lang
    ? document.documentElement.lang : "tr").slice(0, 2).toLowerCase();

  var I18N = {
    tr: {
      fsEnter: "⛶ Tam Ekran",
      fsExit: "✕ Çık",
      challengeBtn: "⚔️ Arkadaşına Meydan Oku",
      cardBtn: "🖼️ Skor Kartı",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Meydan Okuma: Arkadaşın bu oyunda {score} yaptı — Geçebilir misin?",
      beatWin: "🏆 Meydan Okumayı Kazandın! ({my} vs {target}) — Şimdi Sıra Onda!",
      beatTie: "🤝 Arkadaşınla Berabere Kaldın! ({my}) — Bir adım daha!",
      beatLose: "⚔️ Hedef: {target} — Çok yaklaştın, tekrar dene!",
      shareMsg: "⚔️ {game} oyununda {score} yaptım! Geçebilir misin? 👇",
      inviteMsg: "⚔️ {game} oyununda sana meydan okuyorum! Bakalım kaç yapacaksın? 👇",
      copiedToast: "✅ Meydan okuma linki kopyalandı!",
      cardSavedToast: "🖼️ Skor kartı indirildi! Hikayende veya WhatsApp'ta paylaş.",
      posterCta: "GEÇEBİLİR MİSİN?",
      scoreLabel: "SKOR",
      units: { ms: "ms", pts: "puan", s: "sn", moves: "hamle", lvl: "seviye", fl: "kat" }
    },
    en: {
      fsEnter: "⛶ Fullscreen",
      fsExit: "✕ Exit",
      challengeBtn: "⚔️ Challenge a Friend",
      cardBtn: "🖼️ Score Card",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Challenge: Your friend scored {score} here — Can you beat it?",
      beatWin: "🏆 Challenge Won! ({my} vs {target}) — Send it back!",
      beatTie: "🤝 Tied with your friend! ({my}) — Try to edge ahead!",
      beatLose: "⚔️ Target: {target} — So close, try again!",
      shareMsg: "⚔️ I scored {score} in {game}! Can you beat me? 👇",
      inviteMsg: "⚔️ I challenge you to play {game}! Let's see your score 👇",
      copiedToast: "✅ Challenge link copied to clipboard!",
      cardSavedToast: "🖼️ Score card saved! Share it on Stories or WhatsApp.",
      posterCta: "CAN YOU BEAT THIS?",
      scoreLabel: "SCORE",
      units: { ms: "ms", pts: "pts", s: "s", moves: "moves", lvl: "lvl", fl: "floors" }
    },
    es: {
      fsEnter: "⛶ Pantalla Completa",
      fsExit: "✕ Salir",
      challengeBtn: "⚔️ Desafía a un Amigo",
      cardBtn: "🖼️ Tarjeta",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Desafío: Tu amigo logró {score} aquí — ¿Puedes superarlo?",
      beatWin: "🏆 ¡Desafío superado! ({my} vs {target}) — ¡Devuélvele el reto!",
      beatTie: "🤝 ¡Empate con tu amigo! ({my}) — ¡Intenta superarlo!",
      beatLose: "⚔️ Meta: {target} — ¡Estuviste muy cerca, inténtalo de nuevo!",
      shareMsg: "⚔️ ¡Logré {score} en {game}! ¿Puedes superarme? 👇",
      inviteMsg: "⚔️ ¡Te desafío a jugar {game}! Veamos tu puntuación 👇",
      copiedToast: "✅ ¡Enlace de desafío copiado!",
      cardSavedToast: "🖼️ ¡Tarjeta descargada! Compártela en Stories o WhatsApp.",
      posterCta: "¿PUEDES SUPERARLO?",
      scoreLabel: "PUNTUACIÓN",
      units: { ms: "ms", pts: "pts", s: "s", moves: "mov.", lvl: "nv.", fl: "pisos" }
    },
    de: {
      fsEnter: "⛶ Vollbild",
      fsExit: "✕ Beenden",
      challengeBtn: "⚔️ Freund herausfordern",
      cardBtn: "🖼️ Scorekarte",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Challenge: Dein Freund hat hier {score} geschafft — Schaffst du mehr?",
      beatWin: "🏆 Challenge gewonnen! ({my} vs {target}) — Jetzt ist er dran!",
      beatTie: "🤝 Unentschieden! ({my}) — Noch ein Versuch zum Sieg!",
      beatLose: "⚔️ Ziel: {target} — Knapp daneben, versuch es nochmal!",
      shareMsg: "⚔️ Ich habe {score} bei {game} erreicht! Schaffst du mehr? 👇",
      inviteMsg: "⚔️ Ich fordere dich bei {game} heraus! Schaffst du einen Rekord? 👇",
      copiedToast: "✅ Challenge-Link kopiert!",
      cardSavedToast: "🖼️ Scorekarte gespeichert! Teile sie in Stories oder WhatsApp.",
      posterCta: "SCHAFFST DU MEHR?",
      scoreLabel: "PUNKTE",
      units: { ms: "ms", pts: "Pkt.", s: "s", moves: "Züge", lvl: "Lv.", fl: "Etagen" }
    },
    pt: {
      fsEnter: "⛶ Tela Cheia",
      fsExit: "✕ Sair",
      challengeBtn: "⚔️ Desafie um Amigo",
      cardBtn: "🖼️ Cartão",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Desafio: Seu amigo marcou {score} aqui — Consegue bater?",
      beatWin: "🏆 Desafio vencido! ({my} vs {target}) — Devolva o desafio!",
      beatTie: "🤝 Empatou com seu amigo! ({my}) — Tente passar na frente!",
      beatLose: "⚔️ Alvo: {target} — Muito perto, tente de novo!",
      shareMsg: "⚔️ Marquei {score} em {game}! Consegue me bater? 👇",
      inviteMsg: "⚔️ Eu te desafio a jogar {game}! Vamos ver sua pontuação 👇",
      copiedToast: "✅ Link do desafio copiado!",
      cardSavedToast: "🖼️ Cartão salvo! Compartilhe nos Stories ou WhatsApp.",
      posterCta: "CONSEGUE BATER?",
      scoreLabel: "PONTOS",
      units: { ms: "ms", pts: "pts", s: "s", moves: "jog.", lvl: "nv.", fl: "andares" }
    },
    ar: {
      fsEnter: "⛶ ملء الشاشة",
      fsExit: "✕ خروج",
      challengeBtn: "⚔️ تحدَّ صديقك",
      cardBtn: "🖼️ بطاقة النتيجة",
      waBtn: "واتساب",
      bannerText: "⚔️ تحدٍّ: حقق صديقك {score} هنا — هل يمكنك التفوق عليه؟",
      beatWin: "🏆 ربحت التحدي! ({my} مقابل {target}) — أعد التحدي الآن!",
      beatTie: "🤝 تعادلت مع صديقك! ({my}) — حاول التقدم خطوة!",
      beatLose: "⚔️ الهدف: {target} — كنت قريباً جداً، حاول مجدداً!",
      shareMsg: "⚔️ حققت {score} في {game}! هل يمكنك التفوق علي؟ 👇",
      inviteMsg: "⚔️ أتحداك في لعبة {game}! لنرَ نتيجتك 👇",
      copiedToast: "✅ تم نسخ رابط التحدي!",
      cardSavedToast: "🖼️ تم حفظ البطاقة! شاركها في القصص أو واتساب.",
      posterCta: "هل يمكنك التفوق؟",
      scoreLabel: "النتيجة",
      units: { ms: "ms", pts: "نقطة", s: "ث", moves: "حركة", lvl: "مستوى", fl: "طوابق" }
    },
    fr: {
      fsEnter: "⛶ Plein écran",
      fsExit: "✕ Quitter",
      challengeBtn: "⚔️ Défier un Ami",
      cardBtn: "🖼️ Carte Score",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Défi : Ton ami a fait {score} ici — Peux-tu le battre ?",
      beatWin: "🏆 Défi remporté ! ({my} vs {target}) — À son tour !",
      beatTie: "🤝 Égalité avec ton ami ! ({my}) — Encore un essai !",
      beatLose: "⚔️ Objectif : {target} — Si près du but, réessaie !",
      shareMsg: "⚔️ J'ai fait {score} à {game} ! Peux-tu me battre ? 👇",
      inviteMsg: "⚔️ Je te défie à {game} ! Voyons ton score 👇",
      copiedToast: "✅ Lien du défi copié !",
      cardSavedToast: "🖼️ Carte téléchargée ! Partage-la en Story ou sur WhatsApp.",
      posterCta: "PEUX-TU BATTRE ÇA ?",
      scoreLabel: "SCORE",
      units: { ms: "ms", pts: "pts", s: "s", moves: "coups", lvl: "niv.", fl: "étages" }
    },
    ja: {
      fsEnter: "⛶ 全画面",
      fsExit: "✕ 終了",
      challengeBtn: "⚔️ 友達に挑戦する",
      cardBtn: "🖼️ スコアカード",
      waBtn: "WhatsApp",
      bannerText: "⚔️ 挑戦状：友達の記録は {score} です — 超えられるか？",
      beatWin: "🏆 挑戦勝利！ ({my} vs {target}) — 記録を送り返そう！",
      beatTie: "🤝 友達と引き分け！ ({my}) — あと一歩！",
      beatLose: "⚔️ 目標：{target} — 惜しい！もう一度挑戦しよう！",
      shareMsg: "⚔️ {game} で {score} を記録！私を超えられる？ 👇",
      inviteMsg: "⚔️ {game} で勝負しよう！あなたのスコアは？ 👇",
      copiedToast: "✅ 挑戦リンクをコピーしました！",
      cardSavedToast: "🖼️ スコアカードを保存しました！SNSやLINEでシェアしよう。",
      posterCta: "この記録を超えられる？",
      scoreLabel: "スコア",
      units: { ms: "ms", pts: "点", s: "秒", moves: "手", lvl: "Lv.", fl: "階" }
    },
    ru: {
      fsEnter: "⛶ На весь экран",
      fsExit: "✕ Выход",
      challengeBtn: "⚔️ Бросить вызов другу",
      cardBtn: "🖼️ Карточка",
      waBtn: "WhatsApp",
      bannerText: "⚔️ Вызов: Ваш друг набрал {score} — Сможете побить рекорд?",
      beatWin: "🏆 Вызов принят и выигран! ({my} vs {target}) — Отправьте ответ!",
      beatTie: "🤝 Ничья с другом! ({my}) — Попробуйте вырваться вперёд!",
      beatLose: "⚔️ Цель: {target} — Почти получилось, попробуйте ещё раз!",
      shareMsg: "⚔️ Мой результат в {game}: {score}! Сможешь побить? 👇",
      inviteMsg: "⚔️ Бросаю тебе вызов в {game}! Посмотрим на твой результат 👇",
      copiedToast: "✅ Ссылка вызова скопирована!",
      cardSavedToast: "🖼️ Карточка сохранена! Поделитесь в Stories или мессенджере.",
      posterCta: "СМОЖЕШЬ ПОБИТЬ?",
      scoreLabel: "СЧЁТ",
      units: { ms: "мс", pts: "очк.", s: "с", moves: "ход.", lvl: "ур.", fl: "эт." }
    }
  };

  var T = I18N[LANG] || I18N.en;

  var DR_SVG_MAP = {
    swords: '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/>',
    scoreCard: '<rect x="4" y="2.5" width="13" height="18" rx="2.5"/><path d="m10.5 7.2 1.1 2.2 2.4.35-1.75 1.7.42 2.4-2.17-1.15-2.17 1.15.42-2.4-1.75-1.7 2.4-.35Z"/><line x1="7.5" y1="16.5" x2="13.5" y2="16.5"/><path d="M19 14v7m0 0-2.5-2.5M19 21l2.5-2.5"/>',
    whatsapp: '<path fill="currentColor" stroke="none" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4z"/>',
    soundOn: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    soundOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
    restart: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    fullscreen: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    exitFs: '<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
    swap: '<path d="M7 10h14l-4-4"/><path d="M17 14H3l4 4"/>',
    hint: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9Z"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    eraser: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    portal: '<path d="M21 12a9 9 0 1 1-6.22-8.56"/><path d="M17 12a5 5 0 1 1-3.46-4.76"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    pyramid: '<path d="M12 2 2 19h20L12 2Z"/><line x1="12" y1="2" x2="12" y2="19"/>',
    dice: '<rect width="18" height="18" x="3" y="3" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
  };

  function stripLeadEmoji(str) {
    return String(str || "").replace(/^[\s\u2190-\u2BFF\u2600-\u27BF\uFE0F\uD83C-\uDBFF\uDC00-\uDFFF]+/, "").trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgIcon(name) {
    var body = DR_SVG_MAP[name];
    if (!body) return "";
    return '<svg class="dr-ico dr-ico-' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function iconHtml(name, label) {
    var clean = label !== undefined && label !== null ? stripLeadEmoji(label) : "";
    var svg = svgIcon(name);
    if (!clean) return svg;
    return svg + "<span>" + escapeHtml(clean) + "</span>";
  }

  function setIconContent(el, name, label) {
    if (!el) return;
    var clean = label !== undefined && label !== null ? stripLeadEmoji(label) : "";
    el.textContent = clean;
    el.innerHTML = iconHtml(name, clean);
  }

  function setSoundBtnState(el, enabled, withTextLabel) {
    if (!el) return;
    var iconName = enabled ? "soundOn" : "soundOff";
    var cleanLabel = withTextLabel ? stripLeadEmoji(withTextLabel) : "";
    if (!cleanLabel) {
      if (el.classList && el.classList.add) el.classList.add("dr-sound-icon-only");
    }
    if (el.classList && el.classList.toggle) {
      el.classList.toggle("dr-sound-muted", !enabled);
    }
    if (el.setAttribute) {
      var aria = cleanLabel || (enabled ? stripLeadEmoji(T.soundAriaOn || "Sound On") : stripLeadEmoji(T.soundAriaOff || "Muted"));
      el.setAttribute("aria-label", aria);
      el.setAttribute("aria-pressed", enabled ? "true" : "false");
    }
    el.textContent = cleanLabel;
    el.innerHTML = iconHtml(iconName, cleanLabel);
  }

  if (typeof window !== "undefined") {
    window.DRIcons = {
      svg: svgIcon,
      html: iconHtml,
      set: setIconContent,
      setSound: setSoundBtnState,
      strip: stripLeadEmoji
    };
  }

  var STAT_LABELS = {
    best:      { tr: "Rekor", en: "Best", es: "Récord", de: "Rekord", pt: "Recorde", ar: "الأفضل", fr: "Record", ja: "ベスト", ru: "Рекорд" },
    rounds:    { tr: "Tur", en: "Rounds", es: "Rondas", de: "Runden", pt: "Rodadas", ar: "الجولات", fr: "Manches", ja: "ラウンド", ru: "Раунды" },
    acc:       { tr: "İsabet", en: "Acc", es: "Precisión", de: "Treffer", pt: "Precisão", ar: "الدقة", fr: "Précision", ja: "命中率", ru: "Точность" },
    mode:      { tr: "Mod", en: "Mode", es: "Modo", de: "Modus", pt: "Modo", ar: "الوضع", fr: "Mode", ja: "モード", ru: "Режим" },
    level:     { tr: "Seviye", en: "Level", es: "Nivel", de: "Level", pt: "Nível", ar: "المستوى", fr: "Niveau", ja: "レベル", ru: "Уровень" },
    stage:     { tr: "Aşama", en: "Stage", es: "Fase", de: "Stufe", pt: "Fase", ar: "المرحلة", fr: "Niveau", ja: "ステージ", ru: "Этап" },
    time:      { tr: "Süre", en: "Time", es: "Tiempo", de: "Zeit", pt: "Tempo", ar: "الوقت", fr: "Temps", ja: "時間", ru: "Время" },
    grid:      { tr: "Izgara", en: "Grid", es: "Tablero", de: "Gitter", pt: "Grade", ar: "الشبكة", fr: "Grille", ja: "盤面", ru: "Поле" },
    "max tile":{ tr: "En Büyük", en: "Max Tile", es: "Ficha Máx", de: "Max Stein", pt: "Peça Máx", ar: "أعلى قطعة", fr: "Tuile Max", ja: "最大タイル", ru: "Макс. плитка" },
    moves:     { tr: "Hamle", en: "Moves", es: "Jugadas", de: "Züge", pt: "Jogadas", ar: "الحركات", fr: "Coups", ja: "手数", ru: "Ходы" },
    length:    { tr: "Uzunluk", en: "Length", es: "Largo", de: "Länge", pt: "Tamanho", ar: "الطول", fr: "Longueur", ja: "長さ", ru: "Длина" },
    "max combo":{ tr: "Maks Seri", en: "Max Combo", es: "Combo Máx", de: "Max Kombo", pt: "Combo Máx", ar: "أقصى تتابع", fr: "Combo Max", ja: "最大コンボ", ru: "Макс. серия" },
    avg:       { tr: "Ortalama", en: "Avg", es: "Media", de: "Schnitt", pt: "Média", ar: "المتوسط", fr: "Moyenne", ja: "平均", ru: "Среднее" },
    lines:     { tr: "Satır", en: "Lines", es: "Líneas", de: "Reihen", pt: "Linhas", ar: "الصفوف", fr: "Lignes", ja: "ライン", ru: "Линии" },
    distance:  { tr: "Mesafe", en: "Distance", es: "Distancia", de: "Distanz", pt: "Distância", ar: "المسافة", fr: "Distance", ja: "距離", ru: "Дистанция" },
    coins:     { tr: "Altın", en: "Coins", es: "Monedas", de: "Münzen", pt: "Moedas", ar: "العملات", fr: "Pièces", ja: "コイン", ru: "Монеты" }
  };

  function translateStatLabel(label) {
    var raw = String(label || "").trim();
    var entry = STAT_LABELS[raw.toLowerCase()];
    if (entry && entry[LANG]) return entry[LANG];
    return raw;
  }

  function cleanGameTitle(fallback) {
    if (fallback && String(fallback).trim()) return String(fallback).trim();
    if (typeof document !== "undefined") {
      var h1 = document.querySelector && document.querySelector(".article-header h1");
      if (h1 && h1.textContent && h1.textContent.trim()) return h1.textContent.trim();
      if (document.title) return document.title.split("|")[0].split("—")[0].trim();
    }
    return "Darkrock Game";
  }

  function formatMetric(val, unit) {
    var num = Number(val);
    if (!isFinite(num)) return String(val || "");
    if (unit === "s") {
      if (num >= 60) {
        var m = Math.floor(num / 60);
        var sec = Math.floor(num % 60);
        return String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
      }
      return Math.round(num) + " " + (T.units.s || "s");
    }
    var uLabel = (T.units && T.units[unit]) ? T.units[unit] : (unit || "");
    return Math.round(num) + (uLabel ? " " + uLabel : "");
  }

  function parseIncoming() {
    try {
      var search = (typeof window !== "undefined" && window.location && window.location.search) ? window.location.search : "";
      if (!search) return null;
      var beatRaw = null;
      var unitRaw = "";
      if (typeof URLSearchParams === "function") {
        var sp = new URLSearchParams(search);
        beatRaw = sp.get("beat");
        unitRaw = sp.get("unit") || "";
      } else {
        var mBeat = search.match(/[?&]beat=([^&]+)/);
        var mUnit = search.match(/[?&]unit=([^&]+)/);
        beatRaw = mBeat ? decodeURIComponent(mBeat[1]) : null;
        unitRaw = mUnit ? decodeURIComponent(mUnit[1]) : "";
      }
      if (beatRaw === null || beatRaw === "") return null;
      var n = Number(beatRaw);
      if (!isFinite(n) || n <= 0 || n >= 1e9) return null;
      var cleanUnit = /^[a-z]{1,8}$/i.test(unitRaw) ? unitRaw.toLowerCase() : "";
      return { score: n, unit: cleanUnit };
    } catch (_) {
      return null;
    }
  }

  var incomingChallenge = parseIncoming();

  function injectStyles() {
    if (typeof document === "undefined" || !document.head || document.getElementById("drChallengeStyle")) return;
    var st = document.createElement("style");
    st.id = "drChallengeStyle";
    st.textContent =
      ".dr-ico{width:1.08em;height:1.08em;min-width:15px;min-height:15px;display:inline-block;vertical-align:-.17em;flex-shrink:0;transition:transform .2s cubic-bezier(.22,1,.36,1),opacity .15s ease;}" +
      "button:has(> .dr-ico),a:has(> .dr-ico){display:inline-flex;align-items:center;justify-content:center;gap:7px;}" +
      ".sd-act-btn:has(> .dr-ico),.bs-act-btn:has(> .dr-ico),.jm-act-btn:has(> .dr-ico){gap:5px;}" +
      "button:hover > .dr-ico-restart{transform:rotate(-42deg);}" +
      "button.dr-sound-icon-only{min-width:40px;padding-left:11px;padding-right:11px;}" +
      "button.dr-sound-icon-only > .dr-ico{width:18px;height:18px;}" +
      "button.dr-sound-muted{opacity:.74;}" +
      ".dr-ch-banner{max-width:860px;margin:0 auto 14px;padding:11px 16px;border-radius:14px;background:linear-gradient(135deg,#17191F 0%,#241409 100%);border:1.5px solid #D4AF37;color:#FFF8E7;font-size:.94rem;font-weight:700;text-align:center;box-shadow:0 8px 22px rgba(15,7,2,.22),inset 0 1px 0 rgba(255,224,130,.24);line-height:1.4;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;}" +
      ".dr-ch-box{width:100%;max-width:420px;margin:12px auto 2px;display:flex;flex-direction:column;align-items:center;gap:9px;z-index:8;}" +
      ".dr-ch-verdict{padding:8px 14px;border-radius:999px;font-size:.86rem;font-weight:800;letter-spacing:.2px;text-align:center;line-height:1.35;}" +
      ".dr-ch-verdict.is-win{background:linear-gradient(135deg,rgba(16,185,129,.22) 0%,rgba(5,150,105,.32) 100%);border:1.4px solid #34D399;color:#ECFDF5;box-shadow:0 0 16px rgba(16,185,129,.35);}" +
      ".dr-ch-verdict.is-tie{background:rgba(246,196,69,.18);border:1.4px solid #F6C445;color:#FEF3C7;}" +
      ".dr-ch-verdict.is-lose{background:rgba(255,248,231,.08);border:1.2px solid rgba(212,175,55,.45);color:#FFE082;}" +
      ".dr-ch-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;}" +
      ".dr-ch-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 15px;border-radius:999px;font-family:inherit;font-size:.86rem;font-weight:800;cursor:pointer;text-decoration:none;border:1.5px solid #D4AF37;background:linear-gradient(180deg,#1E2028 0%,#12141A 100%);color:#FFE082;box-shadow:0 3px 0 #090A0D,0 6px 14px rgba(0,0,0,.28);transition:transform .1s ease,border-color .14s ease;touch-action:manipulation;}" +
      ".dr-ch-btn:hover{border-color:#FFF0A8;transform:translateY(-1px);}" +
      ".dr-ch-btn:active{transform:translateY(1px);}" +
      ".dr-ch-btn-card{background:linear-gradient(180deg,#2C1B0E 0%,#1A0E06 100%);color:#FFF8E7;border-color:rgba(212,175,55,.65);}" +
      ".dr-ch-btn-wa{background:linear-gradient(180deg,#15803D 0%,#065F46 100%);color:#ECFDF5;border-color:#34D399;}" +
      ".dr-ch-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9999;padding:11px 18px;border-radius:999px;background:#17191F;border:1.5px solid #F6C445;color:#FFF8E7;font-weight:700;font-size:.9rem;box-shadow:0 12px 30px rgba(0,0,0,.45);pointer-events:none;display:inline-flex;align-items:center;gap:8px;}" +
      "@media(max-width:480px){.dr-ch-btn{font-size:.8rem;padding:8px 12px;}.dr-ch-banner{font-size:.84rem;padding:9px 12px;}}" +
      ".g2048-overlay,.bb-overlay,.bs-overlay,.jm-overlay,.mj-overlay,.sn-overlay,.bk-overlay,.sk-overlay,.at-overlay,.cv-overlay,.st-overlay{overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch;justify-content:safe center;z-index:12;}" +
      ".bb-overlay-card,.mj-overlay-card{max-height:calc(100% - 12px);overflow-y:auto;}" +
      ".g2048-overlay .dr-ch-box,.sn-overlay .dr-ch-box,.bk-overlay .dr-ch-box,.sk-overlay .dr-ch-box,.at-overlay .dr-ch-box,.cv-overlay .dr-ch-box,.st-overlay .dr-ch-box,.bs-overlay .dr-ch-box,.jm-overlay .dr-ch-box,.bb-overlay .dr-ch-box,.mj-overlay .dr-ch-box{margin:8px auto 0;gap:6px;}" +
      "body.dr-fs-active{overflow:hidden!important;}" +
      "body.dr-fs-active .site-header,body.dr-fs-active .breadcrumbs,body.dr-fs-active .article-header,body.dr-fs-active .article-card,body.dr-fs-active .howto-strip,body.dr-fs-active .site-footer,body.dr-fs-active .dr-ch-banner{display:none!important;}" +
      "body.dr-fs-active .dr-fs-shell,.dr-fs-shell:fullscreen,.dr-fs-shell:-webkit-full-screen{position:fixed!important;inset:0!important;z-index:9950!important;width:100vw!important;max-width:none!important;height:100dvh!important;margin:0!important;border-radius:0!important;border:none!important;overflow-y:auto!important;overflow-x:hidden!important;padding:54px 12px 20px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;background:radial-gradient(circle at top,#1c3627 0%,#0f1e16 55%,#140b05 100%)!important;box-sizing:border-box!important;}" +
      "body.dr-fs-active section.tool-panel.dr-fs-shell,section.tool-panel.dr-fs-shell:fullscreen,section.tool-panel.dr-fs-shell:-webkit-full-screen{background:#E3CEAA!important;background-image:radial-gradient(circle at 50% 35%,rgba(255,251,240,.48) 0%,rgba(154,114,64,.14) 100%)!important;color:#141821!important;}" +
      ".dr-fs-shell > :not(.dr-fs-exit-fab):not(.ms-banner):not(.mm-banner):not(.sd-victory-box){width:100%;max-width:920px;}" +
      "body.dr-fs-active .rt-pad,.dr-fs-shell:fullscreen .rt-pad{min-height:62dvh!important;}" +
      "body.dr-fs-active .at-arena,.dr-fs-shell:fullscreen .at-arena{height:62dvh!important;}" +
      "body.dr-fs-active .cv-board-frame,.dr-fs-shell:fullscreen .cv-board-frame{max-width:min(520px,68dvh)!important;width:100%!important;}" +
      "body.dr-fs-active .sn-arena-frame,.dr-fs-shell:fullscreen .sn-arena-frame{max-width:min(560px,64dvh)!important;}" +
      "body.dr-fs-active .bk-arena-frame,.dr-fs-shell:fullscreen .bk-arena-frame{max-width:min(540px,66dvh)!important;}" +
      "body.dr-fs-active .rn-arena-frame,.dr-fs-shell:fullscreen .rn-arena-frame{max-width:min(960px,94vw)!important;}" +
      "body.dr-fs-active .sk-arena-frame,.dr-fs-shell:fullscreen .sk-arena-frame{max-width:min(500px,68dvh)!important;}" +
      ".dr-fs-bar{display:flex;justify-content:flex-end;margin-bottom:8px;width:100%;}" +
      ".dr-fs-exit-fab{display:none;}" +
      "body.dr-fs-active .dr-fs-exit-fab,.dr-fs-shell:fullscreen .dr-fs-exit-fab,.dr-fs-shell:-webkit-full-screen .dr-fs-exit-fab{display:inline-flex!important;align-items:center;justify-content:center;position:fixed!important;top:10px;right:12px;z-index:9995;padding:7px 14px;border-radius:999px;background:rgba(20,11,5,0.92);color:#FFE082;border:1.5px solid #D4AF37;font-weight:800;font-size:0.84rem;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,0.45);}" +
      "@media(max-width:480px){.g2048-overlay .dr-ch-btn,.sn-overlay .dr-ch-btn,.bk-overlay .dr-ch-btn,.sk-overlay .dr-ch-btn,.at-overlay .dr-ch-btn,.cv-overlay .dr-ch-btn,.st-overlay .dr-ch-btn,.bs-overlay .dr-ch-btn,.jm-overlay .dr-ch-btn,.bb-overlay .dr-ch-btn,.mj-overlay .dr-ch-btn{padding:6px 10px;font-size:.76rem;}}";
    document.head.appendChild(st);
  }

  function showToast(msg, iconName) {
    if (typeof document === "undefined" || !document.body) return;
    injectStyles();
    var old = document.getElementById("drChToast");
    if (old && old.remove) old.remove();
    var el = document.createElement("div");
    el.id = "drChToast";
    el.className = "dr-ch-toast";
    setIconContent(el, iconName || "check", msg);
    document.body.appendChild(el);
    if (typeof setTimeout === "function") {
      setTimeout(function () { if (el.remove) el.remove(); }, 2500);
    }
  }

  function hasPositiveScore(opts) {
    return !!(opts && !opts.inviteOnly && isFinite(Number(opts.rawScore)) && Number(opts.rawScore) > 0);
  }

  function buildChallengeUrl(opts) {
    var base = "https://darkrockstudio.net/";
    try {
      if (typeof window !== "undefined" && window.location) {
        var ori = window.location.origin && window.location.origin !== "null" ? window.location.origin : "";
        var path = window.location.pathname || "/";
        if (ori) base = ori + path;
        else if (window.location.href) base = window.location.href.split("?")[0].split("#")[0];
      }
    } catch (_) {}
    if (!hasPositiveScore(opts)) return base;
    var scoreNum = Math.max(0, Math.round(Number(opts.rawScore) || 0));
    var q = "?beat=" + encodeURIComponent(String(scoreNum));
    if (opts.unit) q += "&unit=" + encodeURIComponent(String(opts.unit));
    return base + q;
  }

  function buildShareText(opts) {
    var gameName = cleanGameTitle(opts && opts.game);
    if (!hasPositiveScore(opts)) {
      return (T.inviteMsg || T.shareMsg).replace("{game}", gameName).replace("{score}", "");
    }
    var disp = opts.displayScore || formatMetric(opts.rawScore, opts.unit);
    return T.shareMsg.replace("{game}", gameName).replace("{score}", disp);
  }

  function renderScoreCard(opts) {
    if (typeof document === "undefined" || !document.createElement) return null;
    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;
    var c = canvas.getContext && canvas.getContext("2d");
    if (!c) return null;

    var W = 1080, H = 1080;
    var bg = c.createRadialGradient(W * 0.5, H * 0.42, 60, W * 0.5, H * 0.5, W * 0.72);
    bg.addColorStop(0, "#134E30");
    bg.addColorStop(0.55, "#0B2919");
    bg.addColorStop(1, "#180C05");
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    // Subtle luxury geometric lattice lines
    c.save();
    c.strokeStyle = "rgba(246, 196, 69, 0.06)";
    c.lineWidth = 2;
    for (var gx = -H; gx < W + H; gx += 90) {
      c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx + H, H); c.stroke();
      c.beginPath(); c.moveTo(gx + H, 0); c.lineTo(gx, H); c.stroke();
    }
    c.restore();

    // Outer double brushed-brass border
    c.strokeStyle = "#D4AF37";
    c.lineWidth = 10;
    c.strokeRect(34, 34, W - 68, H - 68);
    c.strokeStyle = "rgba(255, 224, 130, 0.45)";
    c.lineWidth = 2.5;
    c.strokeRect(52, 52, W - 104, H - 104);

    // 4 Ornate L-corner brackets
    c.strokeStyle = "#FFE082";
    c.lineWidth = 6;
    [[74, 74, 1, 1], [W - 74, 74, -1, 1], [74, H - 74, 1, -1], [W - 74, H - 74, -1, -1]].forEach(function (pt) {
      c.beginPath();
      c.moveTo(pt[0] + pt[2] * 56, pt[1]);
      c.lineTo(pt[0], pt[1]);
      c.lineTo(pt[0], pt[1] + pt[3] * 56);
      c.stroke();
    });

    // Top sculpted DR monogram medallion
    c.save();
    c.fillStyle = "#17191F";
    c.strokeStyle = "#F6C445";
    c.lineWidth = 4;
    c.beginPath();
    for (var hi = 0; hi < 6; hi++) {
      var ha = -Math.PI / 2 + (hi * Math.PI) / 3;
      var hx = W / 2 + Math.cos(ha) * 44;
      var hy = 136 + Math.sin(ha) * 44;
      if (hi === 0) c.moveTo(hx, hy);
      else c.lineTo(hx, hy);
    }
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#F6C445";
    c.font = "900 34px Georgia, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("DR", W / 2, 138);
    c.restore();

    c.fillStyle = "#FFE082";
    c.font = "700 24px sans-serif";
    c.textAlign = "center";
    c.fillText("DARKROCK STUDIO", W / 2, 212);

    // Game Title
    var gameName = cleanGameTitle(opts.game);
    c.fillStyle = "#FFF8E7";
    c.font = "800 44px Georgia, serif";
    c.fillText(gameName.slice(0, 32), W / 2, 286);

    // Center Golden Medallion Aura + Hero Score
    var aura = c.createRadialGradient(W / 2, 495, 20, W / 2, 495, 270);
    aura.addColorStop(0, "rgba(246, 196, 69, 0.28)");
    aura.addColorStop(0.65, "rgba(246, 196, 69, 0.08)");
    aura.addColorStop(1, "rgba(246, 196, 69, 0)");
    c.fillStyle = aura;
    c.beginPath();
    c.arc(W / 2, 495, 270, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#D7CBB8";
    c.font = "700 22px sans-serif";
    c.fillText(T.scoreLabel, W / 2, 388);

    var dispScore = String(opts.displayScore || formatMetric(opts.rawScore, opts.unit));
    var scoreFontSize = dispScore.length > 10 ? 96 : (dispScore.length > 6 ? 124 : 150);
    c.fillStyle = "#120A04";
    c.font = "900 " + scoreFontSize + "px sans-serif";
    c.fillText(dispScore, W / 2 + 4, 514 + 5);
    var sg = c.createLinearGradient(0, 420, 0, 580);
    sg.addColorStop(0, "#FFF9D6");
    sg.addColorStop(0.5, "#F6C445");
    sg.addColorStop(1, "#D97706");
    c.fillStyle = sg;
    c.fillText(dispScore, W / 2, 514);

    // Rank or Beat-Verdict pill
    var badgeText = opts.rank || "";
    var verdict = evaluateBeat(opts);
    if (verdict && verdict.won) badgeText = verdict.text;
    if (badgeText) {
      c.save();
      c.font = "800 26px sans-serif";
      var bw = Math.min(820, Math.max(320, badgeText.length * 16 + 70));
      var bx = (W - bw) / 2, by = 602, bh = 58;
      c.fillStyle = "rgba(23, 25, 31, 0.88)";
      c.strokeStyle = verdict && verdict.won ? "#34D399" : "#F6C445";
      c.lineWidth = 2.5;
      if (c.roundRect) { c.beginPath(); c.roundRect(bx, by, bw, bh, 29); c.fill(); c.stroke(); }
      else { c.fillRect(bx, by, bw, bh); c.strokeRect(bx, by, bw, bh); }
      c.fillStyle = verdict && verdict.won ? "#A7F3D0" : "#FFE082";
      c.textBaseline = "middle";
      c.fillText(badgeText.slice(0, 46), W / 2, by + bh / 2 + 1);
      c.restore();
    }

    // Up to 3 stat pills
    var stats = Array.isArray(opts.stats) ? opts.stats.slice(0, 3) : [];
    if (stats.length) {
      var pillW = 240, pillGap = 28;
      var totalW = stats.length * pillW + (stats.length - 1) * pillGap;
      var sx = (W - totalW) / 2;
      var sy = 708;
      stats.forEach(function (stItem, idx) {
        var px = sx + idx * (pillW + pillGap);
        c.fillStyle = "rgba(18, 10, 5, 0.78)";
        c.strokeStyle = "rgba(212, 175, 55, 0.45)";
        c.lineWidth = 2;
        if (c.roundRect) { c.beginPath(); c.roundRect(px, sy, pillW, 92, 18); c.fill(); c.stroke(); }
        else { c.fillRect(px, sy, pillW, 92); c.strokeRect(px, sy, pillW, 92); }
        c.fillStyle = "#C7B89E";
        c.font = "700 20px sans-serif";
        c.fillText(String(translateStatLabel(stItem.label)).slice(0, 18), px + pillW / 2, sy + 32);
        c.fillStyle = "#FFF8E7";
        c.font = "900 30px sans-serif";
        c.fillText(String(stItem.value || "").slice(0, 16), px + pillW / 2, sy + 68);
      });
    }

    // Bottom Challenge Callout Bar + Domain Stamp
    c.fillStyle = "#F6C445";
    if (c.roundRect) { c.beginPath(); c.roundRect(210, 868, W - 420, 76, 38); c.fill(); }
    else { c.fillRect(210, 868, W - 420, 76); }
    c.fillStyle = "#141821";
    c.font = "900 30px sans-serif";
    c.textBaseline = "middle";
    c.fillText("◆  " + T.posterCta + "  ◆", W / 2, 907);

    c.fillStyle = "rgba(255, 224, 130, 0.72)";
    c.font = "700 22px sans-serif";
    c.fillText("darkrockstudio.net", W / 2, 988);

    return canvas;
  }

  function canvasToBlob(canvas, cb) {
    if (!canvas) { cb(null); return; }
    if (canvas.toBlob) {
      try {
        canvas.toBlob(function (blob) { cb(blob || null); }, "image/png");
        return;
      } catch (_) {}
    }
    cb(null);
  }

  function fallbackCopy(text) {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast(T.copiedToast);
        }).catch(function () {
          legacyCopy(text);
        });
        return;
      }
    } catch (_) {}
    legacyCopy(text);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(T.copiedToast);
    } catch (_) {
      showToast(T.copiedToast);
    }
  }

  function shareChallenge(opts) {
    var url = buildChallengeUrl(opts);
    var msg = buildShareText(opts);
    var title = cleanGameTitle(opts && opts.game);
    var withCard = hasPositiveScore(opts);

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      if (!withCard) {
        try {
          navigator.share({ title: title, text: msg, url: url }).catch(function (err) {
            if (err && err.name === "AbortError") return;
            fallbackCopy(msg + "\n" + url);
          });
        } catch (_) {
          fallbackCopy(msg + "\n" + url);
        }
        return;
      }
      var canvas = renderScoreCard(opts);
      canvasToBlob(canvas, function (blob) {
        var canFiles = false;
        var fileObj = null;
        if (blob && typeof File === "function") {
          try {
            fileObj = new File([blob], "darkrock-score-card.png", { type: "image/png" });
            if (navigator.canShare && navigator.canShare({ files: [fileObj] })) {
              canFiles = true;
            }
          } catch (_) {}
        }
        var payload = canFiles
          ? { title: title, text: msg + "\n" + url, url: url, files: [fileObj] }
          : { title: title, text: msg, url: url };
        try {
          navigator.share(payload).catch(function (err) {
            if (err && err.name === "AbortError") return;
            if (canFiles) {
              try {
                navigator.share({ title: title, text: msg, url: url }).catch(function () {});
              } catch (_) {}
            } else {
              fallbackCopy(msg + "\n" + url);
            }
          });
        } catch (_) {
          fallbackCopy(msg + "\n" + url);
        }
      });
      return;
    }

    fallbackCopy(msg + "\n" + url);
  }

  function downloadCard(opts) {
    var canvas = renderScoreCard(opts);
    if (!canvas) return;
    canvasToBlob(canvas, function (blob) {
      var href = null;
      if (blob && typeof URL !== "undefined" && URL.createObjectURL) {
        href = URL.createObjectURL(blob);
      } else if (canvas.toDataURL) {
        try { href = canvas.toDataURL("image/png"); } catch (_) {}
      }
      if (!href || typeof document === "undefined") return;
      var a = document.createElement("a");
      a.href = href;
      a.download = "darkrock-" + (opts.gameId || "score") + "-card.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (blob && URL.revokeObjectURL && typeof setTimeout === "function") {
        setTimeout(function () { URL.revokeObjectURL(href); }, 4000);
      }
      showToast(T.cardSavedToast, "scoreCard");
    });
  }

  function evaluateBeat(opts) {
    if (!incomingChallenge) return null;
    var target = incomingChallenge.score;
    var mine = Number(opts.rawScore);
    if (!isFinite(mine)) return null;

    var lowerWins = opts.direction === "lower";
    var unit = opts.unit || incomingChallenge.unit || "";
    var myText = opts.displayScore || formatMetric(mine, unit);
    var targetText = formatMetric(target, unit);

    if (mine === target) {
      return {
        cls: "is-tie",
        won: false,
        text: T.beatTie.replace("{my}", myText)
      };
    }
    var won = lowerWins ? (mine < target) : (mine > target);
    return {
      cls: won ? "is-win" : "is-lose",
      won: won,
      text: (won ? T.beatWin : T.beatLose).replace("{my}", myText).replace("{target}", targetText)
    };
  }

  function stopBubble(el) {
    if (!el || !el.addEventListener) return;
    ["pointerdown", "touchstart", "mousedown"].forEach(function (ev) {
      el.addEventListener(ev, function (e) { if (e && e.stopPropagation) e.stopPropagation(); });
    });
  }

  function clear(container) {
    if (!container || !container.querySelector) return;
    var old = container.querySelector(".dr-ch-box");
    if (old && old.remove) old.remove();
  }

  function mount(container, opts) {
    if (!container || typeof document === "undefined" || !document.createElement) return;
    injectStyles();
    var host = (container.querySelector && container.querySelector(".bb-overlay-card, .mj-overlay-card")) || container;
    var hasScore = hasPositiveScore(opts);
    clear(host);

    var box = document.createElement("div");
    box.className = "dr-ch-box";
    stopBubble(box);

    var verdict = hasScore ? evaluateBeat(opts || {}) : null;
    if (verdict) {
      var vEl = document.createElement("div");
      vEl.className = "dr-ch-verdict " + verdict.cls;
      setIconContent(vEl, verdict.won ? "trophy" : "swords", verdict.text);
      box.appendChild(vEl);
    }

    var row = document.createElement("div");
    row.className = "dr-ch-actions";

    var shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "dr-ch-btn";
    setIconContent(shareBtn, "swords", T.challengeBtn);
    stopBubble(shareBtn);
    shareBtn.addEventListener("click", function (e) {
      if (e && e.stopPropagation) e.stopPropagation();
      shareChallenge(opts || {});
    });
    row.appendChild(shareBtn);

    if (hasScore) {
      var cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = "dr-ch-btn dr-ch-btn-card";
      setIconContent(cardBtn, "scoreCard", T.cardBtn);
      stopBubble(cardBtn);
      cardBtn.addEventListener("click", function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        downloadCard(opts || {});
      });
      row.appendChild(cardBtn);
    }

    var hasNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
    if (!hasNativeShare) {
      var waLink = document.createElement("a");
      waLink.className = "dr-ch-btn dr-ch-btn-wa";
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      var fullText = buildShareText(opts || {}) + " " + buildChallengeUrl(opts || {});
      waLink.href = "https://wa.me/?text=" + encodeURIComponent(fullText);
      setIconContent(waLink, "whatsapp", T.waBtn);
      stopBubble(waLink);
      waLink.addEventListener("click", function (e) { if (e && e.stopPropagation) e.stopPropagation(); });
      row.appendChild(waLink);
    }

    box.appendChild(row);
    host.appendChild(box);
  }

  function initBanner() {
    if (!incomingChallenge || typeof document === "undefined" || !document.querySelector) return;
    if (document.getElementById("drChBanner")) return;
    injectStyles();
    var target = document.querySelector(
      ".rt-shell, .cv-shell, .st-shell, .at-shell, .sn-shell, .bk-shell, .sk-shell, .tb-shell, .rn-shell, " +
      ".bb-shell, .bb-wrap, .bs-shell, .bs-wrap, .jm-shell, .jm-wrap, .mj-shell, .mj-wrap, " +
      ".g2048-top, .mm-top, .ms-top, .sudoku-top-bar, .sudoku-topbar, main .article-card"
    );
    if (!target || !target.parentElement) return;
    var banner = document.createElement("div");
    banner.id = "drChBanner";
    banner.className = "dr-ch-banner";
    setIconContent(banner, "swords", T.bannerText.replace("{score}", formatMetric(incomingChallenge.score, incomingChallenge.unit)));
    target.parentElement.insertBefore(banner, target);
  }

  var fsActive = false;
  var fsShellEl = null;
  var fsBtnEl = null;
  var fsFabEl = null;
  var fsListenersBound = false;

  function isNativeFs() {
    if (typeof document === "undefined") return false;
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function triggerResize() {
    if (typeof window === "undefined" || !window.dispatchEvent || typeof Event !== "function") return;
    try {
      window.dispatchEvent(new Event("resize"));
      if (typeof setTimeout === "function") {
        setTimeout(function () {
          try { window.dispatchEvent(new Event("resize")); } catch (_) {}
        }, 120);
      }
    } catch (_) {}
  }

  function syncFsButtons() {
    if (fsBtnEl) {
      setIconContent(fsBtnEl, fsActive ? "exitFs" : "fullscreen", fsActive ? (T.fsExit || "Exit") : (T.fsEnter || "Fullscreen"));
    }
    if (fsFabEl) {
      setIconContent(fsFabEl, "exitFs", T.fsExit || "Exit");
    }
  }

  function exitFs() {
    if (!fsActive && !isNativeFs()) return;
    fsActive = false;
    if (typeof document !== "undefined" && document.body && document.body.classList) {
      document.body.classList.remove("dr-fs-active");
      document.body.classList.remove("dr-focus-mode");
    }
    if (fsShellEl && fsShellEl.classList) {
      fsShellEl.classList.remove("dr-fs-shell");
    }
    if (isNativeFs() && typeof document !== "undefined") {
      try {
        var exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (exitFn) {
          var p = exitFn.call(document);
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      } catch (_) {}
    }
    syncFsButtons();
    triggerResize();
  }

  function enterFs() {
    if (typeof document === "undefined" || !document.querySelector) return;
    injectStyles();
    var shell = fsShellEl || document.querySelector(".rt-shell, .cv-shell, .st-shell, .at-shell, .sn-shell, .bk-shell, .sk-shell, .tb-shell, .rn-shell, section.tool-panel");
    if (!shell) return;
    fsShellEl = shell;
    fsActive = true;
    if (document.body && document.body.classList) {
      document.body.classList.add("dr-fs-active");
      document.body.classList.add("dr-focus-mode");
    }
    if (shell.classList) shell.classList.add("dr-fs-shell");
    if (shell.scrollTop !== undefined) shell.scrollTop = 0;
    if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
    try {
      var reqFn = shell.requestFullscreen || shell.webkitRequestFullscreen;
      if (reqFn) {
        var p = reqFn.call(shell);
        if (p && typeof p.catch === "function") p.catch(function () {});
      }
    } catch (_) {}
    syncFsButtons();
    triggerResize();
  }

  function toggleFs() {
    if (fsActive) exitFs();
    else enterFs();
  }

  function attachFullscreen() {
    if (typeof document === "undefined" || !document.querySelector || !document.createElement) return;
    var shell = document.querySelector(".rt-shell, .cv-shell, .st-shell, .at-shell, .sn-shell, .bk-shell, .sk-shell, .tb-shell, .rn-shell, section.tool-panel");
    if (!shell) return;
    fsShellEl = shell;
    injectStyles();

    if (!fsBtnEl && !document.getElementById("drFocusBtn")) {
      var tb = shell.querySelector(
        ".rt-toolbar, .cv-toolbar, .st-toolbar, .at-toolbar, .sn-toolbar, .bk-toolbar, .sk-toolbar, .tb-toolbar, .rn-toolbar, " +
        ".ms-toolbar, .mj-toolbar, .bb-controls, .bs-actions-grid, .jm-actions-grid, .g2048-controls, .sudoku-top-bar, .mm-top"
      );
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "drFocusBtn";
      if (tb && tb.classList && tb.classList.contains("bs-actions-grid")) {
        btn.className = "bs-act-btn dr-fs-trigger";
      } else if (tb && tb.classList && tb.classList.contains("jm-actions-grid")) {
        btn.className = "jm-act-btn dr-fs-trigger";
      } else {
        btn.className = "btn-outline dr-fs-trigger";
      }
      setIconContent(btn, "fullscreen", T.fsEnter || "Fullscreen");
      btn.addEventListener("click", function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        toggleFs();
      });
      if (tb) {
        tb.appendChild(btn);
      } else if (shell.insertBefore) {
        var bar = document.createElement("div");
        bar.className = "dr-fs-bar";
        bar.appendChild(btn);
        shell.insertBefore(bar, shell.firstChild || null);
      }
      fsBtnEl = btn;
    }

    if (!fsFabEl && !document.getElementById("drFsExitFab")) {
      var fab = document.createElement("button");
      fab.type = "button";
      fab.id = "drFsExitFab";
      fab.className = "dr-fs-exit-fab";
      setIconContent(fab, "exitFs", T.fsExit || "Exit");
      fab.addEventListener("click", function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        exitFs();
      });
      shell.appendChild(fab);
      fsFabEl = fab;
    }

    if (!fsListenersBound && document.addEventListener) {
      fsListenersBound = true;
      function onFsChange() {
        if (fsActive && !isNativeFs()) {
          exitFs();
        }
      }
      document.addEventListener("fullscreenchange", onFsChange);
      document.addEventListener("webkitfullscreenchange", onFsChange);
      document.addEventListener("keydown", function (e) {
        if (e && e.key === "Escape" && fsActive && !isNativeFs()) {
          exitFs();
        }
      });
    }
  }

  function onDomReady() {
    initBanner();
    attachFullscreen();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", onDomReady);
    } else {
      onDomReady();
    }
  }

  window.DRFullscreen = {
    enter: enterFs,
    exit: exitFs,
    toggle: toggleFs,
    isActive: function () { return fsActive; },
    attach: attachFullscreen
  };

  window.DRChallenge = {
    getIncoming: function () { return incomingChallenge; },
    evaluateBeat: evaluateBeat,
    mount: mount,
    clear: clear,
    renderScoreCard: renderScoreCard,
    shareChallenge: shareChallenge,
    downloadCard: downloadCard,
    initBanner: initBanner,
    formatMetric: formatMetric,
    translateStatLabel: translateStatLabel
  };
})();
