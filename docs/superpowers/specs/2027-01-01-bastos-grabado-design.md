# Los bastos de grabado: diseño

Pedido por el usuario el 2027-01-01, con una xilografía de un artesano como referencia: los bastos
dibujados de salir, «que se vean más antiguos», con el rayado de los grabados medievales y
renacentistas. Un retoque más en `fase-13`. Maqueta: `grimorio-maquetas/bastos-01-grabado.html`.

## Las formas que se miraron

- **A**, como ahora; **B**, rayado horizontal sobre toda la madera y contorno negro; **C**, la
  sombra rayada sólo en la mitad en sombra de cada vara, cruzándola, y contorno negro; **D**, la
  xilografía en blanco y negro; **E**, la C con el contorno marrón de ahora y la sombra en negro.
- ***Elegida: la F***: la madera y el contorno marrón de ahora, y la **sombra rayada en el mismo
  marrón oscuro** del contorno.

## Lo que se ve

- Cada vara, con rayas que la cruzan **sólo en su mitad derecha** (la luz viene de la izquierda),
  y el muñón de ese lado, también rayado. Las rayas, de 2 unidades de grueso cada 5,5, sobre el
  lienzo de 100 del dibujo.
- **En la punta de las cintas, sin rayas** *(Claude)*: a 16 px no se distinguen, y allí los bastos
  van lisos, del color del papel.

## Cómo

- En `src/ui/iconos.ts`, `basto()` añade a la vara y al muñón un trazo más, `sombra`, con los
  segmentos de las rayas ya calculados *(Claude)*: sin `pattern` ni `clipPath`, que piden un `id`
  y con varios bastos en la página se pisarían.
- La hoja le da el color: `.dibujo-bastos .sombra`, el trazo en `var(--madera-oscura)`; en la
  punta de la cinta, sin trazo.
