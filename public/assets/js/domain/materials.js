/**
 * Domain: Materials
 * Handles material catalog data and filtering logic
 */
const MaterialsDomain = (() => {
  const CATALOG = [
    { id: 'vidrio-crudo',      name: 'Vidrio crudo',             spec: '3mm · 4mm · 6mm', category: 'vidrio' },
    { id: 'vidrio-templado',   name: 'Vidrio templado',          spec: '6mm · 8mm · 10mm', category: 'vidrio' },
    { id: 'vidrio-laminado',   name: 'Vidrio laminado',          spec: '4+4 · 6+6 · 8+8', category: 'vidrio' },
    { id: 'aluminio-natural',  name: 'Aluminio natural',         spec: 'Perfiles estándar', category: 'aluminio' },
    { id: 'aluminio-anodizado',name: 'Aluminio anodizado',       spec: 'Negro · Bronce · Plata', category: 'aluminio' },
    { id: 'poli-transparente', name: 'Policarbonato transparente',spec: '4mm · 6mm · 8mm', category: 'policarbonato' },
    { id: 'poli-grafito',      name: 'Policarbonato grafito',    spec: '4mm · 6mm · 8mm', category: 'policarbonato' },
    { id: 'vidrio-tintado',    name: 'Vidrio tintado',           spec: 'Gris · Bronce · Azul', category: 'vidrio' },
    { id: 'vidrio-esmerilado', name: 'Vidrio esmerilado',        spec: '4mm · 6mm', category: 'vidrio' },
  ];

  function getAll() { return CATALOG; }
  function getByCategory(cat) {
    return cat === 'all' ? CATALOG : CATALOG.filter(m => m.category === cat);
  }

  return { getAll, getByCategory };
})();

// Auto-render if a mat-grid container exists on this page
(function renderMaterials() {
  const grid = document.querySelector('[data-mat-grid]');
  if (!grid) return;
  const items = MaterialsDomain.getAll();
  grid.innerHTML = items.map(m => `
    <div class="mat-card fade-up">
      <div class="mat-img img-ph"></div>
      <div class="mat-body">
        <div class="mat-info">
          <h4>${m.name}</h4>
          <p>${m.spec}</p>
        </div>
        <a href="contacto.html" class="btn btn-sm btn-secondary">Cotizar</a>
      </div>
    </div>
  `).join('');
})();
