# El grimorio de mago — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** pasar el aspecto de libro medieval a grimorio de mago (pergamino con aguadas, carmín y
violeta, títulos en IM Fell English SC, márgenes iluminados y viñetas de sigilo) sin cambiar el
comportamiento.

**Cómo:** primero la base común (colores y fondo), después la letra, luego las piezas dibujadas
(viñetas y márgenes) y al final la cabecera. La app funciona entre una tarea y la siguiente.

**Con qué:** CSS nativo con variables en `base.css`, SVG dibujado en `src/ui/iconos.ts` y
`mask-image` para los márgenes. La letra, en `woff2` dentro del repo.

**Diseño:** `docs/superpowers/specs/2026-11-30-grimorio-mago-design.md` (puntos 1–10), con la maqueta
`docs/superpowers/specs/grimorio-maquetas/grimorio-21-mezcla-detalle.html`, que se abre en
`http://localhost:8001/docs/superpowers/specs/grimorio-maquetas/grimorio-21-mezcla-detalle.html`.

## Restricciones de toda la tanda

- **El comportamiento no cambia.** Toda prueba de hoy sigue pasando sin tocar lo que afirma.
- **Colores sólo en `base.css`**, como variables. Un SVG no lleva colores: lleva una clase, y la
  hoja le pone `fill`/`stroke` con `var(--…)`. Las máscaras de los márgenes, igual: la forma en la
  máscara, el color en `background-color: var(--…)`.
- **Valores** (diseño, punto 2): pergamino `#ecdcb4`, carmín `#b0182a`, violeta `#5b2a86`, verde
  `#2f6b3a` (el de hoy), tinta suave `#5e4126`, filete `#8c6a3c`, filete suave `#cdb07a`. Tinta, oro,
  oro suave, lapislázuli, cuero, madera y cintas, como están.
- **`--bermellon` pasa a `--carmin`** en todo `src/ui/styles/`, y «bermellón» a «carmín» en los
  comentarios, en `CLAUDE.md` y en las listas `VERIFICACION-*.md`. Ninguna variable se queda con el
  nombre viejo como alias.
- **Esquinas rectas, sin sombras, nada se mueve, siempre en claro.** Ningún icono con un carácter
  que Android pinte como emoji.
- **Cada dibujo nuevo se mira a su tamaño real** en el panel, a 360 px de ancho, antes de darlo por
  bueno.
- **No se apunta en `TAREAS.md`** el adorno futuro de la cabecera (diseño, punto 4).

## Lo que más puede fallar sin que lo pille ninguna prueba

Una línea por caso. Cada uno va como paso en la tarea que lo toca:

1. **Con las cintas sobre la cabecera**, el título (renombrar), el arco y el engranaje se siguen
   tocando donde no hay cinta encima, y una cinta sigue respondiendo encima del título. Tarea 5.
2. **Muchas ventanas o nombres largos**: el carril sigue deslizándose de lado, y la pulsación larga
   sigue reordenando, con las cintas montadas sobre el título. Tarea 5.
3. **Sin conexión**, en la copia publicada: la letra nueva está en la lista del *service worker* y
   la gótica ha salido. Tarea 2.
4. **Legibilidad sobre el pergamino**: el foco del teclado, `::selection`, lo apagado (un enlace
   roto, un botón desactivado) y la tinta suave se siguen distinguiendo, también sobre las aguadas.
   Tarea 1.
5. **Los márgenes** no tapan texto, no se llevan un toque, se ven igual con una nota o ⚙ apilados
   encima, y no asoman sobre el velo de una hoja. Tarea 4.

---

### Tarea 1: el pergamino y la paleta *(mecánica, larga: subagente con Sonnet)*

**Ficheros:**
- Cambiar: `src/ui/styles/base.css` (variables y fondo de `body`), y `--bermellon` → `--carmin` en
  `base.css`, `ventanas.css`, `editor.css`, `diagrama.css`, `calendario.css`, `hojas.css`,
  `ajustes.css` y `barras.css`.
