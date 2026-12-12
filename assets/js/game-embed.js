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

  function goLive(box) {
    var src = box.getAttribute('data-src');
    if (!src) return;
    track(box);
    window.location.href = withLang(src);
  }

  function selectTab(box, tab) {
    box.setAttribute('data-game', tab.getAttribute('data-game'));
    box.setAttribute('data-src', tab.getAttribute('data-src'));
    box.setAttribute('data-title', tab.getAttribute('data-title') || '');
    box.querySelectorAll('.ge-tab').forEach(function (t) {
      t.classList.toggle('active', t === tab);
    });
    var img = box.querySelector('.ge-play img');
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
})();
