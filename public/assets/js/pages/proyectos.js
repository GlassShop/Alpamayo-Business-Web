/**
 * @fileoverview Projects page scripts — Vidriería Alpamayo.
 *
 * Handles page-specific interactions for the projects listing:
 * backdrop fade on scroll, category tabs, and the "Ver más" toggle.
 *
 * @module pages/proyectos
 */

(function initProjectsBackdrop() {
  const backdrop = document.querySelector('.projects-backdrop');
  const heroSlides = document.querySelector('.hero-slides');
  const hero = document.querySelector('.hero-gray');
  if (!backdrop || !hero) return;

  function update() {
    const heroHeight = hero.offsetHeight;
    const scrollY = window.scrollY;
    const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1);

    if (heroSlides) heroSlides.style.opacity = 1 - progress;
    backdrop.style.opacity = progress;
    backdrop.classList.toggle('is-visible', progress > 0);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

(function initProjectFilters() {
  const tabButtons = document.querySelectorAll('.proj-tab');
  const cards = document.querySelectorAll('[data-projects-list] .proj-card');
  if (!tabButtons.length || !cards.length) return;

  function filterCards(category) {
    cards.forEach(card => {
      const match = category === 'all' || card.dataset.category === category;
      card.style.display = match ? '' : 'none';
    });
  }

  tabButtons.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.filter;
      tabButtons.forEach(button => button.classList.remove('active'));
      tab.classList.add('active');
      filterCards(category);
    });
  });

  filterCards('all');
})();

(function initProjectsExpand() {
  const button = document.getElementById('btn-ver-mas');
  if (!button) return;

  let expanded = false;

  button.addEventListener('click', () => {
    expanded = !expanded;

    if (expanded) {
      document.querySelectorAll('.proj-card.hidden').forEach(card => {
        card.classList.remove('hidden');
        card.classList.add('reveal');
      });
      button.textContent = 'Ver menos';
      return;
    }

    document.querySelectorAll('.proj-card.reveal').forEach(card => {
      card.classList.remove('reveal');
      card.classList.add('hidden');
    });
    button.textContent = 'Ver más proyectos';
  });
})();