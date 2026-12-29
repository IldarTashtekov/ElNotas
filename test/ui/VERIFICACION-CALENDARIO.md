# Verificación manual del calendario

**Esto no es documentación de diseño: es un procedimiento**, como sus vecinas. Se pasa como dice
`test/PASAR-LAS-LISTAS.md`. Crece con las tareas del calendario: lleva el marco (el
icono, la vista y la ventana) el mes con los eventos de un día, la lista de eventos, las rutinas y la copia de seguridad.

## Por qué existe

Las pruebas de Node ven la lista de ventanas, que el calendario sea único y que la copia lleve su
orden, pero no ven el icono, la vista encima, el atrás ni qué vuelve al recargar.

## Cuándo hay que volver a pasarla

- al tocar `src/ui/CalendarView.ts`, `src/ui/CalendarPanel.ts`, `src/ui/EventsPanel.ts`, `src/ui/RoutinesPanel.ts`, `src/ui/calendarMonth.ts`, `src/ui/dragReorder.ts`, `src/ui/WindowsView.ts`, `src/ui/App.ts` o `src/ui/windows.ts`;
- al probar un navegador o un móvil nuevos.

## Preparación

La de `VERIFICACION-MANUAL.md`: `npm run build:web`, servir y abrir por `localhost`. Hace falta la
lista con **dos ventanas** como mínimo (el General y otra).

---

## A. El marco

- **A1.** En la cabecera de la vista ventanas hay un icono **▦** junto al ⚙. Al pulsarlo se abre
  **«Calendario»** encima, con su ✕.
- **A2.** **✕** cierra el calendario y vuelve a la ventana en la que se estaba. El **atrás del
  navegador** hace lo mismo.
- **A3.** Con el calendario abierto con el icono, **recargar**: se vuelve a la ventana, **no** al
  calendario (como con ⚙).
- **A4.** El «+» del final de la fila de pestañas abre «Añadir ventana», que ofrece **«Calendario»**.
  Al elegirlo aparece la pestaña **▦ Calendario**, al final, y queda activa.
- **A5.** Con la pestaña puesta, el «+» **ya no ofrece «Calendario»**: sólo hay uno.
- **A6.** Tocar la pestaña ▦: se ve su contenido, con la cabecera de
  las ventanas, y el título «Calendario» **no se renombra**.
- **A7.** Con la ventana del calendario activa, **recargar**: se vuelve **a esa ventana**.
- **A8.** Con la ventana del calendario, pulsar **▦**: se abre el calendario encima, y ✕ vuelve a la ventana.
- **A9.** Cerrar la pestaña del calendario con su **✕** (estando activa): desaparece de la fila, y el **▦** de la cabecera sigue abriéndolo.
- **A10.** Elegir la pestaña **Rutinas** en la vista del icono ▦, salir con ✕ y volver a abrirla con
  ▦: sigue en **Rutinas**. Lo mismo entre la vista y la ventana del calendario (se comparte); al
  **recargar** sigue en **Rutinas** (`calendarTab` en `elnotas:ui`). Volver a **Eventos** y
  recargar: **Eventos**.

---

## B. El mes y los eventos de un día

Con la ventana o la vista del calendario abierta, en el mes de hoy.

- **B1.** Arriba, **«mes de año»** en versalitas con la inicial en carmín, **sin manículas**, y un
  botón **hoy**; debajo, las iniciales **L M X J V S D** en carmín y la
  rejilla de lunes a domingo, sin cajas: los días, sobre el papel, separados por un filete arriba.
  **Hoy** lleva un **círculo carmín** trazado a mano alrededor del número. Los días de los meses
  vecinos que completan la primera y la última fila salen **apagados**.
- **B2.** Deslizar sobre la rejilla **a la izquierda** pasa al mes **siguiente**, y **a la
  derecha** al **anterior** (también a través del fin de año); con ratón, arrastrar y soltar. **hoy**
  vuelve al mes de hoy y, estando ya en él, **no hace nada** (sale apagado).
- **B2b.** Deslizar **empezando sobre un día** y soltar: cambia de mes y **no abre** ese día. Un
  arrastre **corto** y lento (menos de la cuarta parte del ancho) no cambia de mes: el mes **vuelve a
  su sitio**. *(Móvil.)* Desplazar la página **en vertical** con el dedo sobre la rejilla, aunque
  se tuerza un poco, **no cambia de mes** ni lo mueve de lado.
  *(App de Android, con la navegación por gestos.)* Deslizar a la derecha empezando cerca del
  borde izquierdo: si el sistema lo toma por el atrás y cierra el calendario, se anota.
- **B2c.** **Detrás de la rejilla, la página del mes** de *Las muy ricas horas*, desvaída: a lo
  ancho, pegada arriba, con el **tímpano** (el semicírculo azul) arriba y el principio de la escena
  debajo, que se **apaga** hacia abajo sin raya cortada. Deslizando por los **doce meses**, cada uno
  lleva la suya (de diciembre a enero también). Los días se **leen** y se **tocan** igual que antes
  (en enero, los del 18 al 31 cuestan algo más: aceptado). En **Rutinas con la gráfica** encima, la
  imagen **no asoma**. A **375 px** igual. Y tras `npm run build:pages`, servida desde `dist/pages/`
  en una subcarpeta, también se ve, **sin 404** en la consola.
- **B2d.** **El mes en carrusel.** Mientras se arrastra de lado, la rejilla **va con el dedo** y
  asoma, por el lado del que viene, el **mes vecino** con sus días, sus marcas y su página del libro;
  el **título** y las iniciales **no se mueven**. Al soltar pasada **la cuarta parte** del ancho,
  **termina de pasar** sola, en un instante, frenando al final, y el título cambia al llegar; antes de
  la cuarta parte y despacio, **vuelve a su sitio**. Un **golpe rápido** y corto también pasa. Un
  arrastre **encima de otro** que aún pasa lo acaba de golpe y sigue. Arrastrar y, sin soltar, volver
  al punto de partida: vuelve, no cambia. Con **reducir movimiento** emulado, al soltar cambia **de
  golpe**. **hoy** sigue cambiando de golpe, también pulsado mientras el mes aún pasa: acaba en el mes
  de hoy, no en su vecino. Un **toque con el dedo en un día** mientras el mes vuelve a su sitio abre
  ese día (con el ratón, en esos 220 ms, puede no abrirlo: aceptado). A **375 px**, igual.
  *(El borde del rango, del año 1 al 9999, lo cubre su prueba.)*
