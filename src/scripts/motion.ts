import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const onPage = (fn: () => void | (() => void)) => {
  let cleanup: void | (() => void);
  document.addEventListener('astro:page-load', () => { if (typeof cleanup === 'function') cleanup(); cleanup = fn(); });
};

let offScroll: (() => void) | null = null;
function header() {
  offScroll?.();
  const h = document.querySelector<HTMLElement>('[data-header]'); if (!h) return;
  const bar = h.querySelector<HTMLElement>('[data-progress]');
  const upd = () => {
    h.classList.toggle('solid', scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    const wa = document.querySelector('[data-wa]');
    const f = document.querySelector('footer');
    if (wa && f) wa.classList.toggle('hide', f.getBoundingClientRect().top < innerHeight - 40);
  };
  upd(); addEventListener('scroll', upd, { passive: true }); offScroll = () => removeEventListener('scroll', upd);
  const burger = h.querySelector<HTMLButtonElement>('[data-burger]'), nav = h.querySelector('#nav');
  burger?.addEventListener('click', () => {
    const o = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(o)); nav?.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : '';
  });
  h.querySelectorAll<HTMLElement>('[data-dd]').forEach((dd) => {
    const b = dd.querySelector('button')!;
    b.addEventListener('click', () => { const o = !dd.classList.contains('open'); dd.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); });
  });
  h.addEventListener('keydown', (e) => { if (e.key === 'Escape') h.querySelectorAll('.open').forEach((x) => x.classList.remove('open')); });
  document.body.style.overflow = '';
}

function reveals() {
  const els = gsap.utils.toArray<HTMLElement>('.reveal');
  if (reduce()) { els.forEach((e) => { e.style.opacity = '1'; e.style.transform = 'none'; }); return; }
  ScrollTrigger.batch(els, {
    start: 'top 90%', once: true,
    onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });
  // contadores
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count), suf = el.dataset.suffix ?? '';
    if (reduce()) { el.textContent = to + suf; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v) + suf) }) });
  });
  // parallax suave
  if (!reduce()) gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const k = Number(el.dataset.parallax) || 0.12;
    gsap.fromTo(el, { yPercent: -k * 100 }, { yPercent: k * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // reflejo de luz que sigue al cursor
  document.querySelectorAll<HTMLElement>('[data-shine]').forEach((c) => {
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`); c.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`); });
  });
}

document.addEventListener('astro:page-load', () => { ScrollTrigger.getAll().forEach((t) => t.kill()); reveals(); ScrollTrigger.refresh(); });
document.addEventListener('astro:page-load', () => { header(); });
document.addEventListener('astro:before-swap', () => { document.body.style.overflow = ''; });
