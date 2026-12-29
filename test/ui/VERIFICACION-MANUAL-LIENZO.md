# Verificación manual del lienzo (Fase 5 · Lienzo)

**Esto no es documentación de diseño: es un procedimiento**, como sus vecinas
`VERIFICACION-MANUAL.md` y `VERIFICACION-MANUAL-EDITOR.md`. Pasarla en escritorio **y** en el
móvil es el criterio de cierre de Fase 5 · Lienzo.

## Por qué existe

Las cuentas del lienzo están probadas en Node: pasar de pantalla a corcho, acercar alrededor de
un punto, el pellizco, el doble toque, el orden de pintado (`test/ui/viewport.test.ts`,
`gestures.test.ts`, `paintOrder.test.ts`). Lo que no se puede probar ahí es **el dedo**: que
arrastrar mueva lo que tiene que mover, que el navegador no se quede los gestos, que el teclado
del móvil no tape lo que se escribe. Y el navegador del ordenador no simula dos dedos: **el
pellizco y la pulsación larga sólo se ven en un móvil de verdad.**

## Cuándo hay que volver a pasarla

- antes de cerrar Fase 5 · Lienzo;
- al tocar `src/ui/DiagramCanvas.ts`, que es donde viven los gestos, o `src/ui/canvasSelection.ts`;
  y la sección K, al tocar `src/ui/symbolSheet.ts` o `src/ui/sheet.ts`;
- al probar un navegador o un móvil nuevos.

**Cada pasada se anota abajo, debajo de la anterior.**

## Reglas al ejecutarla

> **Si algo no se puede provocar en ese navegador, se anota eso mismo.**

> **Se anota el commit, y qué ficheros llevaba sin comitear**, como dice `test/PASAR-LAS-LISTAS.md`.

> **Un comportamiento raro no es un fallo si está anotado abajo como conocido.** Se marca igual,
> pero con un «conocido»: lo que interesa es si se aguanta.

---

## Preparación

La misma que `VERIFICACION-MANUAL.md`: compilar con `npm run build:web`, servir, y abrir por
`localhost` o, en el móvil, por la IP del ordenador. Hace falta **un contexto con alguna nota**
y, para F2, **un segundo contexto**.

En escritorio, «doble toque» es doble clic y «mantener pulsado» no aplica: el ratón arrastra
directamente.

---

## A. Crear, listar y tirar un diagrama

- **A1.** En la ventana de un contexto, abajo a la derecha, **debajo y a la izquierda** del
  **pergamino** grande (el de nota), hay otro **más pequeño**, con el árbol de la vida, por encima de la
  esquina del grande. Tocarlo crea «Nuevo
  diagrama» y **entra** en él con el **nombre seleccionado**, listo para escribir encima. Escribir
  un nombre e Intro lo guarda.
- **A2.** **Los bastos** y el **atrás** vuelven a la ventana. El diagrama sale en la lista del
  contexto, **detrás** de las notas, con el **sigilo de diagrama** delante y
  «diagrama» en cursiva al final. Tocarlo lo abre, ya
  sin el nombre en edición.
- **A3.** En el **General**, el diagrama sale **mezclado con las notas, por nombre**.
- **A4.** Seleccionarlo (pulsación larga, o clic derecho) en un contexto: la papelera dice
  **«Quitar»** y lo saca del contexto sin borrarlo; sigue en el General.
- **A5.** En el General, la papelera dice **«Borrar»**, pregunta «¿Borrar «…»? No se puede
  deshacer.» con la hoja, y lo borra.
- **A6.** **Mover a…** con un diagrama seleccionado lo lleva a otro contexto.

## B. El corcho

- **B1.** Un diagrama **que nunca se ha movido** se abre con el origen **en el centro**: un pósit
  creado en el centro de la pantalla, al volver a abrir sin tocar el corcho, sigue en el centro.
