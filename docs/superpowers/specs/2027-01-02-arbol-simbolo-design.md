# El árbol de la vida, entre los símbolos: diseño

Pedido por el usuario el 2027-01-01: «añadir el árbol de la vida de la cábala como parte de
mágicos». Un retoque más en `fase-13`. Maqueta: `grimorio-maquetas/simbolos-04-arbol.html`.

## Las formas que se miraron

- **A, Grabado**: los veintidós senderos finos y las diez sefirot huecas.
- ***Elegida: la B, Tinta***: los veintidós senderos finos y las sefirot **rellenas de tinta**, que
  pequeño se lee mejor.
- **C, Recio**: sin diagonales, con el trazo grueso de los demás símbolos.

## Lo que se ve

- Un símbolo más del grupo **«Mágicos»**, **el último**, detrás del ∞: sin color, del tamaño de una
  letra, como los demás. Nombre: «Árbol de la vida» / «Tree of life».
- Las sefirot y los senderos, los del pergamino de «Nuevo diagrama» (`SEFIROT` y `SENDEROS` de
  `src/ui/iconos.ts`), en la caja de 24 de la letra: columnas en x = 6,5, 12 y 17,5; filas desde
  y = 2, cada 2,22.
- Sale también en la paleta de los nombres, que lleva todos los que no son imágenes.

## Cómo

- Sin código en Unicode: va en la zona de uso privado, en **U+E00B** *(Claude)*, el primero libre
  detrás de las imágenes, en la letra de los trazos (`glifos.py`), con su `unicode-range`.
- Los senderos, con un trazo fino (0,7, el `BORDE_FINO` de la letra): `montar.py` aprende una clase
  más, «f», un trazo fino sin relleno *(Claude)*. Las sefirot, discos de la clase «m» de radio
  1,25, que con su borde fino miden 1,6, como en la maqueta.
