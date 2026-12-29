# Los símbolos en los títulos: diseño

Pedido por el usuario el 2026-12-29: «que se pueda añadir símbolos en los títulos de las notas y
diagramas y contextos». Un retoque más en `fase-13`. Maqueta: `grimorio-maquetas/titulos-01-simbolos.html`.

## Para qué

Que un título lleve los mismos símbolos que ya se escriben en una nota o en un pósit, sin tener que
copiarlos de otro sitio.

## Las formas que se miraron

- **El pentagrama junto al campo, en los tres títulos** *(elegida por el usuario)*: el mismo botón
  del pósit, al lado del título mientras se renombra.
- El pentagrama de la barra de la nota escribiendo en su título: sólo valía para la nota, porque el
  diagrama y el contexto no tienen barra; habría dos maneras según la vista.

## Lo que se ve

- **Mientras se renombra** un título de nota, de diagrama o de contexto (abierto encima o en su
  ventana), a la derecha del campo sale **el pentagrama**, en un cuadrado de pergamino con filete
  de tinta, como el del pósit, con el nombre «Símbolos» al pasar el ratón.
- En la ventana de un contexto va pegado al campo, antes del calendario y del engranaje, que no se
  mueven.
- Tocarlo abre la hoja «Elige un símbolo» y **el título sigue en edición**. Elegir uno lo escribe
  donde estaba el cursor (o en lugar de lo seleccionado), cierra la hoja y se sigue escribiendo
  detrás. Cerrar la hoja sin elegir deja el campo tal cual, con el cursor donde estaba.
- Intro o tocar fuera guardan, Escape descarta, como hoy; también el símbolo.
- Al terminar el pentagrama se va, y el título enseña el símbolo en tinta con nuestra letra (la de
  los títulos ya la lleva).

## Cómo se hace *(propuesta de Claude)*

- Todo en `editableTitle.ts`, que usan las tres vistas: recibe la hoja donde abrir la paleta y,
  mientras edita, pone el botón detrás del campo; lo quita al terminar.
- El botón se porta como el del pósit (`DiagramCanvas.ts`): no quita el foco al campo al pulsarlo,
  recuerda la selección, y mientras la hoja está abierta el `blur` del campo no termina la edición.
  El símbolo se escribe con `insertarSimbolo`, que ya tiene sus pruebas.
- `NoteView` y `WindowsView` ya tienen una hoja; `DiagramView` crea la suya, como hace el lienzo.

## Cómo se comprueba

- Nada nuevo que decidir en lógica: sin pruebas en Node ni roturas nuevas.
- Una sección nueva en `VERIFICACION-MANUAL.md`, con la nota, el diagrama y el contexto, encima y
  en ventana. Lo pasa el verificador en el panel, a tamaño de móvil y de escritorio; el teclado del
  móvil, el usuario.

## Fuera

- El campo de ⚙ para crear un contexto: se le pone el símbolo después, renombrándolo.
- Renombrar una rutina, que va por su propia hoja.
- El pentagrama de la barra de la nota, que sigue escribiendo en las líneas.
