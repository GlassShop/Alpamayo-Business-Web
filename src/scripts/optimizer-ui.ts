import { gsap } from 'gsap';
import { base, optimizar, type Pieza, type Plan } from './optimizer';
import { num } from './format';
import { waLink } from '../data/empresa';

interface Fila { w: number; h: number; q: number; tipo: string }
const EJEMPLO: Fila[] = [
  { w: 140, h: 95, q: 3, tipo: 'Templado 6 mm' }, { w: 110, h: 75, q: 4, tipo: 'Templado 6 mm' },
  { w: 65, h: 120, q: 4, tipo: 'Templado 6 mm' }, { w: 90, h: 90, q: 3, tipo: 'Templado 6 mm' },
  { w: 55, h: 40, q: 8, tipo: 'Templado 6 mm' }, { w: 180, h: 60, q: 2, tipo: 'Templado 6 mm' },
];
const TIPOS = ['Incoloro 4 mm', 'Incoloro 6 mm', 'Templado 6 mm', 'Templado 8 mm', 'Templado 10 mm', 'Laminado 6+6 mm', 'Espejo 4 mm'];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

export function mount(root: HTMLElement) {
  const full = root.dataset.full === 'true';
  const sheetW = () => Number(root.querySelector<HTMLInputElement>('[name=sw]')!.value) || 214;
  const sheetH = () => Number(root.querySelector<HTMLInputElement>('[name=sh]')!.value) || 330;
  const rowsEl = root.querySelector<HTMLElement>('[data-rows]')!;
  const out = root.querySelector<HTMLElement>('[data-out]')!;
  const sum = root.querySelector<HTMLElement>('[data-sum]')!;
  let rows: Fila[] = EJEMPLO.map((r) => ({ ...r }));

  const renderRows = () => {
    rowsEl.innerHTML = rows.map((r, i) => `<div class="orow" data-i="${i}">
      <input class="input" inputmode="numeric" aria-label="Ancho en cm, pieza ${i + 1}" value="${r.w}" data-k="w" />
      <span aria-hidden="true">×</span>
      <input class="input" inputmode="numeric" aria-label="Alto en cm, pieza ${i + 1}" value="${r.h}" data-k="h" />
      ${full ? `<select class="select" aria-label="Tipo de vidrio, pieza ${i + 1}" data-k="tipo">${TIPOS.map((t) => `<option${t === r.tipo ? ' selected' : ''}>${t}</option>`).join('')}</select>` : ''}
      <input class="input q" inputmode="numeric" aria-label="Cantidad, pieza ${i + 1}" value="${r.q}" data-k="q" />
      <button class="x" aria-label="Quitar pieza ${i + 1}" data-del>×</button></div>`).join('');
  };
  rowsEl.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement | HTMLSelectElement; const i = Number(t.closest<HTMLElement>('.orow')!.dataset.i); const k = t.dataset.k as keyof Fila;
    (rows[i] as any)[k] = k === 'tipo' ? t.value : Math.max(0, Number(t.value) || 0); quick();
  });
  rowsEl.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('[data-del]'); if (!b) return; rows.splice(Number(b.closest<HTMLElement>('.orow')!.dataset.i), 1); renderRows(); quick(); });
  root.querySelector('[data-add]')!.addEventListener('click', () => { rows.push({ w: 50, h: 50, q: 1, tipo: rows.at(-1)?.tipo ?? 'Templado 6 mm' }); renderRows(); quick(); });
  root.querySelectorAll('[name=sw],[name=sh]').forEach((e) => e.addEventListener('input', quick));

  const grupos = () => {
    const g = new Map<string, Pieza[]>(); let id = 1;
    for (const r of rows) { if (r.w <= 0 || r.h <= 0 || r.q <= 0) continue; const k = full ? r.tipo : 'Vidrio'; const a = g.get(k) ?? []; for (let n = 0; n < Math.min(r.q, 200); n++) a.push({ id: id++, w: r.w * 10, h: r.h * 10, label: `${r.w}×${r.h}` }); g.set(k, a); }
    return g;
  };
  const resumen = (planes: Plan[]) => ({ pl: planes.reduce((s, p) => s + p.planchas.length, 0), nc: planes.reduce((s, p) => s + p.noCabe.length, 0),
    merma: (() => { let t = 0, u = 0; for (const p of planes) { t += p.planchas.length * p.W * p.H; u += p.planchas.reduce((s, x) => s + x.usada, 0); } return t ? 1 - u / t : 0; })() });
  const calc = (opt: boolean) => [...grupos()].map(([tipo, ps]) => ({ tipo, plan: (opt ? optimizar : base)(ps, sheetW() * 10, sheetH() * 10), ps }));
  const color = (m: number) => (m <= 0.1 ? 'ok' : m <= 0.2 ? 'mid' : 'bad');
  function quick() {
    const r = resumen(calc(false).map((c) => c.plan));
    sum.innerHTML = r.pl ? `<span class="mono">${r.pl} ${r.pl === 1 ? 'plancha' : 'planchas'}</span> · merma <b class="m ${color(r.merma)}">${num(r.merma * 100)} %</b>${r.nc ? ` · <span class="warn">${r.nc} no caben</span>` : ''}` : 'Agrega piezas para ver el conteo.';
  }
  const svgPlancha = (p: Plan, i: number, tipo: string, ps: Pieza[]) => {
    const pl = p.planchas[i]; const sc = 100 / p.W;
    const byId = new Map(ps.map((x) => [x.id, x]));
    const piezas = pl.piezas.map((c, k) => `<g class="pz" data-k="${k}"><rect x="${c.x * sc}" y="${c.y * sc}" width="${c.w * sc}" height="${c.h * sc}" /><text x="${(c.x + c.w / 2) * sc}" y="${(c.y + c.h / 2) * sc}" text-anchor="middle" dominant-baseline="middle">${esc(byId.get(c.id)!.label)}</text></g>`).join('');
    const merma = 1 - pl.usada / (p.W * p.H);
    return `<figure class="plancha"><figcaption><b>Plancha ${i + 1} de ${p.planchas.length}</b> <span class="mono">${esc(tipo)} · ${num(p.W / 10)} × ${num(p.H / 10)} cm · merma ${num(merma * 100)} %</span></figcaption>
      <svg viewBox="0 0 100 ${p.H * sc}" role="img" aria-label="Plano de la plancha ${i + 1}: ${pl.piezas.length} piezas"><rect class="sheet" width="100" height="${p.H * sc}" />${piezas}</svg></figure>`;
  };
  const run = () => {
    const ini = calc(false), opt = calc(true);
    const a = resumen(ini.map((c) => c.plan)), b = resumen(opt.map((c) => c.plan));
    if (!b.pl) { out.innerHTML = '<p class="muted">Agrega al menos una pieza.</p>'; return; }
    const mejor = b.pl < a.pl || b.merma < a.merma - 0.001;
    const head = `<div class="res"><div><span class="label">Planchas usadas</span><b class="big">${mejor && a.pl !== b.pl ? `${a.pl} → ${b.pl}` : b.pl}</b></div><div><span class="label">Merma</span><b class="big m ${color(b.merma)}">${mejor ? `${num(a.merma * 100)} % → ` : ''}${num(b.merma * 100)} %</b></div>${b.nc ? `<div><span class="label">No caben</span><b class="big warn">${b.nc}</b></div>` : ''}</div>`;
    out.innerHTML = head + `<div class="planchas">${opt.map((c) => c.plan.planchas.map((_, i) => svgPlancha(c.plan, i, c.tipo, c.ps)).join('')).join('')}</div>` +
      `<div class="btn-row res-act"><a class="btn btn-primary btn-sm" data-wa target="_blank" rel="noopener" href="#">Enviar mi lista por WhatsApp</a>${full ? '<button class="btn btn-secondary btn-sm" data-print>Imprimir plan</button>' : ''}</div>`;
    const lista = rows.filter((r) => r.q && r.w && r.h).map((r) => `${r.q} × ${r.w} × ${r.h} cm${full ? ` (${r.tipo})` : ''}`).join('; ');
    out.querySelector<HTMLAnchorElement>('[data-wa]')!.href = waLink(`Hola Alpamayo, quiero que optimicen y corten mi vidrio. Plancha de ${sheetW()} × ${sheetH()} cm. Piezas: ${lista}. Resultado: ${b.pl} planchas, merma ${num(b.merma * 100)} %.`);
    out.querySelector('[data-print]')?.addEventListener('click', () => window.print());
    // piezas que caen y se acomodan
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      out.querySelectorAll('.plancha').forEach((f, fi) => {
        const pz = f.querySelectorAll('.pz');
        gsap.from(pz, { y: -60, opacity: 0, duration: 0.3, ease: 'power2.out', stagger: 0.05, delay: fi * 0.2 });
      });
      gsap.from(out.querySelectorAll('.big'), { opacity: 0, y: 8, duration: 0.4, stagger: 0.1 });
    }
    out.dataset.done = 'true';
  };
  root.querySelector('[data-run]')!.addEventListener('click', run);
  renderRows(); quick(); run();
}