- **B2e.** **El sol y la luna junto al mes.** En la barra, el nombre del mes entre un **sol** a la
  izquierda y una **luna** creciente a la derecha, **más pequeña**, pegados a él: el sol de **oro** y
  la luna de **plata** azulada, con el trazo del grabado en la tinta de la app y sin fondo blanco. La
  **inicial carmín** sigue en la primera letra del nombre. Al **deslizar** el mes no se mueven; al
  llegar, sólo cambia el nombre. A **375 px**, con **Septiembre de 2026** en español y **September
  2026** en inglés, la barra no rebosa, **Hoy** se ve entero y el nombre va **en una línea**: la
  barra mide lo mismo con **Mayo** que con **Septiembre**, y la rejilla no salta al pasar de uno a otro. Tras `npm run build:pages`, servida
  desde `dist/pages/` en una subcarpeta, se ven igual, **sin 404** de `assets/astros` en la consola.
- **B3.** En la pestaña **Eventos**, pulsar un día abre una **hoja** con el día como título («2 de julio de 2026»). Sin eventos
  dice «Sin eventos este día.» y ofrece **+ Evento**.
- **B4.** **+ Evento** abre el formulario con **Día** (el pulsado), **Hora** (vacía), **Motivo**
  y **Guardar**, y encima **Volver al día** con una manícula que señala a la izquierda, que vuelve a
  la lista del día sin guardar. Guardar con el motivo vacío crea un evento «Evento».
- **B5.** Tras guardar, la hoja vuelve a la lista del día con el evento; en la rejilla el día lleva una
  **crucecita carmín** arriba a la derecha del número.
- **B6.** Un evento **con hora** sale como «18:00 Cena»; los de **todo el día** primero y luego por
  hora.
- **B7.** Un **día** o una **hora** mal escritos no guardan: sale en rojo «Pon un día válido.» o «Pon
  una hora válida, como 18:00.» y la hoja sigue abierta.
- **B8.** Un evento no se marca como hecho: la fila no lleva casilla y la crucecita de la rejilla no
  cambia nunca de aspecto.
- **B9.** Pulsar el texto de un evento lo abre para **editar**; cambiar el **Día** lo mueve (la
  hoja pasa a ese día y la crucecita cambia de casilla).
- **B10.** **Borrar** pide confirmar («¿Borrar este evento? No se puede deshacer.»); **Cancelar** lo
  deja; **Borrar** lo quita y la crucecita de la rejilla desaparece.
- **B11.** El **atrás del navegador** cierra la hoja (y el formulario con ella).
- **B12.** Con eventos creados, **recargar**: siguen ahí y marcados.
- **B13.** A **375 px** y en escritorio, la rejilla cabe entera, sin barra horizontal, y la hoja se
  puede usar con el teclado en pantalla sin tapar **Guardar**.
- **B14.** Un evento con un **motivo muy largo** (varias palabras, y una sin espacios): en la hoja
  del día, en la del evento (el **Motivo** es un área de texto) y en la lista de la pestaña
  **Eventos**, el texto **salta de línea** y nada se sale por la derecha, a 375 px y en escritorio.

## C. La lista de eventos

Bajo el mes, en la pestaña **Eventos**. Hacen falta eventos pasados (antes de hoy) y otros no.

- **C1.** Bajo la rejilla hay una lista con **todos** los eventos de hoy en adelante, «día hora
  motivo», **por día y hora**, y debajo **+ Evento**. Sin eventos dice «Sin eventos.»
- **C2.** Los **pasados** quedan plegados en «Pasados (n)», con un **pergamino enrollado** delante,
  que los abre y los cierra; abiertos, el pergamino está **desplegado**. Cambia de dibujo, sin
  moverse.
- **C3.** Pulsar un evento lo abre en la hoja para **editarlo**; al guardar o borrar, la lista se
  repinta.
- **C4.** **+ Evento** abre la hoja con el formulario de un evento nuevo, con el día de hoy.
- **C5.** No hay grupos en ninguna parte: ni en el formulario, ni en la lista, ni redondas ni ⋮.

## D. La copia de seguridad lleva el calendario

Con eventos y rutinas, y el orden de las rutinas cambiado. Los pasos de la
exportación y la importación en sí son los de `VERIFICACION-MANUAL-COPIA.md`; aquí, que el
calendario entra y sale.

- **D1.** ⚙ → **Exportar copia**: el fichero lleva sus `events/…` en `files`, y en `uiState` el
  `calendarOrder` con la lista de rutinas y la `calendarTab`.
- **D2.** Cambiar cosas (un evento nuevo, otro orden) e **Importar copia → Sustituir todo**: tras
  recargar, el calendario es el de la copia: los eventos de entonces y los días marcados. Lo
  creado después ya no está.
- **D3.** Una copia hecha **antes del calendario** se importa sin quejarse: el calendario queda
  vacío.
- **D3b.** Una copia **antigua con `event-groups/…`** (de antes de quitar los grupos) también se
  importa sin quejarse: los eventos entran y lo de los grupos se ignora.
- **D4.** Con una rutina con días marcados, otra archivada y el orden de las rutinas cambiado:
  la copia lleva sus `routines/…` en `files` y `routines` en `uiState.calendarOrder`; al **Sustituir todo**
  y recargar, las rutinas vuelven con sus días, su meta, el archivado y el orden de entonces.

## E. Las rutinas

Bajo la rejilla, la pestaña **Rutinas** (la otra es **Eventos**). Hace falta alguna rutina con meta
y otra sin ella; hoy es miércoles 28 de octubre de 2026.

- **E1.** Bajo el mes hay dos pestañas, **Eventos** y **Rutinas**, sin caja: la elegida, en tinta y
  subrayada en carmín; la otra, en tinta suave. Sólo se ve la lista de la elegida. La de rutinas lleva **+ Rutina** y, con rutinas, una **tabla**: una cabecera con L M X J V
  S D y el número de cada día (hoy resaltado) y una fila por rutina con su nombre, siete casillas y
  «n/meta» (o «n» sin meta). Sin redondas, sin ⋮ y sin desplegables.
