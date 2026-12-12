# Plan de rediseño — Vidriería Alpamayo (Business Web)

> Versión 2 · 11 de diciembre de 2026 · rama de trabajo: `feature/redesign` (creada desde `main`, commit `d9a389f`).
> Este documento es la fuente única del rediseño. Reemplaza a todos los documentos anteriores.

---

## 0. Cómo usar este documento

- Léelo completo antes de escribir código. Trabaja **por fases** (sección 15), en orden, y no empieces una fase sin cerrar la anterior.
- Al terminar cada fase: abre el sitio en el navegador a **1280 px y a 390 px**, revisa la consola sin errores y marca las casillas de esa fase.
- **Usa todas las skills y plugins disponibles**, sin pedir permiso para cada uno. Como mínimo:
    - **Skills de diseño de frontend** antes de diseñar cada sección, para que el resultado se vea profesional y no de plantilla.
    - **Scrollcraft** (plugin `nateherk-design`, repositorio original `nateherkai/scroll-craft`, licencia MIT) para el ritmo del scroll en toda la web: que al bajar siempre pase algo y ninguna sección se sienta vacía. Instalación en Claude Code: `/plugin marketplace add nateherkai/scroll-craft` y luego `/plugin install nateherk-design` (si lo pide, `/reload-plugins`). Se usa con `/nateherk-design:scroll-craft` o describiendo la página. Úsalo **con nuestros propios recursos** (fotos, logo, maqueta aprobada): no actives su generación de imágenes o video con `KIE_AI_API_KEY`, porque cuesta dinero. Respeta la maqueta aprobada y este documento; Scrollcraft decide el ritmo, no cambia el diseño ni el tema claro.
    - **Playwright** para abrir cada página, probar los clics (menú, pestañas, optimizador, arma tu ventana, calculadora, visor 3D, WhatsApp) y tomar capturas.
    - La **skill de PDF** para leer `docs/plano-alpamayo.pdf` (perfiles, medidas y fórmulas).
    - **Lighthouse** para rendimiento y accesibilidad.
    - Cualquier otra skill o plugin que mejore el diseño, la animación o la calidad del código.
- **Muestra el avance:** al cerrar cada fase, guarda capturas en `docs/avance/fase-N/` (escritorio 1280 px y celular 390 px de cada página tocada) y escribe en `docs/avance/README.md` qué se hizo, qué falta y qué decidir. Así el dueño revisa sin tener que preguntar.
- Si algo de este documento choca con lo que pide el dueño en el momento, manda lo que pide el dueño; luego se actualiza este documento.
- **Nada de datos inventados.** Lo que no esté aquí o no lo confirme el negocio va como `[PENDIENTE: …]` visible solo en desarrollo, nunca publicado.

---

## 1. Qué es Vidriería Alpamayo

**En una frase:** distribuidor mayorista de vidrio y aluminio para toda la región Áncash, con sede en Huaraz desde 1995, que además fabrica e instala.

| Tema | Dato |
| --- | --- |
| Negocio principal | Venta mayorista de vidrio, perfiles de aluminio y accesorios. |
| Negocio secundario | Fabricación e instalación (ventanas, mamparas, fachadas, muro cortina). Va en segundo plano. |
| Servicio: optimización de corte | Para quien **ya tiene su propia plancha** (comprada en otro lado o sobrante): la trae con su **lista de medidas**, Alpamayo la pasa por su **optimizador de cortes** para aprovecharla al máximo con la menor merma, y la **corta** según ese plan. Se cobra **solo el corte** (precio según el trabajo). Si el vidrio se compra en Alpamayo, el corte va como parte de la venta. |
| Cómo vende el vidrio | Por **pie²** (o m²), cortado a medida, con dos listas de precio: **pública** y **vidriero**. También **planchas enteras** (por ejemplo 214 × 330 cm), que se cortan normalmente si el cliente lo pide. Además, espejos. |
| Visitas técnicas | Se agendan visitas para medir en obra antes de cotizar proyectos. |
| Sedes | Taller y almacén en Huaraz, con stock por sede. |
| Clientes | Vidrieros e instaladores, ferreterías, ingenieros y constructoras, arquitectos. El cliente final (familias) no es el foco. |
| Zona | Toda Áncash. **No Lima.** |
| Entrega | Pedido listo en 1–2 h. Reparto propio **el mismo día en Huaraz y Carhuaz**. Resto de Áncash por transportista de ruta: **24 h, máximo 48 h**. |
| Alianza | **EDU HOLDING** (grupo de Lima), desde **2026** (mes por confirmar). Toda la línea de aluminio (series y colores) viene de ellos. Hay permiso para usar su catálogo, fotos y datos. |
| Marcas de aluminio | **Euro** (serie básica de alta gama), **Hermeti-K** (serie europea termoacústica), **Maderacor** (tacto madera). |
| Otros proveedores | Corrales, Limatambo y Triplex **no se muestran en ningún lugar** del sitio (convenio con EDU). |
| Fundación | 1995, por Yrma Giraldo y Jorge Guillen, en Huaraz. |
| Equipo de dirección | Yrma Giraldo y Jorge Guillen (fundadores y directores), Jorge Giraldo (jefe de proyectos), Yuri Guillen (responsable comercial). |
| Contacto | WhatsApp y teléfono +51 960 389 601 · vidrieriaalpamayo@gmail.com · Taller: Jr. Lucar y Torre 414, Huaraz · Almacén: Los Libertadores 235, Huaraz. |
| Pagos | Transferencia (BCP, BBVA, Interbank, Banco de la Nación), Yape, Plin. |
| Redes | `[PENDIENTE: URLs reales; mostrar solo las que existan]` |

### Catálogo de producto (fuente: `docs/plano-alpamayo.pdf` y catálogo actual)

**Vidrios**

| Tipo | Variantes |
| --- | --- |
| Templado | 6 · 8 · 10 · 12 mm |
| Laminado | 4+4 · 6+6 · 8+8 mm |
| Insulado (DVH) | 12 · 16 · 20 mm |
| Reflejante | Plateado · bronce · azul · verde |
| Polarizado | Gris · bronce · azul |
| Catedral | Incoloro · amarillo · verde · azul |
| Arenado / esmerilado | 4 · 6 mm · total o parcial |
| Texturizado | 4 · 6 mm |

**Aluminio** (páginas del PDF entre paréntesis)

