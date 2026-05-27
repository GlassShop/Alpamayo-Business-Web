/**
 * @fileoverview Shared infrastructure for Vidriería Alpamayo.
 *
 * Registers and manages global UI behaviours:
 * header hide-on-scroll, mobile menu, smooth anchor scrolling,
 * fade-up entrance animations, and FAQ accordion.
 *
 * @module main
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
(function initHeaderScroll() {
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
})();

/**
 * Initialises the hero background image slideshow.
 *
 * Cycles through `.hero-slide` elements by toggling the `active` class
 * every 5000 ms. Requires at least two slide elements to run.
 *
 * @returns {void}
 */
(function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
})();

/**
 * Initialises the mobile navigation menu.
 *
 * - Toggles the `open` / `active` classes when the hamburger button is pressed.
 * - Locks `<body>` scroll while the menu is open.
 * - Automatically closes the menu when any internal link is clicked.
 *
 * @returns {void}
 */
(function initMobileNav() {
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
})();

/**
 * Height in pixels of the fixed header, subtracted from the
 * target position when calculating the smooth scroll destination.
 *
 * @constant {number}
 */
const HEADER_OFFSET = 72;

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
(function initFadeUp() {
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
})();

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
(function initFAQ() {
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
})();

/**
 * Initialises the materials coverflow carousel.
 *
 * Renders a 3-item coverflow layout where the centre card is full-size
 * and adjacent cards are scaled and rotated. Supports dot navigation,
 * previous/next arrow buttons, side-card click-to-focus, and touch swipe.
 *
 * @returns {void}
 */
(function initMaterialsCoverflow() {
  const track = document.querySelector('.mcv-track');
  if (!track) return;

  const items    = Array.from(track.querySelectorAll('.mcv-item'));
  const dotsWrap = document.querySelector('.mcv-dots');
  const total    = items.length;
  let current    = Math.floor(total / 2);

  // Create navigation dots
  const dots = items.map((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'mcv-dot';
    btn.setAttribute('aria-label', `Material ${i + 1}`);
    btn.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(btn);
    return btn;
  });

  function update() {
    items.forEach((item, i) => {
      item.removeAttribute('data-pos');
      item.style.zIndex = '';
      const offset = ((i - current + total) % total);
      const pos    = offset > total / 2 ? offset - total : offset;
      if (pos >= -1 && pos <= 1) {
        item.setAttribute('data-pos', String(pos));
      }
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
  }

  function goTo(index) {
    current = ((index % total) + total) % total;
    update();
  }

  document.querySelector('.mcv-btn--prev')
    ?.addEventListener('click', () => goTo(current - 1));
  document.querySelector('.mcv-btn--next')
    ?.addEventListener('click', () => goTo(current + 1));

  // Click on a side card to navigate to it
  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      const pos = item.getAttribute('data-pos');
      if (pos === '-1' || pos === '1') goTo(i);
    });
  });

  // Touch swipe
  let startX = 0;
  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Autoplay every 3 s — pause only when hovering the cards stage
  let autoTimer = setInterval(() => goTo(current + 1), 4500);
  const stage = track.closest('.mcv-stage');
  if (stage) {
    stage.addEventListener('mouseenter', () => clearInterval(autoTimer));
    stage.addEventListener('mouseleave', () => {
      autoTimer = setInterval(() => goTo(current + 1), 4500);
    });
  }

  update();
})();

/**
 * Initialises the scroll-to-top button.
 *
 * Shows the button by removing the `hidden` attribute and adding `is-visible`
 * once the user scrolls past 400 px. Hides it again on scroll up.
 * Clicking the button smoothly scrolls the page back to the top.
 *
 * @returns {void}
 */
(function initScrollTop() {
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
})();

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
(function initGridSpotlight() {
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
})();

/**
 * Dispara la animación de apertura de vidrio en la primera sección blanca.
 *
 * Dos paneles translúcidos cubren la sección al cargar; cuando el usuario
 * baja del hero y la sección entra en el viewport, los paneles se separan
 * con un destello central, revelando el contenido como si el vidrio se abriera.
 *
 * @returns {void}
 */
(function initGlassReveal() {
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
})();

/**
 * Anima las tarjetas "fragmento de vidrio roto" en "Lo que buscas hoy".
 * Los dos shard-wrap parten de una posición casi unida (como una pieza entera)
 * y se separan rotando al entrar en el viewport, como vidrio que se rompe.
 *
 * @returns {void}
 */
(function initShatterCards() {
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
})();

/**
 * Crossfade entre building.jpg (continuación del hero) y building-01.png
 * al scrollear fuera del hero. Ambas imágenes son capas fijas; la primera
 * se disuelve mientras la segunda aparece, creando una transición cinema.
 *
 * @returns {void}
 */
(function initBuildingReveal() {
  const elFrom = document.querySelector('.building-from');
  const elTo   = document.querySelector('.building-reveal');
  const hero   = document.querySelector('.hero-main');
  if (!elFrom || !elTo || !hero) return;

  const FROM_MAX = 0.25;  // building.jpg — imagen del hero
  const TO_MAX   = 0.18;  // building-01.png — destino del crossfade
  let rafId = null;

  function update() {
    rafId = null;
    const heroBottom = hero.getBoundingClientRect().bottom;
    const heroHeight = hero.offsetHeight || 1;
    // 0 → hero visible; 1 → hero completamente fuera del viewport
    const progress = 1 - Math.max(0, Math.min(1, heroBottom / heroHeight));

    elFrom.style.setProperty('--brv-from-opacity', ((1 - progress) * FROM_MAX).toFixed(3));
    elTo.style.setProperty(  '--brv-opacity',      (progress        * TO_MAX  ).toFixed(3));
  }

  window.addEventListener('scroll', () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  }, { passive: true });

  update();
})();

/* ─── Cards why-choose — card completa clickeable ─── */
(function initWcCardClick() {
  document.querySelectorAll('.wc-card').forEach(function (card) {
    const link = card.querySelector('.wc-link');
    if (!link) return;
    card.addEventListener('click', function (e) {
      // Si el click fue directo sobre el link, el browser lo maneja solo
      if (e.target.closest('.wc-link')) return;
      window.location.href = link.getAttribute('href');
    });
  });
})();

/* ─── Glass Crack — grietas en canvas al hacer click ─── */
(function initGlassCrack() {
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
})();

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