- **E1b.** **La columna de hoy se ve de arriba abajo:** su cabecera y su casilla en **cada fila**
  llevan un fondo más claro que las demás. En la **fila tocada**, que ya lleva ese fondo, la casilla
  de hoy sigue distinguiéndose (un tono más) y su **«·» sin marcar se lee**; lo mismo en una fila
  **levantada** para reordenar. La columna cae **justo debajo** de su cabecera (misma x y mismo
  ancho). En los **tres fósforos**.
- **E2.** **+ Rutina** pide un nombre y una meta (**Sin meta** o de 1 a 7 días a la semana); con el
  nombre vacío no hace nada, y **Crear** la añade con la meta elegida.
- **E3.** Al abrir, la fila enseña la **semana de hoy**, de lunes a domingo; no hay «Ver más».
- **E3b.** **Deslizar los días hacia atrás.** Arrastrar **a la derecha** sobre las casillas de los
  días (o sobre su cabecera), con el dedo o con el ratón: la tabla corre **día a día** hacia el
  pasado, **todas las filas y la cabecera a la vez**, una columna por cada ancho de columna
  arrastrado, **de golpe** y sin inercia. La cabecera dice la **inicial y el número del día que se
  ve**. Arrastrar **a la izquierda** vuelve hacia hoy y **se para en la semana de hoy**: no enseña
  días futuros más allá de ella.
- **E3c.** Corrida, entre el **domingo** de una semana y el **lunes** de la siguiente hay una
  **raya** vertical, en la cabecera y en cada fila; en la semana de hoy sin correr, ninguna. La
  **columna de hoy** (E1b) se mueve con su día y desaparece cuando hoy deja de verse.
- **E3d.** Corrida, pulsar un día **pasado** lo marca o lo desmarca, y el **mes** lo enseña con el
  borde si esa rutina es la tocada. La **cuenta** («n/meta») es **siempre la de la semana de hoy**:
  marcar un día de otra semana no la cambia; uno de la de hoy, sí.
- **E3e.** **Soltar tras deslizar no marca nada** ni toca o suelta la fila. Un toque sin arrastrar
  sigue marcando. Mover el dedo **de arriba abajo** sobre los días no desliza, y **mantener
  pulsada** la fila por el nombre la sigue moviendo (F). Salir del calendario y volver, pasar a
  **Eventos** y volver a **Rutinas**, o cambiar de **ventana** y volver (también **deprisa**): la
  tabla sale otra vez en la **semana de hoy**. Marcar un día, o un cambio en otra rutina, **no** la
  devuelven. Tras deslizar con el dedo, la siguiente pulsación con el **teclado**
  (Espacio en una casilla) marca: no se pierde.
- **E4.** Pulsar un día de esa semana lo **marca** (un **aspa** dibujada) o lo **desmarca** (·); los días que aún no
  han llegado salen apagados y **no se pueden marcar**. Al llegar a la meta la cuenta lleva **✓**.
- **E5.** **Tocar** una fila (en cualquier parte: su **nombre**, su cuenta, el hueco entre ellos, o marcando un día) la resalta:
  en la pestaña **Rutinas** el mes enseña con el **borde de tinta** los días marcados **sólo de la rutina
  tocada**; tocar otra cambia el mes; tocar la tocada, fuera de las casillas, la suelta. Al empezar
  no hay ninguna tocada y ningún día con borde. En la pestaña **Eventos** el mes pinta sólo los
  eventos, con la crucecita arriba a la derecha del número, y ningún borde de tinta.
- **E6.** Un **doble clic** en **cualquier parte de la fila** (el nombre, la cuenta o el hueco)
  abre una hoja con **Renombrar**, **Cambiar meta**, **Archivar** y **Borrar**, y la rutina queda
  **tocada** al cerrarla (esté como estuviera antes). En las **casillas de los días** el doble clic
  sólo marca y desmarca, sin hoja. Un solo clic no abre nada. Con el teclado, **Intro** sobre el nombre abre la hoja. Cambiar la
  meta **recalcula** las semanas pasadas.
- **E6b.** En la pestaña **Rutinas**, pulsar un día del **mes** no hace nada: ni hoja ni «+ Evento»,
  y el puntero no es de mano. Deslizar el mes, **hoy** y volver a **Eventos** siguen funcionando, y en Eventos
  pulsar un día vuelve a abrir su hoja.
- **E6c.** Con una rutina tocada que tenga cumplido un día de **otro mes** que se ve en la rejilla
  (la primera o la última fila): ese día lleva el **borde de tinta**, pero su número sigue
  **apagado**, como los otros días de fuera, y **sin resplandor**, nítido.
- **E7.** **Borrar** pide confirmar y dice cuántos días se pierden y que se puede **archivar**
  («¿Borrar la rutina «X»? Se pierden sus n días marcados…»); al aceptar, desaparece.
- **E8.** **Archivar** la quita de la tabla y del mes y aparece **«Archivadas (n)»**, con el pergamino
  enrollado delante (desplegado al abrirla) y sólo el
  nombre; un clic no hace nada y el **doble clic** en la fila ofrece **Renombrar**, **Cambiar meta**, **Desarchivar** y **Borrar**.
  Desarchivar la devuelve.
- **E9.** **Mantener pulsada** una fila la levanta y se arrastra; al soltar queda en su sitio y **no**
  abre la hoja. Tras **recargar** conserva el orden; la rutina tocada, no.
- **E10.** A **375 px** y a escritorio no hay barra horizontal y los siete días de la semana caben; el mes no pasa de la mitad de la pantalla.

## G. La gráfica de una rutina

En la pestaña **Rutinas**, con alguna rutina con meta y días cumplidos en varias semanas.

- **G1.** En la cabecera de la tabla, tras L M X J V S D y encima de la columna «n/meta», hay un
  **%**. Pulsarlo cambia el mes (con su barra y su cabecera) por la gráfica, y el botón pasa a
  **▦**; pulsar **▦** devuelve el mes. Sin rutinas no hay botón y se ve el mes.
- **G2.** En la gráfica y sin ninguna rutina tocada, se lee **«Elige una rutina»**. Al tocar una,
  la gráfica es la suya; tocar otra la cambia.
- **G3.** Un punto por semana, de lunes a domingo, desde la primera con algún día cumplido hasta
  la **pasada**; las vacías, a 0. **La de hoy no sale**: marcar un día de esta semana no mueve la
  gráfica, y una rutina con días sólo de esta semana enseña un punto, la pasada, a 0. A la izquierda
  0, 7 y la meta; la meta, una **línea discontinua**, y los puntos que la alcanzan, rellenos. Abajo,
  el lunes de algunas semanas («d/m»), el de la pasada siempre.
