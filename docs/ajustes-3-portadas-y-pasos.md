# Ajustes 3: portadas interiores, pasos y correcciones

Esta es la tercera ronda, en la rama `feature/redesign`. Siguen vigentes las reglas de `docs/implementar-diseno.md` y de `docs/ajustes-2-scroll-y-portada.md`. Lo que sigue son decisiones del dueño ya tomadas.

---

## 1. Correcciones de la revisión anterior

1. **Números de la escena de corte (`CutScene`).**
   - Los valores finales de los contadores deben coincidir con el optimizador y con el ticket.
   - "Piezas" debe mostrar el total de la lista (24).
   - Separa la **"Merma total"** (el contador) de la **"Merma de esta plancha"** (el ticket), con etiquetas claras.
   - Nunca debe haber dos porcentajes de merma distintos sin explicación.
2. **Encuadre del Alpamayo en la portada.** Reencuadra la foto para que se vea la **cumbre piramidal completa con algo de cielo arriba**: es la silueta que la gente reconoce. Ajusta `object-position` o el recorte.
3. **Fondo de la portada de Inicio: se queda.** Revierte cualquier cambio que lo haya quitado. Al dueño le gusta porque da profundidad. Condición: debe ser una versión desenfocada y suave **de la misma foto** del Alpamayo, como si miraras a través del vidrio y el fondo quedara fuera de foco, nunca una imagen distinta.
4. **Visor 3D de Productos.** Usa el mismo ángulo inicial que la ficha de la VT-62 (en diagonal) y escala el perfil para que ocupe alrededor del 70 % del recuadro sin tocar los bordes.

---

## 2. Portadas interiores: al nivel de la de Inicio

**Problema:** los títulos de las portadas interiores están bien, pero la portada se siente vacía: la mitad derecha queda sin nada a 1440 px.

**Regla:** cada portada interior usa el **mismo lenguaje visual que la de Inicio**, adaptado a su contenido:

- paños de vidrio inclinados con el paño rojo del logo;
- fondo desenfocado suave de la misma foto;
- inclinación con el mouse y parallax con el scroll.

Así todo el sitio se siente de una misma mano. Siempre con fotos reales del proyecto y nada inventado.

Crea un componente reutilizable `GlassHero.astro` que reciba:

- la foto principal;
- la foto de fondo (por defecto, la misma);
- el número de paños secundarios;
- un *slot* para un elemento vivo dentro del vidrio.

Reutiliza la lógica de inclinación, brillo y parallax de la portada de Inicio. En celular: paño debajo del texto, 260 px de alto, sin inclinación ni parallax.

### Qué lleva cada portada

| Página | Dentro del paño de vidrio | Elemento vivo (sutil, una vez al cargar) | Fondo desenfocado |
| --- | --- | --- | --- |
| **Productos** | Tres paños con las fotos reales de vidrio, perfil y manija, como ya están, ahora con el mismo tratamiento de vidrio y fondo | Brillo que cruza los tres paños en secuencia | Foto del vidrio |
| **Servicios** | Foto real del taller cortando perfiles (`taller-corte-perfiles`) | Una línea de corte que cruza el paño con el punto rojo del láser y deja la cota "214 cm" | La misma foto |
| **Distribución** | El mapa de Áncash dibujado en línea fina sobre vidrio esmerilado | La ruta se dibuja desde Huaraz hacia las provincias y aparecen los plazos ("Mismo día", "24–48 h") | Vista de Huaraz (`vista-huaraz`) |
| **Proyectos** | Tres paños con obras reales: El Pinar, Shilla y Confraternidad | Las fotos avanzan solas cada 5 s con un fundido lento; un contador pequeño "01 / 05" en Plex Mono | La foto activa |
| **Nosotros** | Foto del equipo frente a la tienda | El año "1995" en grande (Plex Mono, en `--al-ink` al 8 %) detrás del paño, con parallax | La misma foto |
| **Contacto** | Foto del letrero de la tienda | Una burbuja de WhatsApp que se escribe sola: "Hola Alpamayo, quiero cotizar por mayor." Es contenido real del canal, no decoración | La misma foto |

