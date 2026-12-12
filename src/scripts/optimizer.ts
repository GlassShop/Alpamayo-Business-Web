/**
 * Guillotina con Best Fit Decreasing, versión liviana del optimizador de la app (medidas en mm).
 * Se usa al compilar para dibujar el corte de ejemplo; no hay ninguna herramienta publicada.
 */
export interface Pieza { id: number; w: number; h: number; label: string }
export interface Colocada { id: number; x: number; y: number; w: number; h: number; rotada: boolean }
export interface Corte { x: number; y: number; largo: number; vertical: boolean }
export interface Plancha { piezas: Colocada[]; libres: Rect[]; cortes: Corte[]; usada: number }
export interface Rect { x: number; y: number; w: number; h: number }
export interface Plan { planchas: Plancha[]; noCabe: Pieza[]; merma: number; W: number; H: number }
export interface Reglas { kerf: number; borde: number; tira: number }
export const REGLAS: Reglas = { kerf: 3, borde: 10, tira: 20 };

function empaquetar(piezas: Pieza[], W: number, H: number, r: Reglas): Plan {
  const planchas: Plancha[] = []; const noCabe: Pieza[] = [];
  const nueva = (): Plancha => ({ piezas: [], libres: [{ x: r.borde, y: r.borde, w: W - 2 * r.borde, h: H - 2 * r.borde }], cortes: [], usada: 0 });
  const ok = (sobra: number) => sobra === 0 || sobra >= r.tira;
  for (const p of piezas) {
    let mejor: { pl: Plancha; i: number; rot: boolean; score: number } | null = null;
    const buscar = (pl: Plancha) => {
      pl.libres.forEach((f, i) => {
        for (const rot of [false, true]) {
          const w = rot ? p.h : p.w, h = rot ? p.w : p.h;
          if (w > f.w || h > f.h) continue;
          const sw = f.w - w, sh = f.h - h;
          if (!(ok(sw - (sw ? r.kerf : 0)) && ok(sh - (sh ? r.kerf : 0)))) continue;
          const score = f.w * f.h - w * h;
          if (!mejor || score < mejor.score) mejor = { pl, i, rot, score };
        }
      });
    };
    planchas.forEach(buscar);
    if (!mejor) { const pl = nueva(); buscar(pl); if (mejor) planchas.push(pl); }
    if (!mejor) { noCabe.push(p); continue; }
    const { pl, i, rot } = mejor as { pl: Plancha; i: number; rot: boolean };
    const f = pl.libres.splice(i, 1)[0];
    const w = rot ? p.h : p.w, h = rot ? p.w : p.h;
    pl.piezas.push({ id: p.id, x: f.x, y: f.y, w, h, rotada: rot });
    pl.usada += w * h;
    const rw = f.w - w - r.kerf, rh = f.h - h - r.kerf;
    // corte de borde a borde que deja el sobrante más grande
    if (rw * f.h >= f.w * rh) {
      if (f.w > w) pl.cortes.push({ x: f.x + w, y: f.y, largo: f.h, vertical: true });
      if (f.h > h) pl.cortes.push({ x: f.x, y: f.y + h, largo: w, vertical: false });
      if (rw > 0) pl.libres.push({ x: f.x + w + r.kerf, y: f.y, w: rw, h: f.h });
      if (rh > 0) pl.libres.push({ x: f.x, y: f.y + h + r.kerf, w, h: rh });
    } else {
      if (f.h > h) pl.cortes.push({ x: f.x, y: f.y + h, largo: f.w, vertical: false });
      if (f.w > w) pl.cortes.push({ x: f.x + w, y: f.y, largo: h, vertical: true });
      if (rh > 0) pl.libres.push({ x: f.x, y: f.y + h + r.kerf, w: f.w, h: rh });
      if (rw > 0) pl.libres.push({ x: f.x + w + r.kerf, y: f.y, w: rw, h });
    }
  }
  const usada = planchas.reduce((s, p) => s + p.usada, 0);
  const total = planchas.length * W * H;
  return { planchas, noCabe, merma: total ? 1 - usada / total : 0, W, H };
}
const area = (p: Pieza) => p.w * p.h;
/** Base: orden de mayor a menor área. */
export function base(piezas: Pieza[], W: number, H: number, r = REGLAS): Plan {
  return empaquetar([...piezas].sort((a, b) => area(b) - area(a) || Math.max(b.w, b.h) - Math.max(a.w, a.h)), W, H, r);
}
const peor = (a: Plan, b: Plan) => a.planchas.length !== b.planchas.length ? a.planchas.length < b.planchas.length : a.merma < b.merma - 1e-9;
/** Mejora: recocido simple con semilla fija (resultado repetible). */
export function optimizar(piezas: Pieza[], W: number, H: number, r = REGLAS, vueltas = 1500): Plan {
  let orden = [...piezas].sort((a, b) => area(b) - area(a));
  let mejor = empaquetar(orden, W, H, r), actual = mejor, ord = orden;
  let s = 12345; const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  for (let i = 0; i < vueltas && orden.length > 1; i++) {
    const t = [...ord]; const a = Math.floor(rnd() * t.length), b = Math.floor(rnd() * t.length);
    [t[a], t[b]] = [t[b], t[a]];
    const p = empaquetar(t, W, H, r);
    const T = 1 - i / vueltas;
    if (peor(p, actual) || rnd() < 0.05 * T) { actual = p; ord = t; }
    if (peor(p, mejor)) mejor = p;
  }
  return mejor;
}