| Marca | Serie | Uso | PDF |
| --- | --- | --- | --- |
| Euro | 20 | Ventana corrediza | 10–11 |
| Euro | 25 | Mampara corrediza | 12–13 |
| Euro | 35 | Puerta batiente | 14–15 |
| Euro | 3831 | Ventana proyectante económica | 16–17 |
| Euro | 42 | Ventana proyectante | 18–19 |
| Euro | 45 | Muro cortina | 20–22 |
| Hermeti-K | VT-62 | Ventana corredera | 24–26 |
| Hermeti-K | MP-80 | Mampara corredera | 27–29 |
| Hermeti-K | PB-71 | Puerta batiente | 30–32 |
| Maderacor | — | Perfiles tacto madera | 33–36 |
| `[CONFIRMAR marca]` | VLP46 | Ventana practicable: batiente, oscilante u oscilobatiente, cada una normal (vidrio 6–8 mm) o insulada (hasta 22 mm) | No está en el PDF de EDU; datos en `Alpamayo-FrontEnd/docs/proyectos-recetas.md`, sección 4.1 |
| `[CONFIRMAR marca]` | VLE47 | Puerta plegadiza | No está en el PDF de EDU; datos en `Alpamayo-FrontEnd/docs/proyectos-recetas.md`, sección 4.2 |

Aluminio convencional (barras, platinas, tubos, ángulos, rieles, perfiles de ducha, etc.): PDF 37–64.

**Acabados:** Euro mate y negro mate (anodizados); euro white y euro black (pintura electrostática). En Hermeti-K se suman Maderacor y **Grafito Europeo (color nuevo, etiqueta «Nuevo»)**.

**Certificación:** el aluminio Euro tiene los sellos **Qualanod** (anodizado) y **Qualicoat** (pintura) a nombre del fabricante. Los certificados del PDF dicen «válido hasta el 31.12.2025»: **pedir los vigentes a EDU HOLDING antes de publicarlo**. Se dice «Aluminio Euro con certificación europea Qualanod y Qualicoat», nunca «procesos certificados de Alpamayo».

---

## 2. Diagnóstico sincero del repositorio

### Qué pasó

El sitio se diseñó varias veces, en ramas distintas, sin una dirección fija: tema oscuro en `main`, tema claro en `Feature/proof`, giro mayorista en `feature/proof-02`, y luego una versión hecha sobre la marcha que se descartó. Cada intento cambió el estilo, el mensaje y hasta las cifras. Por eso se empieza de cero con una dirección única (este documento).

### Estado de las ramas (11 de diciembre de 2026)

| Rama | Estado | Contenido | Qué hacer |
| --- | --- | --- | --- |
| `main` = `develop` | Oficial (2 de junio) | Tema oscuro, mensaje de **instalador** («Soluciones en vidrio & aluminio», «Áncash y Lima»). Inicio, Nosotros, Proyectos, 5 fichas de obra. | Base de `feature/redesign`. |
| `feature/proof-02` | **Sin fusionar**, 2 commits sobre main | Giro mayorista: Productos y Distribución. Tiene relleno («Dato pendiente»), enlaces muertos, fotos de stock, visor 3D decorativo. | Solo como referencia de textos. No fusionar. |
| `Feature/proof` (F mayúscula) | **Sin fusionar**, 47 commits atrás de main | Experimento en tema claro. | Archivar o borrar. |
| `feature/proof`, `feature/project`, `feature/about-us`, `Feature/UI` | Ya fusionadas | — | Borrar. |
| `feature/redesign` | **Nueva**, desde main | — | Aquí se hace todo el rediseño. |

### Problemas de `main`

1. **Mensaje equivocado:** vende instalación «en Áncash y Lima». El negocio es distribución mayorista en Áncash.
2. **Cifras que no coinciden entre versiones:** main dice 20+ años, 500+ proyectos, 100% garantía; otras ramas dicen 31 años, 850+. Hay que fijar una sola versión verificada (sección 10).
3. **Logos de Corrales, Limatambo y Triplex** en «empresas con las que trabajamos». Fuera.
4. **Fotos de stock y renders** presentados como trabajo propio (casa moderna del hero, rascacielos). Fuera.
5. **Imágenes pesadas:** ~60 MB de imágenes; varias de 2–3,3 MB (`shower.jpg`, `partitions.jpg`, `house-plano.png`, `sideway-left.jpg`…). El repositorio pesa ~69 MB.
6. **Header y footer cargados con JavaScript** (`components.js` hace `fetch` de `partials/*.html`): aparecen tarde, no funcionan abriendo el archivo directo, Google los lee peor, y los enlaces se resuelven a rutas absolutas en tiempo de ejecución.
7. **CSS muy grande y por página** (`site.css` ~44 KB, `index.css` ~37 KB, `nosotros.css` ~35 KB) con estilos repetidos y algunos estilos en línea.
8. **Nombres de ramas con mayúsculas mezcladas:** `Feature/proof` y `feature/proof` son ramas distintas en GitHub pero chocan en macOS (no distingue mayúsculas).

### Lo que sí sirve y se conserva

- Las **fotos reales** de obras (El Pinar, Plaza de Armas, Shilla fachada, Shilla mamparas, Confraternidad Sur) y del **equipo** (dirección y equipo frente a la tienda).
- Los **textos de las fichas de proyecto** (necesidad, transformación, ubicación).
- La idea de **galería con lightbox** y de **antes/después**.
- El **historial ordenado** con Conventional Commits.
- El **catálogo de EDU** (`docs/plano-alpamayo.pdf`) con cortes, medidas y fórmulas.

---

## 3. Decisiones

| Decisión | Motivo |
| --- | --- |
| **Empezar de cero** en `feature/redesign`, con estructura nueva. | El código actual mezcla tres direcciones de diseño. |
| **Astro** como framework. | Componentes (header, footer, tarjetas) escritos una vez; páginas de series y proyectos generadas desde datos; salida HTML estática y muy rápida; JavaScript solo donde hace falta (3D, calculadora). |
| **HTML/CSS/JS dentro de Astro**, sin framework de UI (sin React). | No hace falta para este sitio; menos peso. |
| **3D solo en dos lugares** con propósito: portada y visor de perfiles. | Impacto sin volver pesada la página. |
| **Mismo sistema de diseño que la app interna** (`Alpamayo-FrontEnd`). | Una sola marca: la web, la app y los documentos impresos se reconocen como la misma empresa. |
| **Mostrar lo que la empresa ya hace con su sistema:** optimizador de cortes y armado de ventanas, en versión pública. | Son ventajas reales que ninguna vidriería de la zona muestra, y convierten la visita en una cotización. |
| **Una sola fuente de datos** (colecciones de contenido). | Que ninguna cifra o serie se contradiga entre páginas. |
| **Español** primero; inglés en fase 2. | El cliente es de Áncash. La i18n que existía en `Feature/UI` se retoma después. |
| **Publicación aparte**, cuando haya hosting y dominio. | El rediseño termina con el sitio listo y probado en local. |