- **B2.** El fondo es **papel limpio, sin rejilla**. Arrastrarlo **mueve el corcho**: los pósits se desplazan con él.
- **B3.** *(Escritorio.)* La **rueda** acerca y aleja **alrededor del puntero**: lo que hay debajo
  no se mueve. El **pellizco del trackpad** hace lo mismo. **La página no se desplaza** ni se
  acerca entera.
- **B4.** *(Móvil.)* ⚠️ **Dos dedos acercan y alejan alrededor de su punto medio**, y moverlos
  juntos arrastra el corcho. **El navegador no hace zoom a la página.**
- **B5.** *(Móvil.)* Pellizcando, **levantar un dedo y seguir con el otro** sigue arrastrando, sin
  saltos.
- **B6.** No se acerca más de ×4 ni se aleja más de ×0,25.
- **B7.** ⚠️ **Dónde se miraba se recuerda, en cada diagrama.** Mover el corcho y acercarlo; salir
  —los bastos, el atrás o cambiar de ventana— y volver: se ve **igual**, mismo sitio y mismo zoom.
  **Recargar**, y *(móvil)* **cerrar la app** del todo y abrirla: igual. Otro diagrama **no
  hereda** ese encuadre. En la **ventana y en la vista propia** del mismo diagrama, lo mismo en el
  centro y el mismo zoom. Tras «Borrar todo», todos vuelven al origen.
- **B8.** La **mira** (un círculo con cuatro marcas), en trazo de tinta, **flotando abajo a la
  derecha** del lienzo, igual en la vista diagrama y en una **ventana** de diagrama; **no hay
  barra** abajo y el lienzo llega hasta el borde. En la vista diagrama, abajo a la **izquierda**,
  los **bastos** sueltos, en un botón como la mira y sin texto, que salen del diagrama como el
  atrás; en una ventana, no están. Con el corcho movido y acercado, tocar la mira lo devuelve **al
  origen en el centro y a ×1**, como un diagrama nuevo, y así se recuerda (B7). Ni la mira ni
  los bastos **arrastran** el corcho ni abren menús, tampoco con doble toque o *(escritorio)* clic derecho.

## C. Los pósits y sus menús

- **C1.** **Doble toque en el fondo** abre una hoja «Añadir al diagrama»: *Texto* y
  *Enlazar…*. *(Escritorio: el **clic derecho** abre la
  misma.)*
- **C2.** **Texto** crea un pósit **donde se tocó**, vacío y con el cursor dentro. Cada pósit es una
  **cartela de doble filete** de tinta sobre el papel.
- **C3.** Escribir; **Intro guarda**. **Mayúsculas+Intro** hace otra línea. **Escape** descarta
  lo escrito. Tocar fuera también guarda.
- **C4.** Un pósit vacío **se queda**, y enseña «Sin texto» en tenue.
- **C5.** **Doble toque en un pósit** abre su menú, con su texto de título: *Conectar · Editar ·
  Enlazar… · Marcar hecho · Borrar* (en un nodo-enlace, *Cambiar enlace* y *Quitar enlace* en vez de *Enlazar…*). *(Escritorio: también con clic derecho.)* *Conectar* se prueba en
  `VERIFICACION-MANUAL-RELACIONES.md`.
- **C6.** **Marcar hecho** lo pone en **tinta suave, tachado en carmín**; el menú dice entonces **Desmarcar hecho**.
- **C7.** **Borrar** lo quita **sin preguntar**, y con él sus líneas.
- **C8.** Un texto largo se parte en líneas y **el pósit crece hacia abajo**; el ancho no cambia.
- **C9.** *(Con la consola.)* Borrar un pósit **deja de vigilarlo**: el lienzo no sigue
  midiéndolo hasta cerrarse. Antes de abrir el diagrama, en la consola:
  `const u = ResizeObserver.prototype.unobserve; ResizeObserver.prototype.unobserve = function (el)
  { console.log("suelto", el.textContent); return u.call(this, el) }`. Abrirlo, borrar un pósit
  (C7): sale **«suelto»** con su texto, una vez, y ninguno de los que se quedan.

