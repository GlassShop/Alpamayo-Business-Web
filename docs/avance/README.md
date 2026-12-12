# Avance del rediseño — 11 de diciembre de 2026

Rama `feature/redesign`. Capturas por fase en `fase-N/`: `-d` = escritorio 1280 px, `-m` = celular 390 px.

## Qué se hizo
| Fase | Resultado |
| --- | --- |
| 0 Preparación | Proyecto Astro nuevo, código viejo retirado, fotos reales movidas a `src/assets/`, logos de Corrales, Limatambo y Triplex y fotos de stock descartados. Prettier, `astro check`, `.gitignore`, sitemap. |
| 1 Base | `tokens.css` (mismos tokens de la app), fuentes IBM Plex locales, layout, header (menús desplegables, menú móvil, barra de progreso), footer, botón flotante de WhatsApp que se oculta sobre el footer. Datos en `src/data` y `src/content`. |
| 2 Inicio | Las 12 secciones del plan. Portada con los paños del logo en 3D (respaldo SVG en celular, sin WebGL o con movimiento reducido). |
| 3 Catálogo | Productos + 3 páginas, 10 series con plantilla propia, calculadora de cortes (20, 25, VT-62, MP-80), 10 fichas PDF con portada de Alpamayo. |
| 4 Distribución | Esquema interactivo de zonas con Huaraz seleccionado de entrada. |
| 5 Proyectos | Mosaico y 5 fichas (galería con lightbox, antes/después, teclado). |
| 6 Resto | Nosotros, Contacto (arma el mensaje de WhatsApp), Optimizador, Arma tu ventana, Privacidad, Términos, Libro de Reclamaciones, 404. |
| 7 Movimiento | GSAP (revelados, contadores, parallax, cintas), 3D de portada, visor 3D de perfiles, optimizador con piezas que caen, dibujo en vivo, View Transitions. |
| 8 Series | Las 10 series tienen página. 20, 25, VT-62 y MP-80 con perfiles y calculadora; 35, 3831, 42, 45, PB-71 y Maderacor con datos del catálogo y cotizar; VLP46 y VLE47 con su explicación. |

## Verificación (hecha)
- `astro build`: 33 páginas. `astro check`: 0 errores.
- Playwright a 1280 y 390 px en 20 rutas: **0 errores de consola**, **sin scroll horizontal**.
- Clics probados: pestañas, menú desplegable y móvil, calculadora, visor 3D, mapa, lightbox, formulario → WhatsApp.
- Prueba obligatoria de VT-62 (B = 1500, A = 1200): marco de hoja 757 y 1152 mm, vidrio 656 × 1051 mm, 1,38 m², 15,34 m de perfil. **Correcto**.
- Lighthouse en móvil (versión de producción): Inicio 92 / 99 / 96 / 100; serie VT-62 95 / 98 / 96 / 100; Vidrios 97 / 98 / 96 / 100; ficha El Pinar 94 / 98 / 96 / 100 (Rendimiento / Accesibilidad / Buenas prácticas / SEO). Otras rutas no se midieron una por una.

## Lo que no cumple el plan todavía (decidir)
1. **Largo del Inicio:** ~9 700 px en escritorio y ~15 500 px en celular; la meta era < 6 000 y < 9 000. Las dos demostraciones interactivas ocupan mucho. Decidir qué sección recortar o plegar.
2. **Imágenes de banco (Pexels/Unsplash/Mixkit):** no se usaron. No pude elegirlas ni verificar su licencia desde aquí. Hoy se usan fotos reales de obra, 2 fotos del catálogo EDU y dibujos SVG. Para sumar fotos de banco, pasar los archivos y se registran en `src/assets/stock/CREDITOS.md`.
3. **Mapa de Áncash:** es un esquema, no un mapa geográfico (no hay contornos provinciales en el repo); la página lo avisa. Si se quiere el mapa real, hay que conseguir un archivo de límites provinciales.
4. **Visor 3D:** dibuja una sección esquemática con el ancho y alto reales del perfil; no es la geometría real. Hace falta el dibujo del corte de cada perfil para mejorarlo.
5. **Calculadora:** solo dos hojas corredizas (el caso del plano). Las reglas de 3 a 8 hojas están en la app interna (`proyectos-recetas.md`) y no se llevaron aquí.
6. **Fichas por tipo de vidrio:** no hay (no existen en el catálogo). Solo fichas por serie.
7. **Plan de optimizador:** versión liviana (guillotina + recocido simple), sin hilo aparte ni secuencia de cortes paso a paso.
8. **Libro de Reclamaciones:** la página ofrece correo, WhatsApp y taller; falta el enlace oficial de Indecopi y razón social/RUC (aparece como aviso solo en desarrollo).
9. **Resto del checklist:** `[PENDIENTE]` solo en desarrollo; no hay enlaces a `#`.

## Pendientes del negocio
Ver sección 17 del plan y `README.md`: cifra real de proyectos (850+ está sin verificar y se publica tal cual), marca de VLP46/VLE47, mes de la alianza EDU, certificados Qualanod/Qualicoat vigentes, redes, horario, precios de referencia, fotos propias.