---

## 4. Stack técnico

| Capa | Elección | Notas |
| --- | --- | --- |
| Framework | **Astro** (versión estable más reciente) | Salida estática (`output: 'static'`). |
| Lenguaje | TypeScript en datos y scripts | Tipos para los esquemas de contenido. |
| Estilos | CSS propio con variables (`tokens.css`) + estilos con alcance por componente de Astro | Sin Tailwind para mantenerlo simple y legible. |
| Animación | **GSAP + ScrollTrigger** | Solo `transform` y `opacity`. |
| 3D | **Three.js** como isla (`client:visible`) | Portada y visor de perfiles. |
| Imágenes | `astro:assets` (`<Image>` / `<Picture>`) | Genera WebP/AVIF y tamaños responsive. |
| Fuentes | `@fontsource` (sin depender de Google en tiempo de carga) | IBM Plex Sans (400, 500, 600) e IBM Plex Mono (400, 500), las mismas de la app. |
| SEO | `@astrojs/sitemap`, meta por página, datos estructurados `LocalBusiness` | — |
| Calidad | Prettier, `astro check` | — |
| Hosting (luego) | Cloudflare Pages | Ver sección 16. |

---

## 5. Estructura del proyecto

```
alpamayo-business-web/
├── astro.config.mjs
├── package.json
├── README.md
├── docs/
│   ├── plan-rediseno-alpamayo.md      ← este documento
│   └── plano-alpamayo.pdf             ← catálogo EDU
├── public/
│   ├── fichas/                        ← PDFs por serie y por vidrio
│   ├── favicon.svg
│   └── og-image.jpg
└── src/
    ├── assets/
    │   ├── brand/                     ← logo (svg o png optimizado)
    │   ├── obras/<slug>/              ← fotos reales por proyecto
    │   ├── equipo/
    │   └── productos/
    ├── content/
    │   ├── config.ts                  ← esquemas (zod)
    │   ├── series/*.json              ← una por serie
    │   ├── vidrios/*.json
    │   ├── accesorios/*.json
    │   └── proyectos/*.md             ← una por obra
    ├── data/
    │   ├── empresa.ts                 ← contacto, horario, redes
    │   ├── cifras.ts                  ← cifras verificadas
    │   ├── zonas.ts                   ← cobertura y plazos
    │   └── faq.ts
    ├── components/
    │   ├── layout/   Header.astro · Footer.astro · Seo.astro
    │   ├── ui/       Button · Tag · SectionHead · Card · Table · Chip
    │   ├── home/     Hero · StatsStrip · ProductTabs · Feature · HowToBuy · Coverage · Works · Partner · Payments · FinalCta
    │   ├── catalog/  SeriesCard · ProfileTable · CutCalculator · ProfileViewer3D
    │   └── projects/ BeforeAfter · Gallery · Lightbox
    ├── layouts/
    │   └── BaseLayout.astro
    ├── pages/
    │   ├── index.astro
    │   ├── productos/index.astro · vidrios.astro · aluminios.astro · accesorios.astro
    │   ├── series/[slug].astro
    │   ├── calculadora.astro
    │   ├── optimizador.astro
    │   ├── arma-tu-ventana.astro
    │   ├── distribucion.astro
    │   ├── proyectos/index.astro · [slug].astro
    │   ├── nosotros.astro
    │   ├── contacto.astro
    │   ├── legal/privacidad.astro · terminos.astro · reclamaciones.astro
    │   └── 404.astro
    ├── scripts/
    │   ├── motion.ts                  ← GSAP: revelados, contadores, carrusel
    │   ├── hero-3d.ts
    │   └── calculator.ts
    └── styles/
        ├── tokens.css
        ├── base.css
        └── utilities.css
```

Reglas: un componente por archivo; nada de estilos en línea salvo valores calculados; nombres de archivo en inglés para código y en español para rutas públicas (`/productos`, `/series/vt-62`).

---

## 6. Orden en Git

- **Ramas en minúsculas siempre**, con guiones: `feature/redesign`, `feature/redesign-home`, `fix/calc-format`.
- Trabajo diario en `feature/redesign` (o sub-ramas que se fusionan a ella). Al terminar: PR `feature/redesign` → `develop` → `main`.
- **Conventional Commits**, como hasta ahora: `feat(home): …`, `refactor(catalog): …`, `chore(assets): …`.
- Un commit por cambio con sentido; nada de commits gigantes «cambios varios».
- **Limpieza** (cuando el dueño lo apruebe): borrar en GitHub `feature/proof`, `feature/project`, `feature/about-us`, `Feature/UI` (ya fusionadas) y archivar/borrar `Feature/proof`. Conservar `feature/proof-02` solo como referencia hasta terminar el rediseño.
- `.gitignore`: `node_modules/`, `dist/`, `.astro/`, `.DS_Store`, `.idea/`.
- Imágenes: subir solo originales razonables (≤ 2.500 px de lado, JPG calidad 85); Astro genera las versiones optimizadas.

---

## 7. Dirección de diseño: «Muro cortina»

### Lo primero: que la página consiga clientes

La versión anterior tenía estilo, pero era ambigua: no decía en un vistazo qué vende Alpamayo ni qué hacer. Toda la dirección visual está al servicio de esta regla:

- **Prueba de los 5 segundos:** quien entra debe entender sin hacer scroll **quiénes somos** (distribuidor de vidrio y aluminio), **para quién** (quien construye en Áncash: vidrieros, instaladores, constructoras, arquitectos) y **qué hacer ahora** (cotizar).
- **Una sola acción principal en todo el sitio:** «Cotizar por WhatsApp». Siempre en rojo, siempre visible (portada, header, final de cada sección importante, botón flotante). Las demás acciones («Ver catálogo», «Ver proyectos») son secundarias y nunca rojas.
- **Cada sección responde una objeción** del comprador: ¿tienen lo que necesito? (Productos) · ¿me llega? (Distribución) · ¿cómo compro? (3 pasos) · ¿son serios? (obras, EDU HOLDING, años) · ¿cuánto material necesito? (calculadora).
- **El 3D y las animaciones guían hacia el botón**, no adornan: la portada impacta y el botón está ahí; las secciones se revelan llevando la vista al siguiente paso.
- **Textos cortos y concretos**: números, plazos, espesores, series. Nada de frases genéricas («calidad y confianza», «soluciones integrales»).

### Estilo

**Interactivo, intuitivo y formal.** Referencia: marcas premium de sistemas de aluminio. Arquitectura, datos técnicos, mucho aire.