## D. Mover un pósit

- **D1.** *(Escritorio.)* **Arrastrar un pósit lo mueve**; el corcho no se mueve.
- **D2.** *(Móvil.)* ⚠️ **Arrastrar un pósit sin esperar mueve el corcho**, no el pósit.
- **D3.** *(Móvil.)* ⚠️ **Mantenerlo pulsado medio segundo lo levanta** (se le enmarca en oro) y
  entonces el dedo lo arrastra. **Ni la página ni el corcho se mueven.** No sale el menú del
  sistema (copiar, seleccionar).
- **D4.** Al soltar se queda ahí; **recargar** y volver a abrir: sigue ahí.
- **D5.** Arrastrar uno encima de otro: **el que se movió queda encima**. Salir y volver: se
  pintan en el orden en que se crearon.

## E. El teclado del móvil

- **E1.** *(Móvil.)* ⚠️ Crear o editar un pósit **en la mitad de abajo** de la pantalla: al salir
  el teclado, **el corcho sube** y el pósit que se escribe **queda a la vista**.

## F. Los nodos-enlace

Un nodo es **texto** o **un enlace entero**; en el lienzo no se ve Markdown. Hacen falta una nota,
otro diagrama, un evento y una rutina, y nodos que los enlacen, uno a una web y uno roto (con
`?depurar`, `useCases.addTextNode(id, "[x](#<id>)", x, y)`).

- **F1.** Un nodo que enlaza a una nota lleva la **raya gruesa**. Entrar en la nota, renombrarla,
  **✕ Salir**: se vuelve **al diagrama**, y el nodo enseña **el nombre nuevo**.
- **F2.** El menú de crear **no** ofrece *Nota nueva*: una nota se crea fuera y se enlaza.
- **F3.** **Un toque** en un nodo que enlaza a una nota **entra en la nota**, tras un instante muy corto. El atrás
  vuelve al diagrama, y **otro atrás** a la ventana: **no se sale de la página**.
- **F4.** **Doble toque** en un nodo que enlaza a algo de la app abre su menú **sin «Editar»**, y
  **no entra**.
- **F5.** El menú de crear ofrece **Texto** y **Enlazar…**. *Enlazar…* abre la hoja
  de enlazar de las notas (texto, dirección y, debajo, notas, diagramas, eventos y rutinas); elegir
  algo con el texto en blanco pone un nodo con **su nombre**, donde se tocó, **sin entrar**. La
  misma nota puede estar en dos nodos.
- **F6.** Borrar la nota (papelera del General): sus nodos se quedan en su sitio, **apagados** (raya
  y letra), con el texto que tenía el enlace; un toque avisa «El enlace ya no existe».
- **F7.** Unos datos guardados antes del nodo único (esquema 1) arrancan con sus nodos-nota
  convertidos en enlaces: con el nombre de su nota, o «Nota perdida» o «Nota ilegible».
- **F8.** Un toque en el nodo de **otro diagrama** lo abre encima; en el de un **evento** o una
  **rutina**, el calendario con él; en el de una **web**, una pestaña nueva.
- **F9.** Un nodo de texto con `2 * 3 [a]`: se ve **tal cual**, sin negrita ni enlace. «Editar» lo
  enseña igual, sin barras; añadir ` # (b)` y guardar se ve igual que se escribió.
- **F10.** «Editar» en el de una web enseña **sólo su texto**; cambiarlo cambia lo que se ve y el
  toque sigue abriendo la misma web.
- **F11.** El menú de un nodo-enlace trae **Cambiar enlace** y **Quitar enlace**. *Cambiar enlace*
  abre la misma hoja (en uno de web, con su texto y su dirección); pegar `https://aemet.es` con el
  texto `Tiempo *hoy*` lo deja en `Tiempo *hoy*`, tal cual, y un toque abre la web.
- **F12.** *Quitar enlace* lo deja como texto, con **lo que se veía**, sin la raya gruesa.
- **F13.** El menú de un nodo de texto trae **Enlazar…**: la hoja llega con su texto, y elegir una
  rutina lo convierte en un nodo-enlace con el nombre de la rutina.