- **G4.** La **rueda** sobre la gráfica acerca o aleja **sólo a lo ancho**, sin mover la semana bajo
  el puntero y sin desplazar la página; no se acerca a menos de unas 4 semanas ni se aleja más
  allá de toda la historia. **Arrastrar** con el ratón va a semanas anteriores o vuelve, sin pasar
  de la semana pasada ni de la primera.
- **G5.** Tras **recargar**, la pestaña Rutinas sigue en la gráfica y, al tocar la rutina, enseña el
  tramo que se dejó; otra rutina tiene el suyo.
- **G6.** Pasar a **Eventos** enseña siempre el **mes**; volver a **Rutinas** deja el modo en que
  estaba (gráfica o mes).
- **G7.** A **375 px** la gráfica cabe sin barra horizontal y mide lo que medía el mes.
- **G8.** **Eventos | Rutinas no se mueve:** ni al cambiar del mes a la gráfica, ni al pasar de un
  mes de seis semanas a uno de cinco (noviembre y diciembre de 2026). El mes de cinco deja vacía la
  sexta fila.

## M. Sólo en el móvil

Los pasa el usuario, en la PWA instalada o en el navegador del móvil.

- **M1.** **Mantener pulsada** una fila de la lista de rutinas la levanta y se arrastra con el dedo;
  al soltar queda donde cae y no abre la hoja. Con el dedo parado, la página **no** se desliza.
- **M2.** Los campos **Día** y **Hora** del formulario abren los selectores nativos del móvil; lo
  elegido aparece en el campo y se guarda.
- **M3.** Con el **teclado en pantalla** abierto en «Motivo», **Guardar** se sigue
  alcanzando (la hoja se desplaza) y no queda tapado.
- **M4.** La rejilla del mes cabe en la pantalla, sin barra horizontal, en vertical y en horizontal.
- **M5.** **▦** abre el calendario; el atrás del móvil cierra primero la hoja y luego el calendario.
- **M6.** **Mantener pulsada** una fila de la lista de rutinas la levanta con el dedo, y los siete días
  de una semana se marcan con el dedo sin pulsar el vecino.
- **M7.** Un **doble toque** en la fila de una rutina (fuera de los días) abre su hoja y la deja tocada; un toque
  la toca o la suelta, y la página **no** se amplía con el doble toque.
- **M8.** En la **gráfica** de una rutina, **pellizcar** con dos dedos la acerca o la aleja sólo a lo
  ancho, y arrastrar con uno va a otras semanas; la página **no** se amplía ni se desliza.

---

## Pasadas

```
Fecha:        2026-11-03
Quién:        el usuario, en su móvil, con la app publicada
Commit:       5ea9dbd

M1–M8  ✅
375 px ✅ — el asterisco, los bordes brillantes y las filas negras

Notas: el usuario las dio por buenas todas juntas («todo rula»), sin detalle paso a paso.
```

```
Fecha:        2026-11-03
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       c8b416c más el sitio fijo del mes, sin comitear
Origen:       localhost:8001

G8  ✅ — la parte de arriba de Eventos | Rutinas, a 473 px en noviembre (6 filas) y diciembre
    (5) en Eventos, en Rutinas con el mes y con la gráfica; la gráfica mide 401 px, lo mismo que el mes
G7  ✅ — a 592 px (el ancho del panel) sin barra horizontal

Notas: los cambios de mes y de modo, con clics por JavaScript; las alturas, del DOM.
```

```
Fecha:        2026-11-03
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       cf6c003 más el doble clic en toda la fila, sin comitear
Origen:       localhost:8001

E5  ✅ — un clic en el hueco entre el nombre y los días suelta la tocada, sin abrir nada
E6  ✅ — doble clic con el ratón en la cuenta «0/3» y en el hueco: la hoja con Renombrar, Cambiar
    meta, Archivar y Borrar, y «Correr» tocada. Un doble clic en una casilla de día no abre hoja

Notas: el usuario usaba el panel a la vez; dos doble clics que no abrieron nada llevaban clics
suyos en medio (visto con un registro de los eventos), y sin ellos abrieron la hoja las dos veces.
```

```
Fecha:        2026-11-03
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       0144da5 más los cambios de la tarea 11, sin comitear
Origen:       localhost:8001

G1  ✅ — «%» encima de «3/3 ✓»; pulsarlo oculta barra, cabecera y rejilla y pasa a «▦» («Ver el
    mes»); «▦» devuelve el mes. Al borrar las rutinas, sin botón y con el mes
G2  ✅ — «Elige una rutina» sin tocada; tocar «Correr» enseña la suya y «Leer», la de ella
G3  ✅ — «Correr» (meta 3, 20 semanas): 0, 3 y 7 a la izquierda, la meta discontinua, los puntos
    que llegan a 3 rellenos; «Leer» (sin meta): 3 semanas, de 19/10 a 2/11, sin línea de meta
G4  ✅ — la rueda acerca hasta 4 semanas y no más, y aleja hasta las 20; la página no se desplaza
    (scrollY 0); arrastrar a la derecha con el ratón lleva a 31/8–12/10, y se guarda al soltar
G5  ✅ — tras recargar, la gráfica sigue y «Correr» vuelve con las 20 semanas que se dejaron
G6  ✅ — en Eventos, el mes (con `view: "chart"` guardado); al volver a Rutinas, la gráfica
G7  ✅ — a 334 px (el ancho del panel) sin barra horizontal; la gráfica, a la altura del mes
M8  ⏭ no se puede aquí — el pellizco con dos dedos; lo pasa el usuario en el móvil

Notas: la rueda y el arrastre, con el ratón del panel. En la primera pasada salieron dos fallos, ya
arreglados: el `overflow: visible` alcanzaba al lienzo de dentro y no recortaba (un punto pisaba el
«3» de la meta), y el rótulo de hoy se cortaba por la derecha.
```