**Una sola marca con el sistema interno.** La web y la app de gestión (`Alpamayo-FrontEnd`, ver su `docs/rediseno.md`) usan el mismo sistema de diseño: misma tipografía, mismos colores, mismo recurso propio (los paños del logo). Quien vea la web y luego reciba una proforma impresa de la app debe sentir que es la misma empresa. Los tokens de esta sección se copian de `Alpamayo-FrontEnd/src/styles.css`.

### Tipografía

La app usa **IBM Plex Sans** (decidido el 8 de diciembre de 2026: aire técnico e industrial, cifras tabulares, distinta de la mayoría de webs con Inter). La web usa la misma familia, más **IBM Plex Mono** (de la misma superfamilia) para los datos técnicos.

| Uso | Fuente | Detalle |
| --- | --- | --- |
| Títulos | **IBM Plex Sans** 600 | Grandes y apretados: interletrado −0,02 em, interlineado 1,05. |
| Texto | **IBM Plex Sans** 400 / 500 | 16–18 px, interlineado 1,55; máximo 80 caracteres por línea. |
| Datos técnicos | **IBM Plex Mono** 400 / 500 | Espesores, series, códigos, medidas, plazos y etiquetas de sección («01 — Productos»). |

- Todas las cifras con `font-variant-numeric: tabular-nums`.
- Etiquetas en minúscula normal, no en MAYÚSCULAS espaciadas (regla de la app). Excepción: la etiqueta mono de sección puede ir en mayúsculas pequeñas.
- Escala de títulos: 72 / 44 / 30 / 22 px en escritorio; 40 / 30 / 24 / 20 px en celular. Solo pesos 400, 500 y 600.

### Color (`tokens.css`, mismos nombres que la app)

| Token | Valor | Uso |
| --- | --- | --- |
| `--al-ink` | #1d2327 | Texto principal, secciones oscuras |
| `--al-ink-deep` | #14181b | **Solo web:** portada y CTA final oscuros |
| `--al-ink-muted` | #5b6670 | Texto secundario (5,9:1 sobre blanco) |
| `--al-ink-faint` | #696f75 | Ayudas y marcadores de posición |
| `--al-aluminio` | #b6b5b8 | El plateado del logo: paños y detalles, nunca texto |
| `--al-line` | #e3e6e8 | Bordes y divisores |
| `--al-line-strong` | #cfd4d8 | Bordes de campos y de lo que se puede tocar |
| `--al-surface` | #ffffff | Fondo base y tarjetas |
| `--al-page` | #f4f5f6 | Secciones alternas |
| `--al-brand` | #ec1420 | El rojo exacto del logo: logo, paños, indicador activo. Nunca texto ni fondos grandes |
| `--al-primary` | #c8101b | **El botón principal** («Cotizar por WhatsApp»), uno por pantalla (5,9:1 con texto blanco) |
| `--al-primary-hover` | #a90d17 | Hover del botón principal |
| `--al-glass` | #e6eef1 | Relleno de vidrio dibujado (planchas, ventanas, calculadora) |
| `--al-glass-edge` | #9fb4bd | Borde de vidrio dibujado |
| `--al-success` / `--al-warning` / `--al-danger` / `--al-info` | #1f7a4d / #9a5b00 / #a8201a / #2c6283 | Solo con significado (en stock, merma alta, error, información) |

Regla **60-30-10**: 60% blancos y grises de aluminio, 30% tinta, ≤10% rojo. Nunca fondos rojos de sección. La página debe verse bien aunque se quitara el rojo.

### El recurso propio: los paños del logo

El logo son paños inclinados, rojos y plateados, como planchas de vidrio vistas en ángulo. Es el único adorno propio de la marca y se usa poco, igual que en la app:

- En la **portada**, convertidos en 3D (sección 8).
- Como **indicador** de la sección activa del menú y de la etiqueta de sección (un paño rojo pequeño inclinado).
- En la **carga** de la calculadora y del optimizador: los paños se encienden uno tras otro (la misma animación de arranque de la app, ciclo de 1,2 s).

Fuera de esos lugares, nada de paños, rayados ni decoraciones.

### Espaciado y forma

- Contenedor centrado de **1240 px** con **48 px** de margen lateral (20 px en celular).
- 112 px entre secciones en escritorio, 72 px en celular.
- Radios como en la app: 999 px en chips, 6 px en campos y botones, 10 px en tarjetas, 12 px en lo que flota, 2 px en los paños. Bordes de 1 px en `--al-line`; sombra solo en lo que flota. **Sin** biseles, efecto esmerilado, tramas de puntos ni degradados rosados.
- Secciones numeradas con etiqueta mono y un paño rojo pequeño: `01 — Productos`, `02 — Optimizamos tu corte`, etc.

### Componentes base

Botón principal (rojo), botón secundario (borde), botón sobre oscuro (borde blanco), etiqueta/tag mono, chip seleccionable (espesor, acabado), tarjeta de producto, tarjeta de obra (foto alta + degradado + texto), tabla técnica (clave en sans, valor en mono), encabezado de sección, franja de cifras, acordeón de FAQ con ícono +/− propio.

---

## 8. Movimiento y 3D

### Reglas

**La página es estática por dentro, pero nunca debe sentirse quieta.** Siempre hay algo vivo en pantalla, con calma y elegancia, como el reflejo de la luz sobre un vidrio. El reto es que se sienta viva sin dejar de ser formal.

- **Vida ambiental (continua, muy sutil):** los paños 3D de la portada flotan despacio aunque nadie toque nada; el reflejo de luz de los vidrios sigue al cursor; la cinta técnica y el carrusel de pagos avanzan lento. Velocidad baja, amplitud pequeña: se nota, no distrae.
- **Movimiento ligado al scroll:** parallax suave entre capas (foto, texto, paños), secciones que se fijan mientras su contenido cambia (productos, cómo comprar), barra de progreso fina con el rojo de marca. El visitante siente que su scroll mueve la página.
- **Respuesta a cada acción:** todo lo que se puede tocar reacciona (hover, presionado, foco) en 150–200 ms. Nada parece una imagen pegada.
- **Entradas:** cada bloque aparece una vez al llegar a él (200–800 ms; hasta 1,4 s la portada), con salida suave, **sin rebotes ni giros**.
- **Técnica:** solo `transform` y `opacity`; 60 fps en un celular de gama media; el 3D y lo continuo se pausan cuando no están en pantalla.
- **`prefers-reduced-motion`:** se apaga todo lo continuo y las entradas son simples apariciones.
- **Prueba:** si una animación distrae, marea o hace esperar, se quita. Si una sección se ve como una foto fija, le falta vida.

### Unidad, fondo y color (decisión del dueño, 12 de diciembre)

La maqueta aprobada está en el lienzo de diseño (Inicio y 8 páginas internas). Reglas que se aplican a toda la web:

