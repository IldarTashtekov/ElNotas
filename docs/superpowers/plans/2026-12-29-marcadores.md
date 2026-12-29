# Los marcadores de las cintas — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** tocar dos veces una cinta abre «Marcadores disponibles» y lo elegido se queda en la cinta.

**Cómo:** una sección nueva del `UiState`, `ribbonMarks`, con su módulo; `windowTabs` la lee; el doble
toque, en el clic del carril; la hoja, como la de los símbolos.

**Con qué:** nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-29-marcadores-design.md`. Maqueta:
`grimorio-maquetas/cintas-04-paleta.html`.

## Restricciones

- `RibbonTint = "general" | "calendar" | 1 | 2 | 3 | 4 | 5 | 6 | "starry" | "lilies"`.
- La clave de un marcador: `general`, `calendar` o `${kind}:${id}` (la de `ribbonTint`, sin el puesto).
- El orden de la hoja: `"general", 1, "starry", 2, 3, "calendar", 4, "lilies", 5, 6`.
- Colores: el cielo `#142a5c` con estrellas `#c9a13b` de dos tamaños; la lis `#1a1410` con lis
  `#e0b520`, baldosa de 22 × 26 px al tresbolillo (el dibujo, el de la maqueta). Todo en `base.css`.
- Textos: `textos.ventanas.marcadores` («Marcadores disponibles» / «Available bookmarks») y un nombre
  por marcador para su `aria-label`, en `es` y `en`.
- El elegido, en la hoja: más largo, filete de `--oro` debajo, `aria-pressed="true"`.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **El doble toque en los bastos**: tocar dos veces el ✕ cierra la ventana y abre la hoja de otra.
   Un toque en `.cerrar` no cuenta como primero ni como segundo.
2. **Doble toque en dos cintas distintas** muy seguidas: no abre nada (`target` distinto).
3. **El carril apagado** (seleccionando): no abre la hoja.
4. **La cinta no cambia al elegir**: la vista sólo repinta si cambia el estado o las ventanas; tras
   elegir, `pintar(true)`.
5. **El nombre sobre la lis amarilla** se lee mal: comprobarlo a 375 px en la activa.

---

### Tarea 0: el diseño, el plan y las maquetas, comiteados *(mecánica, corta: Claude)*

**Ficheros:** el diseño, este plan, `grimorio-maquetas/cintas-02-estampados.html`,
`cintas-03-elegidas.html`, `cintas-04-paleta.html`, `TAREAS.md`.

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «Los marcadores de las cintas», pedidos el
  2026-12-29, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está comiteada en
  `fase-13` y el usuario lo ha visto en el móvil.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan de los marcadores de las cintas, con sus maquetas`.

---

### Tarea 1: elegir el marcador con doble toque *(pensar: Claude)*

**Ficheros:**
- Crear: `src/ui/ribbonMarks.ts`, `src/ui/ribbonSheet.ts`, `test/ui/ribbonMarks.test.ts`
- Modificar: `src/ui/windowView.ts`, `src/ui/uiState.ts`, `src/ui/WindowsView.ts`, `src/ui/App.ts`,
  `src/platform/web/main.ts`, `src/ui/textos/{Textos,es,en}.ts`, `src/ui/styles/{base,ventanas}.css`,
  `test/ui/windowView.test.ts`, `test/ui/uiState.test.ts`, `test/ui/VERIFICACION-MANUAL.md`,
  `tools/roturas.mjs`, `CLAUDE.md`

**Interfaces:**
- `type RibbonMarks = Readonly<Record<string, RibbonTint>>`, `NO_RIBBON_MARKS: RibbonMarks = {}`
- `ribbonKey(ref: WindowRef): string`
- `parseRibbonMarks(guardado: unknown): RibbonMarks`
- `guardRibbonMarks(marks: RibbonMarks, state: AppState): RibbonMarks`
- `RIBBON_CHOICES: ReadonlyArray<RibbonTint>` (el orden de la hoja)
- `createRibbonMarksSetting({ store, persistence, logger }): RibbonMarksSetting` con
  `marks(): RibbonMarks` y `choose(ref: WindowRef, tint: RibbonTint): void` (no hace nada si ya era ése)
- `windowTabs(layout, state, marks: RibbonMarks)`
- `openRibbonSheet(sheet: Sheet, actual: RibbonTint, onPick: (tint: RibbonTint) => void): void`

- [ ] **Paso 1:** las pruebas: `parseRibbonMarks` (no registro → vacío; valores que no son un tinte,
  fuera; los diez, dentro); `guardRibbonMarks` (quita una nota borrada, guarda `general` y `calendar`,
  `strictEqual` con la entrada si no sobra); `windowTabs` con un marcador da el elegido y sin él el de
  `ribbonTint`; `choose` guarda y lo releído es igual; `choose` del mismo no escribe; `RIBBON_CHOICES`
  son los diez, sin repetir; `parseUiState` lleva la sección.
- [ ] **Paso 2:** el código, con las *Restricciones*. El doble toque en `alTocarPestana`, con
  `isDoubleTap` y `target: ribbonKey(tab.ref)`; en el segundo, `openRibbonSheet`. Tras elegir,
  `pintar(true)`.
- [ ] **Paso 3:** el CSS: `data-tinte="starry"`/`"lilies"` en la cinta y en los botones de la hoja
  (rejilla de cinco, el elegido más largo y con filete).
- [ ] **Paso 4:** roturas: `parse` acepta un tinte inventado; la guarda no quita lo borrado; la guarda
  devuelve copia sin sobrar; `windowTabs` ignora el marcador; `choose` escribe sin cambio.
- [ ] **Paso 5:** los pasos de la sección D de la lista y la línea de `CLAUDE.md`.
- [ ] **Paso 6:** check, revisor, `build:web`, verificador (D nuevos, B1 y D1), roturas, commit
  `feat: los marcadores de las cintas, con doble toque`.
