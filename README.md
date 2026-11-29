# Los Fieles del Neto XIV · Lista 2

Página de campaña para el Centro de Estudiantes de Ciencia de la Computación.

## Estructura

```
index.html        ← todo el contenido (textos, propuestas, tratados, encuestas)
css/estilos.css   ← diseño y colores
js/app.js         ← fecha de votación, titulares, visas, startups y la gorra descargable
img/
  emblema.svg               logo del águila
  presidente.jpg            foto del presidente
  vicepresidente.jpg        foto del vicepresidente
  creacion-de-adan.jpg      montaje de La creación de Adán
  memoria-castelista.jpg    foto del homenaje al partido castelista
  logo-pcc.webp             logo del Partido Comunista de Computación (comunicado de apoyo)
```

## Cómo publicarla en GitHub Pages

1. Sube **todo el contenido de esta carpeta** a la raíz del repositorio (index.html tiene que quedar en la raíz, junto a las carpetas `css`, `js` e `img`).
2. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
3. En un par de minutos la página aparece en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Ojo: si abres `index.html` con doble clic desde tu computadora, el botón para descargar la gorra puede fallar. Ya publicada en GitHub funciona normal.

## Qué editar y dónde

| Quiero cambiar…                       | Archivo        | Dónde                                                      |
|---------------------------------------|----------------|------------------------------------------------------------|
| La fecha de la votación (cuenta regresiva) | `js/app.js` | `const FECHA_VOTACION = ""` → por ejemplo `"2026-12-04T08:00:00-05:00"` |
| Los titulares de «Última hora»        | `js/app.js`    | `const TITULARES`                                          |
| Las respuestas de la oficina de visas | `js/app.js`    | `const VISAS`                                              |
| Las ideas del generador de startups   | `js/app.js`    | `const COMO`, `const PARA`, `const VALOR`                  |
| Una propuesta (orden ejecutiva)       | `index.html`   | copia un `<article class="order">` (el número se pone solo) |
| Un tratado del vicepresidente         | `index.html`   | copia un `<article class="treaty">`                        |
| Las encuestas                         | `index.html`   | sección `id="encuestas"`: cambia el texto y el `--v:46%`   |
| Las fotos                             | `img/`         | reemplaza el archivo con el mismo nombre (formato vertical 4:5) |
