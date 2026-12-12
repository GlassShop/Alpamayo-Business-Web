# Ajustes 2: scroll, portada con el Alpamayo y "Trae tu plancha"

Segunda ronda sobre el rediseño ya implementado, en la rama `feature/redesign`. El dueño lo revisó y lo aprobó en general. Estos ajustes son decisiones ya tomadas: no hay que reinterpretarlas.

Lee antes `docs/implementar-diseno.md`: sus reglas siguen vigentes (tema claro, rojo solo para acción y progreso, nada que parezca hecho por IA, movimiento sobrio, `prefers-reduced-motion`).

---

## 1. Foto del nevado Alpamayo

La empresa se llama como la montaña: es su imagen más propia.

1. Descarga la foto destacada de Wikimedia Commons **`File:Alpamayo.jpg`** (crédito: Brad Mering), en la mayor resolución disponible: https://commons.wikimedia.org/wiki/File:Alpamayo.jpg
2. **Antes de usarla, lee en esa página la licencia exacta y el crédito que pide.** Si la licencia no permite uso comercial con atribución, busca en Commons otra foto del Alpamayo con licencia CC0, CC BY o CC BY-SA. Nunca uses fotos de bancos de pago ni sin licencia clara.
3. Guárdala en `src/assets/marca/alpamayo.jpg` y registra en `src/data/creditos.ts` el autor, la licencia y la URL.
4. Pon el crédito en el pie, en letra pequeña: "Foto del nevado Alpamayo: <autor>, <licencia>, Wikimedia Commons". Añádelo también a `README.md`.

## 2. Portada de Inicio: el Alpamayo visto a través de la plancha

La plancha de vidrio de la portada pasa a mostrar el nevado, **nítido** (sin desenfoque), como si se mirara la montaña a través del vidrio. No pongas la foto de fondo de toda la portada.

- Dentro del paño de vidrio grande va la foto, recortada con la misma inclinación del paño, con `object-position` que muestre la cumbre en el tercio superior.
- **Tratamiento de vidrio encima de la foto:**
  - un velo de `rgba(230,238,241,.18)`;
  - un brillo diagonal (`linear-gradient(115deg, transparent 40%, rgba(255,255,255,.35) 50%, transparent 60%)`) que cruza una sola vez al cargar (1,4 s);
  - un borde de 1 px `--al-glass-edge` con un filo interior blanco arriba y a la izquierda;
  - la sombra suave actual.
- El paño rojo del logo y los paños secundarios se quedan como están.
- **Profundidad:** cuando la plancha se inclina con el mouse, la foto se mueve dentro del paño de 6 a 10 px en sentido contrario. Al hacer scroll, la foto sube un 12 % más lento que la página (parallax), limitado a la altura de la portada.
- **Celular:** la plancha va debajo del texto, con 280 px de alto, sin inclinación con el dedo y sin parallax.
- Imagen con `<Picture>` en AVIF/WebP, con `loading="eager"` y `fetchpriority="high"`: es la imagen principal (LCP).

## 3. Portadas interiores: sin imágenes nuevas, con entrada animada

En Servicios, Distribución, Proyectos y Contacto, **no se agregan fotos** a la portada: la imagen de cada una aparece justo debajo (mosaicos, mapa, obra destacada, tarjetas de contacto). Sí se les da una entrada:

- Cada línea del H1 sube desde una máscara (`overflow:hidden`, de `translateY(100%)` a `0`), con 90 ms de diferencia entre líneas y 0,9 s, `--ease-out`.
- El eyebrow y el párrafo aparecen con un fundido 200 ms después.
- Solo al cargar la página, una vez.

---

## 4. Sistema de scroll (lo más importante de esta ronda)

**Problema:** hoy muchas animaciones ya se han ejecutado o están en bucle cuando el usuario llega a la sección. **Regla nueva:** nada se anima hasta que el usuario lo ve, y lo que cuenta un avance se mueve al ritmo del scroll.

Crea un solo módulo, `src/scripts/scroll.ts`, cargado desde `BaseLayout`, compatible con `ClientRouter`: se inicializa en `astro:page-load` y se limpia en `astro:before-swap`.

- **Reveal (una sola vez):** los elementos con `[data-reveal]` reciben la clase `is-in` cuando entran (IntersectionObserver, `threshold: .2`, `rootMargin: '0px 0px -10% 0px'`) y se deja de observarlos. Variantes por atributo:
  - `up`: sube 24 px y aparece con un fundido;
  - `clip`: imagen de `clip-path: inset(0 0 100% 0)` a `inset(0)`, 0,9 s;
  - `stagger`: los hijos se animan con 70 ms de diferencia;
  - `count`: el número cuenta desde 0.