- **Fondo claro y limpio.** Un solo fondo continuo (#f6f7f8 con un degradado casi imperceptible), sin cortes duros entre secciones. **Nada de piezas flotando ni bandas de montaña desenfocadas detrás del contenido**: se probaron y se descartaron porque distraen, se ven decorativas y le quitan formalidad. La unidad viene del ritmo: mismos márgenes, misma tipografía y transiciones suaves al hacer scroll (Scrollcraft y GSAP ScrollTrigger).
- **Hilo rojo.** Una línea fina, como el láser de corte, baja por el margen izquierdo; un punto rojo la recorre con el scroll y cada sección tiene su nodo con número y nombre. Se oculta en pantallas de menos de 1380 px.
- **El rojo es para actuar.** Rojo solo en los botones de acción (Cotizar, WhatsApp), en el motivo de los paños del logo (uno por pantalla) y en los indicadores de progreso (hilo, línea de tiempo). Títulos sin punto rojo, etiquetas y enlaces en gris o tinta, cinta de la portada en tinta (#1d2327).
- **Nada que parezca hecho por IA.** Fotos reales de obras, equipo y taller; renders 3D de catálogo y cuadros de color fueron reemplazados. Los tipos de vidrio se muestran en corte, como ficha técnica.
- **Perfil de aluminio en 3D (ficha de serie).** Tramo del perfil con la sección real trazada del catálogo EDU (6003 y 6001 para la VT-62), con material metálico, se gira arrastrando y cambia entre los 6 acabados junto con la ventana. En la maqueta está hecho en Canvas 2D sin librerías; en la web puede usarse Three.js con MeshPhysicalMaterial si se ve igual o mejor, nunca de plástico.
- **Tipologías que se arman solas.** En la ficha de serie, el marco se dibuja, las hojas caen y las corredizas se deslizan; pasa sola de C/C a F/C y F/C/C/F cada 5 segundos.

### Interactivo e intuitivo, sin perder lo formal

- **Interactivo** = el visitante hace algo y la página responde con información útil (gira un perfil, mueve medidas, ve cómo se optimiza su vidrio, toca su provincia). No es interactivo un efecto que solo se mira.
- **Intuitivo** = cada control dice lo que hace, con valores de ejemplo ya cargados para que el resultado se vea sin escribir nada.
- **Formal** = colores sobrios, movimiento suave y corto, nada que gire sin motivo.

### Los momentos 3D

1. **Portada — los paños del logo en 3D (Three.js).** Al cargar, los paños del logo (vidrio rojo y vidrio plateado, con reflejos reales y canto visible) llegan flotando y se ensamblan en el logo de Alpamayo; luego se abren en perspectiva y se convierten en la fachada de un muro cortina. Al mover el mouse la composición gira 2–3°; al hacer scroll, los paños se separan levemente y dan paso a la siguiente sección. Es el mismo recurso que la app usa al arrancar, ahora en 3D: identidad de marca en lugar de un edificio genérico. **Respaldo:** en celular o equipos lentos, una imagen fija de la composición final. Peso máximo del 3D: ~300 KB comprimido.
2. **Visor de perfiles (páginas de serie).** El perfil real de la serie (corte dibujado en SVG con las medidas del PDF y extruido con `ExtrudeGeometry`), que el cliente gira, con selector de acabado (euro mate, negro mate, white, black, Maderacor, Grafito Europeo «Nuevo») y botón «Ver en ventana». Carga solo al entrar en pantalla.

### Animaciones con GSAP

| Dónde | Qué pasa |
| --- | --- |
| Header | Transparente sobre la portada; al bajar, fondo sólido con sombra suave. |
| Títulos de portada | Entran línea por línea con máscara. |
| Secciones | Suben 24 px y aparecen; tarjetas en cascada (80 ms). |
| Cifras | 850+ y 24–48 h cuentan desde 0. **El año 1995 no se anima.** |
| Productos | Pestañas Vidrio / Aluminio / Accesorios con cambio suave de foto, texto y tabla. |
| Tarjetas | Hover: suben 4 px, sombra crece, foto zoom 1,04, reflejo de luz diagonal. |
| Cómo comprar | Línea roja que se dibuja de izquierda a derecha; los 3 pasos entran uno tras otro. |
| Obras | Antes/después que se mueve solo una vez como pista. |
| Pagos | Carrusel lento (~40 s por vuelta), logos a la misma altura (28 px), gris → color en hover, pausa en hover. |
| Mapa | Zonas que se pintan una tras otra; Huaraz seleccionado de entrada. |
| Optimizador | Las piezas caen y se acomodan sobre la plancha (300 ms, como en la app); la merma baja con un contador. Es el momento más vistoso de la web y tiene sentido: muestra el trabajo real. |
| Arma tu ventana | El dibujo de la ventana (vidrio en marco de aluminio) cambia en vivo al elegir hojas, medidas y color. |
| Entre páginas | View Transitions de Astro, fundido de ~250 ms. |

---

## 9. Páginas y contenido

Cada página tiene **su propia portada**; ninguna repite foto ni molde.

### Inicio (`/`)

1. **Portada oscura** con los paños del logo en 3D. Etiqueta mono «DISTRIBUIDOR MAYORISTA · HUARAZ · DESDE 1995». Título «Vidrio y aluminio por mayor para toda Áncash.» Subtítulo con entregas y EDU HOLDING. Botones «Cotizar por mayor» y «Ver catálogo técnico». Abajo, cinta técnica en movimiento (espesores, series, «Grafito Europeo — nuevo»).
2. **Cifras** en franja grafito: 1995 · 850+ · 24–48 h · 12 series (todas verificadas, sección 10).
3. **01 — Productos:** pestañas Vidrio / Aluminio / Accesorios con foto, texto y tabla técnica en mono.
   Debajo, una franja de **tres servicios**: Venta por mayor · Corte y optimización de tu vidrio (con costo) · Fabricación e instalación.
4. **02 — Optimizamos tu corte:** demostración interactiva del optimizador. Una lista de piezas de ejemplo (editable: ancho × alto × cantidad) y una plancha de 214 × 330 cm dibujada como vidrio; al pulsar «Optimizar», las piezas se acomodan y aparecen planchas usadas y merma («3 → 2 planchas · merma 18 % → 7 %»). Texto: «¿Tienes tu propia plancha? Tráela con tu lista de medidas: la optimizamos para aprovecharla al máximo y te cobramos solo el corte.» Si compra el vidrio en Alpamayo, el corte va como parte de la venta. Botón «Enviar mi lista por WhatsApp». Usa el mismo algoritmo de la app (guillotina con Best Fit Decreasing; `Alpamayo-FrontEnd/docs/optimizador-cortes.md`), en versión liviana.
5. **03 — Arma tu ventana:** versión pública del cotizador de proyectos de la app. Qué es (ventana, mampara, puerta, muro cortina) → cómo abre → serie → medidas (cm) → hojas → color → vidrio, con el **dibujo en vivo** de la ventana. Sin precios: al final, «Cotizar este proyecto» envía todo armado por WhatsApp y ofrece «Agendar una visita técnica para medir».
6. **04 — Fabricamos e instalamos:** foto a todo lo alto y texto breve (foto real de obra o, si se usa banco, solo como ilustración del servicio).
7. **05 — Herramientas para profesionales:** calculadora de cortes de perfiles, visor 3D y fichas PDF.
8. **06 — Distribución:** lista de zonas con punto rojo (reparto propio, mismo día) o punto vacío (transportista, 24–48 h).
9. **07 — Cómo comprar:** 01 Cotiza · 02 Confirma · 03 Recibe, con botón «Empezar mi cotización».
10. **08 — Obras:** tres tarjetas altas con fotos reales y enlace a Proyectos.
11. **Respaldo EDU HOLDING:** Euro · Hermeti-K · Maderacor.
12. **Carrusel de pagos.**
13. **CTA final** oscuro: «Cotiza por mayor en un solo mensaje» + WhatsApp.
14. **Footer.**

Meta: < 6.000 px de alto en escritorio, < 9.000 px en celular (las dos demostraciones interactivas ocupan espacio, pero cada una reemplaza párrafos de texto).

### Productos (`/productos`, `/productos/vidrios`, `/productos/aluminios`, `/productos/accesorios`)

- Portada clara (niebla) con una plancha de vidrio y un perfil en primer plano; sin foto oscura.
- Índice con las tres líneas. Cada línea en su página, con filtros por uso (mampara, ventana, puerta, fachada, división).
- Vidrios: tarjeta por tipo con foto real, chips de espesor/color, «Agregar a mi lista», ficha PDF.
- Aluminios: series agrupadas por marca; cada tarjeta lleva a `/series/<slug>`.
- Meta: < 4.000 px por página.

### Serie (`/series/<slug>`, generada desde `src/content/series`)

Nombre y marca · uso · foto armada · **visor 3D** · acabados · datos técnicos · tabla de perfiles (código, nombre, medidas, dibujo del corte) · **calculadora de cortes** con las fórmulas de esa serie · «Agregar a mi lista» · **ficha PDF** (páginas de esa serie del catálogo EDU con portada de Alpamayo). Título SEO propio, por ejemplo «Serie VT-62 Hermeti-K: ventana corredera termoacústica | Vidriería Alpamayo, Huaraz». Empezar por **20, VT-62 y MP-80**.

Cada serie se **explica en lenguaje claro**, como lo haría un asesor en el mostrador, en bloques cortos:

- **Para qué sirve:** qué se fabrica con ella (ventana corrediza, mampara, puerta, muro cortina).
- **Cuándo conviene:** en qué obra o presupuesto encaja y frente a qué otra serie (por ejemplo, «Serie 20 para ventanas económicas; VT-62 cuando se necesita aislamiento térmico y acústico»).
- **Cómo abre:** con un pequeño dibujo de la apertura (corrediza, proyectante, batiente, oscilobatiente, plegadiza).
- **Qué vidrio admite:** espesores y tipos.
- **Qué incluye el sistema:** perfiles, accesorios principales y acabados disponibles.
- **Preguntas frecuentes de esa serie.**

Las series VLP46 (ventana practicable, con sus seis tipos) y VLE47 (puerta plegadiza) también tienen su página. Mientras no estén cargadas en el catálogo de la app ni tengan precios, se muestran con su explicación y el botón de cotizar, sin calculadora.

### Calculadora (`/calculadora`)

Elegir serie → ancho B y alto A del vano (en **cm** por defecto, como en la app, con opción de mm; internamente todo en mm) → cantidad → lista de cortes, vidrio y metros totales de perfil → «Cotizar esto» por WhatsApp con el cálculo. Ver sección 11.

### Distribución (`/distribucion`)

- Portada: el **mapa de Áncash grande** sobre grafito, interactivo (provincias clicables, Huaraz seleccionado de entrada).
- Al tocar una provincia: reparto propio o transportista y plazo, con «Cotizar para esta zona».
- Condiciones mayoristas, recojo en almacén, horario.
- **Sin** comparaciones contra «vidrierías tradicionales» (las vidrierías son clientes).

### Proyectos (`/proyectos`, `/proyectos/<slug>`)

- Portada en mosaico de obras reales (sin título sobre foto oscura).
- Fichas generadas desde `src/content/proyectos`: necesidad → solución → materiales usados (enlazados al catálogo) → galería con lightbox → antes/después.
- Obras: El Pinar, Plaza de Armas (Place), Shilla fachada, Shilla mamparas, Confraternidad Sur. **No** incluir «La Molina Residence» ni ninguna obra no verificada.

### Nosotros (`/nosotros`)

- Portada: la **foto del equipo frente a la tienda** (solo aquí).
- Historia breve: de taller de instalación (1995) a distribuidor regional; alianza EDU HOLDING (2026).
- Equipo de dirección con fotos reales.
- Solo afirmaciones verificables (sección 10). Sin renders ni fotos de stock.

### Contacto / Cotizar (`/contacto`)

Formulario corto: tipo de cliente (vidriero o instalador · constructora o ingeniero · arquitecto · particular), nombre o razón social, RUC (opcional), provincia, productos y cantidades, comentarios → abre WhatsApp con el mensaje armado. Datos de contacto, mapa, horario.

### Servicio de optimización (`/servicios/optimizacion`) y Arma tu ventana (`/arma-tu-ventana`)

**Decisión del dueño (11 de diciembre): el cliente NO usa un optimizador en la web.** La optimización es un servicio que hace Alpamayo: el cliente solo manda su lista de medidas por WhatsApp y Alpamayo arma el plan de corte, corta y cobra solo el corte. No construir ninguna herramienta donde el cliente cargue medidas. La página explica el servicio, muestra la animación de la plancha cortándose (la misma del fondo de inicio de sesión de la app, `sign-in-art`) y termina en el botón «Enviar mis medidas por WhatsApp» con un mensaje listo.

Arma tu ventana: el armado de ventanas con todas las series que la app ya tiene programadas (20, 25, 80, 35, 42, 3831, 62, 71, 45), con la ventana realista de la maqueta. Termina en WhatsApp.

### Sin «Acceso clientes» por ahora

La app `Alpamayo-FrontEnd` es el **sistema interno del personal** (roles CEO, Vendedora y Almacén; sin registro público). No es un portal de clientes, así que la web **no** enlaza a su inicio de sesión desde el menú. Si hace falta, un enlace discreto «Intranet» en el pie. Un portal de clientes con precios mayoristas queda para la fase 2.

### Legal (`/legal/…`)

Privacidad, Términos, **Libro de Reclamaciones** (herramienta gratuita de Indecopi «Tu Libro de Reclamaciones»). Enlazados desde el footer.

### Header y footer (componentes únicos)

- **Header:** logo · Productos (desplegable con las tres líneas) · Servicios (optimizador, arma tu ventana, fabricación e instalación) · Distribución · Proyectos · Nosotros · botón «Cotizar». La sección activa se marca con un paño rojo pequeño, como en la app. En celular, menú a pantalla completa.
- **Footer:** marca + una línea · Productos · Empresa · Contacto (teléfono, correo, taller, almacén, horario) · redes reales · legal (Libro de Reclamaciones visible). Sin logo suelto en gris, sin párrafo largo.
- Botón flotante de WhatsApp: uno solo, que **no tape** el footer.

---

## 10. Datos y cifras

Una sola fuente en `src/data/` y `src/content/`. Ninguna página escribe cifras a mano.

| Cifra | Valor | Estado |
| --- | --- | --- |
| Año de fundación | 1995 | Confirmado |
| Proyectos ejecutados | 850+ | `[VERIFICAR]` (main dice 500+) |
| Respuesta a cotización | < 24 h | Confirmado como objetivo; no decir «garantizada» |
| Entrega | Mismo día Huaraz–Carhuaz; 24–48 h resto | Confirmado |
| Series de aluminio | 12 | 10 del catálogo EDU + VLP46 y VLE47 |

**No usar** sin respaldo: «100% garantía», «procesos certificados», «98% de fidelización», «15 técnicos certificados», «45K m² instalados», «coordinador asignado a cada cliente», obras en Lima.

Esquema mínimo de una serie (`src/content/series/vt-62.json`):

```json
{
  "slug": "vt-62",
  "marca": "Hermeti-K",
  "nombre": "Serie Europea VT-62",
  "uso": "Ventana corredera",
  "acabados": ["euro-mate", "euro-white", "euro-black", "negro-mate", "maderacor", "grafito-europeo"],
  "datos": ["Diseño europeo con corte a 45°", "Hojas de hasta 1,2 × 2,4 m", "Vidrio laminado de 6,38 a 10,38 mm o insulado hasta 25 mm"],
  "perfiles": [{ "codigo": "6003", "nombre": "Marco de hoja monolítico", "ancho": 36, "alto": 62, "svg": "6003.svg" }],
  "formulas": {
    "piezas": [
      { "pieza": "Marco doble corredizo, horizontal", "cant": 2, "largo": "B" },
      { "pieza": "Marco doble corredizo, vertical", "cant": 2, "largo": "A" },
      { "pieza": "Marco de hoja, horizontal", "cant": 4, "largo": "B/2 + 7" },
      { "pieza": "Marco de hoja, vertical", "cant": 4, "largo": "A - 48" },
      { "pieza": "Traslape de hoja", "cant": 2, "largo": "A - 48" }
    ],
    "vidrio": { "cant": 2, "ancho": "B/2 - 94", "alto": "A - 149" }
  },
  "pdf": { "desde": 24, "hasta": 26 },
  "ficha": "/fichas/serie-vt-62.pdf"
}
```

---

## 11. Calculadora de cortes

- Fórmulas tomadas del catálogo EDU (tablas «Tabla de fórmulas» / «Descuentos» de cada serie).
- **Serie 20** (B = ancho, A = alto, mm): riel superior e inferior B − 12; jambas A; zócalo superior B/2 − 1; zócalo inferior B/2 − 2; parantes y traslapos A − 28; vidrio de 4 mm: (B/2 − 53) × (A − 102), 2 piezas.
- **VT-62:** marco B y A; marco de hoja B/2 + 7 y A − 48; traslape A − 48; vidrio (B/2 − 94) × (A − 149), 2 piezas.
- Prueba obligatoria: VT-62 con B = 1500, A = 1200 → marco de hoja 757 y 1152 mm; vidrio 656 × 1051 mm; 1,38 m²; perfil total 15,34 m.
- **Formato peruano:** miles sin separador o con espacio («1500 mm»), decimales con coma («1,38 m²»). Nunca «1,500 mm».
- Siempre mostrar: «Verifica las medidas en obra antes de cortar.»
- Usar las mismas fórmulas y el mismo código que la app (`Alpamayo-FrontEnd`, recetas de proyectos por serie), para que la web y la proforma den los mismos cortes.

---

## 12. Imágenes y medios

**Decisión del dueño:** no guiarse por las imágenes actuales del repositorio (salvo el logo). Se buscan **imágenes profesionales en internet**, de bancos con licencia libre para uso comercial, que transmitan el rubro: **construcción, vidrio y aluminio, obra, almacén, corte**. Deben verse de calidad editorial y con el mismo tratamiento de color (neutro, frío, sin filtros).

### Fuentes permitidas

| Fuente | Licencia | Notas |
| --- | --- | --- |
| [Pexels](https://www.pexels.com) | Uso comercial gratis, sin atribución obligatoria | Fotos y videos. |
| [Unsplash](https://unsplash.com) | Uso comercial gratis, sin atribución obligatoria | Solo fotos. |
| [Mixkit](https://mixkit.co) | Licencia gratuita de video | Revisar la licencia de cada clip. |
| Catálogo EDU HOLDING (`docs/plano-alpamayo.pdf`) | Permiso del aliado | Fotos de perfiles, acabados y obras de la marca. |

Guardar en `src/assets/stock/` con un `CREDITOS.md` que liste por imagen: archivo, autor, URL de origen y licencia.

### Qué imagen va en cada lugar (términos de búsqueda en inglés)

| Lugar | Qué buscar |
| --- | --- |
| Portada (respaldo del 3D y celular) | `glass curtain wall facade`, `aluminium window facade architecture`, `glass building reflection sky mountains` |
| Productos — vidrio | `glass sheets stack warehouse`, `tempered glass edge close up`, `laminated glass panels` |
| Productos — aluminio | `aluminium profiles stack`, `aluminum extrusion profiles warehouse`, `window frame profile cross section` |
| Productos — accesorios | `window hardware`, `door handle aluminium`, `sliding window roller` |
| Corte y optimización | `glass cutting table`, `glass cutting machine factory`, `worker cutting glass` |
| Fabricamos e instalamos | `installing window construction site`, `glazier installing glass`, `sliding glass door modern interior` |
| Distribución | `truck delivery construction materials`, `andes mountain road peru` |
| Cómo comprar / contacto | `construction professional phone site`, `architect reviewing plans` |

### Reglas de honestidad (no negociables)

- Una foto de banco **ilustra** (el rubro, un producto, un proceso); **nunca** se presenta como obra, almacén, camión o equipo de Alpamayo. Sin pies de foto como «nuestra obra» o «nuestro almacén» sobre imágenes de banco.
- En **Proyectos** y en las fichas de obra solo van fotos reales de esas obras.
- En **Nosotros**, el equipo solo con fotos reales.
- Nada de renders generados por IA presentados como trabajo propio.
- Retirar del repositorio actual: casa moderna del hero, rascacielos de stock, logos de Corrales, Limatambo y Triplex.

### Técnica

- Optimización con `astro:assets`: WebP/AVIF, `srcset`, `loading="lazy"` bajo la portada; meta ≤ 200 KB por imagen servida.
- Mismo tratamiento en todas: encuadre limpio, color natural tirando a frío, sin saturación ni filtros.
- **A futuro**, reemplazar poco a poco las imágenes de banco por fotos propias (almacén con stock, camión, perfiles en cada acabado, sobre todo Grafito Europeo), que siempre convencen más.

---

## 13. Rendimiento, accesibilidad y SEO

- Lighthouse en celular: **≥ 90** en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
- Contraste de texto ≥ 4,5:1; botones de ≥ 44 px; `alt` descriptivo (vacío solo en decoración); navegación con teclado; `lang="es"`.
- Cada página con `<title>` y descripción propios, imagen para compartir (OG), `sitemap.xml`, `robots.txt`, datos estructurados `LocalBusiness` (nombre, dirección, teléfono, horario, zona de servicio Áncash).
- Sin errores en consola. Sin scroll horizontal a 390 px.

---

## 14. Legal y confianza

- Libro de Reclamaciones visible (Indecopi lo exige a establecimientos abiertos al público; la herramienta oficial es gratuita).
- Política de privacidad: qué datos pide el formulario, que se envían por WhatsApp y no se guardan en el sitio.
- Términos: precios referenciales, validez de cotizaciones, condiciones de entrega.
- Toda afirmación publicitaria debe poder respaldarse.

---

## 15. Fases de trabajo

### Fase 0 — Preparación
- [ ] Crear el proyecto Astro dentro de `feature/redesign` (o reemplazar el contenido de la rama) y borrar el código viejo de la rama.
- [ ] Configurar Prettier, `astro check`, `.gitignore`, sitemap.
- [ ] Mover las fotos reales a `src/assets/` con nombres claros; descartar stock y logos de otros proveedores.

### Fase 1 — Base
- [ ] `tokens.css`, `base.css`, fuentes.
- [ ] `BaseLayout`, `Header`, `Footer`, `Seo`, botones, tags, chips, tarjetas, tabla técnica, encabezado de sección.
- [ ] Colecciones de contenido y datos (`empresa`, `cifras`, `zonas`, `faq`, series 20 / VT-62 / MP-80, vidrios, proyectos).

### Fase 2 — Inicio
- [ ] Las 12 secciones de la sección 9, primero estáticas.
- [ ] Portada con la versión estática (imagen) de los paños del logo.

### Fase 3 — Catálogo
- [ ] Productos y sus tres páginas.
- [ ] Plantilla de serie + las 3 primeras series.
- [ ] Calculadora (prueba de la sección 11).
- [ ] Fichas PDF.

### Fase 4 — Distribución
- [ ] Mapa interactivo de Áncash y condiciones.

### Fase 5 — Proyectos
- [ ] Índice en mosaico y plantilla de ficha con las 5 obras.

### Fase 6 — Nosotros, contacto, servicios y legal
- [ ] Nosotros, Contacto, Optimizador, Arma tu ventana, Privacidad, Términos, Libro de Reclamaciones, 404.

### Fase 7 — Movimiento y 3D
- [ ] GSAP según la tabla de la sección 8.
- [ ] Paños del logo en 3D en la portada (con respaldo estático).
- [ ] Demostración del optimizador con piezas que se acomodan.
- [ ] «Arma tu ventana» con dibujo en vivo.
- [ ] Visor 3D de perfiles.
- [ ] View Transitions.

### Fase 8 — Resto de series y verificación
- [ ] Series 25, 35, 3831, 42, 45, PB-71, Maderacor.
- [ ] Checklist final (abajo).

### Checklist final
- [ ] Ningún texto de relleno, `[PENDIENTE]` ni enlace a `#`.
- [ ] Ninguna foto de stock presentada como obra; ningún logo de Corrales, Limatambo o Triplex.
- [ ] Cifras iguales en todo el sitio y verificadas.
- [ ] Cada página con portada propia; ninguna foto de portada repetida.
- [ ] Calculadora correcta y en formato peruano.
- [ ] Header y footer idénticos en todas las páginas; botones flotantes sin tapar contenido.
- [ ] Lighthouse ≥ 90 en celular; sin errores en consola; sin scroll horizontal.
- [ ] Probado en Chrome a 1280 px y 390 px, con capturas de cada página.

---

## 16. Publicación (después del rediseño)

- **Hosting:** Cloudflare Pages (plan gratuito). No usar Vercel Hobby (sus términos lo limitan a uso personal o no comercial) ni GitHub Pages (GitHub indica que no está pensado como hosting gratuito de un negocio).
- **Dominio:** `.pe` o `.com.pe` con un registrador acreditado de Punto.pe; DNS en Cloudflare.
- **Correo:** pasar de Gmail a un correo con el dominio (por ejemplo `ventas@…`).

---

## 17. Pendientes del negocio

- [ ] Marca de las series VLP46 y VLE47, y sus perfiles para el visor 3D.
- [ ] Cifra real de proyectos ejecutados.
- [ ] Mes de inicio de la alianza con EDU HOLDING (2026).
- [ ] Certificados Qualanod y Qualicoat vigentes.
- [ ] URLs reales de redes sociales.
- [ ] Horario de atención del almacén.
- [ ] Qué precios de referencia se pueden mostrar en público.
- [ ] Sesión de fotos (sección 12).
- [ ] Permiso de clientes para mostrar su logo o testimonio (por ahora no hay).

---

## 18. Para después (fase 2)

- Inglés (retomar la i18n de `Feature/UI`).
- Ficha de Google Business con fotos reales.
- Mensajes de WhatsApp prellenados distintos por página para saber el origen de cada cotización.
- Google Analytics (con aviso en la política de privacidad).
- Backend: guardar cotizaciones y mostrarlas en un panel del front; precios mayoristas solo para clientes con sesión iniciada.
- Video propio para la portada (dron o celular) de una obra real o del almacén.
