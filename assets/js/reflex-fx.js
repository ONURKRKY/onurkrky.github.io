/* Darkrock Studio — Shared Reflex & Skill Warm Acoustic Audio + Luxury Visual FX Engine */
(function () {
  let ctx = null;
  let comp = null;
  let masterFilter = null;
  let echoInput = null;

  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      try {
        comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-12, ctx.currentTime);
        comp.ratio.setValueAtTime(4, ctx.currentTime);
        comp.connect(ctx.destination);
      } catch (_) {
        comp = ctx.destination;
      }
      try {
        if (ctx.createBiquadFilter) {
          masterFilter = ctx.createBiquadFilter();
          masterFilter.type = "lowpass";
          masterFilter.frequency.setValueAtTime(1750, ctx.currentTime);
          masterFilter.Q.setValueAtTime(0.7, ctx.currentTime);
          masterFilter.connect(comp || ctx.destination);
        } else {
          masterFilter = comp || ctx.destination;
        }
      } catch (_) {
        masterFilter = comp || ctx.destination;
      }
      try {
        if (ctx.createDelay && ctx.createBiquadFilter) {
          const delay = ctx.createDelay(0.5);
          delay.delayTime.setValueAtTime(0.068, ctx.currentTime);
          const echoLp = ctx.createBiquadFilter();
          echoLp.type = "lowpass";
          echoLp.frequency.setValueAtTime(1100, ctx.currentTime);
          const fb = ctx.createGain();
          fb.gain.setValueAtTime(0.16, ctx.currentTime);
          const wet = ctx.createGain();
          wet.gain.setValueAtTime(0.18, ctx.currentTime);
          delay.connect(echoLp);
          echoLp.connect(fb);
          fb.connect(delay);
          echoLp.connect(wet);
          wet.connect(comp || ctx.destination);
          echoInput = delay;
        }
      } catch (_) {
        echoInput = null;
      }
    }
    if (ctx.state === "suspended") {
      try { ctx.resume(); } catch (_) {}
    }
    return ctx;
  }

  function warmNote(freq0, freq1, dur, type, vol, delaySec, cutoffHz) {
    const c = ensureAudio();
    if (!c) return;
    const t0 = c.currentTime + (delaySec || 0);
    const safeType = (type === "sine" || type === "triangle") ? type : "sine";
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = safeType;
    osc.frequency.setValueAtTime(freq0, t0);
    if (freq1 && freq1 !== freq0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq1), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.22, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    let dest = masterFilter || comp || c.destination;
    if (cutoffHz && c.createBiquadFilter) {
      try {
        const lp = c.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(cutoffHz, t0);
        osc.connect(g);
        g.connect(lp);
        lp.connect(dest);
        if (echoInput) lp.connect(echoInput);
      } catch (_) {
        osc.connect(g);
        g.connect(dest);
        if (echoInput) { try { g.connect(echoInput); } catch (__) {} }
      }
    } else {
      osc.connect(g);
      g.connect(dest);
      if (echoInput) { try { g.connect(echoInput); } catch (_) {} }
    }
    osc.start(t0);
    osc.stop(t0 + dur + 0.025);
  }

  function injectStyles() {
    if (typeof document === "undefined" || !document.head || document.getElementById("drReflexFxStyle")) return;
    const st = document.createElement("style");
    st.id = "drReflexFxStyle";
    st.textContent =
      ".dr-fx-bloom{position:absolute;left:50%;top:50%;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(255,224,130,.52) 0%,rgba(246,196,69,.22) 45%,rgba(246,196,69,0) 75%);transform:translate(-50%,-50%) scale(.4);pointer-events:none;z-index:19;animation:drBloomOut .95s cubic-bezier(.16,.84,.3,1) forwards;}" +
      "@keyframes drBloomOut{0%{opacity:0;transform:translate(-50%,-50%) scale(.35);}25%{opacity:1;}100%{opacity:0;transform:translate(-50%,-50%) scale(3.4);}}" +
      ".dr-fx-sunring{position:absolute;left:50%;top:50%;width:92px;height:92px;border-radius:50%;border:2px solid rgba(255,224,130,.85);box-shadow:0 0 22px rgba(246,196,69,.55);transform:translate(-50%,-50%) scale(.5);pointer-events:none;z-index:19;animation:drSunRing .76s cubic-bezier(.14,.82,.28,1) forwards;}" +
      "@keyframes drSunRing{0%{opacity:.95;transform:translate(-50%,-50%) scale(.5);}100%{opacity:0;transform:translate(-50%,-50%) scale(3.8);}}" +
      ".dr-fx-stardust{position:absolute;width:var(--sz,7px);height:var(--sz,7px);border-radius:50%;pointer-events:none;z-index:20;box-shadow:0 0 10px currentColor,0 0 20px rgba(255,224,130,.45);animation:drStarRise var(--dur,1.45s) cubic-bezier(.16,.72,.3,1) forwards;}" +
      "@keyframes drStarRise{0%{opacity:0;transform:translate(0,0) scale(.35);}22%{opacity:.95;transform:translate(calc(var(--tx,0px) * .25),calc(var(--ty,-120px) * .22)) scale(1.15);}100%{opacity:0;transform:translate(var(--tx,0px),var(--ty,-160px)) scale(.2);}}" +
      ".dr-fx-shimmer-bar{position:absolute;top:-20%;left:-55%;width:45%;height:140%;background:linear-gradient(115deg,rgba(255,255,255,0) 0%,rgba(255,236,179,.46) 50%,rgba(255,255,255,0) 100%);pointer-events:none;z-index:22;transform:skewX(-18deg);animation:drShimmerSweep .78s cubic-bezier(.2,.75,.35,1) forwards;}" +
      "@keyframes drShimmerSweep{0%{left:-60%;opacity:.9;}100%{left:135%;opacity:0;}}" +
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
      ar: ["⛶ ملء الشاشة", "✕ خروج"],
      fr: ["⛶ Plein écran", "✕ Quitter"],
      ja: ["⛶ 全画面", "✕ 終了"],
      ru: ["⛶ На весь экран", "✕ Выход"]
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

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", attachFocusButton);
    } else {
      attachFocusButton();
    }
  }

  function runBloom(container, count) {
    if (!container || typeof document === "undefined" || !document.createElement) return;
    injectStyles();
    const bloomEl = document.createElement("div");
    bloomEl.className = "dr-fx-bloom";
    const ringEl = document.createElement("div");
    ringEl.className = "dr-fx-sunring";
    container.appendChild(bloomEl);
    container.appendChild(ringEl);
    if (typeof setTimeout === "function") {
      setTimeout(function () { if (bloomEl.remove) bloomEl.remove(); }, 980);
      setTimeout(function () { if (ringEl.remove) ringEl.remove(); }, 800);
    }

    const palette = ["#FFE082", "#FFF8E7", "#F6C445", "#6EE7B7"];
    const n = Math.min(count || 26, 36);
    const h = Math.max(container.clientHeight || 280, 220);
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "dr-fx-stardust";
      const col = palette[i % palette.length];
      const sz = (4 + (i % 4) * 1.4).toFixed(1) + "px";
      p.style.left = (12 + Math.random() * 76).toFixed(1) + "%";
      p.style.top = (36 + Math.random() * 48).toFixed(1) + "%";
      p.style.background = col;
      p.style.color = col;
      if (p.style.setProperty) {
        p.style.setProperty("--sz", sz);
        p.style.setProperty("--tx", Math.round((Math.random() - 0.5) * 90) + "px");
        p.style.setProperty("--ty", (-Math.round(h * (0.28 + Math.random() * 0.34))) + "px");
        p.style.setProperty("--dur", (1.15 + Math.random() * 0.6).toFixed(2) + "s");
      }
      p.style.animationDelay = (Math.random() * 0.24).toFixed(2) + "s";
      container.appendChild(p);
      if (typeof setTimeout === "function") {
        setTimeout(function () { if (p.remove) p.remove(); }, 1950);
      }
    }
  }

  window.DRReflexFX = {
    ensureAudio: ensureAudio,
    warmNote: warmNote,
    playClick: function (enabled, pitchOffset) {
      if (!enabled) return;
      const base = 520 + (pitchOffset || 0);
      warmNote(base, base * 1.02, 0.095, "sine", 0.22, 0, 1500);
      warmNote(base * 1.5, base * 1.5, 0.075, "triangle", 0.11, 0.012, 1400);
    },
    playReady: function (enabled) {
      if (!enabled) return;
      warmNote(392.0, 440.0, 0.11, "sine", 0.18, 0, 1300);
    },
    playGo: function (enabled) {
      if (!enabled) return;
      warmNote(783.99, 783.99, 0.16, "sine", 0.24, 0, 1750);
      warmNote(1174.66, 1174.66, 0.19, "triangle", 0.14, 0.018, 1650);
    },
    playMiss: function (enabled) {
      if (!enabled) return;
      warmNote(329.63, 311.13, 0.13, "sine", 0.18, 0, 1050);
      warmNote(246.94, 233.08, 0.21, "triangle", 0.16, 0.055, 950);
    },
    playSoftLoss: function (enabled) {
      if (!enabled) return;
      const notes = [329.63, 293.66, 261.63, 220.0];
      const durs = [0.24, 0.24, 0.28, 0.42];
      notes.forEach(function (f, i) {
        warmNote(f, f * 0.992, durs[i], "sine", 0.17, i * 0.095, 1150);
        warmNote(f * 2, f * 2, durs[i] * 0.72, "triangle", 0.045, i * 0.095 + 0.008, 1100);
      });
    },
    playVictory: function (enabled) {
      if (!enabled) return;
      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      notes.forEach(function (n, i) {
        warmNote(n, n, i === 4 ? 0.36 : 0.24, i >= 3 ? "sine" : "triangle", 0.19, i * 0.075, 1750);
      });
    },
    burst: function (container, xPx, yPx, count, color) {
      if (!container || typeof document === "undefined" || !document.createElement) return;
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
        if (el.style.setProperty) {
          el.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "px");
          el.style.setProperty("--dy", Math.round(Math.sin(ang) * dist) + "px");
        }
        container.appendChild(el);
        if (typeof setTimeout === "function") {
          setTimeout(function () { if (el.remove) el.remove(); }, 460);
        }
      }
    },
    shockwave: function (container) {
      if (!container || typeof document === "undefined" || !document.createElement) return;
      injectStyles();
      const el = document.createElement("div");
      el.className = "dr-fx-shock";
      container.appendChild(el);
      if (typeof setTimeout === "function") {
        setTimeout(function () { if (el.remove) el.remove(); }, 580);
      }
    },
    bloom: runBloom,
    confetti: runBloom,
    shimmer: function (el) {
      if (!el || typeof document === "undefined" || !document.createElement) return;
      injectStyles();
      if (el.style && (!el.style.position || el.style.position === "static")) {
        el.style.position = "relative";
      }
      if (el.style && !el.style.overflow) el.style.overflow = "hidden";
      const bar = document.createElement("span");
      bar.className = "dr-fx-shimmer-bar";
      el.appendChild(bar);
      if (typeof setTimeout === "function") {
        setTimeout(function () { if (bar.remove) bar.remove(); }, 850);
      }
    },
    countUp: function (el, target, suffix, durationMs) {
      if (!el) return;
      const dur = durationMs || 600;
      const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
      const sfx = suffix || "";
      function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + sfx;
        if (p < 1 && typeof requestAnimationFrame === "function") requestAnimationFrame(step);
      }
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(step);
      else el.textContent = Math.round(target) + sfx;
    }
  };
})();
