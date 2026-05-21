/**
 * @fileoverview Materials catalogue module — Vidriería Alpamayo.
 *
 * Manages the catalogue of available materials (glass, aluminium, and
 * polycarbonate) through {@link MaterialsDomain} and automatically renders
 * catalogue cards when the page contains a `[data-mat-grid]` container.
 *
 * @module domain/materials
 * @version 1.0.0
 * @author FulLHous
 */

/* ─────────────────────────────────────────────────────────────
   DATA TYPES
───────────────────────────────────────────────────────────── */

/**
 * Category of a catalogue material.
 *
 * @typedef {'vidrio'|'aluminio'|'policarbonato'} MaterialCategory
 */

/**
 * Object describing a single material available in the catalogue.
 *
 * @typedef {Object} Material
 * @property {string}           id       - Unique identifier in kebab-case slug format.
 * @property {string}           name     - Commercial name of the material.
 * @property {string}           spec     - Technical specifications (thickness, finishes, etc.).
 * @property {MaterialCategory} category - Product family the material belongs to.
 */

/* ─────────────────────────────────────────────────────────────
   MaterialsDomain — Data module
   Encapsulates the catalogue and exposes query methods.
───────────────────────────────────────────────────────────── */

/**
 * Materials catalogue data module.
 *
 * IIFE pattern that encapsulates the catalogue and returns a
 * public read-only API with query methods.
 *
 * @namespace MaterialsDomain
 */
const MaterialsDomain = (() => {
  /**
   * Full catalogue of Vidriería Alpamayo materials.
   *
   * @constant {Material[]}
   */
  const CATALOG = [
    { id: 'vidrio-crudo',       name: 'Vidrio crudo',              spec: '3mm · 4mm · 6mm',         category: 'vidrio' },
    { id: 'vidrio-templado',    name: 'Vidrio templado',           spec: '6mm · 8mm · 10mm',         category: 'vidrio' },
    { id: 'vidrio-laminado',    name: 'Vidrio laminado',           spec: '4+4 · 6+6 · 8+8',          category: 'vidrio' },
    { id: 'aluminio-natural',   name: 'Aluminio natural',          spec: 'Perfiles estándar',         category: 'aluminio' },
    { id: 'aluminio-anodizado', name: 'Aluminio anodizado',        spec: 'Negro · Bronce · Plata',   category: 'aluminio' },
    { id: 'poli-transparente',  name: 'Policarbonato transparente', spec: '4mm · 6mm · 8mm',         category: 'policarbonato' },
    { id: 'poli-grafito',       name: 'Policarbonato grafito',     spec: '4mm · 6mm · 8mm',          category: 'policarbonato' },
    { id: 'vidrio-tintado',     name: 'Vidrio tintado',            spec: 'Gris · Bronce · Azul',     category: 'vidrio' },
    { id: 'vidrio-esmerilado',  name: 'Vidrio esmerilado',         spec: '4mm · 6mm',                category: 'vidrio' },
  ];

  /**
   * Returns all materials in the catalogue.
   *
   * @returns {Material[]} Reference to the full materials array.
   */
  function getAll() {
    return CATALOG;
  }

  /**
   * Returns materials filtered by category.
   *
   * When `category` is `'all'`, the entire catalogue is returned.
   *
   * @param {MaterialCategory|'all'} category - Category to filter by.
   * @returns {Material[]} Subset of materials matching the given category.
   */
  function getByCategory(category) {
    return category === 'all'
      ? CATALOG
      : CATALOG.filter(material => material.category === category);
  }

  return { getAll, getByCategory };
})();

/* ─────────────────────────────────────────────────────────────
   renderMaterials — Automatic catalogue rendering
   Runs if the page contains a [data-mat-grid] container.
───────────────────────────────────────────────────────────── */

/**
 * Automatically renders all material catalogue cards.
 *
 * Looks for a `[data-mat-grid]` element in the DOM. If found, injects
 * the HTML for each material card using the internally defined template.
 * If the element does not exist, the function returns without action.
 *
 * Each card includes:
 * - An image placeholder (`.img-ph`).
 * - The material name and technical specifications.
 * - A quote button linking to `contacto.html`.
 *
 * @returns {void}
 */
(function renderMaterials() {
  /** @type {HTMLElement|null} */
  const grid = document.querySelector('[data-mat-grid]');
  if (!grid) return;

  /** @type {Material[]} */
  const materials = MaterialsDomain.getAll();

  grid.innerHTML = materials.map(material => `
    <div class="mat-card fade-up">
      <div class="mat-img img-ph"></div>
      <div class="mat-body">
        <div class="mat-info">
          <h4>${material.name}</h4>
          <p>${material.spec}</p>
        </div>
        <a href="contacto.html" class="btn btn-sm btn-secondary">Cotizar</a>
      </div>
    </div>
  `).join('');
})();
