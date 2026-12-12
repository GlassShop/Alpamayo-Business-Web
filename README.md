# Vidriería Alpamayo — Business Web

Sitio web de Vidriería Alpamayo (distribuidor mayorista de vidrio y aluminio, Huaraz, desde 1995).
El diseño aprobado está en `design/` y las reglas de implementación en [`docs/implementar-diseno.md`](docs/implementar-diseno.md); ambos mandan sobre el plan inicial ([`docs/plan-rediseno-alpamayo.md`](docs/plan-rediseno-alpamayo.md)).

## Stack
Astro (salida estática) · TypeScript · CSS propio con variables · Canvas 2D (visor de perfiles) · GSAP ScrollTrigger (sistema de scroll) · `@fontsource` (IBM Plex).

## Comandos
```bash
npm install
npm run dev      # http://localhost:5500
npm run build    # genera dist/
npm run check    # astro check
npm run format   # prettier
```

## Dónde se edita qué
| Qué | Dónde |
| --- | --- |
| Contacto, equipo, WhatsApp | `src/data/empresa.ts` |
| Cifras (1995, 850+, 24–48 h, 12 series) | `src/data/cifras.ts` |
| Zonas de entrega y plazos | `src/data/zonas.ts` |
| Series de aluminio (perfiles, fórmulas) | `src/content/series/*.json` |
| Vidrios | `src/content/vidrios/*.json` |
| Proyectos (texto) y sus fotos | `src/content/proyectos/*.md` y `src/assets/obras/<carpeta>/` |
| Colores y medidas de diseño | `src/styles/tokens.css` |
| Fichas PDF por serie | `public/fichas/` (portada de Alpamayo + páginas del catálogo EDU) |

Ninguna página escribe cifras a mano: salen de `src/data` y `src/content`.

## Pendientes del negocio (no publicados hasta confirmarlos)
Cifra real de proyectos (850+ es `[VERIFICAR]`), marca de VLP46 y VLE47, mes de la alianza con EDU, certificados Qualanod/Qualicoat vigentes, URLs de redes, horario del almacén, enlace oficial y RUC del Libro de Reclamaciones (Indecopi), fotos propias (almacén, camión, perfiles), permiso de clientes para logos o testimonios.

## Créditos de imágenes
- Foto del nevado Alpamayo (`src/assets/marca/alpamayo.jpg`): Brad Mering, uso libre (Copyrighted free use), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Alpamayo.jpg). Los datos viven en `src/data/creditos.ts`.
