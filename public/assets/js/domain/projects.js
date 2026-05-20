/**
 * Domain: Projects
 * Handles portfolio data and filter interactions
 */
const ProjectsDomain = (() => {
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

  function getAll() { return PROJECTS; }
  function getByCategory(cat) {
    return cat === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === cat);
  }

  return { getAll, getByCategory };
})();

// Filter buttons
(function initProjectFilter() {
  const btns = document.querySelectorAll('[data-filter]');
  const list = document.querySelector('[data-projects-list]');
  if (!btns.length || !list) return;

  function render(cat) {
    const items = ProjectsDomain.getByCategory(cat);
    list.innerHTML = items.map(p => `
      <div class="project-row fade-up">
        <div class="proj-img img-ph"></div>
        <div class="proj-footer">
          <div class="proj-info">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
          </div>
          <a href="${p.href}" class="proj-link">Ver detalles</a>
        </div>
      </div>
    `).join('');
    // Re-trigger fade-up after render
    requestAnimationFrame(() => {
      list.querySelectorAll('.fade-up').forEach(el => {
        el.classList.add('visible');
      });
    });
  }

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  render('all');
})();
