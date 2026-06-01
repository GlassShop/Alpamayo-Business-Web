/* lightbox.js — Lightbox reutilizable con miniaturas, flechas y swipe.
 * Uso: añade class="lightbox-trigger" a cualquier <img> de la página.
 * No requiere configuración adicional.
 */
(function () {
  /* ── Inyectar HTML del modal ── */
  var modal = document.createElement('div');
  modal.id = 'lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Ver imagen');
  modal.style.cssText =
    'display:none;position:fixed;inset:0;z-index:9999;' +
    'background:rgba(0,0,0,0.92);align-items:center;justify-content:center;padding:1rem;';

  modal.innerHTML =
    '<button id="lb-close" aria-label="Cerrar" style="position:fixed;top:1.25rem;right:1.5rem;background:none;border:none;color:#fff;font-size:2rem;cursor:pointer;line-height:1;opacity:.75;transition:opacity .2s;">&times;</button>' +
    '<button id="lb-prev" aria-label="Anterior" style="position:fixed;left:1rem;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.25);border-radius:50%;width:3rem;height:3rem;color:#fff;font-size:1.4rem;cursor:pointer;transition:background .2s;display:flex;align-items:center;justify-content:center;">&#8592;</button>' +
    '<button id="lb-next" aria-label="Siguiente" style="position:fixed;right:1rem;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.25);border-radius:50%;width:3rem;height:3rem;color:#fff;font-size:1.4rem;cursor:pointer;transition:background .2s;display:flex;align-items:center;justify-content:center;">&#8594;</button>' +
    '<img id="lb-img" src="" alt="" style="max-width:100%;max-height:78vh;border-radius:8px;box-shadow:0 8px 48px rgba(0,0,0,.7);user-select:none;transition:opacity .18s ease;">' +
    '<div id="lb-thumbs" style="position:fixed;bottom:1.25rem;left:50%;transform:translateX(-50%);display:flex;gap:.5rem;align-items:center;"></div>';

  document.body.appendChild(modal);

  /* ── Referencias ── */
  var lb      = modal;
  var lbImg   = document.getElementById('lb-img');
  var lbClose = document.getElementById('lb-close');
  var lbPrev  = document.getElementById('lb-prev');
  var lbNext  = document.getElementById('lb-next');
  var lbThumbs = document.getElementById('lb-thumbs');

  var images  = [];
  var current = 0;

  /* ── Construir lista de imágenes (filtrada por grupo si aplica) ── */
  function buildList(group) {
    var selector = group
      ? '.lightbox-trigger[data-lightbox-group="' + group + '"]'
      : '.lightbox-trigger:not([data-lightbox-group])';
    images = Array.from(document.querySelectorAll(selector)).map(function (img) {
      return { src: img.src, alt: img.alt || '' };
    });
  }

  /* ── Miniaturas ── */
  function buildThumbs() {
    lbThumbs.innerHTML = '';
    images.forEach(function (imgData, i) {
      var th = document.createElement('img');
      th.src = imgData.src;
      th.alt = imgData.alt;
      th.style.cssText =
        'width:52px;height:52px;object-fit:cover;border-radius:5px;cursor:pointer;' +
        'transition:opacity .18s,border .18s;border:2px solid rgba(255,255,255,0.25);opacity:0.5;';
      th.addEventListener('click', function (e) { e.stopPropagation(); show(i); });
      lbThumbs.appendChild(th);
    });
  }

  function updateThumbs() {
    Array.from(lbThumbs.children).forEach(function (th, i) {
      th.style.border   = i === current ? '2px solid #fff' : '2px solid rgba(255,255,255,0.25)';
      th.style.opacity  = i === current ? '1' : '0.5';
    });
  }

  /* ── Mostrar imagen ── */
  function show(index) {
    if (!images.length) return;
    current = (index + images.length) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(function () {
      lbImg.src = images[current].src;
      lbImg.alt = images[current].alt;
      lbImg.style.opacity = '1';
    }, 90);
    lbPrev.style.display = images.length > 1 ? 'flex' : 'none';
    lbNext.style.display = images.length > 1 ? 'flex' : 'none';
    updateThumbs();
  }

  /* ── Abrir / cerrar ── */
  function open(index, group) {
    buildList(group);
    buildThumbs();
    show(index);
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb.style.display = 'none';
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  /* ── Disparadores ── */
  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('lightbox-trigger')) {
      var group = e.target.dataset.lightboxGroup || null;
      var selector = group
        ? '.lightbox-trigger[data-lightbox-group="' + group + '"]'
        : '.lightbox-trigger:not([data-lightbox-group])';
      var triggers = Array.from(document.querySelectorAll(selector));
      open(triggers.indexOf(e.target), group);
    }
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
  lbNext.addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

  /* ── Teclado ── */
  document.addEventListener('keydown', function (e) {
    if (lb.style.display !== 'flex') return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   show(current - 1);
    if (e.key === 'ArrowRight')  show(current + 1);
  });

  /* ── Swipe móvil ── */
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { dx < 0 ? show(current + 1) : show(current - 1); }
    touchX = null;
  });

  /* ── Hover botones ── */
  [lbClose, lbPrev, lbNext].forEach(function (btn) {
    btn.addEventListener('mouseenter', function () { this.style.opacity = '1'; this.style.background = 'rgba(255,255,255,0.22)'; });
    btn.addEventListener('mouseleave', function () { this.style.opacity = '.75'; this.style.background = 'rgba(255,255,255,0.10)'; });
  });
})();
