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

/* ─────────────────────────────────────────────────────────────
   DATA TYPES
───────────────────────────────────────────────────────────── */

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

/* ─────────────────────────────────────────────────────────────
   ProjectsDomain — Data module
   Provides read-only access to the project catalogue with
   query methods.
───────────────────────────────────────────────────────────── */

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
    },
    {
      id: 'mamparas-residenciales',
      title: 'Mamparas residenciales',
      desc: 'Divisiones de vidrio laminado para espacios modernos',
      category: 'residencial',
      href: 'proyecto-detalle.html',
    },
    {
      id: 'techo-policarbonato',
      title: 'Residencia techo policarbonato',
      desc: 'Cobertura liviana con estructura de aluminio',
      category: 'residencial',
      href: 'proyecto-detalle.html',
    },
    {
      id: 'edificio-empresarial',
      title: 'Edificio empresarial muro cortina',
      desc: 'Sistema de celosía de vidrio y aluminio extruido',
      category: 'corporativo',
      href: 'proyecto-detalle.html',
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

/* ─────────────────────────────────────────────────────────────
   initProjectFilter — Portfolio filter system
   Controls the filter buttons and re-renders the project list
   based on the selected category.
───────────────────────────────────────────────────────────── */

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
  /** @type {NodeListOf<HTMLElement>} */
  const filterBtns = document.querySelectorAll('[data-filter]');
  /** @type {HTMLElement|null} */
  const projectsList = document.querySelector('[data-projects-list]');
  if (!filterBtns.length || !projectsList) return;

  /**
   * Generates and renders project cards for the given category.
   *
   * @param {ProjectCategory|'all'} category - Category of projects to display.
   * @returns {void}
   */
  function renderProjects(category) {
    const projects = ProjectsDomain.getByCategory(category);

    projectsList.innerHTML = projects.map(project => `
      <div class="project-row fade-up">
        <div class="proj-img img-ph"></div>
        <div class="proj-footer">
          <div class="proj-info">
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
          </div>
          <a href="${project.href}" class="proj-link">Ver detalles</a>
        </div>
      </div>
    `).join('');

    // Trigger fade-up animation on the next render cycle
    requestAnimationFrame(() => {
      projectsList.querySelectorAll('.fade-up').forEach(card => {
        card.classList.add('visible');
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  // Initial render showing all projects
  renderProjects('all');
})();
