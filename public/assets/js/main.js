/**
 * @fileoverview Shared infrastructure for Vidriería Alpamayo.
 *
 * Registers and manages global UI behaviours:
 * header hide-on-scroll, mobile menu, smooth anchor scrolling,
 * fade-up entrance animations, and FAQ accordion.
 *
 * @module main
 * @version 1.0.0
 * @author FulLHous
 */

/* ─────────────────────────────────────────────────────────────
   HEADER — Scroll behaviour
   Adds the `.scrolled` class when the user scrolls past 10 px
   and hides the header (`.hidden`) on downward scroll,
   revealing it again on upward scroll.
───────────────────────────────────────────────────────────── */

/**
 * Initialises the dynamic scroll behaviour of the site header.
 *
 * - Adds the `scrolled` class to the header when `window.scrollY > 10`.
 * - Adds the `hidden` class when the user scrolls down past 120 px;
 *   removes it when scrolling back up.
 *
 * @returns {void}
 */
(function initHeaderScroll() {
  /** @type {HTMLElement|null} */
  const header = document.querySelector('.site-header');
  if (!header) return;

  /** @type {number} Last recorded vertical scroll position. */
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    header.classList.toggle('scrolled', currentScrollY > 10);

    if (currentScrollY > 120) {
      header.classList.toggle('hidden', currentScrollY > lastScrollY);
    } else {
      header.classList.remove('hidden');
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
})();

/* ─────────────────────────────────────────────────────────────
   HERO SLIDESHOW — Cycles background images every 2 seconds
───────────────────────────────────────────────────────────── */
(function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
})();

/* ─────────────────────────────────────────────────────────────
   MOBILE MENU
   Controls the open/close state of the mobile navigation panel.
───────────────────────────────────────────────────────────── */

/**
 * Initialises the mobile navigation menu.
 *
 * - Toggles the `open` / `active` classes when the hamburger button is pressed.
 * - Locks `<body>` scroll while the menu is open.
 * - Automatically closes the menu when any internal link is clicked.
 *
 * @returns {void}
 */
(function initMobileNav() {
  /** @type {HTMLButtonElement|null} */
  const toggleBtn = document.querySelector('.nav-toggle');
  /** @type {HTMLElement|null} */
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    toggleBtn.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
})();

/* ─────────────────────────────────────────────────────────────
   SMOOTH SCROLL — Internal anchor links
   Intercepts clicks on `<a href="#…">` and animates scrolling
   while accounting for the fixed header height.
───────────────────────────────────────────────────────────── */

/**
 * Height in pixels of the fixed header, subtracted from the
 * target position when calculating the smooth scroll destination.
 *
 * @constant {number}
 */
const HEADER_OFFSET = 72;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    /** @type {HTMLElement|null} */
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
      behavior: 'smooth',
    });
  });
});

/* ─────────────────────────────────────────────────────────────
   FADE-UP — Entrance animations via Intersection Observer
   Adds the `visible` class to `.fade-up` elements as they
   enter the viewport, triggering the CSS transition.
───────────────────────────────────────────────────────────── */

/**
 * Initialises fade-up entrance animations using
 * {@link IntersectionObserver}.
 *
 * Each element with the `fade-up` class receives the `visible` class
 * once at least 12 % of its area is visible in the viewport,
 * with a −60 px bottom margin to trigger the animation slightly
 * before full visibility. The observer disconnects after first activation.
 *
 * @returns {void}
 */
(function initFadeUp() {
  /** @type {NodeListOf<HTMLElement>} */
  const fadeElements = document.querySelectorAll('.fade-up');
  if (!fadeElements.length) return;

  /**
   * @type {IntersectionObserver}
   */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  fadeElements.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────────────────────
   FAQ — Accordion
   Allows exclusive open/close of FAQ items:
   only one item can be open at a time.
───────────────────────────────────────────────────────────── */

/**
 * Initialises the accordion behaviour for the FAQ section.
 *
 * When a question button (`.faq-question`) is clicked:
 * 1. All currently open items are closed.
 * 2. If the clicked item was closed, it opens; if it was already
 *    open, it remains closed (toggle effect).
 *
 * @returns {void}
 */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(questionBtn => {
    questionBtn.addEventListener('click', () => {
      /** @type {HTMLElement|null} */
      const item = questionBtn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');

      // Close all open items
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });

      if (!wasOpen) item.classList.add('open');
    });
  });
})();

/* ─────────────────────────────────────────────────────────────
   Materials Coverflow Carousel
   Centro: tamaño completo. Costados: reducidos y rotados en Y.
───────────────────────────────────────────────────────────── */
(function initMaterialsCoverflow() {
  const track = document.querySelector('.mcv-track');
  if (!track) return;

  const items    = Array.from(track.querySelectorAll('.mcv-item'));
  const dotsWrap = document.querySelector('.mcv-dots');
  const total    = items.length;
  let current    = 0;

  // Crear dots
  const dots = items.map((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'mcv-dot';
    btn.setAttribute('aria-label', `Material ${i + 1}`);
    btn.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(btn);
    return btn;
  });

  function update() {
    items.forEach((item, i) => {
      item.removeAttribute('data-pos');
      item.style.zIndex = '';
      const offset = ((i - current + total) % total);
      const pos    = offset > total / 2 ? offset - total : offset;
      if (pos >= -1 && pos <= 1) {
        item.setAttribute('data-pos', String(pos));
      }
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
  }

  function goTo(index) {
    current = ((index % total) + total) % total;
    update();
  }

  document.querySelector('.mcv-btn--prev')
    ?.addEventListener('click', () => goTo(current - 1));
  document.querySelector('.mcv-btn--next')
    ?.addEventListener('click', () => goTo(current + 1));

  // Clic en tarjeta lateral → avanzar a ella
  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      const pos = item.getAttribute('data-pos');
      if (pos === '-1' || pos === '1') goTo(i);
    });
  });

  // Swipe táctil
  let startX = 0;
  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  update();
})();

/* ─────────────────────────────────────────────────────────────
   Scroll To Top
──────────────────────────────────────────────────────────── */
(function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.removeAttribute('hidden');
      requestAnimationFrame(() => btn.classList.add('is-visible'));
    } else {
      btn.classList.remove('is-visible');
      btn.addEventListener('transitionend', () => btn.setAttribute('hidden', ''), { once: true });
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