```
Fecha:        2026-11-03
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       a14862a más los cambios de la tarea 10, sin comitear
Origen:       localhost:8001

B3  ✅ — en Eventos, pulsar el 5 abre «5 de noviembre de 2026»; cursor de mano
E5  ✅ — un clic con el ratón en el nombre de «Prueba10» la toca, sin abrir nada
E6  ✅ — doble clic con el ratón en el nombre: la hoja con Renombrar, Cambiar meta, Archivar y
    Borrar, y la rutina sigue tocada; Intro con el foco en el nombre también la abre
E6b ✅ — en Rutinas, pulsar un día no abre hoja y los 42 días llevan cursor normal; ‹ lleva a
    octubre y «hoy» vuelve; en Eventos ningún día queda quieto
E6c ✅ — con el 28 de octubre y el 2 de noviembre cumplidos: el 28 lleva el borde, color apagado
    (el de los días de fuera) y `text-shadow: none`; el 2, el brillo de siempre
E8  ✅ — archivada: un clic en el nombre no abre nada ni pinta el mes; el doble clic abre su hoja
    con Desarchivar
E9  🔁 simulado — pulsación larga en el nombre (700 ms), mover y soltar con eventos de puntero
    escritos a mano: la fila cambia de sitio, no se abre la hoja y la tocada no cambia
M7  ⏭ no se puede aquí — el doble toque con el dedo; lo pasa el usuario en el móvil

Notas: el clic y el doble clic, con el ratón del panel, no por JavaScript.
```

```
Fecha:        2026-11-03
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       e80cbe5, árbol limpio
Origen:       localhost:8001

A10 ✅ — Rutinas en la vista de ▦ deja `calendarTab: "routines"` en `elnotas:ui`; al recargar, las
    dos pestañas (vista y ventana) siguen en Rutinas
D1  🔁 simulado — el «Guardar como», dentro de la página: la copia lleva `uiState.calendarTab`
    "routines". Sin rutinas ni eventos: no se miraron `events/…` ni `calendarOrder.routines`
D2  🔁 simulado — el selector de ficheros: con la pestaña cambiada a Eventos, «Sustituir todo»
    deja `calendarTab` "routines", el de la copia

Notas: sólo los pasos que tocó la tarea 9 (el estado de la UI en un objeto). D4, con rutinas y su
orden dentro de `uiState`, lo cubren las pruebas de Node de la importación; no se repitió aquí.
```

```
Fecha:        2026-10-29
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       76513b1, árbol limpio
Origen:       localhost:8001

E1  ✅ — cabecera «L 26 M 27 X 28 J 29 V 30 S 31 D 1» con hoy resaltado; filas con nombre, siete
    casillas y «n/meta»; sin redondas, ⋮ ni desplegables
E3  ✅ — sólo la semana de hoy
E4  ✅ — marcar y desmarcar el jueves (1/3 y 0/3); V S D deshabilitados; «3/1 ✓» al pasar la meta
E5  ✅ — al empezar ninguna tocada ni ✗; tocar la cuenta de «Correr 5k» la resalta y el mes pinta
    sus ✗ (+2); tocarla otra vez la suelta; marcar un día de «Correr» la toca y suma su ✗; pestaña
    Eventos: 10 🔔 (las dos copias del calendario del DOM) y ninguna ✗
E6  ✅ — pulsar el nombre abre la hoja con Renombrar, Cambiar meta, Archivar y Borrar; Borrar pide
    confirmar (se cerró sin aceptar)
E9  🔁 simulado — la pulsación larga y el arrastre, con eventos de puntero escritos a mano (700 ms
    quieto, mover, soltar): «Leer» baja sobre «Correr 5k» y no abre la hoja
E10 ✅ — a 375 px y a escritorio, sin barra horizontal (scrollWidth 375 y 798)
E2, E7, E8, M1, M6  ⏭ — sin cambios en el código que tocan salvo el nombre; M1 y M6 los pasa el
    usuario en el móvil

Notas: tras un `navigate` el panel sirvió el JS antiguo (caché de módulos); se resolvió con
  `fetch(url, {cache: "reload"})` de cada módulo y recargar.
```

```
Fecha:        2026-10-29
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       e3429ff más los cambios de la 7m, sin comitear
Origen:       localhost:8001

C1  ✅ — la lista trae «2026-10-29 Hoy», «2026-10-31 18:00 Cena», «▸ Pasados (3)» y «+ Evento»
C2  ✅ — «▸ Pasados» pasa a «▾» y enseña los tres por día; otra pulsación los pliega
C3  ✅ — pulsar un evento abre «Editar evento» con Día, Hora y Motivo
C4  ✅ — «+ Evento» abre «Evento nuevo» con el día de hoy
C5  ✅ — sin grupos en el formulario ni en la lista
D3b 🔁 simulado — con una copia a la que se añadió `event-groups/salud.json`, el ensayo de la
    importación la acepta sin ilegibles (prueba de Node en `rehearseImport`); y un `groups` en
    `calendarOrder` se descarta al importar (prueba en `importStorage`)
E3  ✅ — «Esta semana» L M X J V S D; los días que no han llegado, apagados; sin semanas anteriores
E4  ✅ — marcar y desmarcar un día de esta semana; V S D no se pueden marcar
E5  ✅ — pestaña Rutinas: sin elegir, ninguna ✗; con la redonda de «Leer», ✗ en el 28; pestaña
    Eventos: 🔔 en los cinco días con eventos y ninguna ✗
E10 ✅ — a 375 px no hay barra horizontal (scrollWidth 375); el mes acaba en 395 px de 812 (menos de la mitad)
B4  ✅ — el formulario trae Día, Hora y Motivo, sin «Grupo nuevo»
M1  ⏭ no se puede aquí — el dedo; lo pasa el usuario en el móvil
M6  ⏭ no se puede aquí — el dedo; lo pasa el usuario en el móvil

Notas: el panel quedó a 375 px de ancho también en «escritorio» (el ancho del panel); el mes a media
pantalla se comprobó a 812 px de alto. En el panel hay dos paneles de calendario (la ventana y la
vista encima): las consultas se hicieron sobre el último.
```

```
Fecha:        2026-10-28
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       a1cb0a8 (sólo difiere en la lista, que ganó D4)
Origen:       localhost:8001

D4  🔁 simulado — el «Guardar como» y el selector de ficheros, dentro de la página. Con «Leer»
    (meta 1, hoy marcado), «Correr 5k» (meta 2), «Vieja» archivada y el orden Leer, Correr, Vieja:
    la copia lleva 3 `routines/…` y `routines` en `calendarOrder`. Con «Sobra» creada después,
    «Sustituir todo» y recargar: «Sobra» ya no está y vuelven Leer · 1/1 ✓ con el miércoles
    marcado, Correr 5k · 3/2 ✓ y «Vieja» en Archivadas, en ese orden
E1 a E10 ✅ — pasados en 6074009 (más abajo); en esta pasada se repitieron E2 (nombre vacío), E3
    («Ver más») y E7 (aceptar el borrado), que antes sólo estaban a medias

Notas: la pregunta de la importación sigue diciendo «8 notas, 2 diagramas y 2 contextos», sin
nombrar rutinas ni eventos (la duda de TAREAS.md → Sin decidir).
```