- Cambiar: `CLAUDE.md` → *Aspecto* (la paleta y «borrar, en carmín lleno»).
- Cambiar: las listas de `test/ui/` que dicen «bermellón» (`grep -ln bermellón test/ui/*.md`).

- [ ] **Paso 1:** en `:root`, `--papel: #ecdcb4`, `--tinta-suave: #5e4126`, `--filete: #8c6a3c`,
  `--filete-suave: #cdb07a`; `--bermellon` renombrada a `--carmin: #b0182a`; nueva `--violeta:
  #5b2a86`. `--papel-hondo` se recalcula para que siga un paso más hondo que el papel (de partida,
  `#e0cc9c`) y `--apagado` se comprueba contra el papel nuevo.
- [ ] **Paso 2:** el fondo de `body`: el pergamino más tostado hacia los bordes y dos aguadas, verde
  arriba a la derecha y violeta abajo a la izquierda, más una mancha vieja, con `radial-gradient`
  sobre `var(--papel)` y `color-mix` con las variables (como la maqueta 21, apartado 1).
  `background-attachment` no se fija: el fondo baja con la página.
- [ ] **Paso 3:** `grep -rn "bermellon" src tools test` no encuentra nada; `grep -rn "bermellón"
  src CLAUDE.md test/ui/*.md` tampoco. El comentario de cabecera de `base.css` dice «pergamino» y
  nombra carmín y violeta.
- [ ] **Paso 4:** en `CLAUDE.md` → *Aspecto*: «pergamino, tinta, carmín, oro, lapislázuli, verde y
  violeta»; «borrar, en **carmín lleno**»; «inicial carmín».
- [ ] **Paso 5:** `npm run -s format && npm run -s check` (por su código de salida), `npm run -s
  build:web`, y en el panel, a 360 px y en ancho: las cinco vistas y una hoja. **Caso 4:** el foco
  con Tab sobre una fila y sobre la barra, un texto seleccionado, un enlace roto y un botón
  desactivado se distinguen, encima de una aguada también.
- [ ] **Paso 6:** revisor; verificador con los pasos de color de `VERIFICACION-MANUAL.md` y
  `VERIFICACION-CALENDARIO.md`; `check:roturas` en segundo plano; commit «feat: el pergamino y la
  paleta del mago».

### Tarea 2: la letra de los títulos *(mecánica, corta: Claude)*

**Ficheros:**
- Cambiar: `src/ui/styles/base.css` (`@font-face` y la variable), `ventanas.css`, `editor.css`,
  `calendario.css`, `hojas.css` (los que usan la variable de los títulos).
- Añadir: `assets/letras/IMFellEnglishSC-Regular.woff2`, `assets/letras/OFL-IMFellEnglishSC.txt`
  (ya en disco, sin comitear).
- Borrar: `assets/letras/UnifrakturMaguntia-Regular.woff2`, `assets/letras/OFL-UnifrakturMaguntia.txt`.
- Cambiar: `CLAUDE.md` → *Aspecto* («Dos letras **en la app**…: IM Fell English SC en los títulos,
  inicial carmín; IM Fell en lo demás»), y las listas que dicen «gótica».

- [ ] **Paso 1:** `@font-face` de `"IM Fell English SC"` (normal, 400) en lugar de la de
  UnifrakturMaguntia. `--letra-gotica` pasa a `--letra-titulos: "IM Fell English SC", "IM Fell
  English", serif`, y se cambia en sus cuatro usos. Los comentarios que dicen «gótica», a «versalitas».
- [ ] **Paso 2:** los tamaños de `.titulo`, `.md-titulo`, `.mes-titulo` y la pregunta de las hojas se
  ajustan a ojo en el panel: las versalitas leen más pequeñas que la gótica. La inicial
  (`::first-letter`) sigue en carmín y algo mayor.
