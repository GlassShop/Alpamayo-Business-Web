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

