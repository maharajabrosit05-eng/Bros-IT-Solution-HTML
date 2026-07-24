/* =========================================================
   Bros IT Solutions — shared site JS
   Vanilla-JS re-implementation of the interactivity that used
   to live in the Angular components (navbar, whatsapp popup,
   scroll-to-top, hero slider, industry/testimonial carousels,
   stat counters). No framework required.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  console.log('js Loaded')
  /* ---------- THEME (kept for parity, site ships light-only) ---------- */
  var savedTheme = localStorage.getItem('billease-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  /* ---------- ICON LIBRARIES ---------- */
  if (typeof lucide !== 'undefined') lucide.createIcons();
  if (typeof AOS !== 'undefined') AOS.init({ duration: 700, once: true, offset: 60 });

  /* ---------- NAVBAR SCROLL SHADOW ---------- */
  var navbar = document.getElementById('mainNavbar');
  var scrollTopBtn = document.getElementById('scrollTopBtn');

  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 80);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('show', window.scrollY > 300);
    updateActiveFragment();
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- ACTIVE SECTION HIGHLIGHT (home page only) ---------- */
  function updateActiveFragment() {
    var isHome = /(^|\/)(index\.html)?$/.test(window.location.pathname);
    if (!isHome) return;
    var sections = ['about', 'features', 'industries', 'customers'];
    var current = '';
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var rect = el.getBoundingClientRect();
      if (rect.top <= 200 && rect.bottom >= 200) current = id;
    });
    document.querySelectorAll('.nav-frag-link').forEach(function (link) {
      link.classList.toggle('active-link', current && link.dataset.frag === current);
    });
  }

  /* ---------- DESKTOP DROPDOWNS (Products / Services / Download) ----------
     NOTE: We force the show/hide state with *inline styles* (not just a
     CSS class) on purpose. The compiled components.css bundle has multiple
     .dropdown-menu rules layered from different Angular component files +
     Bootstrap's own .dropdown-menu / .dropdown-menu.show rules, and on
     some viewport widths the cascade order ends up leaving `display` on
     `none` even after the `.show` class is added. Setting the inline
     style guarantees the dropdown becomes visible regardless of any CSS
     specificity conflict elsewhere in the stylesheet. ---------- */
  function closeAllDropdowns() {
    document.querySelectorAll('[data-menu]').forEach(function (m) {
      m.classList.remove('show');
      m.style.display = 'none';
      m.style.opacity = '0';
      m.style.visibility = 'hidden';
      m.style.pointerEvents = 'none';
    });
    document.querySelectorAll('[data-dropdown]').forEach(function (t) {
      t.classList.remove('active-link');
    });
  }

  var dropdownToggles = document.querySelectorAll('[data-dropdown]');
  dropdownToggles.forEach(function (toggle) {

    console.log('Dropdown Found', toggle.dataset.dropdown);

    toggle.addEventListener('click', function (e) {

      console.log('Clicked', toggle.dataset.dropdown);

      e.preventDefault();
      e.stopPropagation();
      var key = toggle.dataset.dropdown;
      var menu = document.querySelector('[data-menu="' + key + '"]');
      console.log(menu);
      var isOpen = menu.classList.contains('show') || menu.style.display === 'block';

      // close all others first
      closeAllDropdowns();

      if (!isOpen) {
        menu.classList.add('show');
        menu.style.display = 'block';
        menu.style.opacity = '1';
        menu.style.visibility = 'visible';
        menu.style.pointerEvents = 'auto';
        toggle.classList.add('active-link');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown-products-container') &&
        !e.target.closest('.dropdown-services-container') &&
        !e.target.closest('.dropdown-download-container')) {
      closeAllDropdowns();
    }
  });

  /* ---------- MOBILE MENU ---------- */
  var mobileBtn = document.getElementById('mobileMenuBtn');
  var mobileNav = document.getElementById('mobileNav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('show');
      mobileBtn.querySelector('i').className = open ? 'ri-close-line' : 'ri-menu-3-line';
    });
  }

  /* ---------- MOBILE ACCORDION (Products / Services / Download) ---------- */
  document.querySelectorAll('[data-mobile-dropdown]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.dataset.mobileDropdown;
      var body = document.querySelector('[data-mobile-menu="' + key + '"]');
      var arrow = btn.querySelector('.accordion-arrow');
      var expanded = body.classList.toggle('expanded');
      if (arrow) arrow.classList.toggle('rotated', expanded);
    });
  });

  /* ---------- SMOOTH-SCROLL FOR ON-PAGE FRAGMENT LINKS (home page) ---------- */
  document.querySelectorAll('.nav-frag-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var isHome = /(^|\/)(index\.html)?$/.test(window.location.pathname);
      var targetId = link.dataset.frag;
      if (isHome) {
        var el = document.getElementById(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', '#' + targetId);
        }
      }
      if (mobileNav && mobileNav.classList.contains('show')) {
        mobileNav.classList.remove('show');
        if (mobileBtn) mobileBtn.querySelector('i').className = 'ri-menu-3-line';
      }
    });
  });

  /* ---------- BROCHURE DOWNLOAD ---------- */
  document.querySelectorAll('[data-download="brochure"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var a = document.createElement('a');
      a.href = 'assets/pdf/BROS IT SOLUTIONS NEW.pdf';
      a.download = 'Bros-IT-Solutions-Brochure.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  });

  /* ---------- HERO SLIDER (home page) ---------- */
  var heroSlider = document.querySelector('.hero-wrapper');
  if (heroSlider) {
    var heroImg = heroSlider.querySelector('.banner');
    var isMobile = window.innerWidth <= 768;
    var heroImages = isMobile
      ? ['assets/img/one-mobile.png', 'assets/img/two-mobile.png', 'assets/img/third-mobile.png','assets/img/five-mobile.png']
      : ['assets/img/one.png', 'assets/img/two.png', 'assets/img/third.png','assets/img/five.png',];
    var heroIndex = 0;

    function showHero(i) {
      heroIndex = (i + heroImages.length) % heroImages.length;
      heroImg.src = heroImages[heroIndex];
    }
    var prevBtn = heroSlider.querySelector('.nav-btn.prev');
    var nextBtn = heroSlider.querySelector('.nav-btn.next');
    if (prevBtn) prevBtn.addEventListener('click', function () { showHero(heroIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showHero(heroIndex + 1); });
    setInterval(function () { showHero(heroIndex + 1); }, 4000);

    window.addEventListener('resize', function () {
      var nowMobile = window.innerWidth <= 768;
      if (nowMobile !== isMobile) {
        isMobile = nowMobile;
        heroImages = isMobile
          ? ['assets/img/one-mobile.png', 'assets/img/two-mobile.png', 'assets/img/third-mobile.png']
          : ['assets/img/one.png', 'assets/img/two.png', 'assets/img/third.png'];
        showHero(0);
      }
    });
  }

  /* ---------- INDUSTRIES CAROUSEL (Swiper) ---------- */
  var industriesSwiperEl = document.querySelector('.industries-swiper');
  if (industriesSwiperEl && typeof Swiper !== 'undefined') {
    var industriesSwiper = new Swiper(industriesSwiperEl, {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      speed: 900,
      grabCursor: true,
      autoplay: { delay: 2200, disableOnInteraction: false },
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 24 },
        1200: { slidesPerView: 4, spaceBetween: 30 }
      },
      navigation: {
        nextEl: '.industries-nav-wrapper .next-btn',
        prevEl: '.industries-nav-wrapper .prev-btn'
      }
    });
  }

  /* ---------- CUSTOMERS / TESTIMONIALS CAROUSEL (Swiper) ---------- */
  var customerSwiperEl = document.querySelector('.customerSwiper');
  if (customerSwiperEl && typeof Swiper !== 'undefined') {
    new Swiper(customerSwiperEl, {
      loop: true,
      speed: 700,
      grabCursor: true,
      autoplay: { delay: 2500, disableOnInteraction: false },
      pagination: { el: '.customerSwiper .swiper-pagination', clickable: true },
      navigation: {
        nextEl: '.customerSwiper .swiper-button-next',
        prevEl: '.customerSwiper .swiper-button-prev'
      },
      breakpoints: {
        0: { slidesPerView: 1, spaceBetween: 15 },
        576: { slidesPerView: 1.2, spaceBetween: 18 },
        768: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 2, spaceBetween: 25 },
        1200: { slidesPerView: 3, spaceBetween: 30 }
      }
    });
  }

  /* ---------- STATS COUNTER ANIMATION (home page) ---------- */
  var statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    var animated = false;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !animated) {
          animated = true;
          animateStats();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(statsSection);
  }

  function animateStats() {
    document.querySelectorAll('.stat-num').forEach(function (el) {
      var target = parseFloat(el.dataset.target);
      var suffix = el.dataset.suffix || '';
      if (!el.dataset.target || isNaN(target) || target === 0) return;
      var isDecimal = target % 1 !== 0;
      var cur = 0;
      var step = target / 60;
      var timer = setInterval(function () {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = (isDecimal ? cur.toFixed(1) : Math.floor(cur).toString()) + suffix;
      }, 22);
    });
  }

document.querySelectorAll('[data-download="brochure"]').forEach(function (btn) {

    let downloading = false;

    btn.addEventListener('click', function (e) {

        e.preventDefault();

        if (downloading) return;

        downloading = true;

        fetch('assets/pdf/BROS%20IT%20SOLUTIONS%20NEW.pdf')
            .then(res => res.blob())
            .then(blob => {

                const url = URL.createObjectURL(blob);

                const a = document.createElement('a');

                a.href = url;
                a.download = 'Bros-IT-Solutions-Brochure.pdf';

                document.body.appendChild(a);
                a.click();
                a.remove();

                URL.revokeObjectURL(url);

            })
            .finally(() => {

                setTimeout(() => {

                    downloading = false;

                }, 1000);

            });

    });

});

});