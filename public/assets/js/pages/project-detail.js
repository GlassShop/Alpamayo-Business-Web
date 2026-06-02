/**
 * @fileoverview Project detail page scripts — Vidriería Alpamayo.
 *
 * Handles page-specific backdrop fade for project detail heroes.
 *
 * @module pages/project-detail
 */

(function initProjectDetailBackdrop() {
  const backdrop = document.querySelector('.projects-backdrop');
  const hero = document.querySelector('.detail-hero');
  if (!backdrop || !hero) return;

  function update() {
    const heroHeight = hero.offsetHeight;
    const progress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
    backdrop.style.opacity = progress;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();