**Condiciones:**

- El fondo desenfocado va siempre muy suave: opacidad entre 0,25 y 0,35, `blur(40px)` y un degradado hacia el fondo de la página en la parte de abajo, para que el texto siempre tenga buen contraste (AA).
- La imagen principal de cada portada es el LCP: `loading="eager"` y `fetchpriority="high"`. El fondo desenfocado se genera a 64 px de ancho y se escala con CSS, para que no pese.
- Nada flotando sin sentido: solo los paños, el paño rojo y el elemento vivo de la tabla.

---

## 3. Pasos y líneas de tiempo: sin iconos

**Problema:** las listas de pasos verticales con iconos se ven de plantilla, "de IA".

**Regla:** **quita todos los iconos decorativos de los pasos** en todo el sitio. Busca en `src/` cada lista de pasos o hitos; hoy hay en Inicio, Servicios, Distribución, Nosotros y Contacto. Los pasos se cuentan con **números grandes** en tipografía.

### 3.1 "Cómo comprar" en Inicio: número grande fijo (solo aquí)

Patrón de escritorio (≥ 1024 px):

- La sección queda fija (`position: sticky`) mientras el usuario recorre unos 3 × 70vh de scroll, uno por paso.
- **A la izquierda**, un número enorme ("01", "02", "03"): IBM Plex Sans, unos 220 px, peso 500, `--al-ink`, `letter-spacing: -.04em`. Al pasar de un paso al siguiente, el número actual sube y se desvanece mientras el nuevo entra desde abajo (0,6 s, `--ease-out`).
- **A la derecha**, el contenido del paso: título, texto y chips (pagos, plazos, botón de WhatsApp). Se reemplaza con la misma transición, 80 ms después del número.
- **Debajo del número**, una barra fina de 3 segmentos que se va llenando en `--al-brand` (indicador de progreso).
- Ligado al scroll con ScrollTrigger (`pin` o `sticky`, scrub para la barra y cambios de paso en los umbrales). Al volver hacia arriba, retrocede igual.
- Sin iconos.

**En celular y con `no-motion`:** nada queda fijo. Los tres pasos van uno debajo del otro, cada uno con su número grande (unos 96 px) encima del título, y aparecen con `reveal`. No uses `pin` en celular: se siente como si la página se trabara.

### 3.2 El resto de pasos e hitos: números en fila

Aplica en Servicios (proceso de fabricación en 4 pasos), Distribución ("De nuestro almacén a tu obra"), Nosotros (historia) y Contacto, si tiene pasos.

- Los pasos van en **fila horizontal**:
  - número grande arriba (unos 72 px, Plex Sans 500, `--al-ink-faint`; pasa a `--al-ink` cuando se activa con el scroll);
  - una línea fina debajo que se llena en rojo al activarse;
  - título y texto corto.
- En la historia de Nosotros el "número" es el año (1995, …, 2026, Hoy).
- Si un paso tiene una foto real que aporte (por ejemplo, el recojo en tienda o el corte en el taller), va debajo del texto como una miniatura con la inclinación de los paños. Si no hay foto real, no se pone nada.
- En celular, los pasos van en columna con el número encima.
- Sin iconos y sin líneas verticales con puntos.

---

## 4. Verificación

- `npm run check` y `npm run build` sin errores.
- Con Playwright, a 1440 y 390 px:
  - captura la portada de cada página interior y compárala con la de Inicio: deben sentirse de la misma familia;
  - haz scroll lento por "Cómo comprar" y comprueba que el número cambia 01 → 02 → 03 y vuelve al subir;
  - comprueba que en celular nada queda fijo.
- Busca que no quede ningún icono en listas de pasos (`grep` de los componentes de icono usados en pasos).
- Revisa el contraste del texto sobre los fondos desenfocados.
- Haz un commit por punto y avísame antes de hacer push.