- [ ] **Paso 3:** `grep -rn "Unifraktur\|letra-gotica" src tools test CLAUDE.md ARCHITECTURE.md
  README.md` no encuentra nada.
- [ ] **Paso 4 (caso 3):** `npm run -s build:web && npm run -s build:pages`; en `dist/pages/sw.js`,
  `FICHEROS` lleva `assets/letras/IMFellEnglishSC-Regular.woff2` y no lleva UnifrakturMaguntia.
- [ ] **Paso 5:** check, revisor, verificador (los títulos de las cinco vistas y de una hoja, con
  `¿Mañana? ¡Sí!` y tildes en un nombre), roturas, commit «feat: los títulos en versalitas».

### Tarea 3: las viñetas de sigilo *(mecánica, corta: Claude)*

**Ficheros:**
- Crear: `src/ui/tinte.ts`; `test/ui/tinte.test.ts`.
- Cambiar: `src/ui/windowView.ts` (`ribbonTint` usa `tinteDe`), `src/ui/iconos.ts`,
  `src/ui/ItemList.ts:458-462`, `src/ui/styles/ventanas.css` (`.notas li .vineta`), `base.css` (el
  trazo de los sigilos), `tools/roturas.mjs`.
- Cambiar: las listas que nombran ❧ o ⌘ (`grep -ln "❧\|⌘" test/ui/*.md`).

**Interfaces:**
- Produce: `tinteDe(clave: string, cuantos: number): number`, entre `1` y `cuantos`, siempre el
  mismo para la misma clave. Es la suma de los códigos de letra que hoy hace `ribbonTint`, sacada
  de allí.
- Produce: `sigiloNota(): SVGSVGElement` y `sigiloDiagrama(): SVGSVGElement` en `iconos.ts`, con
  clases `dibujo-sigilo-nota` y `dibujo-sigilo-diagrama`; el trazo, `stroke: currentColor`.

- [ ] **Paso 1: las pruebas, en `test/ui/tinte.test.ts`**
  - `tinteDe("note:a", 4)` es igual a sí mismo llamado dos veces (`assert.strictEqual`).
  - Para veinte claves `note:<n>`, todo resultado está en `[1, 2, 3, 4]`, y salen al menos tres
    distintos.
  - `tinteDe("x", 1) === 1`.
- [ ] **Paso 2:** `npm test` falla porque `#ui/tinte` no existe.
- [ ] **Paso 3:** `tinteDe` en `src/ui/tinte.ts`; `ribbonTint` lo usa con `cuantos = 6`, y
  `test/ui/windowView.test.ts` pasa sin tocarlo.
- [ ] **Paso 4:** los dos sigilos en `iconos.ts`, de la maqueta 21 (`sigiloNota`, `sigiloDiagrama`,
  `viewBox="0 0 24 24"`): nota, círculo con un asterisco de tres trazos; diagrama, círculo con un
  triángulo y un punto. La cabecera de `iconos.ts` los nombra.
- [ ] **Paso 5:** en `ItemList.ts`, la viñeta deja el carácter, lleva el sigilo que toca y
  `data-tinte` con `tinteDe(itemKey(item.ref), 4)`. En `ventanas.css`, `.vineta` toma `color` por
  `data-tinte`: 1 verde, 2 lapislázuli, 3 violeta, 4 carmín. Tamaño, el de la letra de la fila,
  alineado con el nombre. El comentario «la viñeta roja» se corrige.
- [ ] **Paso 6:** una rotura nueva en `tools/roturas.mjs`: `tinteDe` devuelve siempre `1`; cae
  `tinte.test.ts`.
- [ ] **Paso 7:** check; en el panel, una lista con notas y diagramas: el color no cambia al
  reordenar ni al recargar, y una nota tiene el mismo color en el General y en su contexto.
  Revisor, verificador (`VERIFICACION-MANUAL.md`, los pasos de la lista), roturas, commit «feat: las
  viñetas de sigilo».

