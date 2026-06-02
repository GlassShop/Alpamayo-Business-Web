/**
 * @fileoverview Shared site behaviours for Vidriería Alpamayo.
 *
 * Registers and manages global UI behaviours:
 * header hide-on-scroll, mobile menu, smooth anchor scrolling,
 * fade-up entrance animations, and FAQ accordion.
 *
 * @module shared/site
 * @version 1.0.0
 * @author FulLHous
 */

/**
 * Initialises the dynamic scroll behaviour of the site header.
 *
 * - Adds the `scrolled` class to the header when `window.scrollY > 10`.
 * - Adds the `hidden` class when the user scrolls down past 120 px;
 *   removes it when scrolling back up.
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

onSiteShellReady(function initHeaderScroll() {
  /** @type {HTMLElement|null} */
  const header = document.querySelector('.site-header');
  if (!header) return;

  /** @type {number} Last recorded vertical scroll position. */
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    header.classList.toggle('scrolled', currentScrollY > 10);

    if (currentScrollY > 120) {
      header.classList.toggle('hidden', currentScrollY > lastScrollY);
    } else {
      header.classList.remove('hidden');
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
});

/**
 * Initialises the mobile navigation menu.
 *
 * - Toggles the `open` / `active` classes when the hamburger button is pressed.
 * - Locks `<body>` scroll while the menu is open.
 * - Automatically closes the menu when any internal link is clicked.
 *
 * @returns {void}
 */
onSiteShellReady(function initMobileNav() {
  /** @type {HTMLButtonElement|null} */
  const toggleBtn = document.querySelector('.nav-toggle');
  /** @type {HTMLElement|null} */
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    toggleBtn.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
});

/**
 * Height in pixels of the fixed header, subtracted from the
 * target position when calculating the smooth scroll destination.
 *
 * @constant {number}
 */
const HEADER_OFFSET = 72;

onSiteShellReady(function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      /** @type {HTMLElement|null} */
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
        behavior: 'smooth',
      });
    });
  });
});

/**
 * Initialises fade-up entrance animations using
 * {@link IntersectionObserver}.
 *
 * Each element with the `fade-up` class receives the `visible` class
 * once at least 12 % of its area is visible in the viewport,
 * with a −60 px bottom margin to trigger the animation slightly
 * before full visibility. The observer disconnects after first activation.
 *
 * @returns {void}
 */
onSiteShellReady(function initFadeUp() {
  /** @type {NodeListOf<HTMLElement>} */
  const fadeElements = document.querySelectorAll('.fade-up');
  if (!fadeElements.length) return;

  /**
   * @type {IntersectionObserver}
   */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  fadeElements.forEach(el => observer.observe(el));
});

/**
 * Initialises the accordion behaviour for the FAQ section.
 *
 * When a question button (`.faq-question`) is clicked:
 * 1. All currently open items are closed.
 * 2. If the clicked item was closed, it opens; if it was already
 *    open, it remains closed (toggle effect).
 *
 * @returns {void}
 */
onSiteShellReady(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(questionBtn => {
    questionBtn.addEventListener('click', () => {
      /** @type {HTMLElement|null} */
      const item = questionBtn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');

      // Close all open items
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });

      if (!wasOpen) item.classList.add('open');
    });
  });
});

/**
 * Initialises the materials flat-slider carousel.
 *
 * Shows 4 cards at once (3 on tablet, 2 on mobile, 1 on small mobile).
 * Supports prev/next buttons, dot navigation, and touch swipe.
 *
 * @returns {void}
 */
onSiteShellReady(function initMaterialsCoverflow() {
  const track    = document.querySelector('.mcv-track');
  if (!track) return;

  const stage    = track.closest('.mcv-stage');
  const dotsWrap = document.querySelector('.mcv-dots');
  const items    = Array.from(track.querySelectorAll('.mcv-item'));
  const total    = items.length;
  let current    = 0;

  function visibleCount() {
    const w = window.innerWidth;
    if (w <= 480) return 1;
    if (w <= 768) return 2;
    if (w <= 1024) return 3;
    return 4;
  }

  function update() {
    const visible  = visibleCount();
    const maxIndex = Math.max(0, total - visible);
    current        = Math.min(current, maxIndex);

    // Compute pixel offset using the first item's rendered width + gap (20px)
    const itemW = items[0] ? items[0].offsetWidth : 0;
    const gap   = parseFloat(getComputedStyle(track).gap) || 20;
    track.style.transform = `translateX(-${current * (itemW + gap)}px)`;

    if (dotsWrap) {
      Array.from(dotsWrap.querySelectorAll('.mcv-dot'))
        .forEach((d, i) => d.classList.toggle('is-active', i === current));
    }
  }

  function goTo(index) {
    const visible  = visibleCount();
    const maxIndex = Math.max(0, total - visible);
    current = Math.max(0, Math.min(index, maxIndex));
    update();
  }

  // Dots
  if (dotsWrap) {
    items.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'mcv-dot';
      btn.setAttribute('aria-label', `Material ${i + 1}`);
      btn.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(btn);
    });
  }

  document.querySelector('.mcv-btn--prev')
    ?.addEventListener('click', () => goTo(current - 1));
  document.querySelector('.mcv-btn--next')
    ?.addEventListener('click', () => goTo(current + 1));

  // Touch swipe
  let startX = 0;
  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Recalculate on resize
  window.addEventListener('resize', () => update(), { passive: true });

  update();
});

