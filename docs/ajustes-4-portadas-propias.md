# Ajustes 4: una portada propia para cada página

Cuarta ronda, en la rama `feature/redesign`. **Reemplaza la sección 2 de `docs/ajustes-3-portadas-y-pasos.md`**: el resto de ese documento sigue vigente.

## Decisión del dueño

Que todas las páginas interiores usen el mismo `GlassHero` se siente como una plantilla copiada.

- **Lo que se repite en todo el sitio es el lenguaje:**
  - tipografía IBM Plex;
  - márgenes y contenedor;
  - el rojo solo para acción y progreso;
  - el ritmo de las animaciones (`--ease-out`, entradas al cargar y con el scroll);
  - fotos reales.
- **La composición de cada portada sale de lo que hace esa página.**

**Jerarquía:** Inicio, Productos y Distribución son las portadas fuertes. Servicios, Proyectos y Nosotros son sobrias. Contacto es la más simple. Si todas son espectáculo, ninguna destaca.

- `GlassHero` se queda **solo en Inicio**, tal como está.
- Para el resto, crea un componente propio por página en `src/components/heroes/`.
- Comunes a todas:
  - el título con entrada por líneas desde una máscara;
  - el eyebrow en Plex Mono;
  - el contenedor de 1240 px;
  - alto de portada de 560 a 680 px en escritorio;
  - en celular, el visual va debajo del texto, de 240 a 300 px, sin inclinación con el mouse y sin efectos pesados;
  - con `no-motion`, todo estático y visible;
  - la imagen principal con `loading="eager"` y `fetchpriority="high"`.

---

## Inicio: se queda igual

Paños de vidrio, paño rojo, el Alpamayo nítido dentro y fondo desenfocado de la misma foto. Es la firma de la marca: **no la copies en ninguna otra página**.

## Productos: muro cortina (fuerte)

La portada es un **muro cortina visto de frente**, a la derecha del título, con unos 7/12 del ancho.

- **Estructura:**
  - una retícula de perfiles de aluminio finos (montantes y travesaños de 6 a 8 px);
  - color Euro mate con un degradado metálico sutil, con un filo claro arriba y a la izquierda y una sombra mínima abajo y a la derecha;
  - la retícula es irregular, como un muro real: 3 columnas de distinto ancho y 2 o 3 filas.
- **Cada paño** es vidrio con una foto real: vidrio (`vidrio-real`), perfil (`perfil-real`), manija (`manija-real`) y obras (El Pinar, Shilla). Lleva el tratamiento de vidrio de Inicio: velo, brillo y filo.
- **Los paños de vidrio, aluminio y accesorios** llevan una etiqueta pequeña en Plex Mono abajo a la izquierda ("Vidrio", "Aluminio", "Accesorios") y son enlaces a su sección (`#vidrio`, `#aluminio`, `#accesorios`). Al pasar el mouse, el paño se aclara un poco y la etiqueta sube 2 px; no hay texto que lo explique.
- **Entrada al cargar:**
  1. primero se dibuja la retícula: los perfiles crecen desde las esquinas, en unos 0,8 s;
  2. después los vidrios se "instalan" uno por uno, con un fundido y una escala de 0,98 a 1 y 60 ms de diferencia;
  3. al final, un brillo cruza todo el muro una sola vez.
- **Con el mouse:** parallax muy leve, de 4 a 6 px, en las fotos dentro de los paños, no en la retícula: el aluminio queda firme.
- **Celular:** muro de 2 × 2, debajo del texto.

## Distribución: el mapa es la portada (fuerte)

- El mapa de Áncash ocupa **toda la portada**, a sangre, sobre un fondo `--al-page`.
- El título, el párrafo y los botones van encima, a la izquierda, sobre un degradado claro que garantiza el contraste.
- El mapa va en línea fina `--al-ink-faint`, con las provincias apenas sombreadas. Se reutiliza el SVG de la sección de zonas, sin duplicarlo.
- **Al cargar:**
  1. aparece el punto de Huaraz (almacén) con un pulso suave, una sola vez;
  2. las rutas se dibujan desde Huaraz hacia cada provincia (`stroke-dashoffset`, con 120 ms de diferencia entre rutas);
  3. al llegar cada ruta, aparece el nombre de la ciudad y su plazo en Plex Mono ("Mismo día", "24–48 h").
