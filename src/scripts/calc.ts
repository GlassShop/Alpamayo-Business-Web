import { num } from './format';
export interface Pieza { pieza: string; cant: number; largo: string }
export interface Formulas { piezas: Pieza[]; vidrio: { cant: number; ancho: string; alto: string; nota?: string } }
export interface Resultado {
  cortes: { pieza: string; cant: number; formula: string; mm: number }[];
  vidrio: { cant: number; ancho: number; alto: number; m2: number; nota?: string };
  perfilM: number;
}
/** Evalúa una fórmula simple en B y A (solo + − * / y números). */
export function evalFormula(f: string, B: number, A: number): number {
  const expr = f.replace(/B/g, String(B)).replace(/A/g, String(A));
  if (!/^[0-9+\-*/ ().]+$/.test(expr)) throw new Error('Fórmula no válida');
  return Function(`"use strict";return (${expr})`)() as number;
}
/** B = ancho y A = alto del vano, en mm. */
export function calcular(f: Formulas, B: number, A: number, qty = 1): Resultado {
  const cortes = f.piezas.map((p) => ({ pieza: p.pieza, cant: p.cant * qty, formula: p.largo.replace(/-/g, ' − ').replace(/\+/g, ' + '), mm: evalFormula(p.largo, B, A) }));
  const vw = evalFormula(f.vidrio.ancho, B, A), vh = evalFormula(f.vidrio.alto, B, A);
  const perfilM = cortes.reduce((s, c) => s + (c.cant * c.mm) / 1000, 0);
  return { cortes, vidrio: { cant: f.vidrio.cant * qty, ancho: vw, alto: vh, m2: (f.vidrio.cant * qty * vw * vh) / 1e6, nota: f.vidrio.nota }, perfilM };
}
export const textoCalculo = (nombre: string, B: number, A: number, qty: number, r: Resultado) =>
  `Hola Alpamayo, quiero cotizar ${qty} × ${nombre} de ${num(B)} × ${num(A)} mm (ancho × alto).\n` +
  `Cortes: ${r.cortes.map((c) => `${c.cant} × ${num(c.mm, c.mm % 1 ? 1 : 0)} mm (${c.pieza})`).join('; ')}.\n` +
  `Vidrio: ${r.vidrio.cant} × ${num(r.vidrio.ancho, 0)} × ${num(r.vidrio.alto, 0)} mm (${num(r.vidrio.m2, 2)} m²). Perfil total: ${num(r.perfilM, 2)} m.`;
