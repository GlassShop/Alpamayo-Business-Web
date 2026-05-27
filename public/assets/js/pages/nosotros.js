/**
 * @fileoverview About page scripts — Vidriera Alpamayo.
 *
 * Registers page-specific UI behaviours for the Nosotros page:
 * team card scroll-reveal, hero background slideshow, and
 * feature section sticky-scroll with dot indicator sync.
 *
 * @module pages/nosotros
 * @version 1.0.0
 * @author FulLHous
 */

/**
 * Initialises the team card scroll-reveal animation.
 *
 * Uses {@link IntersectionObserver} to add the `show` class to each
 * `.team-reveal` element when it enters the viewport. Cards are revealed
 * with a staggered delay based on their index parity to create a
 * cascading entrance effect.
 *
 * @returns {void}
 */
(function initTeamReveal() {
  var cards = Array.from(document.querySelectorAll('.team-reveal'));
  if (!cards.length) return;
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      // Delay ensures the browser paints opacity:0 before the transition starts
      setTimeout(function () { entry.target.classList.add('show'); }, (cards.indexOf(entry.target) % 2) * 130);
    });
  }, { threshold: 0.12 });
  cards.forEach(function (c) { obs.observe(c); });
})();

/**
 * Initialises the hero background image slideshow.
 *
 * Cycles through `.hero-slide` elements by toggling the `active` class
 * every 5000 ms. Requires at least two slide elements to run.
 *
 * @returns {void}
 */
(function initHeroSlideshow() {
  var slides = Array.from(document.querySelectorAll('.hero-slide'));
  if (!slides.length) return;
  var current = 0;
  setInterval(function () {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
})();

/**
 * Initialises the feature section sticky-scroll with dot indicator sync.
 *
 * Observes each `.feat-card` element. When a card reaches 50% visibility,
 * it receives the `active` class and the corresponding `.fp-item` dot
 * is highlighted. All previously active states are cleared first.
 *
 * @returns {void}
 */
(function initFeatureStickyScroll() {
  const cards = document.querySelectorAll('.feat-card');
  const dots  = document.querySelectorAll('.fp-item');
  if (!cards.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = +e.target.dataset.index;
      cards.forEach(c => c.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      e.target.classList.add('active');
      if (dots[i]) dots[i].classList.add('active');
    });
  }, { threshold: 0.5 });
  cards.forEach(c => obs.observe(c));
})();
