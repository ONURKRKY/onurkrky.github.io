(function () {
  var LANGS = { tr: 1, en: 1, de: 1, ru: 1, ar: 1 };

  function pageLang() {
    var l = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
    return LANGS[l] ? l : 'tr';
  }

  function withLang(src) {
    var l = pageLang();
    if (l === 'tr' || /[?&]lang=/.test(src)) return src;
    return src + (src.indexOf('?') > -1 ? '&' : '?') + 'lang=' + l;
  }

  function track(box) {
    try {
      if (window.gtag) {
        window.gtag('event', 'game_embed_play', {
          game: box.getAttribute('data-game') || '',
          page: location.pathname
        });
      }
    } catch (e) { /* analytics must never break the page */ }
  }

  function stageOf(box) {
    return box.querySelector('.ge-stage');
  }

  function goLive(box) {
    var stage = stageOf(box);
    var iframe = document.createElement('iframe');
    iframe.src = withLang(box.getAttribute('data-src'));
    iframe.title = box.getAttribute('data-title') || 'Game';
    iframe.setAttribute('allow', 'fullscreen; autoplay; clipboard-write');
    iframe.setAttribute('allowfullscreen', '');
    stage.replaceChildren(iframe);
    box.classList.add('is-live');
    track(box);
  }

  function resetFacade(box) {
    if (!box._facade) return;
    stageOf(box).replaceChildren(box._facade);
    box.classList.remove('is-live');
  }

  function selectTab(box, tab) {
    box.setAttribute('data-game', tab.getAttribute('data-game'));
    box.setAttribute('data-src', tab.getAttribute('data-src'));
    box.setAttribute('data-title', tab.getAttribute('data-title') || '');
    box.querySelectorAll('.ge-tab').forEach(function (t) {
      t.classList.toggle('active', t === tab);
    });
    resetFacade(box);
    var img = box._facade && box._facade.querySelector('img');
    if (img && tab.getAttribute('data-poster')) {
      img.src = tab.getAttribute('data-poster');
    }
    var open = box.querySelector('.ge-open');
    if (open) open.setAttribute('href', tab.getAttribute('data-src'));
  }

  document.addEventListener('click', function (e) {
    var play = e.target.closest('.ge-play');
    if (play) {
      var b = play.closest('.game-embed');
      if (b) goLive(b);
      return;
    }
    var tab = e.target.closest('.ge-tab');
    if (tab) {
      var box = tab.closest('.game-embed');
      if (box) selectTab(box, tab);
    }
  });

  document.querySelectorAll('.game-embed').forEach(function (box) {
    var stage = stageOf(box);
    if (stage) box._facade = stage.firstElementChild;
  });
})();
