# Los marcadores de las cintas: diseño

Pedido por el usuario el 2026-12-29: elegir el color de la cinta de una ventana tocándola dos veces,
con dos estampados además de los lisos. Un retoque más en `fase-13`. Maquetas:
`grimorio-maquetas/cintas-02-estampados.html` (los once estampados que se probaron),
`cintas-03-elegidas.html` (las variantes de los elegidos) y `cintas-04-paleta.html` (la hoja, aprobada).

## Para qué

Que cada cual reconozca sus ventanas por un color que ha elegido, y no sólo por el que le toca por el
nombre.

## Las formas que se miraron

- **Estampados**: galón, cosido, rayado, bandado, jaquelado, losanjado, sembrado, estrellado, florido,
  escamado y ondado, sobre los ocho colores de hoy. El usuario se quedó con **dos**: el **cielo**
  (estrellas de oro de dos tamaños sobre azul noche) y la **lis** (lis amarillas sobre negro).
- La lis, en lila y oro, lila y azul, morado y celeste, y negro y amarillo, en los dos sentidos: se
  eligió **negro con lis amarillas**. El amarillo y negro a rayas quedó fuera.
- **La hoja**: con los lisos y los estampados en dos grupos rotulados, o **mezclados y sin rótulos**
  *(elegida por el usuario)*.

## Lo que se ve

- **Tocar dos veces** cualquier cinta, también la del General y la del calendario, abre una hoja
  titulada **«Marcadores disponibles»** (en inglés, «Available bookmarks»).
- Dentro, **diez marcadores** en una rejilla de cinco, mezclados y sin rótulos, en este orden:
  granate, verde, cielo, ocre, violeta, lapislázuli, pizarra, lis, teja y oliva. Los ocho lisos son
  los colores de hoy (el granate es el del General y el lapislázuli el del calendario).
- El que lleva ahora la cinta, **más largo y con un filete de oro debajo**.
- **Un toque** pone ese marcador en la cinta y cierra la hoja. Fuera, el atrás o *Cancelar* la cierran
  sin cambiar nada. (*Cancelar* no salía en la maqueta: la llevan todas las hojas, y ésta también.
  *Llamada de Claude.*)
- Sin elegir, cada cinta lleva el color de hoy: el General granate, el calendario lapislázuli y las
  demás el que sale de su nombre.
- Lo elegido se queda al cerrar la ventana y volverla a abrir, al recargar y en la copia de seguridad.
  Es de este dispositivo, como el orden de las ventanas.

## Cómo se hace *(propuesta de Claude)*

- **El modelo**, en `src/ui/ribbonMarks.ts`, como `routineCharts.ts`: una sección nueva del `UiState`,
  `ribbonMarks`, que es un mapa de la clave de la ventana (`general`, `calendar` o `kind:id`) a su
  marcador; `parseRibbonMarks`, que descarta lo que no tenga forma; `guardRibbonMarks`, que quita los de
  notas, diagramas o contextos que ya no están y devuelve **lo mismo** si no sobra ninguno; y
  `createRibbonMarksSetting`, que lee, guarda al elegir y registra un fallo con el `Logger` sin avisar.
- **El marcador es un `RibbonTint`**, que suma `"starry"` y `"lilies"` a los de hoy. `windowTabs`
  recibe los marcadores: el elegido, o el de siempre (`ribbonTint`).
- **El doble toque**, en el clic del carril, con `isDoubleTap` de `gestures.ts` y la clave de la cinta
  como `target`. El primer toque hace lo de siempre (activa la ventana); el segundo abre la hoja. Los
  bastos de cerrar no cuentan.
- **La hoja**, `src/ui/ribbonSheet.ts`, como `symbolSheet.ts`: los diez botones con su `aria-label`
  (el nombre del marcador en `textos`), `aria-pressed` en el actual.
- **El dibujo**, con `data-tinte` como hoy. Los dos fondos nuevos y sus baldosas SVG, en `base.css`
  (`--cinta-cielo`, `--cinta-lis` y sus dibujos); `ventanas.css` y la hoja sólo los usan.
- En `CLAUDE.md`, «de color estable por ventana» pasa a «del color que sale de su nombre, o del que se
  elija con doble toque».

## Cómo se comprueba

- Pruebas en Node: leer lo guardado (lo roto se descarta), la guarda (quita lo borrado, lo mismo si
  no sobra), `windowTabs` con y sin marcador, elegir y releer, y el orden de los diez de la hoja.
- Roturas nuevas para cada guarda.
- Pasos nuevos en `test/ui/VERIFICACION-MANUAL.md`, sección D: el doble toque abre la hoja con el
  actual señalado; elegir cambia la cinta y cierra; Cancelar y fuera no cambian nada; lo elegido
  sobrevive a recargar y a cerrar y reabrir la ventana; el General y el calendario también. Los pasa
  el verificador en el panel; en el móvil, el usuario.

## Fuera

- Elegir el color de otras cosas (contextos en las listas, eventos, rutinas).
- Más estampados, o el amarillo y negro a rayas.
- Que el marcador viaje con las notas: es del dispositivo.