- **F14.** *(Fase 13, retoques.)* En la hoja de *Enlazar…* (la de crear, F5, y la de un nodo, F13),
  cada grupo empieza por su fila de crear en bloque de tinta, como en P16 de la lista del editor.
  Desde el menú de crear, con el texto **«Plano B»**, **«Nuevo diagrama»**: sale un nodo-enlace
  **«Plano B»** donde se tocó, **sin entrar**, y un toque en él abre el diagrama nuevo. Con el
  diagrama abierto desde un **contexto**, lo nuevo queda en ese contexto.
- **F15.** ⚠️ En un nodo de texto **«Correr»**, su menú → *Enlazar…* → **«Nueva rutina»**: **ese
  mismo** nodo pasa a nodo-enlace «Correr», en su sitio; no sale otro nodo. Igual con **«Nuevo
  evento»**: sube «Evento nuevo» con el motivo «Correr»; **Guardar** convierte el nodo, y
  **Cancelar** lo deja como estaba, de texto, sin evento nuevo.
- **F16.** En el **diagrama que es ventana** (G), «Nueva nota» con texto pone el nodo-enlace, y la
  nota nueva **no queda en ningún contexto**: la ventana activa es el diagrama, no un contexto.

## G. El diagrama como ventana

- **G1.** El **+** del final de la fila de pestañas ofrece los diagramas bajo el rótulo
  **«Diagramas:»**, detrás de «Notas:».
- **G2.** Una ventana de diagrama enseña el **lienzo** bajo la cabecera, **sin bastos** y sin los
  **+**; las pestañas, ▦ y ⚙ siguen. Tocar el título lo renombra.
- **G3.** Todo lo de B, C y D funciona igual dentro de la ventana.
- **G4.** **Recargar** con la ventana de diagrama activa: sigue ahí.
- **G5.** Un nodo que enlaza a una nota, en una ventana de diagrama abre su nota **encima**; salir vuelve a la
  ventana.
- **G6.** Borrar el diagrama desde el General: **su ventana desaparece**.

## H. El atrás y las hojas

- **H1.** Con un menú abierto, el **atrás** (en Android, el del sistema) lo cierra **y nada más**.
- **H2.** Tras F3, contar los atrás: nota → diagrama → ventana. **Ninguno de más** sale de la
  página.

## I. Seleccionar nodos

Con un diagrama de cuatro pósits o más y alguna línea entre ellos.

- **I1.** El botón de **seleccionar** (un rectángulo de trazos) está **junto a la mira**, flotando a
  su izquierda, en la vista diagrama y en una ventana. Pulsarlo lo pone en **bloque** de tinta.
- **I2.** En el modo, arrastrar sobre el fondo **dibuja un rectángulo de trazos**; al soltar
  desaparece y quedan **marcados** (fondo de oro) **todos los pósits que toca**, aunque sea
  con un borde. El corcho no se mueve.
- **I3.** Otro rectángulo **sustituye** la selección. Empezarlo sobre un pósit **sin marcar**
  también dibuja el rectángulo, no mueve el pósit.
- **I4.** **Un toque** en un pósit lo marca o lo desmarca; en el fondo, nada. Ni el doble toque ni
  el clic derecho abren menús, y un nodo que enlaza a una nota **no entra** en ella.
- **I5.** ⚠️ Arrastrar un **marcado** mueve **todo el grupo** a la vez, y las líneas lo siguen.
  *(Con la consola.)* `n = 0; elnotas.store.subscribe(() => n++)` antes de arrastrar: al soltar,
  `n` vale **1**. Recargar: siguen donde se dejaron.
- **I6.** En el modo, el corcho se desplaza **con dos dedos** *(móvil)* o **con la rueda**
  *(escritorio)*; Ctrl + rueda, o el pellizco del trackpad, acerca y aleja.
