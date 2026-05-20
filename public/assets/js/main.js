/**
 * main.js — Shared infrastructure for Vidriería Alpamayo
 * Handles: navigation scroll behaviour, mobile menu, fade animations, FAQ
 */

/* ── Header scroll behaviour ──────────────────────────────── */
(function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if (y > 120) {
      header.classList.toggle('hidden', y > lastY);
    } else {
      header.classList.remove('hidden');
    }
    lastY = y;
  }, { passive: true });
})();

/* ── Mobile navigation ────────────────────────────────────── */
(function initMobileNav() {
  const toggle  = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
})();

/* ── Smooth scroll for anchor links ──────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});

/* ── Intersection observer — fade-up animations ───────────── */
(function initFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ── FAQ accordion ────────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── Testimonials carousel ────────────────────────────────── */
(function initTestimonials() {
  const sections = document.querySelectorAll('.testimonials-section');
  sections.forEach(section => {
    const dots  = section.querySelectorAll('.testi-dot');
    const prev  = section.querySelector('.testi-prev');
    const next  = section.querySelector('.testi-next');
    const items = section.querySelectorAll('.testi-item');
    if (!items.length) return;

    let current = 0;
    const show = idx => {
      items.forEach((el, i) => el.classList.toggle('active', i === idx));
      dots.forEach((d, i)  => d.classList.toggle('active', i === idx));
      current = idx;
    };

    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    if (prev) prev.addEventListener('click', () => show((current - 1 + items.length) % items.length));
    if (next) next.addEventListener('click', () => show((current + 1) % items.length));

    show(0);
  });
})();
