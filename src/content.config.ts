import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pieza = z.object({
  pieza: z.string(),
  cant: z.number(),
  largo: z.string(), // expresión en B (ancho) y A (alto), en mm
});

const series = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/series' }),
  schema: z.object({
    marca: z.enum(['Euro', 'Hermeti-K', 'Maderacor', 'Por confirmar']),
    nombre: z.string(),
    corto: z.string(),
    uso: z.string(),
    tipo: z.enum(['ventana', 'mampara', 'puerta', 'muro-cortina', 'perfiles']),
    abre: z.string().optional(),
    resumen: z.string(),
    paraQue: z.string(),
    cuandoConviene: z.string().optional(),
    vidrio: z.string().optional(),
    datos: z.array(z.string()).default([]),
    acabados: z.array(z.string()),
    perfiles: z
      .array(z.object({ codigo: z.string(), nombre: z.string(), ancho: z.number().optional(), alto: z.number().optional() }))
      .default([]),
    formulas: z
      .object({
        piezas: z.array(pieza),
        vidrio: z.object({ cant: z.number(), ancho: z.string(), alto: z.string(), nota: z.string().optional() }),
      })
      .optional(),
    pdf: z.object({ desde: z.number(), hasta: z.number() }).optional(),
    orden: z.number(),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).default([]),
  }),
});

const vidrios = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/vidrios' }),
  schema: z.object({
    nombre: z.string(),
    resumen: z.string(),
    variantes: z.array(z.string()),
    etiqueta: z.string(),
    orden: z.number(),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    lugar: z.string(),
    uso: z.string(),
    sistema: z.string(),
    resumen: z.string(),
    carpeta: z.string(), // carpeta en src/assets/obras
    orden: z.number(),
    necesidad: z.string(),
    solucion: z.string().optional(),
    materiales: z.array(z.string()).default([]),
  }),
});

export const collections = { series, vidrios, proyectos };
