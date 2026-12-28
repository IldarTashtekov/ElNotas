# El diagrama, sin barra — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** abierto encima, el diagrama pierde la barra de abajo y lleva los botones sueltos de
la ventana, más los bastos sueltos abajo a la izquierda para salir.

**Cómo:** el lienzo pone siempre sus botones; la vista diagrama le añade los bastos.

**Con qué:** nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-28-diagrama-sin-barra-design.md`. Maqueta:
`grimorio-maquetas/diagrama-01-sin-barra.html`, la variante **Propuesta**.

## Restricciones

- Los bastos, en un botón de 2,5 rem como `.lienzo > .mira`, a `left: 0.75rem` y
  `bottom: 0.75rem`, con el dibujo `bastos()` de `iconos.ts` y sin texto visible.
- Su nombre, `textos.comun.salir`, en `aria-label` y `title`, como en `NoteView.ts`.
- Ningún color nuevo: los de `.lienzo > .mira`.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **Los bastos arrastran el corcho** o abren el menú: el lienzo escucha los gestos; el botón tiene
   que quedar fuera de ellos como la mira flotante (B8: «no arrastra ni abre menús»).
2. **El lienzo no llega abajo** o la página se desplaza: `.vista-diagrama` tenía la barra contada.
3. **La papelera, encima de los bastos** a lo estrecho: la papelera va a `right: 6.75rem`; a 320 px
   no debe pisar los bastos.
4. **Salir con el modo puesto** deja marcas o gasta un atrás (I8): llamar a `closeModes` antes de
   `onExit`, como hoy.

---

### Tarea 0: el diseño, el plan y la maqueta, comiteados *(mecánica, corta: Claude)*

**Ficheros:** el diseño, este plan, `grimorio-maquetas/diagrama-01-sin-barra.html`, `TAREAS.md`.

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «El diagrama, sin barra», pedido el
  2026-12-28, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está comiteada en
  `fase-13` y el usuario lo ha visto en el móvil.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan del diagrama sin barra, con su maqueta`.

---

### Tarea 1: los botones sueltos y los bastos *(mecánica, corta: Claude)*

**Ficheros:**
- Modificar: `src/ui/DiagramCanvas.ts`, `src/ui/DiagramView.ts`, `src/ui/WindowsView.ts`,
  `src/ui/styles/diagrama.css`, `src/ui/textos/Textos.ts`, `es.ts`, `en.ts` (si
  `diagrama.salir` queda sin uso), `test/ui/VERIFICACION-MANUAL-LIENZO.md`,
  `test/ui/VERIFICACION-SENTADA.md`

- [ ] **Paso 1:** en `DiagramCanvas.ts`, fuera `floatingCrosshair`: la mira, seleccionar y la
  papelera, siempre dentro del lienzo. Fuera de `WindowsView.ts` y de `DiagramView.ts`.
- [ ] **Paso 2:** en `DiagramView.ts`, sin barra; un botón `.salir` con `bastos()`, el nombre de las
  *Restricciones* y el mismo clic de hoy, añadido a `lienzo.element`. La cabecera del fichero, al día.
- [ ] **Paso 3:** en `diagrama.css`, `.lienzo > .salir` junto a las reglas de `.lienzo > .mira`, a la
  izquierda; fuera `.barra-diagrama` y lo suyo. Comparar el estilo calculado de la mira y
  seleccionar en una ventana antes y después: igual.
- [ ] **Paso 4:** las listas: B8, I1, I8 e I9 de `VERIFICACION-MANUAL-LIENZO.md` y sus copias de
  `VERIFICACION-SENTADA.md`, con los botones sueltos en las dos y los bastos sólo encima; en B8, que
  los bastos tampoco arrastran el corcho ni abren menús.
- [ ] **Paso 5:** `npm run check` (salida 0) → revisor → verificador sobre B8, I1, I7, I8 e I9, a 375
  y a escritorio, encima y en ventana → `check:roturas` en segundo plano.
- [ ] **Paso 6:** commit `feat: el diagrama, sin barra`, con todo lo de arriba por nombre.