### Tarea 4: los márgenes, la enredadera y los sigilos *(pensar: Claude)*

**Ficheros:**
- Cambiar: `src/ui/styles/base.css` (`body`, `body::before`, `body::after`).
- Cambiar: `test/ui/VERIFICACION-MANUAL.md` (un paso nuevo: los márgenes).

- [ ] **Paso 1:** `body::before` (izquierda, la enredadera) y `body::after` (derecha, los sigilos),
  dentro del `padding` de 1rem de `body`: `position: absolute`, de arriba abajo de la página, un
  ancho que no pase de ese padding, `pointer-events: none`, detrás del contenido. Su forma, una
  máscara SVG en `data:` que se repite en vertical (`mask-repeat: repeat-y`), de la maqueta 21
  (`enredadera`, `sigilos`); su color, `background-color: var(--verde)`, los sigilos más tenues.
- [ ] **Paso 2 (caso 5):** en el panel, a 360 px y en ancho: ninguna línea de texto ni fila se
  monta sobre el margen; un toque en el margen llega a lo de debajo; con una nota, un diagrama y ⚙
  apilados encima, los márgenes se ven o se tapan igual en las tres (se decide en el panel cuál de
  las dos, y se apunta en la lista); bajo una hoja, el velo los cubre.
- [ ] **Paso 3:** el paso nuevo en `VERIFICACION-MANUAL.md`: qué se ve en cada margen y lo del
  paso 2.
- [ ] **Paso 4:** check, revisor, verificador (el paso nuevo), roturas, commit «feat: los márgenes
  del grimorio».

### Tarea 5: la cabecera, el arco, los bastos y las cintas *(pensar: Claude)*

**Ficheros:**
- Cambiar: `src/ui/styles/ventanas.css` (`.pestanas`, `.pestana-ventana`, `.cabecera`,
  `.flecha.icono-calendario`), y las hojas donde está el botón de salir con los bastos
  (`barras.css`, `diagrama.css`, la `.flecha` de `CalendarView` y de `SettingsView`).
- Cambiar: `test/ui/VERIFICACION-MANUAL.md` (los pasos de las cintas y la cabecera).

- [ ] **Paso 1:** el arco, `font-size` de `.flecha.icono-calendario` un 20 % más (1.38rem →
  1.65rem). Los bastos de los botones de salir (todo `bastos()` menos el de la punta de las cintas),
  un 20 % más.
- [ ] **Paso 2:** las cintas, sobre la cabecera: `.pestanas` con `margin-bottom` negativo y
  `z-index` por encima de la cabecera, de modo que la cabecera suba hasta donde terminan las cintas
  inactivas (4.75rem) y la activa (6.5rem) baje un poco sobre el título. `pointer-events: none` en
  `.pestanas` y su carril, y `auto` en `.pestana-ventana` y `.agregar`, para que el hueco entre
  cintas no se coma los toques de la cabecera. La medida exacta, a ojo en el panel.
- [ ] **Paso 3 (caso 1):** en el panel: tocar el título lo renombra; el arco abre el calendario; el
  engranaje, ⚙; donde una cinta tapa el título, el toque es de la cinta.
- [ ] **Paso 4 (caso 2):** con diez ventanas y un nombre largo: el carril se desliza con el dedo y
  con la rueda sobre una cinta, y la pulsación larga reordena. Sin ventanas (sólo ⚙), la cabecera
  no queda debajo de nada.
- [ ] **Paso 5:** los pasos de las cintas y la cabecera de `VERIFICACION-MANUAL.md`, al día; check,
  revisor, verificador, roturas, commit «feat: las cintas sobre el título».

---

**Al acabar la tanda:** al usuario, lo hecho, los commits, las dudas y lo que falta. La fase no se
cierra: el usuario dijo que esto es una base.
