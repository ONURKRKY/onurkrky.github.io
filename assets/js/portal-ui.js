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

  function initPortalFilters() {
    var lobbies = document.querySelectorAll('.portal-lobby');
    if (!lobbies.length) return;

    lobbies.forEach(function (lobby) {
      var btns = lobby.querySelectorAll('.portal-filter-btn[data-filter]');
      var cards = Array.prototype.slice.call(lobby.querySelectorAll('.portal-card[data-cat]'));
      if (!btns.length || !cards.length) return;

      var MAX_INITIAL = 12;
      var moreWrap = lobby.querySelector('.portal-more-wrap');
      if (!moreWrap) {
        moreWrap = document.createElement('div');
        moreWrap.className = 'portal-more-wrap';
        lobby.appendChild(moreWrap);
      }

      lobby.querySelectorAll('.portal-count[data-count-for]').forEach(function (badge) {
        var key = badge.getAttribute('data-count-for');
        var total = 0;
        cards.forEach(function (c) {
          var cats = (c.getAttribute('data-cat') || '').split(',');
          if (key === 'all' || cats.indexOf(key) !== -1) total++;
        });
        badge.textContent = String(total);
      });

      function applyFilter(cat, showAll) {
        btns.forEach(function (btn) {
          var active = btn.getAttribute('data-filter') === cat;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        var matched = [];
        cards.forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(',');
          if (cat === 'all' || cats.indexOf(cat) !== -1) {
            matched.push(card);
          } else {
            card.classList.add('is-hidden');
          }
        });

        matched.forEach(function (card, idx) {
          if (!showAll && idx >= MAX_INITIAL) {
            card.classList.add('is-hidden');
          } else {
            card.classList.remove('is-hidden');
          }
        });

        if (!showAll && matched.length > MAX_INITIAL) {
          var rest = matched.length - MAX_INITIAL;
          moreWrap.innerHTML = '';
          var moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = 'portal-filter-btn';
          moreBtn.textContent = '+' + rest;
          moreBtn.addEventListener('click', function () {
            applyFilter(cat, true);
          });
          moreWrap.appendChild(moreBtn);
          moreWrap.style.display = 'block';
        } else {
          moreWrap.innerHTML = '';
          moreWrap.style.display = 'none';
        }
      }

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyFilter(btn.getAttribute('data-filter') || 'all', false);
        });
      });

      function syncFromHash() {
        var h = window.location.hash;
        if (h === '#quick-puzzles') applyFilter('puzzle', true);
        else applyFilter('all', false);
      }

      syncFromHash();
      window.addEventListener('hashchange', syncFromHash);

      document.querySelectorAll('a[href="#quick-puzzles"], a[href="/#quick-puzzles"], a[href$="/#quick-puzzles"], a[href="#games"], a[href="/#games"], a[href$="/#games"]').forEach(function (link) {
        link.addEventListener('click', function () {
          var href = link.getAttribute('href') || '';
          var samePath = href.charAt(0) === '#' || link.pathname === window.location.pathname;
          if (!samePath) return;
          if (href.indexOf('#quick-puzzles') !== -1) {
            applyFilter('puzzle', true);
          } else if (href.indexOf('#games') !== -1) {
            applyFilter('all', false);
          }
          lobby.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initHeaderMenu();
      initLiteYouTube();
      initPortalFilters();
    });
  } else {
    initHeaderMenu();
    initLiteYouTube();
    initPortalFilters();
  }
})();
