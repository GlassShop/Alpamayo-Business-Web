/* Lógica de las portadas de vidrio interiores. */

/** Los paños marcados con `data-tilt` se inclinan con el mouse dentro de su portada. */
export function tilt() {
  if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 1025px)').matches) return () => {};
  const stops = [...document.querySelectorAll<HTMLElement>('[data-tilt]')].map((art) => {
    const hero = art.closest<HTMLElement>('[data-glass-hero]');
    if (!hero) return () => {};
    const move = (e: PointerEvent) => {
      art.style.setProperty('--tx', String(e.clientX / innerWidth - 0.5));
      art.style.setProperty('--ty', String(e.clientY / innerHeight - 0.5));
    };
    hero.addEventListener('pointermove', move);
    return () => hero.removeEventListener('pointermove', move);
  });
  return () => stops.forEach((s) => s());
}
