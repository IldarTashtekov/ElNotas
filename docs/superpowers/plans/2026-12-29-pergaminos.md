# Los pergaminos de crear — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** los dos botones de crear, nota y diagrama, son pergaminos de hoja vertical entre dos
rodillos que abren hacia la izquierda: el de nota con sigilos escritos, el de diagrama con el árbol
de la vida; sin sello y más solapados que hoy.

**Cómo:** `pergaminoNota` y `pergaminoDiagrama` de `iconos.ts` se redibujan con la geometría de la
maqueta; sus colores, por clase en `base.css`; el solape, en `barras.css`.

**Con qué:** nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-29-pergaminos-design.md`. Maqueta:
`grimorio-maquetas/pergaminos-01-crear.html`, cuya geometría (caja de 100) es la que se lleva al código.

## Restricciones

- **La geometría, la de la maqueta, sin retocar:** `cuerpo`, `rollo(12, 22, 82)` y `rollo(87, 24, 84)`
  dentro de un `<g transform="translate(104 0) scale(-1 1)">` (el espejo que pone las espirales a la
  derecha); lo de dentro (sigilos o árbol), **fuera** del espejo, entre el cuerpo y los rodillos.
- **Ningún color ni grosor en el dibujo**, sólo clases. Los grosores van en `base.css`, como el
  resto de dibujos: hoja y rodillo 1.8, espiral 1.3, sendero 1.1, sefira 1.3, sigilo 1.15, inicial 2.
- **Ningún color nuevo:** papel `--papel`, rodillo `--papel-hondo`, contorno y espiral `--filete`,
  sigilos, senderos y sefirot en `--tinta`, inicial `--carmin`, Kéter `--lapislazuli`, Tiféret `--oro`.
- **Lienzo propio, `lienzo("crear", …)`** → clase `dibujo-crear`, para que sus estilos no se mezclen
  con los de `.dibujo-pergamino, .dibujo-plegado`, que siguen sirviendo al de plegar.
- **El de plegar no cambia:** `pergaminoPlegado`, `rodillo`, `pliego`, `caja` y `ovalo` se quedan. Se
  va `sello()`, que sólo usaban los dos de crear; `brazos` se queda para `cruzTrebolada`.
- El árbol y los sigilos se generan con bucles sobre tablas (las de la maqueta), no a mano trazo a
  trazo; los números, redondeados a dos decimales al escribirlos, como hace `raya`.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **El espejo se come lo de dentro:** si los sigilos o el árbol entran en el `<g>` espejado, la
   inicial y los sigilos salen del revés. Sólo cuerpo y rodillos van espejados.
2. **El de plegar cambia sin querer** (eventos, rutinas y enlaces): al quitar reglas de `.dibujo-pergamino`
   que parecían sólo de crear. Antes de quitar `.sello`, `.cartela`, `.cartela-azul` o `.union` de
   `base.css`, `grep` en `src/` que nada más las use; lo demás de ese bloque, intacto.
3. **El de nota no se puede tocar:** con más solape, el de diagrama (encima, `z-index: 2`) tapa casi
   todo el de nota. Debe quedar a la vista y tocable su mitad de arriba, también a 320 px.
4. **Las espirales se cortan** al borde del `viewBox`: el rodillo llega a x≈88 tras el espejo y la
   espiral sale un poco del círculo; nada debe quedar recortado a tamaño real ni en grande.
5. **En la selección** los dos desaparecen como hoy (E7): el cambio de solape no debe tocar la regla
   que los oculta.

---

### Tarea 0: el diseño, el plan y la maqueta, comiteados *(mecánica, corta: Claude)*

**Ficheros:** el diseño, este plan, `grimorio-maquetas/pergaminos-01-crear.html`, `TAREAS.md`.

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «Los pergaminos de crear», pedidos el
  2026-12-29, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está comiteada en
  `fase-13` y el usuario lo ha visto en el móvil.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan de los pergaminos de crear, con su maqueta`.

---

### Tarea 1: los dos pergaminos, redibujados *(mecánica, corta: Claude)*

**Ficheros:**
- Modificar: `src/ui/iconos.ts`, `src/ui/styles/base.css`, `src/ui/styles/barras.css`,
  `test/ui/VERIFICACION-MANUAL.md`, `test/ui/VERIFICACION-MANUAL-TERMINAL.md`

- [ ] **Paso 1:** en `iconos.ts`, los ayudantes privados de la hoja: `hojaCrear(...dentro: ReadonlyArray<SVGElement>): ReadonlyArray<SVGElement>`
  devuelve `[espejado(cuerpo), ...dentro, espejado(rodillos)]`, con el cuerpo en clase `hoja`, el
  rodillo (su `path` y su `circle`) en `rodillo-crear` y la espiral en `espiral`.
- [ ] **Paso 2:** `arbolDeLaVida(): ReadonlyArray<SVGElement>`: los 22 senderos con `raya(…, 1.1, "sendero")`
  y luego las 10 sefirot con `disco(…, 3.3, "sefira")`; Kéter añade `sefira-keter` y Tiféret
  `sefira-tiferet`. Columnas, filas, paso y la lista de senderos, los de la maqueta.
- [ ] **Paso 3:** `sigilosEscritos(): ReadonlyArray<SVGElement>`: la inicial (`trazo(…, "inicial-crear")`)
  y los 24 glifos de la maqueta con `trazo(G[(n * 5 + 3) % 8], "sigilo-escrito")` dentro de un `<g>`
  con su `translate`. Las filas y el paso 8.2, los de la maqueta.
- [ ] **Paso 4:** `pergaminoNota = (): SVGSVGElement => lienzo("crear", "0 0 100 100", ...hojaCrear(...sigilosEscritos()))`
  y `pergaminoDiagrama` igual con `arbolDeLaVida()`. Fuera `sello()`. Sus comentarios y la cabecera
  del fichero dicen lo que hay ahora.
- [ ] **Paso 5:** en `base.css`, un bloque `.dibujo-crear` tras el de los pergaminos, con las
  *Restricciones* (rellenos, trazos, grosores, `stroke-linejoin: round` en hoja y rodillo,
  `stroke-linecap: round` en espiral, sigilo e inicial, `fill: none` en lo que es trazo). Fuera las
  reglas que se quedan sin uso, según el punto 2 de arriba.
- [ ] **Paso 6:** en `barras.css`, `.mas` con `bottom: 2.15rem` (0.9rem por encima del de diagrama)
  y `.mas-diagrama` con `+ 1.4rem` en lugar de `+ 1.9rem`. Nada más.
- [ ] **Paso 7:** en las listas, donde hoy dice «renglones con la primera letra en rojo» y lo de las
  cartelas, lo nuevo: sigilos con la inicial carmín, el árbol de la vida con su cima azul y su
  centro de oro, sin sello. En `VERIFICACION-MANUAL.md`, junto a E1, que **el de nota se toca por su
  parte de arriba** sin dar al de diagrama, a 375 px y a 320 px; `VERIFICACION-MANUAL-TERMINAL.md`,
  líneas 50-51, igual.
- [ ] **Paso 8:** `npm run -s check`, por su código de salida. Revisor. Verificador, en el panel:
  E1, E7, el paso nuevo y el de las líneas 50-51 de la terminal, a móvil y a escritorio, y un evento
  con el pergamino de plegar, que se ve como antes.
- [ ] **Paso 9:** `npm run check:roturas` en segundo plano; luego, commit
  `feat: los pergaminos de crear, con sigilos y el árbol de la vida`.
