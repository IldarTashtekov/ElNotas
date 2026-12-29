# Los símbolos en los títulos — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** mientras se renombra el título de una nota, un diagrama o un contexto, un pentagrama
junto al campo abre la paleta y escribe el símbolo en el cursor.

**Cómo:** `editableTitle.ts` recibe la hoja y pone el botón mientras edita, con el mismo trato del
foco que el del pósit.

**Con qué:** nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-29-simbolos-en-titulos-design.md`. Maqueta:
`grimorio-maquetas/titulos-01-simbolos.html`.

## Restricciones

- El botón, como `.posit-simbolos`: 2 rem, pergamino, filete de tinta, `pentagrama()` de `iconos.ts`,
  `textos.simbolos.boton` en `aria-label` y `title`, `tabIndex = -1`. Ningún color nuevo.
- En la fila de `.cabecera`, justo detrás del campo y sin encogerse (`flex: none`).
- El símbolo, con `insertarSimbolo` de `simbolos.ts`; la hoja, con `openSymbolSheet`.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **Abrir la hoja guarda y cierra el título**: el foco se va a la hoja y el `blur` del campo llama
   a `terminar(true)`. Mientras la hoja está abierta, ese `blur` no cuenta (como `enPaleta` en
   `DiagramCanvas.ts`); al volver el foco al campo, cuenta otra vez.
2. **Pulsar el botón quita el foco** al campo antes del clic: `preventDefault` en su `pointerdown`.
3. **El botón se queda** tras terminar (Intro, Escape, tocar fuera, salir de la vista con
   `commit`): se quita en `terminar`, siempre.
4. **Elegir tras cerrar la edición por otro lado** (la hoja abierta y la vista cerrada con el
   atrás): si ya no se edita, no se escribe ni se renombra.
5. **A 320 px** el campo, el pentagrama, el calendario y el engranaje no caben: el campo es el que
   encoge (`min-width: 0`), nunca los botones; la página no se desplaza a lo ancho.

---

### Tarea 0: el diseño, el plan y la maqueta, comiteados *(mecánica, corta: Claude)*

**Ficheros:** el diseño, este plan, `grimorio-maquetas/titulos-01-simbolos.html`, `TAREAS.md`.

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «Los símbolos en los títulos», pedidos el
  2026-12-29, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está comiteada en
  `fase-13` y el usuario lo ha visto en el móvil.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan de los símbolos en los títulos, con su maqueta`.

---

### Tarea 1: el pentagrama junto al título *(mecánica, corta: Claude)*

**Ficheros:**
- Modificar: `src/ui/editableTitle.ts`, `src/ui/NoteView.ts`, `src/ui/DiagramView.ts`,
  `src/ui/WindowsView.ts`, `src/ui/styles/ventanas.css`, `test/ui/VERIFICACION-MANUAL.md`

- [ ] **Paso 1:** `createEditableTitle(etiqueta: string, hoja: Sheet, onRename: (nombre: string) => void)`;
  mientras edita, un botón `.titulo-simbolos` detrás del campo, con las *Restricciones* y lo de
  arriba (1–4). La cabecera del fichero, al día.
- [ ] **Paso 2:** `NoteView` le pasa su `sheet`; `WindowsView`, su `hoja`; `DiagramView` crea la
  suya con `createSheet(back)` y la añade a la vista.
- [ ] **Paso 3:** en `ventanas.css`, `.titulo-simbolos` junto a `input.titulo`, con el dibujo como
  en `.posit-simbolos`.
- [ ] **Paso 4:** en `VERIFICACION-MANUAL.md`, la sección **M. Los símbolos en los títulos**: sale
  sólo editando y se va al terminar; la hoja no cierra la edición; elegir escribe en el cursor o
  sustituye lo seleccionado; cancelar no cambia nada; Intro guarda y Escape descarta, también el
  símbolo; el título lo enseña con nuestra letra; en nota, diagrama y contexto, encima y en
  ventana; a 320 px nada se sale; *(móvil, el usuario)* con el teclado abierto.
- [ ] **Paso 5:** `npm run check` (salida 0) → revisor → verificador sobre la sección M, a 375 y a
  escritorio → `check:roturas` en segundo plano.
- [ ] **Paso 6:** commit `feat: los símbolos en los títulos`, con todo lo de arriba por nombre.
