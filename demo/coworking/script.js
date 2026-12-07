(function () {
  // Loader
  var loader = document.getElementById('loader');
  var minTime = 1100;
  var start = Date.now();

  function hideLoader() {
    if (!loader) return;
    var elapsed = Date.now() - start;
    var wait = Math.max(0, minTime - elapsed);
    setTimeout(function () {
      var sand = loader.querySelector('.loader-logo-sand');
      if (sand) {
        var current = window.getComputedStyle(sand).opacity;
        sand.style.opacity = current;
        sand.style.animation = 'none';
      }
      loader.classList.add('is-leaving');
      document.body.classList.add('is-loaded');
      setTimeout(function () {
        loader.classList.add('is-gone');
      }, 800);
    }, wait);
  }

  if (loader) {
    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
    // fallback
    setTimeout(hideLoader, 2600);
  } else {
    document.body.classList.add('is-loaded');
  }

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Apri menu');
    document.body.classList.remove('menu-open');
  }

  function openMenu() {
    nav.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Chiudi menu');
    document.body.classList.add('menu-open');
  }

  toggle.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) closeMenu();
    else openMenu();
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 800) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Header state on scroll
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 48) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Current section underline
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var bySection = {};

    spyLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      if (!document.getElementById(id)) return;
      if (!bySection[id]) bySection[id] = [];
      bySection[id].push(link);
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        spyLinks.forEach(function (link) { link.classList.remove('is-current'); });
        (bySection[entry.target.id] || []).forEach(function (link) {
          link.classList.add('is-current');
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px', threshold: 0 });

    Object.keys(bySection).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }
})();
