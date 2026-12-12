# Implementar el diseño aprobado en Astro

Este documento es la orden de trabajo para pasar el diseño aprobado del sitio de Vidriería Alpamayo al proyecto Astro de este repositorio, en la rama `feature/redesign`. Complementa a `docs/plan-rediseno-alpamayo.md` (estrategia, textos, SEO y decisiones del negocio). **Si algo choca, manda el diseño de la carpeta `design/` y las decisiones de este documento.**

El diseño se hizo y revisó con el dueño página por página. No hay que reinterpretarlo ni "mejorarlo": hay que construirlo fiel, con buen código, adaptable a celular, accesible y rápido.

---

## 1. Qué hay en `design/`

| Carpeta | Qué es | Para qué sirve |
| --- | --- | --- |
| `design/index.html` | Índice con las 9 páginas | Abrirlo en el navegador para recorrer el diseño |
| `design/paginas/*.html` | Cada página funcionando, con animaciones e interacción | **Referencia visual y de comportamiento.** Ábrelas en el navegador (doble clic o `npx serve design`) |
| `design/capturas/*.jpg` | Captura de página completa a 1440 px | Comparar tu resultado con el diseño, sección por sección |
| `design/fuente/*.dc.html` | El código fuente del diseño: maquetación, CSS exacto y lógica de cada interacción | **Fuente de verdad de medidas, colores, textos y comportamiento** |
| `design/assets/` | Las imágenes que usa el diseño (fotos reales y perfiles del catálogo) | Copiarlas a `src/assets/` (ver sección 6) |
| `design/paginas/dc-view.js` | Visor mínimo que hace funcionar las páginas de `paginas/` | **No usarlo en el sitio.** Solo sirve para ver el diseño |

### Cómo leer un `.dc.html`

Cada archivo tiene tres partes:

1. `<helmet><style>…</style></helmet>`: todo el CSS de la página (clases, `@keyframes`, estados hover).
2. El marcado dentro de `<x-dc>`: HTML con estilos en línea. Los huecos `{{nombre}}` son valores que calcula la lógica. `<sc-for list="{{lista}}" as="x">` repite su contenido por cada elemento de la lista (es un `.map()`). `onClick="{{fn}}"` es un manejador de evento.
3. `<script type="text/x-dc">`: una clase `Component` con `state` y `renderVals()`, que devuelve los valores de los huecos. Ahí está la lógica de filtros, calculadoras, animaciones, el perfil 3D, etc.

**Cómo traducirlo a Astro:**

- El marcado pasa a componentes `.astro`. Los estilos en línea se convierten en clases con CSS de alcance local y **usando los tokens** de `src/styles/tokens.css`, no los hex sueltos (la tabla de equivalencias está en la sección 3).
- Las listas fijas (series, vidrios, proyectos, zonas, FAQ) salen de `src/content` y `src/data`, como ya está montado. **Ninguna página escribe datos a mano.**
- La lógica de cada `Component` pasa a un script de TypeScript sin framework (en `src/scripts/`), cargado con `<script>` dentro del componente. Mantén el mismo comportamiento. No hace falta React ni otro framework.
- Las páginas del diseño miden 1440 px de ancho y están maquetadas con medidas fijas. En Astro usa `--container: 1240px` con `--gutter` y haz que todo se adapte (sección 8).

---

## 2. Reglas de diseño (decisiones del dueño, no negociables)

