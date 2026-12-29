# Anatomía veterinaria

Láminas interactivas, tablas y tests para estudiar anatomía del perro y el gato.
Es un sitio estático: no necesita instalar nada. Abre `index.html` o publícalo en GitHub Pages.

## Estructura

```
index.html                 contenido de todos los temas (solo HTML)
css/
  base.css                 variables de color, tipografía, tablas, bandas y utilidades
  layout.css               cabecera, menú de temas, paginador, barra "Modo repaso"
  components.css           piezas reutilizables (.info, .seg, .chips, .card, .cc, .part, .flow, .pat, test…)
  temas/<tema>.css         solo lo propio de cada tema (colores y su lámina)
js/
  core.js                  espacio de nombres Anatomia: utilidades (shuffle, norm) y preguntas
  lamina.js                láminas con Explorar / ¿Dónde está? / ¿Qué es? (Anatomia.lamina)
  juegos.js                ordenar y clasificar (Anatomia.ordena, Anatomia.clasifica)
  temas/<tema>.js          lámina interactiva del tema + sus preguntas de test
  quiz.js                  motor del test, igual para todos los temas
  repaso.js                Modo repaso: tapa los <b> dentro de .cz
  tablas.js                tablas .stack que se apilan en móvil
  nav.js                   pestañas, Anterior/Siguiente, recuerda el último tema
```

## Piezas reutilizables en el HTML

| Quiero…                               | Uso                                                        |
|---------------------------------------|------------------------------------------------------------|
| Banda con fondo gris / azul oscuro    | `<section class="band band--soft">` / `band--dark`         |
| Párrafo de entrada bajo el título     | `<p class="lead">`                                          |
| Color de un concepto                  | `style="--c:var(--pul)"` en la tarjeta, flecha, etc.        |
| Regla mnemotécnica                    | `<div class="hook" style="--c:…"><h3>…</h3><p>…</p></div>`  |
| Que entre en el Modo repaso           | clase `cz` en la sección; se tapan sus `<b>`               |
| Tabla que se apila en el móvil        | `<table class="stack">`                                     |
| Lámina con 3 modos                    | `<div class="uglam" id="…">` + `Anatomia.lamina(id, …)`    |
| Juego de clasificar                   | `<div class="clasif" id="…">` + `Anatomia.clasifica(id, …)`|
| Test                                  | `<div class="wrap quiz" data-quiz="tema"><h2>…</h2></div>` |

## Añadir un tema nuevo

1. **Menú** (`index.html`, `<nav class="tabs">`): un `<li>` con su icono `#t-…`, su color `--tc` y sus nombres
   (`tab__long`, `tab__short`; si es muy largo, también `tab__tiny`).
2. **Panel**: `<div class="panel" id="p-ID" hidden>` con sus `<section class="band">` dentro de `<main>`.
3. **Estilos**: `css/temas/ID.css` con sus colores (`#p-ID{--órgano:light-dark(claro, oscuro)}`), enlazado en el `<head>`.
4. **Script**: `js/temas/ID.js` con su lámina y `Anatomia.preguntas.ID = [[pregunta, [opciones], correcta, explicación], …]`,
   enlazado en el `<head>` antes de `quiz.js`.

Las pestañas, el paginador, el test y el Modo repaso funcionan solos con eso.
(El menú es una rejilla de 12 columnas en `css/layout.css`: súbela si añades otro tema.)

## Glosario

Los términos están en `js/temas/glosario.js` (array `G`, por apartados). De ahí salen la lista,
las flashcards y un test de 20 preguntas al azar. Para añadir un término, añade `[término, definición]`
(o `[término, definición, origen]`) a su apartado. Las flashcards falladas se guardan en el navegador
(`localStorage`, clave `anatomia:glosario:dificiles`).

## Tamaños de pantalla

- Móvil (< 700 px): el menú es una tira que se desliza.
- Tablet (700–1099 px): las 12 pestañas siempre visibles (en iPad vertical, en dos filas de 6); en iPad vertical la ficha y la lista quedan lado a lado bajo la lámina.
- Escritorio muy ancho (≥ 1900 px): pestañas con el nombre completo.
