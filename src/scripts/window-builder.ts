import { waLink } from '../data/empresa';
export function mountWB(root: HTMLElement) {
  const series = JSON.parse(root.dataset.series!) as { id: string; nombre: string; marca: string; uso: string; tipo: string; abre: string; acabados: string[] }[];
  const acab = JSON.parse(root.dataset.acabados!) as Record<string, { nombre: string; color: string; tipo: string; nuevo?: boolean }>;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const st = { tipo: 'ventana', serie: '', b: 180, a: 120, hojas: [false, false] as boolean[], color: '', vidrio: 'Incoloro 6 mm' }; // true = fija
  st.hojas = [false, true];
  const sel = $<HTMLSelectElement>('[data-serie]');
  const marcaTxt = (m: string) => (m === 'Por confirmar' ? '' : `${m} · `);
  const fillSeries = () => {
    const l = series.filter((s) => s.tipo === st.tipo);
    sel.innerHTML = l.map((s) => `<option value="${s.id}">${marcaTxt(s.marca)}${s.nombre} — ${s.uso}</option>`).join('');
    st.serie = l[0]?.id ?? ''; fillColors();
  };
  const fillColors = () => {
    const s = series.find((x) => x.id === st.serie);
    const l = s?.acabados.length ? s.acabados : ['euro-mate', 'negro-mate', 'euro-white', 'euro-black'];
    if (!l.includes(st.color)) st.color = l[0];
    $('[data-colores]').innerHTML = l.map((k) => `<button type="button" class="chip" aria-pressed="${k === st.color}" data-c="${k}"><span class="sw" style="background:${acab[k].color}"></span>${acab[k].nombre}${acab[k].nuevo ? ' · Nuevo' : ''}</button>`).join('');
  };
  const draw = () => {
    const W = st.b, H = st.a, maxW = 340, maxH = 240, k = Math.min(maxW / W, maxH / H);
    const w = W * k, h = H * k, x0 = (400 - w) / 2, y0 = (300 - h) / 2, f = Math.max(5, Math.min(w, h) * 0.045);
    const col = acab[st.color]?.color ?? '#8f9296'; const edge = st.color === 'euro-white' ? '#b9bec2' : col;
    const n = st.hojas.length; const lw = (w - 2 * f) / n;
    const refl = st.vidrio.startsWith('Reflejante'), glass = refl ? '#c9ab8a' : '#e6eef1';
    let s = `<defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient></defs>`;
    s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${col}" stroke="${edge}" rx="2"/>`;
    st.hojas.forEach((fija, i) => {
      const lx = x0 + f + i * lw, ly = y0 + f, lh = h - 2 * f, g = f * 0.55;
      s += `<g class="leaf${fija ? '' : ' mov'}" style="--dx:${(i % 2 ? -1 : 1) * lw * 0.45}px" data-i="${i}" tabindex="0" role="button" aria-label="Hoja ${i + 1}: ${fija ? 'fija' : 'móvil'}. Tocar para cambiar"><rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" fill="${col}" stroke="${edge}" stroke-width=".8"/><rect class="gl" x="${lx + g}" y="${ly + g}" width="${lw - 2 * g}" height="${lh - 2 * g}" fill="${glass}" stroke="#9fb4bd" stroke-width=".8"/><rect x="${lx + g}" y="${ly + g}" width="${lw - 2 * g}" height="${lh - 2 * g}" fill="url(#gl)" pointer-events="none"/>`;
      const cx = lx + lw / 2, cy = ly + lh / 2;
      s += fija ? `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-family="IBM Plex Mono" font-size="14" fill="#5b6670">F</text>`
        : `<path d="M${cx - 14} ${cy}h28m-9 -7 9 7 -9 7" fill="none" stroke="#1d2327" stroke-width="1.6" transform="${i % 2 ? `rotate(180 ${cx} ${cy})` : ''}"/>`;
      s += '</g>';
    });
    const lienzo = $('[data-svg]');
    // Un fundido corto para que el cambio se note (no en el primer dibujo).
    if (lienzo.firstChild && !document.documentElement.classList.contains('no-motion')) lienzo.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
    lienzo.innerHTML = s;
    const serie = series.find((x) => x.id === st.serie);
    const movil = st.hojas.filter((x) => !x).length;
    const cap = `${st.b} × ${st.a} cm · ${n} ${n === 1 ? 'hoja' : 'hojas'} (${movil} ${movil === 1 ? 'móvil' : 'móviles'}, ${n - movil} ${n - movil === 1 ? 'fija' : 'fijas'}) · ${acab[st.color]?.nombre ?? ''} · ${st.vidrio}`;
    $('[data-cap]').textContent = cap;
    $<HTMLOutputElement>('[data-hn]').textContent = String(n);
    const resumen = `${serie ? marcaTxt(serie.marca) + serie.nombre + ' (' + serie.uso + ')' : st.tipo}, ${cap}`;
    $<HTMLAnchorElement>('[data-wa]').href = waLink(`Hola Alpamayo, quiero cotizar este proyecto: ${resumen}. Hojas de izquierda a derecha: ${st.hojas.map((x) => (x ? 'F' : 'C')).join('/')}.`);
    $<HTMLAnchorElement>('[data-visita]').href = waLink(`Hola Alpamayo, quiero agendar una visita técnica para medir: ${resumen}.`);
  };
  $('[data-tipo]').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-v]'); if (!b) return; st.tipo = b.dataset.v!; root.querySelectorAll('[data-tipo] .chip').forEach((c) => c.setAttribute('aria-checked', String(c === b))); fillSeries(); draw(); });
  sel.addEventListener('change', () => { st.serie = sel.value; fillColors(); draw(); });
  $('[data-b]').addEventListener('input', (e) => { st.b = Math.min(1000, Math.max(30, Number((e.target as HTMLInputElement).value) || 30)); draw(); });
  $('[data-a]').addEventListener('input', (e) => { st.a = Math.min(600, Math.max(30, Number((e.target as HTMLInputElement).value) || 30)); draw(); });
  $('[data-hp]').addEventListener('click', () => { if (st.hojas.length < 8) st.hojas.push(true); draw(); });
  $('[data-hm]').addEventListener('click', () => { if (st.hojas.length > 1) st.hojas.pop(); draw(); });
  $('[data-colores]').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-c]'); if (!b) return; st.color = b.dataset.c!; fillColors(); draw(); });
  $<HTMLSelectElement>('[data-vidrio]').addEventListener('change', (e) => { st.vidrio = (e.target as HTMLSelectElement).value; draw(); });
  const toggle = (t: EventTarget | null) => { const g = (t as HTMLElement).closest<SVGElement>('.leaf'); if (!g) return; const i = Number(g.dataset.i); st.hojas[i] = !st.hojas[i]; draw(); };
  $('[data-svg]').addEventListener('click', (e) => toggle(e.target));
  $('[data-svg]').addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter' || (e as KeyboardEvent).key === ' ') { e.preventDefault(); toggle(e.target); } });
  fillSeries(); draw();
}
