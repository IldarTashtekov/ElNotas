# Los iconos y las viñetas con imagen: diseño

Pedido por el usuario el 2026-12-31: «he sacado imágenes con las que quiero sustituir buena parte de
las que tenemos generadas». Un retoque más en `fase-13`. Maquetas:
`grimorio-maquetas/iconos-01-imagenes.html` y `grimorio-maquetas/iconos-02-vinetas.html`, con las
imágenes en `grimorio-maquetas/iconos-imagen/`.

## Para qué

Que los iconos más vistos dejen de ser dibujos de Claude y pasen a ser las imágenes, de aire de
códice, que ha preparado el usuario: la cruz de añadir, los bastos de cerrar, la manícula, la
calavera de «Borrar todo» y las viñetas de las filas.

## Las formas que se miraron

- **La cruz:** su imagen tal cual (azul) o como máscara pintada por la app. *Elegida por el usuario:
  **en verde**, el de añadir*, así que va como máscara.
- **Los bastos:** tal cual o engordados por Claude (B, C, D). *Elegida: **la A, tal cual**; el
  usuario la retocará a mano más adelante.*
- **La manícula:** tal cual (A, «muy oscura») o cada vez más clara y saturada (B, C, D). *Elegida:
  **la B**.*
- **La calavera:** tal cual, en el botón carmín.
- **Las viñetas:** las ocho imágenes que no son iconos, en las filas de los contextos y del General.
  El usuario quitó el ángel, la seta, el nabo y la mandrágora: quedan **cinco** (granada, flor,
  detalle de flor, fresas y pez), **las mismas para notas y diagramas**. Tamaño: A, el de ahora
  (1,2 em); B, 1,7 em; C, 2,3 em. *Elegida: **la B**.* Ya con el cambio hecho, el usuario lo
  cambió: **la flor naranja** (la del detalle de flor) **para las notas y el pez para los
  diagramas**; las otras tres, fuera.

## Lo que se ve

- **La cruz de añadir**, la del usuario, en `--verde`; con el carril apagado, se desvae como ahora.
- **Los bastos de salir** (nota, diagrama, calendario, configuración, lienzo), la imagen del usuario
  con sus colores, a 1,45 em como ahora.
- **Los bastos de la punta de la cinta** siguen siendo **el dibujo de ahora, en el color del papel**
  *(propuesta de Claude)*: van a 0,85 rem sobre tela oscura de cualquier color, y la imagen, de
  madera clara y brotes verdes, no se leería en la tela verde ni se puede teñir.
- **La manícula**, la B, en sus cuatro sitios: «Abrir» de la burbuja del enlace y el asa de la nota
  apuntan **a la derecha**; «Volver al día» y el asa de la fila del contexto, **a la izquierda**. La
  imagen señala a la izquierda; la de la derecha es la misma, volteada.
- **El asa elegida ya no se pone carmín** *(propuesta de Claude)*: la imagen no se tiñe, y la línea o
  la fila elegida ya lleva su fondo de oro.
- **La calavera**, la imagen del usuario, en el botón carmín de «Borrar todo».
- **Las viñetas**: cada fila lleva, de **1,7 em** y centrada en la fila, la flor naranja si es
  nota y el pez si es diagrama. Desaparecen los sigilos y sus colores.
- Todas son adorno: **ni se leen** (`aria-hidden`); el nombre sigue en el botón.

## Cómo se pinta *(propuesta de Claude)*

- Las imágenes van en **`assets/iconos/`**, reducidas a **128 px por su lado mayor** (unas tres
  veces lo que miden en pantalla en un móvil), con un **`LEEME.md`** que dice de dónde salen y qué
  se les hizo: la cruz, con el alfa sacado de lo oscuro y sin la tira de papel del borde; la
  manícula, más clara y saturada.
- En `iconos.ts`, `cruzTrebolada`, `bastos`, `manicula`, `calavera` devuelven un **`span`** con las
  mismas clases que el `svg` de ahora (`dibujo dibujo-<nombre>`), `aria-hidden`, y la imagen la pone
  la hoja: de **fondo** (`background-image`) los bastos, la manícula y la calavera; de **máscara**
  (`mask-image` y `-webkit-mask-image`) sobre `var(--verde)` la cruz. El dibujo SVG de los bastos se
  queda, como `bastosCinta`, sólo para la punta de la cinta.
- Las viñetas: la fila lleva un `span.vineta` vacío; la hoja le pone `vineta-nota.png`, o
  `vineta-diagrama.png` si la fila es `.diagrama`. `sigiloNota` y `sigiloDiagrama`, y su CSS, se van.
- `assets/iconos` entra en lo que se publica y en lo que se mete en la app de Android, como
  `assets/astros`.

## «Iconos dibujados en SVG, propios»

Estos **sí son iconos**, así que la regla de `CLAUDE.md` → *Aspecto* cambia: «Iconos dibujados en
SVG, propios, **o imágenes que trae el usuario**; nunca un carácter que Android pinte como emoji».
La parte del emoji no cambia.

## De dónde salen

Las trajo el usuario el 2026-12-31, editadas por él. **De dónde salen y con qué licencia, sin
apuntar todavía**: el `LEEME.md` lo dice así, y la pregunta va a `TAREAS.md` → *Sin decidir*, para
resolverla antes de juntar la rama con `main`, que es publicar.

## Cómo se comprueba

- Nada que decidir en lógica: sin pruebas nuevas ni roturas nuevas.
- En `VERIFICACION-MANUAL.md`, los pasos que hablan de sigilos y del asa carmín (E0, L1), al día, y
  uno nuevo, **E0c**: cada icono con su imagen en su sitio, la cruz verde y desvaída con el carril
  apagado, las manículas hacia donde tocan, la flor en las notas y el pez en los diagramas, y sin 404 al servir
  `dist/pages`. En `VERIFICACION-MANUAL-EDITOR.md`, U2 sin el carmín; en las de lienzo, la viñeta
  del diagrama en vez del sigilo.
- En el móvil, lo mira el usuario.

## Fuera

- Retocar los bastos: lo hará el usuario a mano.
- El ángel, la seta, el nabo y la mandrágora. Los demás iconos (engranaje, arco, ojo, pergaminos…).

## Después

El 2027-01-01, el usuario prefirió los bastos dibujados de antes: los de salir vuelven a ser el
dibujo SVG de madera lisa (el mismo de la punta de las cintas, que la hoja tiñe del color del
papel), y `bastos.png` sale del repo.