/**
 * Initialises the scroll-to-top button.
 *
 * Shows the button by removing the `hidden` attribute and adding `is-visible`
 * once the user scrolls past 400 px. Hides it again on scroll up.
 * Clicking the button smoothly scrolls the page back to the top.
 *
 * @returns {void}
 */
onSiteShellReady(function initFaqMore() {
  const btn      = document.querySelector('.faq-more-btn');
  if (!btn) return;
  const hidden   = Array.from(document.querySelectorAll('.faq-item--hidden'));

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      hidden.forEach(el => el.classList.remove('is-visible'));
      btn.setAttribute('aria-expanded', 'false');
      btn.childNodes[0].textContent = 'Ver más preguntas';
    } else {
      hidden.forEach(el => el.classList.add('is-visible'));
      btn.setAttribute('aria-expanded', 'true');
      btn.childNodes[0].textContent = 'Ver menos';
    }
  });
});

onSiteShellReady(function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.removeAttribute('hidden');
      requestAnimationFrame(() => btn.classList.add('is-visible'));
    } else {
      btn.classList.remove('is-visible');
      btn.addEventListener('transitionend', () => btn.setAttribute('hidden', ''), { once: true });
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/**
 * Initialises the interactive grid spotlight effect.
 *
 * On `.grid-section` elements, tracks the mouse position and updates
 * CSS custom properties `--spotlight-x` / `--spotlight-y` so that a
 * radial-gradient overlay follows the cursor, creating a subtle lighting
 * effect on the grid background.
 *
 * @returns {void}
 */
onSiteShellReady(function initGridSpotlight() {
  const sections = document.querySelectorAll('.grid-section');
  if (!sections.length) return;

  sections.forEach(section => {
    section.addEventListener('mousemove', e => {
      const rect = section.getBoundingClientRect();
      section.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
      section.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
      section.style.setProperty('--spotlight-opacity', '1');
    }, { passive: true });

    section.addEventListener('mouseleave', () => {
      section.style.setProperty('--spotlight-opacity', '0');
    }, { passive: true });
  });
});

/**
 * Dispara la animación de apertura de vidrio en la primera sección blanca.
 *
 * Dos paneles translúcidos cubren la sección al cargar; cuando el usuario
 * baja del hero y la sección entra en el viewport, los paneles se separan
 * con un destello central, revelando el contenido como si el vidrio se abriera.
 *
 * @returns {void}
 */
onSiteShellReady(function initGlassReveal() {
  const reveal = document.querySelector('.glass-reveal');
  if (!reveal) return;
  const section = reveal.closest('section');
  if (!section) return;

  const trigger = () => {
    setTimeout(() => {
      reveal.classList.add('is-revealed');
      // Oculta el wrapper completamente tras la animación
      reveal.addEventListener('transitionend', () => {
        reveal.classList.add('is-done');
      }, { once: true });
    }, 80);
  };

  // Si ya está visible al cargar (ej. refresh mid-scroll), actívalo de inmediato
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9) {
    trigger();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      trigger();
      observer.unobserve(section);
    }
  }, { threshold: 0.12 });

  observer.observe(section);
});

/**
 * Anima las tarjetas "fragmento de vidrio roto" en "Lo que buscas hoy".
 * Los dos shard-wrap parten de una posición casi unida (como una pieza entera)
 * y se separan rotando al entrar en el viewport, como vidrio que se rompe.
 *
 * @returns {void}
 */
