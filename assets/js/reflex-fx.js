/* Darkrock Studio — Shared Reflex & Skill Audio Foley + Celebration FX Engine */
(function () {
  let ctx = null;
  let comp = null;

  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      try {
        comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-10, ctx.currentTime);
        comp.ratio.setValueAtTime(4, ctx.currentTime);
        comp.connect(ctx.destination);
      } catch (_) {
        comp = ctx.destination;
      }
    }
    if (ctx.state === "suspended") {
      try { ctx.resume(); } catch (_) {}
    }
    return ctx;
  }

  function tone(freq, dur, type, vol, delaySec) {
    const c = ensureAudio();
    if (!c) return;
    const t0 = c.currentTime + (delaySec || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.24, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(comp || c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function injectStyles() {
    if (document.getElementById("drReflexFxStyle")) return;
    const st = document.createElement("style");
    st.id = "drReflexFxStyle";
    st.textContent =
      ".dr-fx-confetti{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;pointer-events:none;z-index:20;animation:drConfettiFall var(--dur,1.4s) cubic-bezier(.15,.7,.35,1) forwards;}" +
      "@keyframes drConfettiFall{0%{opacity:1;transform:translate(0,0) rotate(0deg) scale(1);}80%{opacity:1;}100%{opacity:0;transform:translate(var(--tx,0px),var(--ty,340px)) rotate(var(--rot,540deg)) scale(.75);}}" +
      ".dr-fx-spark{position:absolute;width:7px;height:7px;border-radius:50%;pointer-events:none;z-index:18;box-shadow:0 0 8px currentColor;animation:drSparkPop .44s cubic-bezier(.15,.85,.3,1) forwards;}" +
      "@keyframes drSparkPop{0%{opacity:1;transform:translate(-50%,-50%) scale(1.1);}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.15);}}" +
      ".dr-fx-shock{position:absolute;left:50%;top:50%;width:90px;height:90px;border-radius:50%;border:3px solid rgba(167,243,208,.95);box-shadow:0 0 24px rgba(16,185,129,.8);transform:translate(-50%,-50%) scale(.7);pointer-events:none;z-index:3;animation:drShockOut .55s cubic-bezier(.1,.8,.25,1) forwards;}" +
      "@keyframes drShockOut{0%{opacity:.95;transform:translate(-50%,-50%) scale(.7);}100%{opacity:0;transform:translate(-50%,-50%) scale(4.2);}}" +
      ".dr-fx-stamp{animation:drStampIn .48s cubic-bezier(.2,1.45,.4,1) both;}" +
      "@keyframes drStampIn{0%{opacity:0;transform:scale(1.55) rotate(-4deg);}100%{opacity:1;transform:scale(1) rotate(0deg);}}" +
      ".dr-fx-pop{animation:drQuickPop .2s cubic-bezier(.2,1.35,.4,1);}" +
      "@keyframes drQuickPop{0%{transform:scale(.88);opacity:.65;}100%{transform:scale(1);opacity:1;}}" +
      ".dr-fx-kick{animation:drMicroKick .13s ease-out;}" +
      "@keyframes drMicroKick{0%{transform:scale(1);}45%{transform:scale(.993);}100%{transform:scale(1);}}" +
      "body.dr-focus-mode .site-header,body.dr-focus-mode .breadcrumbs,body.dr-focus-mode .article-header,body.dr-focus-mode .article-card,body.dr-focus-mode .site-footer{display:none!important;}" +
      "body.dr-focus-mode main{padding:6px 0!important;}" +
      "body.dr-focus-mode main>.container{padding:0 6px!important;max-width:960px!important;}" +
      "body.dr-focus-mode .rt-shell,body.dr-focus-mode .cv-shell,body.dr-focus-mode .st-shell,body.dr-focus-mode .at-shell,body.dr-focus-mode .sn-shell,body.dr-focus-mode .bk-shell,body.dr-focus-mode .sk-shell{margin:0 auto!important;min-height:calc(100dvh - 14px);display:flex;flex-direction:column;justify-content:center;}" +
      "body.dr-focus-mode .rt-pad{min-height:62dvh!important;}" +
      "body.dr-focus-mode .at-arena{height:64dvh!important;}" +
      "@media(max-width:600px){.breadcrumbs{margin-bottom:6px!important;font-size:.76rem!important;}.article-header{margin-bottom:10px!important;}.article-header h1{font-size:1.38rem!important;margin-bottom:4px!important;}.article-lead{font-size:.86rem!important;line-height:1.38!important;}main>.container{padding-left:8px!important;padding-right:8px!important;}}";
    document.head.appendChild(st);
  }

  function attachFocusButton() {
    injectStyles();
    const toolbar = document.querySelector(".rt-toolbar, .cv-toolbar, .st-toolbar, .at-toolbar, .sn-toolbar, .bk-toolbar, .sk-toolbar");
    if (!toolbar || document.getElementById("drFocusBtn")) return;
    const lang = (document.documentElement.lang || "tr").toLowerCase().slice(0, 2);
    const labels = {
      tr: ["⛶ Tam Ekran", "✕ Çık"],
      en: ["⛶ Fullscreen", "✕ Exit"],
      es: ["⛶ Pantalla Completa", "✕ Salir"],
      de: ["⛶ Vollbild", "✕ Beenden"],
      pt: ["⛶ Tela Cheia", "✕ Sair"],
      ar: ["⛶ ملء الشاشة", "✕ خروج"]
    };
    const pair = labels[lang] || labels.en;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "drFocusBtn";
    btn.className = "btn-outline";
    btn.textContent = pair[0];
    btn.addEventListener("click", function () {
      const on = document.body.classList.toggle("dr-focus-mode");
      btn.textContent = on ? pair[1] : pair[0];
      window.scrollTo(0, 0);
    });
    toolbar.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachFocusButton);
  } else {
    attachFocusButton();
  }

  window.DRReflexFX = {
    playClick: function (enabled, pitchOffset) {
      if (!enabled) return;
      const base = 540 + (pitchOffset || 0);
      tone(base, 0.085, "triangle", 0.28, 0);
      tone(base * 1.5, 0.065, "sine", 0.16, 0.012);
    },
    playReady: function (enabled) {
      if (!enabled) return;
      tone(330, 0.09, "triangle", 0.22, 0);
    },
    playGo: function (enabled) {
      if (!enabled) return;
      tone(784, 0.14, "sine", 0.30, 0);
      tone(1175, 0.16, "triangle", 0.22, 0.02);
    },
    playMiss: function (enabled) {
      if (!enabled) return;
      tone(165, 0.16, "sawtooth", 0.24, 0);
      tone(118, 0.18, "triangle", 0.26, 0.03);
    },
    playVictory: function (enabled) {
      if (!enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (n, i) {
        tone(n, 0.24, i === 3 ? "sine" : "triangle", 0.26, i * 0.085);
      });
    },
    burst: function (container, xPx, yPx, count, color) {
      if (!container) return;
      injectStyles();
      const n = count || 10;
      const col = color || "#FFE082";
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() * 0.35 - 0.17);
        const dist = 28 + Math.random() * 34;
        const el = document.createElement("div");
        el.className = "dr-fx-spark";
        el.style.left = xPx + "px";
        el.style.top = yPx + "px";
        el.style.background = i % 2 === 0 ? col : "#34D399";
        el.style.color = i % 2 === 0 ? col : "#34D399";
        el.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "px");
        el.style.setProperty("--dy", Math.round(Math.sin(ang) * dist) + "px");
        container.appendChild(el);
        setTimeout(function () { el.remove(); }, 460);
      }
    },
    shockwave: function (container) {
      if (!container) return;
      injectStyles();
      const el = document.createElement("div");
      el.className = "dr-fx-shock";
      container.appendChild(el);
      setTimeout(function () { el.remove(); }, 580);
    },
    confetti: function (container, count) {
      if (!container) return;
      injectStyles();
      const palette = ["#FFE082", "#D4AF37", "#10B981", "#34D399", "#FFF8E7", "#F59E0B"];
      const n = count || 34;
      const h = Math.max(container.clientHeight || 300, 260);
      for (let i = 0; i < n; i++) {
        const p = document.createElement("div");
        p.className = "dr-fx-confetti";
        p.style.left = (8 + Math.random() * 84).toFixed(1) + "%";
        p.style.background = palette[i % palette.length];
        p.style.setProperty("--tx", Math.round((Math.random() - 0.5) * 140) + "px");
        p.style.setProperty("--ty", Math.round(h * (0.78 + Math.random() * 0.35)) + "px");
        p.style.setProperty("--rot", Math.round((Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 420)) + "deg");
        p.style.setProperty("--dur", (1.05 + Math.random() * 0.65).toFixed(2) + "s");
        p.style.animationDelay = (Math.random() * 0.28).toFixed(2) + "s";
        container.appendChild(p);
        setTimeout(function () { p.remove(); }, 2050);
      }
    },
    countUp: function (el, target, suffix, durationMs) {
      if (!el) return;
      const dur = durationMs || 600;
      const t0 = performance.now();
      const sfx = suffix || "";
      function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + sfx;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  };
})();