- **Tema claro y formal**, con la misma marca que la app interna `Alpamayo-FrontEnd`: IBM Plex Sans para texto y IBM Plex Mono para datos, códigos y etiquetas. Ya están instaladas con `@fontsource`.
- **Fondo limpio.** Nada de piezas flotantes, fondos borrosos ni montañas desenfocadas. El fondo de sección es el degradado suave `linear-gradient(180deg, #f7f8f9 0%, #f4f5f7 50%, #f6f7f8 100%)`.
- **El rojo se usa solo para tres cosas:** botones de acción (Cotizar, WhatsApp), el motivo del logo (las franjas inclinadas de los paneles CTA) e indicadores de progreso (barras de las tipologías, línea de la historia, el hilo de sección). Etiquetas, chips, iconos y textos van en grafito o gris.
- **El "hilo" de sección:** una línea roja fina a 44 px del borde izquierdo, con un nodo numerado por sección (`.thr` y `.thr-node`). Se oculta por debajo de 1380 px.
- **Todo realista, nada que parezca hecho por IA.** Fotos reales de obras, del equipo y del catálogo de EDU. Los perfiles se dibujan a partir del trazado real del catálogo. Si falta una foto real, se deja el espacio con una foto existente, nunca con una imagen generada.
- **Animación sobria:** entradas que suben y se desvanecen (`cubic-bezier(.2,.7,.2,1)`, 0,7–1,1 s), sin rebotes ni giros. Todo se desactiva con `prefers-reduced-motion` (ya existe la clase `no-motion` en `BaseLayout`).
- **Equipo:** fotos con su fondo original (no recortar), en blanco y negro, que toman color al pasar el mouse. **Sin borde rojo.** Los cargos van agrupados: "Fundadores · Dirección" y "Proyectos y atención comercial".

---

## 3. Tokens: del diseño a `tokens.css`

`src/styles/tokens.css` ya coincide con la paleta del diseño. Usa siempre la variable:

| Valor en el diseño | Token |
| --- | --- |
| `#1d2327` texto principal | `--al-ink` |
| `#14181b` | `--al-ink-deep` |
| `#5b6670` texto secundario | `--al-ink-muted` |
| `#696f75` | `--al-ink-faint` |
| `#e3e6e8` líneas | `--al-line` |
| `#cfd4d8` bordes de botón fantasma | `--al-line-strong` |
| `#c8101b` botón principal | `--al-primary` |
| `#a90d17` botón principal en hover | `--al-primary-hover` |
| `#ec1420` rojo de marca (hilo, franjas, progreso) | `--al-brand` |
| `#f4f5f6` fondo de página | `--al-page` |
| `#eef0f2` | `--al-hover` |

Añade a `tokens.css` lo que el diseño usa y aún no existe:

```css
--ease-out: cubic-bezier(.2,.7,.2,1);   /* entradas y hovers del diseño */
--stage-bg: linear-gradient(180deg,#f7f8f9 0%,#f4f5f7 50%,#f6f7f8 100%);
--shadow-card: 0 30px 60px rgba(29,35,39,.14);  /* hover de tarjetas */
--r-pane: 16px;  /* el diseño usa 16 px en fotos grandes; revisar el valor actual (2px) */
```

Tipografía del diseño (a 1440 px): H1 de portada de 64 a 80 px con `letter-spacing: -.03em`; H2 de 56 px con `-.03em` y un punto final rojo (`<span class="dot">.</span>`); párrafo de 17 a 18 px en `--al-ink-muted`; eyebrow en Plex Mono de 14 px. En celular, escala con `clamp()`.

---

## 4. Mapa de páginas

| Diseño (`design/fuente/`) | Archivo Astro | Notas |
| --- | --- | --- |
| `Main.dc.html` | `src/pages/index.astro` + `src/components/home/*` | Rehacer las secciones con el diseño |
| `Productos.dc.html` | `src/pages/productos/index.astro` | Vidrio, aluminio (12 series con filtro por marca), acabados y accesorios en una sola página con pestañas. `vidrios`, `aluminios` y `accesorios` pueden quedar como anclas o redirigir a la sección |
| `SerieVT62.dc.html` | `src/pages/series/[slug].astro` | Plantilla para **todas** las series. VT-62 es el ejemplo completo; las demás muestran lo que tengan en su JSON |
| `Servicios.dc.html` | `src/pages/servicios.astro` (nueva) | Junta corte y optimización, visita técnica y fabricación. Enlaza a `optimizador.astro` y a `calculadora.astro` |
| `Distribucion.dc.html` | `src/pages/distribucion.astro` | Zonas desde `src/data/zonas.ts` |
| `Proyectos.dc.html` | `src/pages/proyectos/index.astro` | Filtro por categoría |
| `ProyectoElPinar.dc.html` | `src/pages/proyectos/[slug].astro` | Plantilla para cada proyecto de `src/content/proyectos` |
| `Nosotros.dc.html` | `src/pages/nosotros.astro` | |
| `Contacto.dc.html` | `src/pages/contacto.astro` | |

