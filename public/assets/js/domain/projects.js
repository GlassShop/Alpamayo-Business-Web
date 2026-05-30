/**
 * @fileoverview Project portfolio module — Vidriería Alpamayo.
 *
 * Exposes the project catalogue through {@link ProjectsDomain} and
 * controls the interactive filter system on the projects page
 * via {@link initProjectFilter}.
 *
 * @module domain/projects
 * @version 1.0.0
 * @author FulLHous
 */

/**
 * Category of a project.
 *
 * @typedef {'corporativo'|'residencial'|'industrial'} ProjectCategory
 */

/**
 * Object describing a single portfolio project.
 *
 * @typedef {Object} Project
 * @property {string}          id       - Unique identifier in kebab-case slug format.
 * @property {string}          title    - Display title of the project.
 * @property {string}          desc     - Short description of the work performed.
 * @property {ProjectCategory} category - Category the project belongs to.
 * @property {string}          href     - Relative path to the project detail page.
 */

/**
 * Project portfolio data module.
 *
 * IIFE pattern that encapsulates the catalogue and returns a
 * public read-only API with query methods.
 *
 * @namespace ProjectsDomain
 */
const ProjectsDomain = (() => {
  /**
   * Full catalogue of Vidriería Alpamayo projects.
   *
   * @constant {Project[]}
   */
  const PROJECTS = [
    {
      id: 'muro-cortina-comercial',
      title: 'Muro cortina comercial',
      desc: 'Fachada de vidrio templado con perfiles de aluminio',
      category: 'corporativo',
      href: 'proyecto-detalle.html',
      image: '../images/project/portfolio/muro-cortina-comercial.jpg',
    },
    {
      id: 'mamparas-residenciales',
      title: 'Mamparas residenciales',
      desc: 'Divisiones de vidrio laminado para espacios modernos',
      category: 'residencial',
      href: 'proyecto-detalle.html',
      image: '../images/project/portfolio/mamparas-residenciales.jpg',
    },
    {
      id: 'techo-policarbonato',
      title: 'Residencia techo policarbonato',
      desc: 'Cobertura liviana con estructura de aluminio',
      category: 'residencial',
      href: 'proyecto-detalle.html',
      image: '../images/project/portfolio/techo-policarbonato.jpg',
    },
    {
      id: 'edificio-empresarial',
      title: 'Edificio empresarial muro cortina',
      desc: 'Sistema de celosía de vidrio y aluminio extruido',
      category: 'corporativo',
      href: 'proyecto-detalle.html',
      image: '../images/project/portfolio/edificio-empresarial.jpg',
    },
  ];

  /**
   * Returns all projects in the catalogue.
   *
   * @returns {Project[]} Reference to the full projects array.
   */
  function getAll() {
    return PROJECTS;
  }

  /**
   * Returns projects filtered by category.
   *
   * When `category` is `'all'`, the entire catalogue is returned.
   *
   * @param {ProjectCategory|'all'} category - Category to filter by.
   * @returns {Project[]} Subset of projects matching the given category.
   */
  function getByCategory(category) {
    return category === 'all'
      ? PROJECTS
      : PROJECTS.filter(project => project.category === category);
  }

  return { getAll, getByCategory };
})();

/**
 * Initialises the project filter system on the projects page.
 *
 * Looks for `[data-filter]` buttons and a `[data-projects-list]` container.
 * When a button is clicked:
 * 1. Updates the `active` state of the filter buttons.
 * 2. Re-generates the list HTML with projects from the chosen category.
 * 3. Cards receive the `visible` class on the next animation frame to
 *    trigger the CSS fade-up entrance transitions.
 *
 * If either required element is not found, the function returns without action.
 *
 * @returns {void}
 */
(function initProjectFilter() {
  const tabBtns = document.querySelectorAll('.proj-tab');
  const cards   = document.querySelectorAll('[data-projects-list] .proj-card');
  if (!tabBtns.length || !cards.length) return;

  function filterCards(category) {
    cards.forEach(card => {
      const match = category === 'all' || card.dataset.category === category;
      card.style.display = match ? '' : 'none';
    });
  }

  tabBtns.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.filter;
      tabBtns.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterCards(category);
    });
  });

  // Show all on load
  filterCards('all');
})();
