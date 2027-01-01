# Las imágenes en la paleta de símbolos — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** las diez imágenes del usuario, como caracteres de color, en un grupo «Imágenes» de la
paleta de símbolos.

**Cómo:** una segunda letra, `ElNotasImagenes.woff2`, de la misma familia, con las imágenes en una
tabla `sbix` en U+E001–U+E00A.

**Con qué:** fonttools y Pillow en `montar.py`, como ya; nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-31-emojis-propios-design.md`. Maqueta:
`grimorio-maquetas/emojis-01-imagenes.html`.

## Restricciones

- **Códigos y claves, en este orden:** `calavera` E001, `granada` E002, `florRosa` E003,
  `florNaranja` E004, `fresas` E005, `pez` E006, `angel` E007, `seta` E008, `nabo` E009,
  `mandragora` E00A; grupo `imagenes`, el primero de `SIMBOLOS` (desde el 2027-01-01, el último).
- **Las medidas de la prueba:** estampa de 128 ppem, imagen de 160 px de alto con 10 px de aire a
  cada lado, origen a −0,3 em; el ancho de cada letra, el de su imagen. Ascenso y descenso, los de
  IM Fell, como la otra letra.
- **La glifo `.notdef` con contorno:** sin ninguno, el navegador rechaza la letra
  («glyf: zero-length table»).
- **Fechas fijas**, como la otra letra: montar dos veces da el mismo fichero.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **Un 404 en lo publicado**: la letra nueva va en `assets/letras/`, que ya está en `CARPETAS`.
2. **Una imagen que descuadra la línea**: el ascenso y el descenso, los de IM Fell; la imagen no
   cuenta para el alto.
3. **Android sin `sbix`**: lo ve el usuario en el móvil; si falla, `CBDT` en `montar.py`.

---

### Tarea 0: el diseño, el plan y la maqueta, comiteados *(mecánica, corta: Claude)*

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «Las imágenes en la paleta de símbolos»,
  pedidas el 2026-12-31, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está
  comiteada en `fase-13` y el usuario lo ha visto en el móvil. La duda de *Sin decidir* sobre el
  origen de las imágenes, también para las de `tools/letra-simbolos/imagenes/`.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan de las imágenes en la paleta, con su maqueta`.

---

### Tarea 1: las imágenes, en la letra y en la paleta *(mecánica, corta: Claude)*

**Ficheros:** `tools/letra-simbolos/imagenes/` (diez PNG y `LEEME.md`), `tools/letra-simbolos/montar.py`,
`tools/letra-simbolos/codigos.json`, `assets/letras/ElNotasImagenes.woff2`, `src/ui/simbolos.ts`,
`src/ui/textos/es.ts`, `src/ui/textos/en.ts`, `src/ui/styles/base.css`, `test/ui/simbolos.test.ts`,
`tools/roturas.mjs`, `test/ui/VERIFICACION-MANUAL-EDITOR.md`.

- [ ] **Paso 1:** las PNG, recortadas a lo dibujado y reducidas a 156 px de alto, con su clave por
  nombre; el `LEEME.md` dice de dónde salen.
- [ ] **Paso 2:** `montar.py` monta también `ElNotasImagenes.woff2` y escribe en `codigos.json` los
  códigos de las dos letras.
- [ ] **Paso 3:** pruebas en `simbolos.test.ts`: son 56; grupos 10, 12, 12, 12 y 10; «las imágenes
  van en la zona de uso privado, de E001 a E00A, sin selector»; el rango, la suma de los
  `@font-face` de la familia. Con su rotura en `tools/roturas.mjs`.
- [ ] **Paso 4:** las diez en `SIMBOLOS`, el grupo y los nombres en `es` y `en`, y el `@font-face`
  nuevo en `base.css`.
- [ ] **Paso 5:** en la sección X de `VERIFICACION-MANUAL-EDITOR.md`, X1 con cinco grupos y un paso
  **X9** de las imágenes: en color en la línea, en la activa, en el título y en un nodo, y el
  retroceso las borra de una vez.
- [ ] **Paso 6:** `npm run check` (salida 0) → revisor → `build:web` y verificador sobre X1 y X9 →
  `check:roturas` en segundo plano.
- [ ] **Paso 7:** commit `feat: las imágenes del usuario, en la paleta de símbolos`.