- **Scrub (ligado al scroll):** usa GSAP ScrollTrigger, que ya está en `package.json`, con `scrub: .3`.
- **Sin JavaScript** todo debe verse: los estados ocultos solo aplican bajo `html.js`.
- **Con `no-motion`** no hay scrub ni reveal: todo queda visible y estático.
- Las animaciones en bucle que queden (marquee, brillo) se pausan fuera de pantalla.

### 4.1 La línea roja de secciones (el "hilo")

- La línea base queda como está: fina, rojo al 20 %.
- Encima va una línea de relleno `--al-brand` cuya altura sigue el progreso del scroll entre el primer y el último nodo de la página (scrub).
- El nodo de la sección que cruza el 50 % de la pantalla recibe `is-active`: punto relleno en rojo, número y etiqueta en `--al-ink`. Los anteriores quedan rellenos en rojo suave; los siguientes, vacíos.
- Debe sentirse como un avance continuo, no como saltos. Sigue oculto por debajo de 1380 px.

### 4.2 Líneas de tiempo ligadas al scroll

- **Inicio, "De tu lista a tu obra, en 3 pasos":** la línea vertical se llena con el scroll, desde que la sección está al 70 % de la pantalla hasta el 40 %. Cada paso se activa cuando la línea lo alcanza. Los pasos aún no activos quedan con opacidad **0,5 (nunca menos)**, para que siempre se puedan leer.
- **Nosotros, historia:** la línea horizontal se llena con el scroll y los hitos se encienden uno por uno.
- **Distribución, "De nuestro almacén a tu obra":** el punto avanza por el recorrido con el scroll (ya no en bucle) y cada paso se activa al pasar.

### 4.3 Alianza Alpamayo y EDU (Inicio y Nosotros)

Una secuencia que ocurre **al entrar en pantalla, una sola vez y sin bucle**, de unos 1,8 s en total:

1. Los dos logos empiezan separados, 120 px hacia afuera y transparentes, y se acercan a su sitio (600 ms).
2. La línea que los une se dibuja del centro hacia los lados (`scaleX` de 0 a 1, 500 ms).
3. Aparece la pastilla "Aliado oficial · 2026" (fundido y escala de 0,96 a 1).
4. Sube la frase "Distribuimos la línea de aluminio de EDU Holding Group en Áncash."
5. Entran los chips de las series, uno tras otro con 60 ms de diferencia, y al final el botón.

La sensación buscada: "se unieron".

### 4.4 Resto de secciones

- Títulos de sección: `up`.
- Rejillas de tarjetas: `stagger`.
- Fotos grandes: `clip`.
- Cifras con `animar: true` en `cifras.ts`: `count`.
- Los paños de obras entran inclinados desde abajo, uno por uno, **solo** cuando la sección es visible.

---

## 5. Nueva sección "Trae tu plancha. La aprovechamos al máximo."

Se rehace como **una sola escena clara**, sin tablero gris, sin cuadrícula de fondo y sin tonos oscuros. Crea el componente `CutScene.astro` y úsalo en Inicio y en Servicios ("Optimización de corte").

**Estructura**
- Texto a la izquierda, con el mismo título, párrafo, pasos y botón "Enviar mis medidas por WhatsApp".
- La escena a la derecha, sobre el fondo normal de la sección, **sin tarjeta ni marco alrededor**.

**La plancha**
- Un rectángulo con proporción 330 × 214.
- Relleno de vidrio: `linear-gradient(135deg, rgba(220,232,236,.55), rgba(240,246,248,.35))`.
- Borde de 1 px `--al-glass-edge`, filo interior blanco y sombra `0 30px 60px rgba(29,35,39,.10)`.
- Cotas en Plex Mono de 12 px, en `--al-ink-faint`: "330 cm" arriba y "214 cm" a la izquierda, con líneas finas y remates.

**Corte real**
- La distribución de piezas debe salir de `src/scripts/optimizer.ts`, con una lista de ejemplo de vidriero (por ejemplo, 6 piezas de 60 × 40, 4 de 80 × 50 y 2 de 120 × 90), para que el corte sea real y no un dibujo inventado.
- Muestra la plancha que mejor ilustre el aprovechamiento.

**Secuencia ligada al scroll** (escritorio, scrub mientras la escena pasa del 80 % al 30 % de la pantalla):
1. Las líneas de corte se dibujan una tras otra (`stroke-dashoffset`), de 1 px en `--al-ink`. Un punto rojo de 6 px, `--al-brand` con un brillo suave, recorre la línea activa: es el láser y es un indicador de progreso, así que el rojo está permitido.
2. Al terminar los cortes, las piezas se separan de 4 a 6 px. Cada una muestra su medida en Plex Mono de 11 px ("60 × 40").
3. Los sobrantes se marcan como **merma**: un rayado a 45° en `--al-line-strong` y la etiqueta "merma".