- **Con el scroll:** el mapa se aleja un poco (escala de 1 a 0,96) y se desvanece hacia la sección de zonas, para que la transición se sienta continua.
- Las rutas van en `--al-ink`. El rojo queda solo para el punto de Huaraz y la ruta activa cuando el usuario pasa el mouse sobre una ciudad (indicador). Sin texto que explique el hover.
- **Celular:** el mapa va debajo del título, a todo el ancho, con las rutas ya dibujadas tras la animación de entrada.

## Servicios: plancha cortada, estilo plano técnico (sobria)

- Una plancha de vidrio **a todo el ancho** del contenedor, de 240 a 280 px de alto, bajo el título. Estética de plano técnico: líneas finas, cotas en Plex Mono ("330 cm", "214 cm") y una retícula de referencia muy tenue **solo dentro de la plancha**.
- **Al cargar:** el láser, el punto rojo, recorre una línea de corte de lado a lado (1,6 s). La línea queda trazada y la plancha se separa 4 px en dos piezas.
- Reutiliza los estilos de vidrio y los cortes de `CutScene`, pero **no** la escena completa, que vive más abajo en la página.
- Sin fotos en esta portada: la página ya tiene los mosaicos con fotos justo debajo.

## Proyectos: obra a gran formato, estilo revista (sobria)

- Una foto grande de una obra real, de unos 8/12 del ancho, a la derecha, recortada en el ángulo de los paños (solo el borde izquierdo inclinado, sin paño rojo).
- A la izquierda va el título. Debajo, una ficha mínima en Plex Mono de la obra visible: nombre, lugar y tipo.
- La foto cambia sola cada 6 s, con un fundido cruzado lento (1,2 s) y un leve acercamiento (escala de 1 a 1,03) durante su tiempo en pantalla. La ficha cambia a la vez.
- Abajo a la derecha, un contador "01 / 05" y una barra fina de progreso del tiempo de cada foto (indicador, en `--al-brand`).
- Clic en la foto: va al proyecto. Se pausa con el mouse encima y fuera de pantalla.
- **Celular:** foto a todo el ancho, sin acercamiento.

## Nosotros: humana (sobria)

- La foto real del equipo frente a la tienda, a la derecha (unos 7/12), **en color**, con bordes rectos y radio de 16 px: aquí el tono es cercano, no técnico.
- Detrás del título, a la izquierda, el año **"1995"** enorme (de 240 a 280 px, Plex Sans 500, `--al-ink` al 6 %). Se desplaza con un parallax suave al hacer scroll.
- Bajo el título, una línea: "Fundada por Yrma Giraldo y Jorge Guillen", desde `empresa.fundadores`.
- Sin paños de vidrio ni paño rojo.

## Contacto: la más simple

- Título y párrafo a la izquierda. A la derecha, **solo** una burbuja de chat de WhatsApp en estilo sobrio: fondo blanco, borde `--al-line` y la hora en Plex Mono.
- La burbuja se escribe sola una vez: "Hola Alpamayo, quiero cotizar por mayor." Luego aparece el doble check en gris y debajo el botón rojo "Escribir por WhatsApp".
- Sin fotos ni fondos: aquí la gente viene a actuar. La foto del letrero sigue más abajo, en "Visítanos".

## Fichas de serie y de proyecto

Se quedan como están (foto del catálogo y portada de la obra). Solo revisa que no usen `GlassHero`.

---

## Verificación

- `npm run check` y `npm run build` sin errores.
- Con Playwright, captura la portada de cada página a 1440 y 390 px y ponlas lado a lado. Deben verse **distintas entre sí** y a la vez de la misma familia: misma tipografía, márgenes, ritmo y rojo solo para acción y progreso.
- Comprueba que ninguna portada interior reutiliza la composición de Inicio.
- Revisa el contraste AA del texto sobre el mapa de Distribución.
- Revisa con `no-motion` y en celular.
- Haz un commit por página y avísame antes de hacer push.