- **I7.** **Volver a pulsar** el botón sale del modo y **quita las marcas**. El **atrás** también,
  y nada más: la vista sigue abierta.
- **I8.** Con el modo puesto, **los bastos** salen de la vista **de una vez**. En una ventana, tocar
  otra pestaña cambia de ventana, y luego **ningún atrás** se gasta sin hacer nada.
- **I9.** Con el modo puesto sale una **papelera** flotando a la izquierda del botón de seleccionar,
  sin pisar los bastos, **apagada** sin nada marcado; fuera del modo no se ve.
- **I10.** Con dos marcados, la papelera pregunta **«¿Borrar 2 nodos?»** en una hoja; *Cancelar*
  no borra nada. **Borrar** los quita **con sus líneas**, en una sola acción (`n` vale **1**, como
  en I5), y se sigue en el modo con la papelera apagada.

## J. El avance por los bordes

- **J1.** ⚠️ Arrastrando un pósit, **fuera del modo**, hasta **unos 40 px de un borde**: el corcho
  **avanza hacia ese lado**, a velocidad fija, mientras el dedo siga ahí, y el pósit **no se
  despega del dedo**. Al salir de la franja, se para. En una esquina, en diagonal.
- **J2.** Lo mismo con **un grupo** en el modo de seleccionar.
- **J3.** Al soltar se guarda donde quedó; **recargar**: el diagrama se mira desde donde llevó el
  avance.

## K. Los símbolos en un pósit *(Fase 13)*

- **K1.** Editando el texto de un pósit (su menú → *Editar*), en su **esquina de abajo a la
  derecha**, por fuera, sale un **pentagrama** en un cuadrado de pergamino con filete de tinta,
  con el nombre **«Símbolos»** al pasar el ratón, **por encima** de un pósit vecino que lo pise.
  Fuera de la edición no se ve. El clic derecho en él no abre el menú del pósit.
- **K2.** Con el cursor a mitad del texto, tocar el pentagrama abre **«Elige un símbolo»** y el
  pósit **sigue en edición** (no se guarda ni se cierra el campo). Elegir ☿: entra **en el
  cursor**, la hoja se cierra y se sigue escribiendo **detrás del ☿**. Con un trozo seleccionado,
  lo sustituye.
- **K3.** Abrir la hoja y cerrarla sin elegir —*Cancelar*, Escape, tocando fuera o con el atrás—:
  el pósit **sigue en edición** con el texto tal cual y el cursor donde estaba.
- **K4.** Tras elegir, **Intro** guarda el texto con el símbolo, y el pósit lo enseña con **nuestra
  letra** (`font-family` del texto con «ElNotas Simbolos» delante). **Escape** en el campo, en
  cambio, descarta también el símbolo.
- **K5.** Tocar el pentagrama **no arrastra** el pósit ni mueve el corcho.
- **K6.** Tras K2 y tras K3, tocar el corcho **guarda y cierra** la edición, como siempre: no se
  queda colgada.
- **K7.** *(móvil, lo pasa el usuario)* Tocar el pentagrama con el teclado abierto abre la hoja,
  entera, y el pósit **sigue en edición**; tras elegir, el teclado vuelve sobre el pósit y se
  sigue escribiendo.

---

## Conocidos

- **Las líneas entre nodos** tienen su propia lista: `VERIFICACION-MANUAL-RELACIONES.md`.
- **El lienzo no se maneja con teclado** (moverse entre pósits, abrir menús): pendiente en
  `TAREAS.md`.

---

## Hoja de resultados

**2026-10-10: el usuario dio esta lista por pasada**, tras instalar la app publicada en su móvil y
probarla, **sin anotar paso a paso**: por eso las tablas de abajo siguen vacías. Se había juntado
con las demás pendientes en `VERIFICACION-SENTADA.md`. La próxima pasada se anota aquí, como
siempre.

### Pasada 1 — escritorio

| | |
|---|---|
| Fecha | |
| Navegador y versión | |
| Commit (`git log --oneline -1`) | |
| ¿Árbol limpio? | |

