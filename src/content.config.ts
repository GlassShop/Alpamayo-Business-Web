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
      .array(z.object({ codigo: z.string(), nombre: z.string(), ancho: z.number().optional(), alto: z.number().optional(), imagen: z.string().optional() }))
      .default([]),
    formulas: z
      .object({
        piezas: z.array(pieza),
        vidrio: z.object({ cant: z.number(), ancho: z.string(), alto: z.string(), nota: z.string().optional() }),
      })
      .optional(),
    pdf: z.object({ desde: z.number(), hasta: z.number() }).optional(),
    /** Portada de la ficha; si falta, se arma con los datos generales. */
    ficha: z
      .object({ etiqueta: z.string(), subtitulo: z.string(), texto: z.string(), claves: z.array(z.object({ valor: z.string(), texto: z.string() })), foto: z.string().optional(), fotoNota: z.string().optional(), perfilPortada: z.string().optional(), tipologias: z.boolean().default(false), corte45: z.boolean().default(false), calculadora: z.boolean().default(false) })
      .optional(),
    /** Trazado real de los perfiles (mm) para el visor 3D. */
    perfiles3d: z
      .array(z.object({ code: z.string(), name: z.string(), dims: z.string(), w: z.number(), h: z.number(), len: z.number(), sign: z.number(), polys: z.array(z.array(z.tuple([z.number(), z.number()]))) }))
      .optional(),
    acabados3d: z.record(z.string(), z.object({ rgb: z.tuple([z.number(), z.number(), z.number()]), gloss: z.number(), spec: z.number(), wood: z.boolean().optional() })).optional(),
    /** La serie con la que se compara; cada una aporta sus datos en `decidir`. */
    comparar: z.object({ serie: z.string() }).optional(),
    decidir: z
      .object({ eligela: z.string(), apertura: z.string(), vidrio: z.string(), corte: z.string(), hoja: z.string().optional(), favor: z.array(z.string()), ojo: z.array(z.string()), donde: z.array(z.string()) })
      .optional(),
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
    /** Ficha pública: listado y detalle de proyectos. */
    obra: z.object({
      orden: z.number(),
      categoria: z.enum(['Residencial', 'Multifamiliar', 'Comercial']),
      titulo: z.string(),
      lugar: z.string(),
      texto: z.string(),
      foto: z.string(),
      alt: z.string(),
      trabajo: z.string(),
      /** Lo que no se sepa se publica como "Por confirmar". */
      acabado: z.string().optional(),
      etiquetaAcabado: z.string().optional(),
      serieVidrio: z.string().optional(),
      encabezado: z.string().optional(),
      parrafos: z.array(z.string()).optional(),
      galeria: z.array(z.string()).optional(),
      cta: z.string().optional(),
    }),
    /** Paño de obra del Inicio (textos aprobados en el diseño). */
    panel: z
      .object({ orden: z.number(), corto: z.string(), titulo: z.string(), categoria: z.string(), lugar: z.string(), texto: z.string(), foto: z.string(), alt: z.string() })
      .optional(),
  }),
});

export const collections = { series, vidrios, proyectos };
