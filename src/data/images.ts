import type { ImageMetadata } from 'astro';
const all = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png}', { eager: true });
export function img(path: string): ImageMetadata {
  const k = `/src/assets/${path}`;
  const m = all[k];
  if (!m) throw new Error(`Imagen no encontrada: ${k}`);
  return m.default;
}
export function imgsDe(carpeta: string): { path: string; src: ImageMetadata }[] {
  return Object.entries(all).filter(([k]) => k.startsWith(`/src/assets/${carpeta}/`)).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => ({ path: k.replace(`/src/assets/${carpeta}/`, ''), src: v.default }));
}