```
Fecha:        2026-10-28
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       6074009, árbol limpio
Origen:       localhost:8001

E1  ✅ — pestañas Eventos y Rutinas; la de rutinas con «○ Correr · 0/3 ⋮» y «+ Rutina»
E2  ✅ — con el nombre vacío la hoja sigue abierta y no crea nada; «Correr» con meta 3 y «Leer» sin meta
E3  ✅ — «Esta semana» y las anteriores por su lunes (19/10, 12/10, 5/10); «Ver más» pasa de 4 a 8
E4  ✅ — L M X marcados y J a D apagados, sin poder marcarse; «3/3 ✓»; una semana pasada se marca y se desmarca
E5  ✅ — sin elegir, ninguna barra; con la redonda, barra llena en los 5 días marcados (19, 21, 26, 27, 28)
E6  ✅ — Renombrar, Cambiar meta, Archivar, Borrar; con meta 2 la semana pasada pasa de 2/3 a 2/2 ✓
E7  ✅ — «¿Borrar la rutina «Correr 5k»? Se pierden sus 5 días marcados y no se puede deshacer. Para
    apartarla sin perderlos, archívala.»; cancelar no borra y aceptar sí
E8  ✅ — «▸ Archivadas (1)», sin redonda, ⋮ con Renombrar, Cambiar meta, Desarchivar y Borrar;
    archivada no pinta el mes; desarchivar la devuelve
E9  🔁 simulado — la pulsación larga y el arrastre, con eventos de puntero escritos a mano (650 ms
    quieto, mover, soltar): «Leer» sube sobre «Correr» y no se despliega; `routines` guardado en
    `elnotas:calendario-orden`; tras recargar conserva el orden y lo elegido y lo desplegado, no
E10 ✅ — a 375 px y a escritorio, sin barra horizontal (scrollWidth 375) y los siete días caben
M6  ⏭ no se puede aquí — el dedo; lo pasa el usuario en el móvil

Notas: tras un `navigate` el panel enseñó la página sin `calendario.css` (la caché); con recargar
se arregla. Las capturas se dieron a 375 px y a escritorio.
```

```
Fecha:        2026-10-28
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       6e9fa8e, árbol limpio
Origen:       localhost:8001

D1  🔁 simulado — el «Guardar como», por uno que guarda en memoria: 5 `events/…`, 2 `event-groups/…`
    y `calendarOrder` con `["c2ca…", "@sin-grupo"]`; «Copia guardada.»
D2  🔁 simulado (el selector de ficheros) — con «Sobra» creado y el orden cambiado, «Sustituir
    todo»: tras recargar, vuelven Trabajo, Sin grupo y Ocio con sus eventos, los cinco días
    marcados y el orden exportado; «Sobra» ya no está
D3  🔁 simulado (el selector) — una copia sin `calendarOrder` ni eventos entra sin queja: sólo
    «Sin grupo · 0», ningún día marcado y `elnotas:calendario-orden` sin escribir
M1  ⏭ no se puede aquí — el dedo; lo pasa el usuario en el móvil
M2  ⏭ no se puede aquí — los selectores nativos; lo pasa el usuario
M3  ⏭ no se puede aquí — el teclado en pantalla; lo pasa el usuario
M4  ⏭ no se puede aquí — vertical y horizontal en el móvil; lo pasa el usuario
M5  ⏭ no se puede aquí — el atrás del móvil; lo pasa el usuario

Notas: en D2 la pregunta decía «La copia trae 8 notas, 2 diagramas y 2 contextos»: no nombra los
eventos (duda en TAREAS.md → Sin decidir). Los pasos de la exportación y la importación en sí, en
`VERIFICACION-MANUAL-COPIA.md`.
```

```
Fecha:        2026-10-28
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       47a96ee, árbol limpio
Origen:       localhost:8001

C1  ✅ — «Sin grupo · n» sin ⋮, los grupos con ● y ⋮, y «+ Grupo» debajo
C2  ✅ — con el nombre vacío la hoja sigue abierta y no crea nada; «Ocio» entra en la lista
C3  ✅ — con la redonda apagada desaparecen sus puntos; un evento en Trabajo y Ocio marca el día
    con cualquiera de los dos encendido
C4  ✅ — despliega por día y hora; «▸ Pasados (2)» los abre y los cierra
C5  ✅ — pulsar un evento de la lista abre «Editar evento» con su motivo
C6  ✅ — ⋮: Renombrar, Archivar, Borrar; archivado, sale de la lista y de las marcas del mes
C7  ✅ — «▸ Archivados (1)»: sin redonda, ⋮ con Renombrar, Desarchivar, Borrar; desarchivar lo devuelve
C8  ✅ — «¿Borrar el grupo «Hogar»? Sus eventos no se borran.»; «Sin grupo» pasa de 2 a 3
C9  🔁 simulado — la pulsación larga y el arrastre, con eventos de puntero escritos a mano (500 ms
    quieto, mover, soltar); «Trabajo» sube sobre «Sin grupo» y no se despliega. El dedo, lo pasa
    el usuario (7g)
C10 ✅ — tras recargar, el orden se conserva (`elnotas:calendario-orden`) y todo vuelve encendido
    y plegado

Notas: C4 a C9 se pasaron sobre el mismo código antes de comitear; C2, C3 y C10 se repitieron sobre
`47a96ee`. 375 px y 1024 px sin barra horizontal; captura de la lista a 375 px.
```

