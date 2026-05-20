/**
 * Domain: Navigation
 * Marks the current page link as active in the header
 */
(function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (
      href === path ||
      (path === 'index.html' && (href === '/' || href === '#' || href === '')) ||
      (path !== 'index.html' && href.includes(path))
    ) {
      a.classList.add('active');
    }
  });
})();
