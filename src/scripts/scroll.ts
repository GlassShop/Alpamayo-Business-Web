/*
 * Sistema de scroll de todo el sitio, compatible con ClientRouter.
 * Regla: nada se anima hasta que se ve. Las líneas de tiempo avanzan al ritmo del scroll, con la sección fija.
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
        const whole = (e.target as HTMLElement).dataset.reveal === 'alliance';
        const need = whole ? 0.6 : 0.2;
        const seen = e.isIntersecting && (e.intersectionRatio >= need || e.intersectionRect.height >= innerHeight * (whole ? 0.6 : 0.25));
        if (!seen && !passed) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-in');
        if (el.dataset.reveal === 'count') count(el);
        io.unobserve(el);
      }
    },
    { threshold: [0, 0.1, 0.2, 0.4, 0.6], rootMargin: '0px 0px -10% 0px' },
  );
  each('[data-reveal]').forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/**
 * Deja fija en pantalla la primera de las cajas que quepa entera, mientras el scroll avanza los pasos.
 * Se suelta cuando el último paso ya se completó. Si ninguna cabe, no fija nada.
 */
function pin(boxes: (HTMLElement | null)[], steps: number, apply: (p: number) => void, undo: (() => void)[]) {
  const box = boxes.find((b) => b && b.offsetHeight <= innerHeight - 8);
  if (!box) return false;
  const top = Math.max(0, Math.round((innerHeight - box.offsetHeight) / 2));
  const travel = Math.round(innerHeight * 0.3 * steps);
  const wrap = document.createElement('div');
  wrap.style.display = 'flow-root';
  const space = document.createElement('div');
  space.style.height = `${travel}px`;
  box.before(wrap);
  wrap.append(box, space);
  box.style.position = 'sticky';
  box.style.top = `${top}px`;
  undo.push(() => {
    box.style.position = box.style.top = '';
    wrap.replaceWith(box);
  });
  // El último tramo del recorrido es para ver todo completo antes de soltar.
  scrub(wrap, `top ${top}px`, `+=${travel}`, (p) => apply(Math.min(1, p / 0.85)));
  return true;
}

/** Líneas de tiempo: la línea se llena y cada paso se enciende cuando lo alcanza. */
function timelines() {
  const undo: (() => void)[] = [];
  const wrapOf = (el: Element) => el.closest('section')!.querySelector<HTMLElement>('.wrap');

  const steps = document.querySelector<HTMLElement>('.tl');
  if (steps) {
    const items = each('.tl-item', steps);
    const apply = (p: number) => {
      steps.style.setProperty('--p', String(p));
      const reach = p * (steps.offsetHeight - 134);
      items.forEach((it) => it.classList.toggle('on', p > 0.001 && reach >= it.offsetTop - items[0]!.offsetTop - 2));
    };
    if (!pin([steps.closest<HTMLElement>('.how'), steps], items.length, apply, undo)) scrub(steps, 'top 70%', 'bottom 40%', apply);
  }

  const history = document.querySelector<HTMLElement>('.hitos');
  if (history) {
    const line = document.querySelector<HTMLElement>('.mline')!;
    const items = each('.ms', history);
    const wide = () => line.offsetWidth > 0;
    const apply = (p: number) => {
      line.style.setProperty('--p', String(p));
      items.forEach((it, i) => it.classList.toggle('on', p > 0.001 && p >= (wide() ? (it.offsetLeft - items[0]!.offsetLeft) / line.offsetWidth : i / items.length)));
    };
    if (!pin([wrapOf(history), history], items.length, apply, undo)) scrub(history, 'top 80%', () => (wide() ? 'top 35%' : 'bottom 55%'), apply);
  }

  const route = document.querySelector<HTMLElement>('.dsteps');
  if (route) {
    const road = document.querySelector<HTMLElement>('.droad')!;
    const items = each('.dstep', route);
    const apply = (p: number) => {
      road.style.setProperty('--p', String(p));
      items.forEach((it, i) => it.classList.toggle('on', p > 0.001 && p >= i / items.length));
    };
    if (!pin([wrapOf(route), route], items.length, apply, undo)) scrub(route, 'top 80%', () => (road.offsetWidth > 0 ? 'top 35%' : 'bottom 55%'), apply);
  }

  const process = document.querySelector<HTMLElement>('.proceso');
  if (process) {
    const items = each('.pstep', process);
    const apply = (p: number) => items.forEach((it, i) => it.style.setProperty('--p', String(gsap.utils.clamp(0, 1, p * items.length - i))));
    if (!pin([wrapOf(process), process.closest<HTMLElement>('.fabpin'), process], items.length, apply, undo)) scrub(process, 'top 85%', 'top 45%', apply);
  }

  return () => undo.forEach((f) => f());
}

/** Escena de corte: `--p` va de 0 a 1 y la escena entera se dibuja a partir de él. */
function cutScene(scene: HTMLElement) {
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
  };
}

/** El corte arranca cuando la escena está a la vista y luego pasa por las demás listas. */
function cuts() {
  const stops = each('[data-cut]').map((scene) => {
    const variants = each('[data-variant]', scene);
    const draws = variants.map(cutScene);
    draws.forEach((draw) => draw(0));
    const loop = gsap.timeline({ repeat: -1, paused: true });
    variants.forEach((variant, i) => {
      const state = { p: 0 };
      loop
        .call(() => variants.forEach((o) => o.classList.toggle('on', o === variant)))
        .set(variant, { opacity: 1 })
        .to(state, { p: 1, duration: 5, ease: 'none', onUpdate: () => draws[i]!(state.p) })
        .to(variant, { opacity: 0, duration: 0.45 }, '+=3.5');
    });
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.intersectionRatio >= 0.55) loop.play();
        else if (!e.isIntersecting) loop.pause();
      },
      { threshold: [0, 0.55] },
    );
    io.observe(scene);
    return () => {
      io.disconnect();
      loop.kill();
    };
  });
  return () => stops.forEach((stop) => stop());
}

/** La unión de la alianza se repite mientras está a la vista; la frase y el botón se quedan. */
function alliance() {
  const stops = each('.alliance').map((el) => {
    const pair = el.querySelector<HTMLElement>('.pair')!;
    let visible = false;
    let waiting = 0;
    let fading = 0;
    const again = () => {
      pair.classList.add('out');
      fading = window.setTimeout(() => {
        pair.classList.add('reset');
        void pair.offsetWidth;
        pair.classList.remove('out', 'reset');
      }, 400);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        const now = !!e && e.intersectionRatio >= 0.6;
        if (now === visible) return;
        visible = now;
        clearInterval(waiting);
        if (visible) waiting = window.setInterval(again, 6500);
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(waiting);
      clearTimeout(fading);
    };
  });
  return () => stops.forEach((stop) => stop());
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
  // Las secciones fijas van primero: cambian el alto de la página y lo demás se mide después.
  media.add('(min-width: 721px)', timelines);
  media.add('(max-width: 720px)', timelines);
  media.add('(min-width: 1381px)', thread);
  const stopCuts = cuts();
  const stopAlliance = alliance();
  ScrollTrigger.refresh();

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
    stopCuts();
    stopAlliance();
    resize.disconnect();
    clearTimeout(timer);
    media.revert();
  };
});