```
Fecha:        2026-10-28
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       f0061ae, árbol limpio
Origen:       localhost:8001

B1  ✅ — a 375 px: «octubre de 2026», L M X J V S D, hoy en vídeo inverso, 8 días vecinos apagados
B2  ✅ — › y ‹ (también a enero de 2027); «hoy» vuelve y queda apagado en el mes de hoy
B3  ✅ — hoja «5 de octubre de 2026», «Sin eventos este día.» y «+ Evento»
B4  ✅ — Día 2026-10-05, Hora vacía; guardar sin motivo crea «Evento»
B5  ✅ — vuelve a la lista y el día lleva punto
B6  ✅ — «Evento», «09:30 Dentista», «18:00 Cena», en ese orden
B7  🔁 simulado — «Pon un día válido.» y «Pon una hora válida, como 18:00.»; la hora inválida se
    escribió convirtiendo el campo en texto, porque un campo de hora no admite «25:99»
B8  ✅ — ☑ tachado; con todo hecho el punto queda vacío y vuelve a lleno al desmarcar uno
B9  ✅ — Dentista al día 7: la hoja pasa a «7 de octubre» y el punto cambia de casilla (la primera
    pasada vio el título viejo; arreglado en `f0061ae` y repetido)
B10 ✅ — la confirmación sale; Cancelar lo deja; Borrar lo quita y el punto desaparece
B11 ✅ — «Grupo nuevo: Trabajo» lo crea y marca; al quitar la marca y guardar, sale sin marcar
B12 ✅ — el atrás del navegador cierra la hoja
B13 ✅ — tras recargar siguen los eventos y los días marcados
B14 ✅ — 375 px y 1024 px, sin barra horizontal (scrollWidth = ancho); Guardar visible con la hoja
    del formulario. El teclado en pantalla del móvil lo pasa el usuario (7g)

Notas: los clics se hicieron por JavaScript; hay capturas a 375 px de la rejilla y de la hoja del día
(el panel las entrega con un paso de retraso).
```

```
Fecha:        2026-10-28
Navegador:    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Claude/3.1623.0 Chrome/152.0.7977.167 Safari/537.36
Quién:        Claude, en el panel
Commit:       9210b40, árbol limpio
Origen:       localhost:8001

A1  ✅
A2  ✅ — ✕ y el atrás del navegador (history.back) cierran el calendario
A3  ✅ — tras recargar, «General»; `elnotas:capas` queda en `[]`
A4  ✅ — «Calendario» sale detrás de «General» en el selector de ⚙
A5  ✅ — el «+» de la última ventana no lo ofrece; elegirlo otra vez en ⚙ deja una sola ficha
A6  ✅ — cabecera de las ventanas sin ✕; pulsar el título no abre el editor
A7  ✅ — tras recargar en la ventana del calendario, sigue en ella
A8  ✅ — ▦ abre el calendario encima y ✕ vuelve a la ventana
A9  ✅ — sin la ficha, `elnotas:windows` no lleva «calendar» y ▦ sigue abriéndolo

Notas: los clics se hicieron por JavaScript y el estado se leyó del DOM y de `localStorage`; hay
capturas del A1 y del A6 (el panel las entrega con un paso de retraso). Falta pasarla a 375 px y
en el móvil cuando haya contenido (7g).
```

```
Fecha:        2026-11-15
Navegador:    el navegador del panel (Linux), Chrome 156
Quién:        el verificador, en el panel, en dos vueltas con el revisor; la medida final, Claude
Commit:       56116ca, con el cambio sin comitear
Origen:       localhost:8001/?depurar, en inglés, con tres rutinas creadas desde la consola

E1b ✅ — cabecera y casilla de hoy de cada fila con el fondo suave (verde rgb(11,58,24), ámbar
    rgb(58,40,5), magenta rgb(69,0,77)); en la fila tocada, un tono más (rgb(21,92,40),
    rgb(90,66,16), rgb(102,0,90)), con el «·» sin marcar en el color apagado claro y la X en el de
    acento. La fila levantada, igual, medida añadiendo la clase a mano. Las siete columnas, en la
    misma x y con el mismo ancho que su cabecera, a 1024 px y a 375 px; la cabecera, del mismo
    alto que antes (32,09 px)

Notas: la primera vuelta dio ❌ en la alineación (a la cabecera le faltaba el borde lateral de las
filas: hasta 0,9 px de desfase) y la segunda, 2 px de más de alto; arreglados. Hoy es domingo: las
casillas futuras apagadas no se pudieron mirar. Sin pasar en el móvil.
```

```
Fecha:        2026-11-15
Navegador:    el navegador del panel (Linux), Chrome 156, a 1024 px y a 375 px
Quién:        el verificador, en el panel, en tres vueltas con el revisor
Commit:       4c1cea6, con el cambio sin comitear
Origen:       localhost:8001/?depurar, en inglés, con tres rutinas (Leer 4, Correr sin meta, Agua 7)

E1b ✅ — la columna de hoy, en los tres fósforos, como en la pasada anterior
E3  ✅ — al abrir, M9..S15, sin raya y con la columna de hoy
E3b ✅ — con el ratón real y con toques lanzados a mano: 3,2 columnas a la derecha, 3 días atrás
    (F6..T12), las tres filas y la cabecera a la vez; también arrastrando sobre la cabecera; de
    golpe; a la izquierda se para en M9..S15. Tres semanas atrás, cruzando a octubre, las
    iniciales siguen siendo las de cada fecha
E3c ✅ — la raya, entre domingo y lunes, en la misma x en la cabecera y en las filas; con el lunes
    en la primera columna, ninguna; con raya, las columnas no cambian de ancho ni de sitio. La
    columna de hoy sólo sale sin correr (hoy es domingo: corrida un día, el 15 ya no se ve)
E3d ✅ — corrida, marcar un día de otra semana lo guarda con su fecha y no cambia la cuenta; uno
    de la semana de hoy, sí; la tabla sigue corrida, y el mes lo enseña con el borde
E3e ✅ — soltar tras deslizar no marca ni toca la fila (ratón, y toque con su `click`); sin
    `click` detrás, la siguiente pulsación (Espacio en una casilla) marca; de arriba abajo no
    desliza; mantener pulsado el nombre levanta la fila (simulado); un segundo dedo no corta al
    primero. Vuelve a la semana de hoy con ✕ y ▦, con Eventos → Rutinas y con General →
    Calendario, también en la misma llamada; marcar un día o crear y borrar otra rutina no la
    devuelven. A 375 px, igual y sin barra horizontal
E4  ⏭ — hoy es domingo y no hay días por llegar. Con `aria-disabled="true"` puesto a mano en una
    casilla: apagada (opacidad 0,4), un clic no la marca, y desde ella se puede deslizar

Notas: en la segunda vuelta, cambiar de ventana y volver en menos de ~0,6 s dejaba la tabla corrida
(dependía de un `ResizeObserver`); ahora quien esconde el panel se lo dice. Con una capa encima de
la ventana del calendario (⚙) también vuelve a hoy. El dedo de verdad: E3b y E3e ✅ en el móvil,
el usuario, el 2026-11-26, con `4af0b04` publicado.
```