**Contadores bajo la escena**, en una fila y animados con el mismo progreso:
- **Planchas:** 4 → 3.
- **Piezas:** el total real de la lista.
- **Merma:** 41 % → 21 %.

El valor "antes" va tachado en gris y el valor "después", en `--al-ink`. Los números deben coincidir con lo que calcula el optimizador; si no coinciden, manda el cálculo y se ajusta el texto.

**Ticket final**
- Una tarjeta blanca pequeña, "Vidriería Alpamayo · Plan de corte", con plancha, piezas y merma en Plex Mono.
- Aparece al final de la secuencia, abajo a la derecha de la plancha.

**Celular**
- La escena va a todo el ancho, encima de los contadores.
- Sin scrub: la secuencia se reproduce una vez al entrar en pantalla (2,4 s).

---

## 6. Quitar frases que explican la interfaz

Las frases que dicen al usuario qué hacer suenan a plantilla. La interacción debe entenderse sola, con el cursor de mano, el levantamiento al pasar el mouse y, en celular, el siguiente paño asomando un 15 % para invitar a deslizar.

**Elimina:**
- "Pasa el mouse por cada paño para abrir la obra. En celular se deslizan con el dedo, uno por uno."
- "Pasa el mouse por cada ciudad para ver su plazo." (y el "pasa el mouse por cada ciudad" del pie del mapa).
- "Pasa el mouse para ver detalle" (tarjetas de productos).

Busca en todo `src/` (`grep -ri "pasa el mouse\|haz clic\|toca un\|desliza"`) y quita o reescribe cualquier otra instrucción parecida.

**Reescribe:**
- "Toca un acabado: así quedaría tu ventana. Luego nos la envías armada por WhatsApp." → "Así quedaría tu ventana en cada acabado. Luego nos la envías armada por WhatsApp."

**Se quedan:**
- "Arrastra para girar" del perfil 3D, porque nadie adivina que se puede girar. Pero conviértelo en un chip pequeño con ícono ↔ y la palabra "Girar", que se desvanece tras el primer arrastre o a los 5 s.
- "Mapa esquemático · ubicaciones aproximadas", porque es honestidad, no instrucción.
- La etiqueta "ejemplo" de la visita técnica.

---

## 7. El perfil 3D, más visible

Hoy solo está en la ficha de la VT-62 y no se encuentra.

**En Productos:** al inicio de la sección Aluminio va un bloque con el visor 3D, reutilizando el de la serie.
- El visor a la izquierda (unos 7/12 del ancho).
- A la derecha:
  - el selector de perfiles de las series que tengan `perfiles3d` (hoy VT-62: 6003 y 6001);
  - los seis acabados;
  - el enlace "Ver la ficha de la VT-62 →".

**En la tarjeta Aluminio de Inicio:** añade el enlace "Mira el perfil en 3D →" a `/productos/#aluminio`.

**Encuadre del visor**, en todas las páginas:
- escala al 85 %;
- centrado vertical y horizontal: el perfil no debe tocar ningún borde en ningún ángulo.

**Rendimiento:** inicializa el visor solo cuando sea visible y pausa el `requestAnimationFrame` fuera de pantalla.

---

## 8. Pendientes de la revisión anterior

- **Pie:** oculta los íconos de redes sin URL en `empresa.redes`; hoy Facebook y TikTok salen en gris sin enlace. Solo se muestran las redes con enlace.
- **Celular (≤ 720 px):** tarjetas de vidrios y de series en **2 columnas**.
- **Paños de Obras en Inicio:** agrega las franjas de los extremos (roja a la izquierda, gris a la derecha) como en `design/capturas/Main.jpg`.

---

## 9. Verificación

- `npm run check` y `npm run build` sin errores.
- Con Playwright, a 1440 px y a 390 px:
  - recorre cada página haciendo scroll lento y comprueba que **ninguna animación ya ocurrió antes de que su sección entrara en pantalla**;
  - comprueba que la línea roja y las líneas de tiempo siguen el scroll en ambas direcciones;
  - comprueba que la escena de corte se arma con el scroll.
- Repite con `prefers-reduced-motion: reduce`: todo visible y estático.
- Revisa que la foto del Alpamayo se vea nítida, con su crédito en el pie y en `README.md`.
- Haz commits pequeños por punto, en `feature/redesign`, y avísame antes de hacer push.