El encabezado y el pie son iguales en todas las páginas del diseño: pásalos a `Header.astro` y `Footer.astro`. En el menú van Productos, Servicios, Distribución, Proyectos, Nosotros y el botón rojo Cotizar.

---

## 5. Página por página: secciones e interacciones

Abre siempre la página en `design/paginas/` para ver el movimiento exacto. Lo esencial:

### Inicio (`Main`)
1. **Portada:** titular "Vidrio y aluminio por mayor para toda Áncash.", botones Cotizar por WhatsApp / Ver catálogo, tres cifras (de `src/data/cifras.ts`; **850+ está sin verificar, no publicarla hasta confirmarla**) y la plancha de vidrio a la derecha, que se inclina con el mouse. Debajo, una franja oscura con marcas y series que se desplaza sola.
2. **Productos:** tres tarjetas con foto real (vidrio, perfil, manija). Al pasar el mouse, la tarjeta sube y se despliega el detalle con chips.
3. **Servicio de corte:** demo de la optimización de planchas (piezas que caen y se acomodan; cifras 4 → 3 planchas, 41 % → 21 % de merma).
4. **Arma tu ventana:** ventana corrediza realista con seis acabados. Al elegir Maderacor aparece la foto real del catálogo encima (`mdPhoto`).
5. **Obras:** paneles inclinados con fotos de obras. El panel se ensancha al pasar el mouse y muestra nombre, lugar y "Ver proyecto →".
6. **Distribución:** mapa de Áncash con rutas y plazos.
7. **Pasos** (Cotiza, Confirma, Recibe) con línea de progreso.
8. **Aliado EDU**, **Visítanos** (mapa con las dos sedes) y **CTA final** con las franjas rojas del logo.

### Productos
Pestañas Vidrio / Aluminio / Accesorios. Vidrios con cortes técnicos en SVG (ya están en el marcado). Las 12 series con **filtro por marca** (Todas, Anodizado, Pintura electrostática, Hermeti-K…), según el estado `brand` del script. Fila de acabados y bloque de accesorios con la foto real de la manija.

### Ficha de serie (`SerieVT62`)
1. **Portada** con la foto del catálogo y los datos clave (medida máxima de hoja, espesores de vidrio).
2. **Tipologías que se arman solas:** un ciclo automático de 15 s con 5 s por tipología (C/C, F/C, F/C/C/F). Se dibuja el marco, caen las hojas, se deslizan las corredizas y las pastillas muestran una barra de progreso. No requiere clics; un clic en una pastilla salta a esa tipología. Los `@keyframes k1…kN` del CSS están generados: puedes copiarlos tal cual o reescribirlos con GSAP `timeline`.
3. **Perfil en 3D:** un perfil de aluminio real (6003 "Marco de hoja" y 6001 "Marco doble corredizo") extruido y sombreado como metal, que gira solo y se arrastra para rotarlo. Cambia con los seis acabados (Maderacor con veta de madera). **Está hecho con Canvas 2D, sin librerías:** porta el código de `draw3d`, `down`, `move` y `up` del script, y los datos `PROFILES` y `FINISH`, a `src/scripts/profile-viewer.ts`. Esto **reemplaza** el visor actual con three.js. Los polígonos de `PROFILES` son el trazado real del catálogo en milímetros: guárdalos en el JSON de la serie (`perfiles3d`).
4. **Seis perfiles** en tarjetas (imágenes `perfil-600x.png`).
5. **Acabados:** ventana realista que cambia de color; foto real con Maderacor.
6. **Calculadora de cortes:** ancho y alto con botones +/−, tabla de cortes por perfil, área en m² y metros lineales. Usa `src/scripts/calc.ts` y las fórmulas del JSON de la serie.
7. **Comparación** VT-62 frente a Serie 20, **FAQ** (acordeón) y **CTA**.

