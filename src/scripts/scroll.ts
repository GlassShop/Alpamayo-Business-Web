/* Sistema de scroll: un solo módulo para todo el sitio, compatible con ClientRouter. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage } from './motion';

gsap.registerPlugin(ScrollTrigger);

onPage(() => {
  // Sin movimiento no hay scrub: todo queda en su estado final.
  if (document.documentElement.classList.contains('no-motion')) return;
  const media = gsap.matchMedia();

  // Parallax: el elemento sube un porcentaje más lento que la página, dentro de su sección.
  media.add('(min-width: 721px)', () => {
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const section = el.closest('section')!;
      const factor = Number(el.dataset.parallax);
      gsap.fromTo(
        el,
        { y: 0 },
        { y: () => section.offsetHeight * factor, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.3, invalidateOnRefresh: true } },
      );
    });
  });

  return () => media.revert();
});
