/*
 * Sistema de scroll de todo el sitio, compatible con ClientRouter.
 * Regla: nada se anima hasta que se ve, y lo que cuenta un avance va al ritmo del scroll.
 * Sin JavaScript o con `no-motion` no se oculta ni se mueve nada.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage } from './motion';
import '../styles/scroll.css';

gsap.registerPlugin(ScrollTrigger);

/** Qué entra con cada variante. Lo que ya está a la vista al cargar no se toca. */
const REVEAL: Record<string, string> = {
  up: 'main .eyebrow, main .h2, .home-kicker, .home-title, .home-text, .how .intro, .preview',
  stagger: '.home-wrap .grid, .glass-grid, .series-grid, .fgrid, .agrid, .forma, ul.cards, .faqs, .others, .list .grid, .thumbs, .dstats',
  clip: '.imgpane, .shot, .viewer, .pfeat .pimg, .pcard2 .pimg, .card .photo, .pickup .photo, .frame',
};

const each = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/** Avance 0 → 1 ligado al scroll entre dos posiciones de `trigger`. */
function scrub(trigger: Element, start: ScrollTrigger.Vars['start'], end: ScrollTrigger.Vars['end'], apply: (p: number) => void) {
  const state = { p: 0 };
  apply(0);
  gsap.to(state, { p: 1, ease: 'none', onUpdate: () => apply(state.p), scrollTrigger: { trigger, start, end, scrub: 0.3, invalidateOnRefresh: true } });
}

function count(el: HTMLElement) {
  const text = el.textContent!;
  const match = text.match(/\d+/);
  if (!match) return;
  const state = { n: 0 };
  const paint = () => (el.textContent = text.replace(match[0], String(Math.round(state.n))));
  paint();
  gsap.to(state, { n: Number(match[0]), duration: 1.2, ease: 'power2.out', onUpdate: paint });
}

function reveal() {
  for (const [variant, selector] of Object.entries(REVEAL)) {
    for (const el of each(selector)) {
      if (el.parentElement?.closest('[data-reveal]') || el.dataset.reveal) continue;
      if (el.getBoundingClientRect().top < innerHeight * 0.9) continue;
      // En un carrusel horizontal nada se oculta: el siguiente tiene que asomar.
      const strip = el.parentElement!;
      if (strip.scrollWidth > strip.clientWidth + 10 && getComputedStyle(strip).overflowX !== 'visible') continue;
      // Una rejilla más alta que la pantalla (celular) revela cada tarjeta cuando le toca.
      if (variant === 'stagger' && el.offsetHeight > innerHeight * 0.8) {
        [...el.children].forEach((c) => ((c as HTMLElement).dataset.reveal = 'up'));
        continue;
      }
      el.dataset.reveal = variant;
    }
  }
  for (const el of each('[data-reveal="stagger"]')) [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const passed = e.boundingClientRect.bottom < 0;
        // Los bloques muy altos no llegan al 20 % de sí mismos: basta con un cuarto de pantalla.
        const seen = e.isIntersecting && (e.intersectionRatio >= 0.2 || e.intersectionRect.height >= innerHeight * 0.25);
        if (!seen && !passed) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-in');
        if (el.dataset.reveal === 'count') count(el);
        io.unobserve(el);
      }
    },
    { threshold: [0, 0.1, 0.2], rootMargin: '0px 0px -10% 0px' },
  );
  each('[data-reveal]').forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** Líneas de tiempo: la línea se llena y cada paso se enciende cuando lo alcanza. */
function timelines() {
  const steps = document.querySelector<HTMLElement>('.tl');
  if (steps) {
    const items = each('.tl-item', steps);
    scrub(steps, 'top 70%', 'bottom 40%', (p) => {
      steps.style.setProperty('--p', String(p));
      const reach = p * (steps.offsetHeight - 134);
      items.forEach((it) => it.classList.toggle('on', p > 0.001 && reach >= it.offsetTop - items[0]!.offsetTop));
    });
  }

  const history = document.querySelector<HTMLElement>('.hitos');
  if (history) {
    const line = document.querySelector<HTMLElement>('.mline')!;
    const items = each('.ms', history);
    const wide = () => line.offsetWidth > 0;
    scrub(history, 'top 80%', () => (wide() ? 'top 35%' : 'bottom 55%'), (p) => {
      line.style.setProperty('--p', String(p));
      items.forEach((it, i) => it.classList.toggle('on', p > 0.001 && p >= (wide() ? (it.offsetLeft - items[0]!.offsetLeft) / line.offsetWidth : i / items.length)));
    });
  }

  const route = document.querySelector<HTMLElement>('.dsteps');
  if (route) {
    const road = document.querySelector<HTMLElement>('.droad')!;
    const items = each('.dstep', route);
    scrub(route, 'top 80%', () => (road.offsetWidth > 0 ? 'top 35%' : 'bottom 55%'), (p) => {
      road.style.setProperty('--p', String(p));
      items.forEach((it, i) => it.classList.toggle('on', p > 0.001 && p >= i / items.length));
    });
  }

  const process = document.querySelector<HTMLElement>('.proceso');
  if (process) {
    const items = each('.pstep', process);
    scrub(process, 'top 85%', 'top 45%', (p) => items.forEach((it, i) => it.style.setProperty('--p', String(gsap.utils.clamp(0, 1, p * items.length - i)))));
  }
}