onSiteShellReady(function initShatterCards() {
  const scene = document.querySelector('.shatter-scene');
  if (!scene) return;

  const trigger = () => {
    setTimeout(() => {
      scene.classList.add('is-revealed');
    }, 100);
  };

  // Si ya está visible al cargar (refresh mid-scroll), actívalo de inmediato
  if (scene.getBoundingClientRect().top < window.innerHeight * 0.88) {
    trigger();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      trigger();
      observer.unobserve(scene);
    }
  }, { threshold: 0.18 });

  observer.observe(scene);
});

/* ─── Cards why-choose — card completa clickeable ─── */
onSiteShellReady(function initWcCardClick() {
  document.querySelectorAll('.wc-card').forEach(function (card) {
    const link = card.querySelector('.wc-link');
    if (!link) return;
    card.addEventListener('click', function (e) {
      // Si el click fue directo sobre el link, el browser lo maneja solo
      if (e.target.closest('.wc-link')) return;
      window.location.href = link.getAttribute('href');
    });
  });
});

/* ─── Glass Crack — grietas en canvas al hacer click ─── */
onSiteShellReady(function initGlassCrack() {
  /* Aplica el efecto a TODAS las secciones que tengan un .glass-crack-canvas */
  document.querySelectorAll('.glass-crack-canvas').forEach(function (canvas) {
    const section = canvas.closest('section') || canvas.parentElement;
    if (!section) return;

    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width  = section.offsetWidth;
      canvas.height = section.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    /* Línea con micro-jitter para simular fractura irregular */
    function jitterLine(x1, y1, x2, y2, segs) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      const dx = x2 - x1, dy = y2 - y1;
      for (let i = 1; i < segs; i++) {
        const t = i / segs;
        ctx.lineTo(
          x1 + dx * t + (Math.random() - 0.5) * 3.5,
          y1 + dy * t + (Math.random() - 0.5) * 3.5
        );
      }
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    /* Brazo de grieta recursivo con bifurcaciones */
    function crack(x, y, angle, len, depth) {
      if (len < 6 || depth > 5) return;

      const a   = angle + (Math.random() - 0.5) * 0.42;
      const ex  = x + Math.cos(a) * len;
      const ey  = y + Math.sin(a) * len;
      const alp = Math.max(0.07, 0.75 - depth * 0.13);

      ctx.strokeStyle = `rgba(188, 220, 255, ${alp})`;
      ctx.lineWidth   = Math.max(0.25, 1.5 - depth * 0.24);
      ctx.shadowColor = `rgba(130, 185, 255, ${alp * 0.55})`;
      ctx.shadowBlur  = depth < 2 ? 3 : 1;

      jitterLine(x, y, ex, ey, Math.max(2, Math.ceil(len / 18)));

      if (depth < 4 && Math.random() < 0.58) {
        const sign = Math.random() < 0.5 ? 1 : -1;
        crack(ex, ey,
          a + sign * (0.45 + Math.random() * 0.65),
          len * (0.35 + Math.random() * 0.30),
          depth + 1
        );
      }
      crack(ex, ey, a, len * (0.72 + Math.random() * 0.14), depth + 1);
    }

    /* Punto de impacto: brazos radiales + glow */
    function impact(x, y) {
      const arms      = 5 + Math.floor(Math.random() * 4);
      const baseAngle = Math.random() * Math.PI * 2;

      ctx.save();
      for (let i = 0; i < arms; i++) {
        const angle = baseAngle + (i / arms) * Math.PI * 2;
        crack(x, y, angle, 60 + Math.random() * 90, 0);
      }
      ctx.shadowBlur = 0;

      const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
      g.addColorStop(0,    'rgba(230, 245, 255, 0.95)');
      g.addColorStop(0.35, 'rgba(155, 205, 255, 0.60)');
      g.addColorStop(1,    'rgba(100, 170, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    section.addEventListener('click', function (e) {
      if (e.target.closest('.syn-card')) return;
      const rect = section.getBoundingClientRect();
      impact(e.clientX - rect.left, e.clientY - rect.top);
    });
  });
});

