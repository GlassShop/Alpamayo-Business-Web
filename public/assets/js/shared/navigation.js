/**
 * @fileoverview Active navigation link module — Vidriería Alpamayo.
 *
 * Determines the currently active page by comparing the browser URL
 * against the `href` attributes of links in the header and mobile menu,
 * then applies the `active` CSS class to the matching link.
 *
 * @module shared/navigation
 * @version 1.0.0
 * @author FulLHous
 */

/**
 * Initialises active-link highlighting in the navigation bar.
 *
 * Matching algorithm:
 * 1. Extracts the filename from the current pathname (e.g. `nosotros.html`).
 * 2. Defaults to `index.html` when no trailing segment is found (root).
 * 3. For each `<a>` inside `.nav-links` and `.mobile-nav`:
 *    - Exact match between `href` and the current filename.
 *    - On the root page, also accepts `href` equal to `""`, `"/"`, or `"#"`.
 *    - On any other page, accepts if `href` contains the current filename.
 *
 * @returns {void}
 */
function onSiteShellReady(callback) {
  if (document.documentElement.dataset.siteShellReady === 'true' || !document.querySelector('[data-site-shell]')) {
    callback();
    return;
  }

  document.addEventListener('site:shell-ready', callback, { once: true });
}

onSiteShellReady(function initActiveNav() {
  /**
   * Filename of the current page extracted from `window.location.pathname`.
   * Falls back to `'index.html'` when the path has no trailing segment.
   *
   * @type {string}
   */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  /** @type {NodeListOf<HTMLAnchorElement>} */
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

  navLinks.forEach(link => {
    /** @type {string} */
    const href = link.getAttribute('href') || '';
    const normalizedHref = href.split('#')[0].split('/').pop() || 'index.html';

    const isExactMatch = normalizedHref === currentPage;
    const isRootMatch = currentPage === 'index.html' && (href === '/' || href === '#' || href === '');
    const isPartialPageMatch = currentPage !== 'index.html' && href.includes(currentPage);

    if (isExactMatch || isRootMatch || isPartialPageMatch) {
      link.classList.add('active');
    }
  });
});