| Paso | Resultado |
|---|---|
| A1–A6 | |
| B1–B3, B6–B8 | |
| C1–C8 | |
| D1, D4–D5 | |
| F1–F6 | |
| G1–G6 | |
| H1–H2 | |

### Pasada 2 — móvil

| | |
|---|---|
| Fecha | |
| Dispositivo, sistema, navegador y teclado | |
| Commit | |
| ¿Árbol limpio? | |

| Paso | Resultado |
|---|---|
| A1–A5 | |
| B1–B2, B4–B5, B7–B8 (**B4**, **B7**) | |
| C1–C8 | |
| D2–D5 (**D2**, **D3**) | |
| E1 | |
| F1–F6 (**F3**) | |
| G2–G5 | |
| H1–H2 (con el atrás del sistema) | |

### Pasada 3 — escritorio, sólo I y J (seleccionar y avanzar, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-24 |
| Navegador y versión | Chrome 152, el navegador del panel (Claude/3.1623.0) |
| Quién | Claude, en el panel |
| Commit | `a010f0f`; pasada sobre el mismo código, justo antes de comitearlo |
| Origen | `localhost:8001`, con un diagrama de cuatro pósits y dos líneas |

| Paso | Resultado |
|---|---|
| I1 | ✅ — en la barra y flotando; en vídeo inverso con el modo puesto |
| I2 | ✅ |
| I3 | ✅ |
| I4 | ✅ |
| I5 | ✅ — una sola acción por arrastre, en la vista y en la ventana |
| I6 | ✅ con la rueda y con Ctrl + rueda; ⏭ los dos dedos, en el móvil |
| I7 | ✅ — con el botón y con `history.back()` |
| I8 | ✅ — ✕ Salir, de una vez; con ◀, el historial queda sin capas |
| J1 | ✅ — hacia la derecha y hacia abajo; el pósit sigue bajo el puntero |
| J2 | ✅ |
| J3 | ✅ |

Notas: el avance, I5 en la ventana y J se pasaron con eventos de puntero lanzados desde la
consola, que mantienen el puntero quieto en la franja; en el panel en segundo plano el
navegador da menos fotogramas y el corcho avanza más despacio. **Falta la pasada en el móvil
de I y J.**

### Pasada 4 — móvil, I y J (seleccionar, la papelera y avanzar, Fase 10)

| | |
|---|---|
| Fecha | 2026-11-03 |
| Quién | el usuario, en su móvil, con la app publicada |
| Commit | `5ea9dbd` |

| Paso | Resultado |
|---|---|
| I6 (dos dedos) | ✅ |
| I9, I10 | ✅ |
| J1, J2 | ✅ |

Notas: el usuario las dio por buenas todas juntas («todo rula»), sin detalle paso a paso.

### Pasada 5 — escritorio, el aspecto del grimorio (Fase 13)

| | |
|---|---|
| Fecha | 2026-11-29 |
| Quién | el verificador, en el panel (Chrome 156) |
| Commit | `588e882`, con el diagrama del grimorio sin comitear |

| Paso | Resultado |
|---|---|
| B2 | ✅ — papel crema limpio, sin rejilla; arrastrar el fondo mueve pósits y líneas |
| B8 | ✅ — la mira, en tinta con filete de oro; vuelve al origen y a ×1 |
| C2 | ✅ — el pósit nuevo, con doble filete de tinta |
| C6 | ✅ — hecho: tinta suave tachada en bermellón; el menú dice «Desmarcar hecho» |
| F1 | ✅ — sólo la raya: el nodo-enlace, con 6 px de tinta a la izquierda; se distingue también a ×0,45 |
| I1 | ✅ — en la barra y flotando; puesto, en bloque |
| I2 | ✅ — los marcados, con fondo de oro; el rectángulo, de trazos de tinta (visto con eventos de puntero desde la consola) |
| I9 | ✅ |
| D3 | ⏭ de móvil: lo pasa el usuario |