/* ─── Glass Crack global — vidrio roto en todo el body al hacer click ─── */
(function initBodyGlassCrack() {
  const canvas = document.getElementById('body-crack-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let resetTimer = null;

  function resize() {
    canvas.width  = document.documentElement.scrollWidth;
    canvas.height = document.documentElement.scrollHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function jitterLine(x1, y1, x2, y2, segs) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const dx = x2 - x1, dy = y2 - y1;
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      ctx.lineTo(
        x1 + dx * t + (Math.random() - 0.5) * 3.5,
        y1 + dy * t + (Math.random() - 0.5) * 3.5
      );
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function crack(x, y, angle, len, depth) {
    if (len < 6 || depth > 5) return;
    const a   = angle + (Math.random() - 0.5) * 0.42;
    const ex  = x + Math.cos(a) * len;
    const ey  = y + Math.sin(a) * len;
    const alp = Math.max(0.07, 0.75 - depth * 0.13);

    ctx.strokeStyle = `rgba(188, 220, 255, ${alp})`;
    ctx.lineWidth   = Math.max(0.25, 1.5 - depth * 0.24);
    ctx.shadowColor = `rgba(130, 185, 255, ${alp * 0.55})`;
    ctx.shadowBlur  = depth < 2 ? 3 : 1;

    jitterLine(x, y, ex, ey, Math.max(2, Math.ceil(len / 18)));

    if (depth < 4 && Math.random() < 0.58) {
      const sign = Math.random() < 0.5 ? 1 : -1;
      crack(ex, ey,
        a + sign * (0.45 + Math.random() * 0.65),
        len * (0.35 + Math.random() * 0.30),
        depth + 1
      );
    }
    crack(ex, ey, a, len * (0.72 + Math.random() * 0.14), depth + 1);
  }

  function impact(x, y) {
    const arms      = 6 + Math.floor(Math.random() * 5);
    const baseAngle = Math.random() * Math.PI * 2;

    ctx.save();
    for (let i = 0; i < arms; i++) {
      const angle = baseAngle + (i / arms) * Math.PI * 2;
      crack(x, y, angle, 70 + Math.random() * 100, 0);
    }
    ctx.shadowBlur = 0;

    const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
    g.addColorStop(0,    'rgba(230, 245, 255, 0.95)');
    g.addColorStop(0.35, 'rgba(155, 205, 255, 0.60)');
    g.addColorStop(1,    'rgba(100, 170, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function scheduleReset() {
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(function () {
      // Fade out suave
      canvas.classList.remove('is-cracked');
      canvas.addEventListener('transitionend', function handler() {
        canvas.removeEventListener('transitionend', handler);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        resetTimer = null;
      });
    }, 2000);
  }

  document.addEventListener('click', function (e) {
    // No disparar si el click fue sobre un elemento interactivo o en el hero/footer
    if (e.target.closest('a, button, input, textarea, select, label, [role="button"], .syn-card, .wc-card, .mcv-item, .faq-question, .nav-toggle, .hero-main, .site-footer')) return;

    // Mostrar canvas si estaba oculto
    canvas.classList.add('is-cracked');
    // Dibujar grieta en coordenadas de página (se queda pegada al contenido al hacer scroll)
    impact(e.pageX, e.pageY);
    // Reiniciar el temporizador de 2 segundos
    scheduleReset();
  });
})();

/* ─── Scroll Progress Bar ────────────────────────────────────────────────────
   Injects a thin red line at the very top of the viewport that grows as the
   user scrolls down the page, giving a clear reading-progress indicator.
*/
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.prepend(bar);

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? (window.scrollY / max * 100) + '%' : '0%';
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ─── Entrance animation variants observer ───────────────────────────────────
   Applies the same IntersectionObserver logic used for .fade-up to the new
   .fade-left, .fade-right, and .zoom-in variants so they trigger on scroll.
*/
onSiteShellReady(function initEntranceVariants() {
  const els = document.querySelectorAll('.fade-left, .fade-right, .zoom-in');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
});

/* ─── Auto-stagger sibling fade-ups ─────────────────────────────────────────
   For any container with [data-stagger], iterates its direct children and
   sets a CSS custom property --delay so the CSS stagger rules have a precise
   per-element delay rather than relying only on nth-child fallbacks.
*/
onSiteShellReady(function initAutoStagger() {
  document.querySelectorAll('[data-stagger]').forEach(parent => {
    Array.from(parent.children).forEach((child, i) => {
      child.style.setProperty('--delay', (i * 0.1) + 's');
    });
  });
});

/* ─── Stat counter animation ─────────────────────────────────────────────────
   Finds all .stat-number elements, parses their numeric value, and animates
   them counting up from 0 when they enter the viewport.
   Supports suffixes like "+" and "%".
*/
onSiteShellReady(function initStatCounters() {
  const stats = document.querySelectorAll('.stat-number');
  if (!stats.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);

      const text = el.textContent.trim();
      // Match leading digits and optional suffix (e.g. "20+" → ["20", "+"])
      const match = text.match(/^(\d+)(\D*)$/);
      if (!match) return;

      const target   = parseInt(match[1], 10);
      const suffix   = match[2];
      const duration = 1400; // ms
      const start    = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        // easeOutExpo curve
        const eased = progress >= 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  stats.forEach(el => observer.observe(el));
});

