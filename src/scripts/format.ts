/** Formato peruano: miles sin separador (o espacio), decimales con coma. */
export function num(n: number, dec = 0): string {
  const s = n.toFixed(dec).replace('.', ',');
  const [i, d] = s.split(',');
  const ent = i.length > 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : i;
  return d ? `${ent},${d}` : ent;
}
export const mm = (n: number) => `${num(Math.round(n))} mm`;
export const m2 = (n: number) => `${num(n, 2)} m²`;
export const m = (n: number) => `${num(n, 2)} m`;
export const pct = (n: number) => `${num(n, 0)} %`;