### Servicios
Tres mosaicos con foto real. **Optimización de corte** con la ilustración `cutart` y el botón "Enviar mis medidas por WhatsApp". Por decisión del dueño, el cliente no introduce medidas en la web: las manda por WhatsApp. **Visita técnica:** foto real con líneas de medida animadas encima (`ms1`–`ms3`). **Fabricación:** paneles de obras y un proceso en 4 pasos. FAQ y CTA.

### Distribución
Mapa SVG interactivo: al elegir una zona se resaltan sus provincias y se muestran el plazo y el costo. Recorrido en 4 pasos con un punto que avanza. Recojo en tienda con la foto real. FAQ y CTA.

### Proyectos y detalle de proyecto
- **Listado:** El Pinar como obra destacada y tarjetas filtrables por categoría (estado `cat`).
- **Detalle:** foto de portada, ficha técnica (lo que no se sepa va como "Por confirmar"), galería con flechas y miniaturas, y otros proyectos.

### Nosotros
1. Portada con la foto del equipo frente a la tienda.
2. Historia en 4 hitos con una línea roja que se va llenando.
3. **Equipo:** grupos y fotos como en la sección 2. Las cuatro tarjetas entran desde abajo una tras otra (140 ms de diferencia, con un `IntersectionObserver`), y después aparecen el nombre y el cargo.
4. Cómo trabajamos (4 tarjetas y una tira de fotos del taller y la obra), banda de EDU y CTA.

### Contacto
Formas de contacto. Formulario con chips de tipo de cliente y de necesidades (selección múltiple) que **arma en vivo el mensaje de WhatsApp** en una burbuja de vista previa, y lo envía con `waLink()`. Mapa de las sedes, foto de la tienda ("Busca nuestro letrero en Huaraz.") y medios de pago con los logos de `src/assets/payments`.

---

## 6. Imágenes

Usa `astro:assets` (`<Image>` / `<Picture>`) con `img()` de `src/data/images.ts`, en `loading="lazy"` salvo en la portada. Muchas fotos ya están en `src/assets`. Copia solo las que faltan:

| `design/assets/` | Destino en `src/assets/` |
| --- | --- |
| `vidrio-real.jpg`, `perfil-real.jpg`, `manija-real.jpg` | `productos/` (nuevo) |
| `perfil-6001.png` … `perfil-6005.png`, `perfil-8004.png` | `series/vt-62/` (nuevo) |
| `vt62-catalogo.jpg`, `maderacor-catalogo.jpg` | `edu/` |
| `equipo-*.jpg`, `equipo-frente-tienda.jpg` | **Ya existen** en `equipo/` (mismas fotos) |
| `taller-corte-perfiles.jpg`, `obra-andamio.jpg`, `obra-arco-vidriado.jpg` | `taller/` (nuevo) |
| `el-pinar*.jpg`, `confraternidad-*.jpg`, `shilla-*.jpg`, `plaza-de-armas.jpg` | Ya existen en `obras/<proyecto>/`: usa las originales de mayor resolución |
| `galeria-ventanas.jpg`, `ventana-andes.jpg`, `vista-huaraz.jpg`, `huaraz-fondo.jpg` | `obras/varias/` (nuevo) |
| `logo-alpamayo.png`, `edu-holding.png` | Ya existen (`brand/`, `edu/`) |

Revisa que ninguna foto quede pixelada: si en `src/assets/obras` existe una versión más grande de la misma foto, usa esa.

---

## 7. Datos que hay que actualizar

- `src/data/empresa.ts`:
  - fundadores: **Yrma Giraldo y Jorge Guillen** (1995);
  - equipo con estos cargos exactos: Yrma Giraldo, *Fundadora y directora*; Jorge Guillen, *Fundador y director* (hoy dice "Responsable técnico": corrígelo); Jorge Giraldo, *Jefe de proyectos*; Yuri Guillen, *Responsable comercial*;
  - un campo `grupo` en cada persona (`direccion` / `equipo`) para la agrupación.
- `src/content/series/vt-62.json`: añadir `perfiles3d` (los polígonos de `PROFILES`) y los acabados con sus parámetros (`FINISH`).
- Los textos del diseño son los aprobados. Si un texto de `src/data` o `src/content` dice otra cosa, actualiza el dato para que coincida con el diseño, no al revés, salvo las cifras sin verificar.

