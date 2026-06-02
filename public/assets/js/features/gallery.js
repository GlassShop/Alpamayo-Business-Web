/**
 * @fileoverview Auto-initializes the gallery "Ver más / Ver menos" toggle.
 *
 * Automatically hides .gallery-thumb items beyond the first 8 (2 rows × 4 cols)
 * and injects a toggle button only when there are more than 8 thumbnails.
 * Just add images to .gallery-grid and this module handles the rest.
 *
 * @module features/gallery
 */
(function initGallery() {
  var grid = document.querySelector('.gallery-grid');
  if (!grid) return;

  var thumbs = Array.prototype.slice.call(grid.querySelectorAll('.gallery-thumb'));
  var LIMIT = 8;

  if (thumbs.length <= LIMIT) return;

  thumbs.slice(LIMIT).forEach(function (thumb) {
    thumb.classList.add('gallery-hidden');
  });

  var wrapper = document.createElement('div');
  wrapper.className = 'gallery-ver-mas';

  var btn = document.createElement('button');
  btn.className = 'btn-ver-mas';
  btn.textContent = 'Ver más';

  btn.addEventListener('click', function () {
    var expanded = grid.classList.toggle('expanded');
    btn.classList.toggle('expanded', expanded);
    btn.textContent = expanded ? 'Ver menos' : 'Ver más';
  });

  wrapper.appendChild(btn);
  grid.parentNode.insertBefore(wrapper, grid.nextSibling);
})();