```
Fecha:        2026-11-30
Quién:        el verificador, en el panel (Chrome 156), escritorio y 375 px
Commit:       a320d6f, con el almanaque del grimorio sin comitear
Pasos:        sólo los de aspecto de la Fase 13

B1   ✅ — «noviembre de 2026» en gótica con la «n» bermellón, entre manículas; iniciales en
     bermellón; sin cajas, filete arriba; el 30, con su círculo bermellón; los de fuera, apagados
B2   ✅ — las manículas cambian de mes, también a enero de 2027; «hoy» apagado en el mes de hoy
B4   ✅ — sólo «Volver al día»: con su manícula a la izquierda, vuelve a la lista sin crear nada
B5   ✅ — la crucecita bermellón, arriba a la derecha del 10
B8   ✅
B10  ✅ — al borrar, la crucecita desaparece
B13  🔁 simulado — a 375 px sin barra horizontal y Guardar a la vista; el teclado, en el móvil (M3)
E1   ✅ — sin caja; la elegida, en tinta subrayada en bermellón; la otra, en tinta suave
E4   ✅ — el aspa al marcar hoy, y se quita; el día por llegar no se marca
E5   ✅ — borde de tinta en los días de la tocada; en Eventos, ninguno y las crucecitas
E6b  ✅
E6c  ✅ — el 28 de octubre, con borde de tinta y el número apagado, sin resplandor
```

```
Fecha:        2026-11-30
Quién:        el verificador, en el panel (Chrome 156), 390 px
Commit:       3c378df, con el pergamino y la paleta del mago sin comitear
Pasos:        sólo los de color

B1   ✅ — iniciales, círculo de hoy y la inicial del mes en carmín (#b0182a)
B5   ✅ — las crucecitas del 1 y el 5 de diciembre, en carmín
E1   ✅ — la pestaña elegida, subrayada en carmín; la otra, en tinta suave
```

```
Fecha:        2026-12-28
Quién:        el verificador, en el panel (Chrome 156), escritorio y emulando 375 px, con ratón
Commit:       abb859c, con deslizar el mes sin comitear (antes de user-select y pinch-zoom)
Pasos:        los de deslizar el mes

B1   ✅ — sin manículas; «hoy» a la derecha
B2   ✅ — dic. 2026 → ene. 2027 y vuelta; «hoy» apagado en el mes de hoy
B2b  ✅ — desde un día, cambia y no abre; 20 px no cambia. El vertical y el borde de Android, del usuario
E6b  ✅ — en Rutinas el día no abre nada y deslizar sí cambia
B3   ✅
```

```
Fecha:        2026-12-28
Quién:        el verificador, en el panel (Chrome 156), escritorio y emulando 375 px, con ratón
Commit:       0e88964, con la página del mes sin comitear
Origen:       localhost:8001/?depurar y localhost:8001/dist/pages/ (tras build:pages)
Pasos:        los de la página del mes

B1   ✅
B2   ✅ — los doce meses de 2027, y de dic. 2026 a ene. 2027
B2b  ✅ — desde un día cambia y no abre; el corto y el vertical, del usuario
B2c  ✅ — cada mes, su NN.jpg con 200; tímpano arriba, difuminado abajo; el día se toca; en
          Rutinas con gráfica no asoma; igual a 375 px; desde dist/pages/, sin 404
B13  ✅ — a 375 px, scrollWidth 375; el teclado en pantalla, del usuario
E6b  ✅
E10  ✅ — el mes mide 385 px de 812; acaba en 449 por el título de encima (la imagen no cambia su tamaño)
```

```
Fecha:        2026-12-28
Quién:        el verificador, en el panel (Chrome 156), escritorio y emulando 375 px; gestos con ratón y
              con toques lanzados a mano, a mitad de camino y con la transición ralentizada
Commit:       d49379e, con el mes en carrusel sin comitear (tras la revisión)
Origen:       localhost:8001/?depurar
Pasos:        los del mes en carrusel

B1   ✅
B2   ✅ — dic. 2026 → ene. 2027 y vuelta; «hoy» apagado en el mes de hoy
B2b  ✅ — desde un día cambia y no abre; el corto y lento vuelve; el vertical no mueve nada. El borde de
          Android, del usuario
B2c  ✅ — cada mes, su NN.jpg; en Rutinas con la gráfica no asoma (dist/pages/, en la pasada anterior)
B2d  ✅ — asoma el vecino con días, marcas y página; título e iniciales quietos; pasa con la cuarta
          parte y con un golpe rápido; un gesto sobre otro no pierde ni salta un mes; «hoy» mientras
          pasa acaba en el mes de hoy; un toque mientras vuelve abre el día; las de los lados, inert
B2d  ⏭ no se puede aquí — «reducir movimiento»: el panel no lo emula
B3   ✅
E6b  ✅
E10  ✅ — a 375 px, scrollWidth 375; el mes acaba en 449 por el título de encima, como antes

Notas: el panel pinta a unos 6 fotogramas por segundo; siempre se asentó. Desde el mes de hoy, «hoy»
está apagado mientras pasa al vecino, así que no lo detiene.
```

```
Fecha:        2026-12-28
Navegador:    Chrome 156 (panel de Claude), Linux
Quién:        el verificador, en el panel, a 1024 px y emulando 375x812, con ratón
Commit:       b2f4c35 + el sol y la luna, sin comitear
Origen:       localhost:8001/?depurar y localhost:8001/dist/pages/ (tras build:pages)
Pasos:        B1, B2c, B2d, B2e

B1   ✅
B2c  ✅ — diciembre, enero, septiembre y mayo; sin 404 desde dist/pages
B2d  ✅ — arrastre a medias, soltar antes de la cuarta parte y pasar; el sol y la luna, quietos
B2d  ⏭ no se puede aquí — «reducir movimiento»: el panel no lo emula
B2e  ✅ — a 375 px, en español e inglés, la barra mide 38,2 px con mayo y con septiembre; las
          cuatro máscaras con 200 desde dist/pages

Notas: el español se puso cambiando el idioma en `elnotas:ui` y recargando, no desde ⚙.
```
