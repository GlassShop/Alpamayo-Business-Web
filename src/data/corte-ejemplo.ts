// Lista de ejemplo de un vidriero (cm) para la escena de corte. Las cifras las calcula src/scripts/optimizer.ts.
import { base, optimizar, type Pieza } from '../scripts/optimizer';

/** Plancha comercial de 330 × 214 cm. */
export const PLANCHA = { ancho: 330, alto: 214 };
// Cada lista es [ancho, alto, cantidad]. La escena las muestra por turnos.
const LISTAS: [number, number, number][][] = [
  [[140, 95, 3], [110, 75, 4], [65, 120, 4], [90, 90, 3], [55, 40, 8], [180, 60, 2]],
  [[140, 95, 5], [80, 50, 5], [100, 60, 4], [55, 40, 3]],
  [[130, 80, 5], [90, 90, 2], [60, 40, 6], [120, 100, 6], [75, 45, 6]],
];

const W = PLANCHA.ancho * 10;
const H = PLANCHA.alto * 10;
const merma = (usada: number) => 1 - usada / (W * H);

function calcular(lista: [number, number, number][]) {
  let id = 0;
  const piezas: Pieza[] = lista.flatMap(([ancho, alto, cantidad]) => Array.from({ length: cantidad }, () => ({ id: ++id, w: ancho * 10, h: alto * 10, label: `${ancho} × ${alto}` })));
  const antes = base(piezas, W, H);
  const despues = optimizar(piezas, W, H);
  /** La plancha que mejor ilustra el aprovechamiento: la de menor merma. */
  const mejor = despues.planchas.reduce((a, b) => (b.usada > a.usada ? b : a));
  const etiqueta = new Map(piezas.map((p) => [p.id, p.label]));
  return {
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
}

export const cortes = LISTAS.map(calcular);
