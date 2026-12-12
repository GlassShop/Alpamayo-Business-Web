/* Comportamiento común: menú móvil, botón flotante y pausa de animaciones fuera de pantalla. */
export const onPage = (fn: () => void | (() => void)) => {
  let cleanup: void | (() => void);
  document.addEventListener('astro:page-load', () => {
    cleanup = fn();
  });
  document.addEventListener('astro:before-swap', () => {
    if (typeof cleanup === 'function') cleanup();
    cleanup = undefined;
  });
};

onPage(() => {
  const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const setOpen = (open: boolean) => {
    burger?.setAttribute('aria-expanded', String(open));
    burger?.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav?.classList.toggle('open', open);
  };
  burger?.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
  document.addEventListener('keydown', esc);

  const pause = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting)),
    { rootMargin: '0px 0px -15% 0px' },
  );
  // En pausa desde el inicio: nada corre antes de que se vea.
  document.querySelectorAll('[data-loop]').forEach((el) => {
    el.classList.add('offscreen');
    pause.observe(el);
  });

  const wa = document.querySelector('[data-wa]');
  const footer = document.querySelector('footer');
  const hideWa = new IntersectionObserver(([e]) => wa?.classList.toggle('hide', !!e?.isIntersecting));
  if (footer) hideWa.observe(footer);

  return () => {
    document.removeEventListener('keydown', esc);
    pause.disconnect();
    hideWa.disconnect();
  };
});

/** Los elementos visibles de una lista vuelven a entrar, uno tras otro (al filtrar). */
export const appear = (els: HTMLElement[]) => {
  if (document.documentElement.classList.contains('no-motion')) return;
  els.filter((el) => !el.hidden).forEach((el, i) =>
    el.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: Math.min(i, 8) * 45, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }),
  );
};