### Pasada 6 — escritorio, K: los símbolos en un pósit (Fase 13)

| | |
|---|---|
| Fecha | 2026-12-02 |
| Quién | el verificador, en el panel (Chrome 156), a 800×700 |
| Commit | `4659ec5`, con la paleta del lienzo sin comitear; `localhost:8001/?depurar`, en inglés |

| Paso | Resultado |
|---|---|
| K1 | ✅ — pergamino con filete de tinta, `title` «Symbols»; encima de un pósit vecino que lo pisa; el clic derecho no abre hoja |
| K2 | ✅ — ☿ en el cursor y se sigue escribiendo detrás; con un trozo seleccionado, lo sustituye |
| K3 | ✅ — Cancel, Escape, fuera y el atrás: texto, cursor y foco intactos |
| K4 | ✅ — Intro guarda con el símbolo, en nuestra letra; Escape descarta también el elegido |
| K5 | ✅ — arrastrar desde el botón no mueve pósits ni corcho |
| K6 | ✅ — tras elegir y tras cancelar, tocar el corcho guarda y cierra |
| K7 | ⏭ de móvil: lo pasa el usuario |

Notas: sin errores en la consola. La hoja tarda en asentarse al subir; un clic antes no hace nada.

### Pasada 7 — escritorio, F5, F13–F16: crear y enlazar a la vez (2026-12-28)

| | |
|---|---|
| Fecha | 2026-12-28 |
| Quién | el verificador, en el panel (Chrome 156, Claude 6.28899.6), a 1024×768 |
| Commit | `5dff83f`, más lo sin comitear (`src/ui/{App,CalendarPanel,DiagramCanvas,DiagramView,NoteEditor,NoteView,WindowsView,linkSheet,noteActions,sheet,eventSheet}.ts`, `src/ui/styles/hojas.css`, `src/ui/textos/{Textos,en,es}.ts`, `test/ui/noteActions.test.ts`, `tools/roturas.mjs`, entre otros); `localhost:8001/?depurar`, en español |

| Paso | Resultado |
|---|---|
| F5 | ✅ el menú de crear ofrece «Texto» y «Enlazar…»; con el texto en blanco, elegir la nota «Cena» pone un nodo `Cena` donde se tocó, sin entrar; la misma nota, otra vez, en un segundo nodo |
| F13 | ✅ el menú de un nodo de texto «Correr» trae «Enlazar…»; la hoja llega con «Correr» en el texto; elegir la rutina «Rutina» lo convierte en un nodo-enlace que enseña «Rutina» (guardado `[Correr](#id)`) |
| F14 | ✅ cada grupo de la hoja empieza por su fila de crear, con el mismo estilo que P16 (fondo `rgb(43, 29, 14)`, letra `rgb(236, 220, 180)`, sin ❧). Con «Plano B» y «Nuevo diagrama»: nodo-enlace «Plano B» donde se tocó, sin entrar; un toque lo abre (capa 2); el diagrama nuevo está en `Alfa`, el contexto del diagrama abierto |
| F15 | ✅ en un nodo de texto «Correr»: «Nueva rutina» lo convierte en el mismo nodo-enlace (5 nodos antes y después, rutina nueva «Correr»). «Nuevo evento» sube «Evento nuevo» con motivo «Correr»; Cancelar lo deja de texto y sin evento nuevo; Guardar convierte ese mismo nodo en enlace al evento nuevo |
| F16 | ✅ en «Mapa» como ventana, «Nueva nota» con «Nota de ventana» pone el nodo-enlace y no entra; la nota nueva no está en ningún contexto |

Notas: la consola, sólo `Failed to load resource: the server responded with a status of 404 (File not found)`, una vez por carga de página, con casi toda seguridad `/favicon.ico`. La hoja de enlazar de un diagrama ofrece el propio diagrama («Mapa») en «Diagramas». La hoja tarda en asentarse al subir; en una más alta que el panel hay que desplazarla para llegar a «Nuevo evento» y «Nueva rutina».