/** Escena de corte: `--p` va de 0 a 1 y la escena entera se dibuja a partir de él. */
function cutScene(scene: HTMLElement) {
  const sheet = scene.querySelector<HTMLElement>('[data-sheet]')!;
  const laser = scene.querySelector<HTMLElement>('[data-laser]')!;
  const lines = each('[data-line]', scene);
  const numbers = each('[data-count-to]', scene);
  return (p: number) => {
    scene.style.setProperty('--p', p.toFixed(4));
    // El láser va en la punta del corte que se está dibujando.
    const at = (p / 0.6) * lines.length;
    const line = p > 0 && p < 0.6 ? lines[Math.floor(at)] : undefined;
    laser.style.opacity = line ? '1' : '0';
    if (line) {
      const vertical = line.classList.contains('v');
      laser.style.left = `${line.offsetLeft + (vertical ? 0 : line.offsetWidth * (at % 1))}px`;
      laser.style.top = `${line.offsetTop + (vertical ? line.offsetHeight * (at % 1) : 0)}px`;
    }
    for (const el of numbers) {
      const from = Number(el.dataset.countFrom);
      el.textContent = `${Math.round(from + (Number(el.dataset.countTo) - from) * p)}${el.dataset.unit ?? ''}`;
    }
    sheet.dataset.done = String(p >= 1);
  };
}

function cuts(scrubbed: boolean) {
  const observers: IntersectionObserver[] = [];
  each('[data-cut]').forEach((scene) => {
    const draw = cutScene(scene);
    if (scrubbed) return scrub(scene, 'top 80%', 'top 30%', draw);
    // Celular: sin scrub, se reproduce una vez al entrar.
    draw(0);
    const state = { p: 0 };
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      gsap.to(state, { p: 1, duration: 2.4, ease: 'none', onUpdate: () => draw(state.p) });
    }, { threshold: 0.5 });
    io.observe(scene.querySelector('.board')!);
    observers.push(io);
  });
  return () => observers.forEach((o) => o.disconnect());
}

/** Hilo rojo: el relleno sigue el avance entre el primer y el último nodo. */
function thread() {
  const line = document.querySelector<HTMLElement>('.thr');
  const fill = line?.querySelector<HTMLElement>('.thr-fill');
  const nodes = each('main .thr-node');
  if (!line || !fill || nodes.length < 2) return;
  const y = (el: Element) => el.getBoundingClientRect().top + scrollY;
  const first = () => y(nodes[0]!) + 7;
  const last = () => y(nodes[nodes.length - 1]!) + 7;
  const place = () => {
    fill.style.top = `${first() - y(line)}px`;
    fill.style.height = `${last() - first()}px`;
  };
  const mark = () => {
    let active = -1;
    nodes.forEach((n, i) => n.getBoundingClientRect().top <= innerHeight * 0.5 && (active = i));
    nodes.forEach((n, i) => {
      n.classList.toggle('is-past', i < active);
      n.classList.toggle('is-active', i === active);
    });
  };
  place();
  gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { start: () => first() - innerHeight / 2, end: () => last() - innerHeight / 2, scrub: 0.3, invalidateOnRefresh: true, onRefresh: place } });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: mark, onRefresh: mark });
  mark();
  return () => nodes.forEach((n) => n.classList.remove('is-past', 'is-active'));
}

onPage(() => {
  if (document.documentElement.classList.contains('no-motion')) return;
  const stopReveal = reveal();
  const media = gsap.matchMedia();

  // Parallax: el elemento sube un porcentaje más lento que la página, dentro de su sección.
  media.add('(min-width: 721px)', () => {
    each('[data-parallax]').forEach((el) => {
      const section = el.closest('section')!;
      const factor = Number(el.dataset.parallax);
      gsap.fromTo(el, { y: 0 }, { y: () => section.offsetHeight * factor, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.3, invalidateOnRefresh: true } });
    });
  });
  media.add('(min-width: 1381px)', thread);
  media.add('(min-width: 721px)', () => cuts(true));
  media.add('(max-width: 720px)', () => cuts(false));
  media.add('all', timelines);

  // Si cambia el alto de la página (acordeones, filtros, imágenes) se recalculan las posiciones.
  let height = document.body.offsetHeight;
  let timer = 0;
  const resize = new ResizeObserver(() => {
    if (document.body.offsetHeight === height) return;
    height = document.body.offsetHeight;
    clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  resize.observe(document.body);

  return () => {
    stopReveal();
    resize.disconnect();
    clearTimeout(timer);
    media.revert();
  };
});