---

## 8. Celular y tamaños intermedios

El diseño está a 1440 px. Comportamiento esperado:

- **≤ 1380 px:** se oculta el hilo rojo de secciones.
- **≤ 1024 px:** las rejillas de 4 columnas pasan a 2. La portada se apila (texto arriba, plancha abajo, más pequeña). Los paneles de obras pasan a desplazamiento horizontal con *scroll snap*.
- **≤ 720 px:** todo a 1 columna. Los paneles inclinados se deslizan con el dedo. El menú pasa a un panel desplegable. Las tablas de cortes pasan a tarjetas apiladas. La ventana realista y el perfil 3D ocupan todo el ancho, y el arrastre del 3D no debe bloquear el desplazamiento vertical (`touch-action: pan-y` y rotar solo en horizontal).
- El botón flotante de WhatsApp de `BaseLayout` se mantiene.

---

## 9. Calidad

- **Accesibilidad:**
  - textos alternativos reales en todas las fotos;
  - todos los controles deben ser `<button>` usables con teclado, con `aria-pressed` o `aria-selected` en filtros y pestañas, y acordeones con `aria-expanded`;
  - el perfil 3D necesita una etiqueta y botones alternativos para girarlo;
  - contraste AA.
- **Rendimiento:**
  - pausar el `requestAnimationFrame` del 3D y las animaciones en bucle cuando no estén visibles (`IntersectionObserver`);
  - imágenes con `widths` y `sizes`;
  - sin librerías nuevas: si después de portar el 3D y la portada three.js deja de usarse, quítalo de `package.json`. GSAP solo donde aporte.
- **Movimiento reducido:** con `no-motion`, sin animaciones en bucle y con las entradas ya visibles.
- **Sin datos inventados:** lo pendiente (sección 10) no se publica, o va como "Por confirmar" donde el diseño lo muestra así.

---

## 10. Pendientes del negocio (no inventar)

- Foto real de una VT-62 instalada (para "Arma tu ventana").
- Foto de la Cordillera Blanca para la portada.
- Accesorios que más se venden.
- Horario de atención y enlaces de Facebook, Instagram y TikTok (los iconos del pie solo se muestran si existe el enlace).
- Qué sede es la tienda y cuál el almacén.
- El Pinar: serie y vidrio usados; más fotos de cada obra.
- Marca de VLP46 y VLE47; certificados Qualanod/Qualicoat vigentes.
- Cifra real de proyectos (850+).

---

## 11. Orden de trabajo y verificación

1. Tokens y estilos base (sección 3), `Header`, `Footer` y los componentes comunes: encabezado de sección con nodo del hilo, CTA con franjas, FAQ en acordeón, botón principal y botón fantasma, chip, panel de foto inclinado.
2. Inicio.
3. Ficha de serie (es la más compleja: tipologías, 3D y calculadora).
4. Productos, Servicios, Distribución.
5. Proyectos y detalle.
6. Nosotros y Contacto.
7. Celular (sección 8) en todas.

Después de cada página:

- `npm run check` y `npm run build` sin errores.
- Abrir `npm run dev` a 1440 px y compararla con `design/capturas/<Página>.jpg` y con `design/paginas/<Página>.html`, sección por sección: medidas, textos, colores e interacción. Con Playwright, hacer una captura y revisarla.
- Revisar a 390 px y a 1024 px.
- Hacer commits pequeños, uno por página o componente, en `feature/redesign`.

---

## Mensaje para empezar (pegar en Claude Code)

> Lee `docs/implementar-diseno.md` completo y `docs/plan-rediseno-alpamayo.md`. Después abre `design/fuente/` y `design/capturas/`. Implementa el diseño en este proyecto Astro siguiendo el orden de la sección 11, página por página, fiel al diseño y con los tokens de `src/styles/tokens.css`. Antes de empezar, dime qué componentes existentes vas a reutilizar y cuáles vas a rehacer. Al terminar cada página, compárala con su captura, corrige las diferencias y haz un commit.
