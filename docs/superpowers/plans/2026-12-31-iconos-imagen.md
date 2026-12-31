# Los iconos y las viñetas con imagen — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** la cruz, los bastos de salir, la manícula, la calavera y las viñetas de las filas,
con las imágenes del usuario.

**Cómo:** cada icono, un `span` con la imagen puesta por CSS, de fondo o, la cruz, de máscara sobre
el verde. Las viñetas, la flor naranja en las notas y el pez en los diagramas (cambio del usuario
sobre el diseño).

**Con qué:** `background-image` y `mask-image`; nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-31-iconos-imagen-design.md`. Maquetas:
`grimorio-maquetas/iconos-01-imagenes.html` (la manícula, la **B**) e `iconos-02-vinetas.html` (la
**B**, 1,7 em).

## Restricciones

- **Las imágenes, las de `grimorio-maquetas/iconos-imagen/`**, reducidas a 128 px por su lado mayor
  con `Image.LANCZOS`: `cruz-mascara.png` → `cruz.png`, `bastos.png`, `manicula-b.png` →
  `manicula.png`, `calavera.png`, `vineta-detalle-flor.png` → `vineta-nota.png` y `vineta-pez.png` →
  `vineta-diagrama.png` (ya caben).
- **Medidas:** la cruz, la de `.dibujo` (1,2 em); la calavera, 1,5 em (la pidió mayor el usuario); los bastos de salir, 1,45 em; la
  manícula, 2,4 em de ancho por 1,2 em de alto; la viñeta, 1,7 em.
- **Ningún color en TypeScript**; el de la cruz, `--verde`, en la hoja.
- **Adorno:** `aria-hidden="true"`, sin texto nuevo en `textos`.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **Un 404 en lo publicado:** `assets/iconos` sin entrar en `CARPETAS` de `tools/build-pages.mjs`,
   o la ruta del CSS mal contada (`url("../../../assets/iconos/….png")`, como `assets/astros`).
2. **Sin `-webkit-mask`**, en el WebView de Android viejo la cruz sale como un cuadrado verde.
3. **La viñeta descoloca la fila:** la fila alinea por la línea base y un `span` vacío no la tiene;
   la viñeta va con `align-self: center`.
4. **La manícula de la derecha** apuntando a la izquierda: el volteo (`scale: -1 1`) tiene que ir
   en la de «derecha», no en la otra.
5. **Un `.dibujo-bastos .madera` o un `.asa { color }` huérfano**: lo que pintaba el SVG se va con
   él, salvo lo de la punta de la cinta.

---

### Tarea 0: el diseño, el plan y las maquetas, comiteados *(mecánica, corta: Claude)*

**Ficheros:** el diseño, este plan, `iconos-01-imagenes.html`, `iconos-02-vinetas.html`,
`grimorio-maquetas/iconos-imagen/`, `TAREAS.md`.

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «Los iconos y las viñetas con imagen»,
  pedidos el 2026-12-31, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está
  comiteada en `fase-13` y el usuario lo ha visto en el móvil. En *Sin decidir*, de dónde salen las
  imágenes y con qué licencia, antes de juntar con `main`.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan de los iconos con imagen, con sus maquetas`.

---

### Tarea 1: los iconos y las viñetas, con imagen *(mecánica, corta: Claude)*

**Ficheros:**
- Crear: `assets/iconos/` (las nueve PNG de las *Restricciones*) y `assets/iconos/LEEME.md`
- Modificar: `src/ui/iconos.ts`, `src/ui/ItemList.ts`, `src/ui/WindowsView.ts`,
  `src/ui/styles/base.css`, `src/ui/styles/ventanas.css`, `src/ui/styles/editor.css`,
  `tools/build-pages.mjs`, `CLAUDE.md`, `test/ui/VERIFICACION-MANUAL.md`,
  `test/ui/VERIFICACION-MANUAL-EDITOR.md`, `test/ui/VERIFICACION-MANUAL-LIENZO.md`,
  `test/ui/VERIFICACION-SENTADA.md`

- [ ] **Paso 1:** las PNG y el `LEEME.md`, como el de `assets/astros`: las trajo el usuario el
  2026-12-31, procedencia sin apuntar; qué se hizo a cada una.
- [ ] **Paso 2:** en `iconos.ts`, una `imagen(nombre: string): HTMLSpanElement` (un `span` vacío con
  `dibujo dibujo-<nombre>` y `aria-hidden`). `cruzTrebolada`, `bastos` y `calavera` la devuelven;
  `manicula(hacia)` también, con la clase `hacia-derecha` si es «derecha». El SVG de los bastos pasa
  a `bastosCinta`, que usa sólo `WindowsView` en la punta de la cinta. Fuera `sigiloNota`,
  `sigiloDiagrama` y lo que sólo ellos usaban; la cabecera, al día.
- [ ] **Paso 3:** en `ItemList.ts`, la viñeta sin hijos; la imagen, por la clase `.diagrama` de la fila.
- [ ] **Paso 4:** CSS. En `base.css`: `.dibujo-cruz` con la máscara sobre `var(--verde)`;
  `.dibujo-bastos`, `.dibujo-manicula` y `.dibujo-calavera`, `background: center / contain no-repeat`
  con su imagen; `.dibujo-manicula.hacia-derecha { scale: -1 1 }`; fuera lo de los sigilos, `.lobulo`,
  `.mano`/`.pliegue`, `.craneo`/`.cuenca` y `.dibujo-bastos .madera` (la `.madera` de la cinta, en
  `ventanas.css`, se queda). En `ventanas.css`, la viñeta: 1,7 em de lado, `align-self: center`, la
  flor naranja y, en `.diagrama`, el pez, sin los colores de `data-tinte`; fuera el carmín de
  `.seleccionada .asa`. En `editor.css`, fuera el carmín de `.linea.elegida > .asa`.
- [ ] **Paso 5:** `assets/iconos` en `CARPETAS` de `tools/build-pages.mjs`. En `CLAUDE.md` →
  *Aspecto*, la regla de los iconos como dice el diseño.
- [ ] **Paso 6:** las listas. `VERIFICACION-MANUAL.md`: E0 con las viñetas de imagen, L1 sin el
  carmín, y el paso nuevo **E0c** del diseño. `VERIFICACION-MANUAL-EDITOR.md`, U2 sin el carmín.
  `VERIFICACION-MANUAL-LIENZO.md` A2 y `VERIFICACION-SENTADA.md` LZ-A2, la viñeta en vez del sigilo.
- [ ] **Paso 7:** `npm run check` (salida 0) → revisor → `build:web` y verificador sobre E0, E0c, L1
  y U2 → `check:roturas` en segundo plano (sin roturas nuevas: no hay lógica).
- [ ] **Paso 8:** commit `feat: los iconos y las viñetas, con las imágenes del usuario`, con todo lo
  de arriba por nombre.
