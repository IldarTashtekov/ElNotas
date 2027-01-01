# Las imágenes en la paleta de símbolos: diseño

Pedido por el usuario el 2026-12-31: «¿puedo tener todas esas imágenes también en el apartado de
símbolos?», «los quiero con color», sin la manícula, la cruz ni los bastos, y con el ángel, la seta,
el nabo y la mandrágora. Un retoque más en `fase-13`. Maqueta:
`grimorio-maquetas/emojis-01-imagenes.html`, con su letra de prueba en `grimorio-maquetas/emojis-prueba/`.

## Para qué

Escribir las imágenes de códice del usuario dentro del texto, como se escribe un emoji: en una línea
de nota, en un título, en un nodo del lienzo, con su color.

## Las formas que se miraron

- **Pintarlas en el DOM**, sitio a sitio: un `span` con la imagen donde el texto lleve una marca.
  Descartada *(Claude)*: toca cada sitio que pinta texto (la nota, la línea que se escribe, los
  títulos, las cintas, las filas, los nodos) y la línea activa, que se edita en crudo, enseñaría la
  marca y no la imagen.
- **Letras de color**, como los emojis de Android: cada imagen, un carácter más de la letra de los
  símbolos, dibujado con su PNG (tabla `sbix`). *Elegida*: sale en color en cualquier sitio con
  texto sin tocar el código que lo pinta, y se escribe, se borra y se cruza con el cursor como un
  carácter. Fuera de la app, un cuadradito (*aceptado por el usuario*).

## Lo que se ve

- **En la paleta**, un grupo nuevo, **«Imágenes» / «Images»**, **el último** (hasta el 2027-01-01, el primero), detrás de los
  mágicos, con las diez: calavera, granada, flor rosa, flor naranja, fresas y caracol, pez, ángel,
  seta, nabo y mandrágora. Cada botón dice su nombre al pasar el ratón, como los demás.
- **En el texto**, cada imagen mide 2,5 veces el alto de la letra (al principio, 1,25; el usuario
  las pidió el doble), centrada con ella, y ocupa el ancho que pide su dibujo (el pez es estrecho;
  el ángel, ancho). No cambia el alto de la línea: la imagen se monta sobre la de arriba y la de
  abajo *(elegido por el usuario, frente a que la línea crezca)*.
- **En los nombres** de una nota, un diagrama o un contexto, la paleta va sin las imágenes
  *(pedido por el usuario)*.

## Cómo

- **Los códigos**, de la zona de uso privado, seguidos del uroboros: **U+E001 a U+E00A**, en el orden
  de la lista de arriba. Sin selector de texto: no son emoji para nadie.
- **Una letra aparte, `assets/letras/ElNotasImagenes.woff2`**, con la misma familia
  («ElNotas Simbolos») y su propio `@font-face` con `unicode-range: U+E001-E00A` *(Claude)*: la letra
  de los trazos no cambia, y la de las imágenes, unos 330 KB, sólo se descarga si alguna sale en
  pantalla. Las pilas de letras no cambian.
- **La monta `tools/letra-simbolos/montar.py`**, la misma orden de siempre, desde las PNG de
  `tools/letra-simbolos/imagenes/` (reducidas a 156 px de alto). `codigos.json` lleva los códigos de
  las dos letras.
- **Las PNG las trajo el usuario**, como las de `assets/iconos/`: su origen y licencia entran en la
  duda que ya está en `TAREAS.md` → *Sin decidir*.

## Lo que queda por ver

**Android.** El panel usa el mismo motor que Chrome en Android, pero el formato `sbix` no está probado
en el móvil. Si allí no sale, el cambio es sólo de `montar.py`, al formato de los emojis de Android
(`CBDT`).
