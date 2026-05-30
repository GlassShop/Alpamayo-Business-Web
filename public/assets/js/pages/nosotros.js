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
 * Mission image crossfade — plano → resultado conforme el usuario hace scroll.
 * Ambas imágenes están apiladas (CSS grid-area 1/1). Al superar el 50% de
 * progreso dentro de la sección, se intercambia la clase `active`.
 */
(function initMissionCrossfade() {
  const section = document.querySelector('.mission-section');
  const blocks  = Array.from(document.querySelectorAll('.mission-img-block'));
  if (!section || blocks.length < 2) return;

  // Estado inicial
  blocks[0].classList.add('active');

  function onScroll() {
    const rect     = section.getBoundingClientRect();
    const sectionH = section.offsetHeight;
    const scrolled = -rect.top;                                    // px scrolleados dentro de la sección
    const progress = scrolled / (sectionH - window.innerHeight);   // 0 → 1

    if (progress < 0.5) {
      blocks[0].classList.add('active');
      blocks[1].classList.remove('active');
    } else {
      blocks[0].classList.remove('active');
      blocks[1].classList.add('active');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // estado inicial en caso de reload mid-page
})();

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

/**
 * Stats counter — cuenta desde 0 hasta el valor objetivo con ease-out cúbico.
 * Se dispara una sola vez cuando la sección entra al viewport (30%).
 */
(function initStatsCounter() {
  const section = document.querySelector('.stats-section');
  const inner   = document.querySelector('.stats-inner');
  if (!section || !inner) return;

  function countUp(el) {
    const target   = +el.dataset.target;
    const duration = 1500;
    const start    = performance.now();
    (function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cúbico
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    })(start);
  }

  let fired = false;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || fired) return;
      fired = true;
      inner.classList.add('visible');
      document.querySelectorAll('.stat-count').forEach(countUp);
    });
  }, { threshold: 0.25 });
  obs.observe(section);
})();
