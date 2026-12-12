// Lista de ejemplo de un vidriero (cm) para la escena de corte. Las cifras las calcula src/scripts/optimizer.ts.
import { base, optimizar, type Pieza } from '../scripts/optimizer';

/** Plancha comercial de 330 × 214 cm. */
export const PLANCHA = { ancho: 330, alto: 214 };
const LISTA = [
  { ancho: 140, alto: 95, cantidad: 3 },
  { ancho: 110, alto: 75, cantidad: 4 },
  { ancho: 65, alto: 120, cantidad: 4 },
  { ancho: 90, alto: 90, cantidad: 3 },
  { ancho: 55, alto: 40, cantidad: 8 },
  { ancho: 180, alto: 60, cantidad: 2 },
];

let id = 0;
const piezas: Pieza[] = LISTA.flatMap((p) => Array.from({ length: p.cantidad }, () => ({ id: ++id, w: p.ancho * 10, h: p.alto * 10, label: `${p.ancho} × ${p.alto}` })));
const W = PLANCHA.ancho * 10;
const H = PLANCHA.alto * 10;
const antes = base(piezas, W, H);
const despues = optimizar(piezas, W, H);
const merma = (usada: number) => 1 - usada / (W * H);
/** La plancha que mejor ilustra el aprovechamiento: la de menor merma. */
const mejor = despues.planchas.reduce((a, b) => (b.usada > a.usada ? b : a));
const etiqueta = new Map(piezas.map((p) => [p.id, p.label]));

export const corte = {
  piezas: piezas.length,
  planchas: { antes: antes.planchas.length, despues: despues.planchas.length },
  merma: { antes: Math.round(antes.merma * 100), despues: Math.round(despues.merma * 100) },
  muestra: {
    numero: despues.planchas.indexOf(mejor) + 1,
    merma: Math.round(merma(mejor.usada) * 100),
    W,
    H,
    piezas: mejor.piezas.map((c) => ({ ...c, etiqueta: etiqueta.get(c.id)! })),
    sobrantes: mejor.libres.filter((l) => l.w >= 20 && l.h >= 20),
    cortes: mejor.cortes,
  },
};
