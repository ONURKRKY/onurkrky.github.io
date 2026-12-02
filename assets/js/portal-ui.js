(function () {
  function initHeaderMenu() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var btn = header.querySelector('.mobile-menu-btn');
    var nav = header.querySelector('.site-nav');
    var langWrap = header.querySelector('details.lang-selector-wrap');
    if (!btn || !nav) return;

    function setOpen(open) {
      header.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var next = !header.classList.contains('menu-open');
      if (next && langWrap && langWrap.hasAttribute('open')) {
        langWrap.removeAttribute('open');
      }
      setOpen(next);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    if (langWrap) {
      langWrap.addEventListener('toggle', function () {
        if (langWrap.open) setOpen(false);
      });
    }

    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) {
        setOpen(false);
        if (langWrap) langWrap.removeAttribute('open');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setOpen(false);
        if (langWrap) langWrap.removeAttribute('open');
      }
    });
  }

  function initLiteYouTube() {
    document.querySelectorAll('.yt-lite-btn[data-yt-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var wrap = btn.closest('.yt-lite-player');
        var vid = btn.getAttribute('data-yt-id');
        var title = btn.getAttribute('data-yt-title') || 'Darkrock Games Gameplay Video';
        if (!wrap || !vid) return;
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0';
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.loading = 'eager';
        wrap.innerHTML = '';
        wrap.appendChild(iframe);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initHeaderMenu();
      initLiteYouTube();
    });
  } else {
    initHeaderMenu();
    initLiteYouTube();
  }
})();
