# Verificación manual de Fase 4 · Contextos

**Esto no es documentación de diseño: es un procedimiento.** Vive en `test/ui/`, junto a las
pruebas de la UI, porque es una prueba más de ese código; lo único que la distingue de sus
vecinas es que la ejecutan unas manos y no `node --test`. Es el punto 8 del criterio de cierre
de Fase 4 · Contextos.

## Por qué existe

Todo lo que la UI **decide** está probado en Node: la guarda de ventanas, qué enseña cada
vista, las ediciones de la lista, la selección, las acciones sobre las notas y la
reconciliación. Lo que no se puede probar ahí es **cómo se siente en un navegador de verdad**:
la pulsación larga con el dedo, el atrás de Android, el menú de iOS que no tiene que salir, el
foco con el teclado, que recargar no pierda nada. Eso es esta lista.

Y no es una formalidad: probando a mano durante el desarrollo salieron dos fallos que ninguna
prueba veía —el toque que se perdía tras una pulsación larga, y un doble «atrás» que sacaba de
la página al borrar—.

## Cuándo hay que volver a pasarla

- antes de cerrar Fase 4 · Contextos (es parte del criterio);
- al tocar `src/ui/ItemList.ts`, `src/ui/backStack.ts`, `src/ui/sheet.ts`, `src/ui/dragReorder.ts`,
  `src/ui/SettingsView.ts` o `src/ui/App.ts`, que es donde viven los
  gestos y el historial;
- la sección M, al tocar `src/ui/editableTitle.ts`;
- al probar un navegador nuevo.

**Cada pasada se anota abajo, en la hoja de resultados, debajo de la anterior.** No se
sobreescribe: interesa saber en qué navegador funcionó y en cuál no.

## Reglas al ejecutarla

> **Si algo no se puede provocar en ese navegador, se anota eso mismo.** El punto se cierra con
> el resultado que salga, no con el bueno.

> **Se anota el commit, y qué ficheros llevaba sin comitear**, como dice `test/PASAR-LAS-LISTAS.md`. La lista de la Fase 3
> se pasó con el árbol sucio y lo verificado no era literalmente lo del commit; no hace falta
> repetirlo.

---

## Preparación

**1. Compilar** desde la raíz del repo:

```bash
npm run build:web
```

**2. Servir.** En escritorio basta con `localhost`:

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000/index.html>.

**Para el móvil** hay que escuchar en la red local y abrir por la IP del ordenador, con el móvil
en la misma wifi:

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

La IP sale con `hostname -I`; en el móvil, `http://<esa IP>:8000/index.html`. Por la IP **no** es
un contexto seguro, y la app está hecha para que eso dé igual (los ids no usan `randomUUID`);
si algo falla sólo en el móvil, es lo primero que hay que sospechar.

⚠️ **Cada dirección es un almacén distinto:** `localhost`, `127.0.0.1` y la IP no comparten
`localStorage`. Lo creado en uno no aparece en otro, y eso no es un fallo.

**3. Empezar de cero.** En escritorio, en la consola del navegador:

```js
for (const k of Object.keys(localStorage)) if (k.startsWith("elnotas:")) localStorage.removeItem(k)
```

y recargar. En el móvil, borrar los datos del sitio desde los ajustes del navegador.

---

## A. Arranque y la rebanada

- **A1.** Recién limpio, al abrir se ve **una ventana: el General**, vacía: arriba, colgando del
  borde, sólo la **cinta granate del General** (activa: más larga, con los bastos abajo) y la **cruz
  trebolada verde**; debajo, el título, la rueda del calendario y el engranaje. Las cintas **cuelgan
  sobre el título** y pueden taparlo un poco; el título, la rueda y ⚙ responden igual al toque por
  donde no los tapa una cinta.
- **A2.** ⚙ → *Contextos* → crear «Compra». Vuelve a la ventana: **Compra no tiene ventana
  todavía** (crear un contexto no se la da).
- **A3.** La cruz de las cintas → *Compra*: aparece la cinta **Compra**, al final y activa, sin
  símbolo delante del nombre.
- **A4.** **Recargar** estando en Compra: vuelve a Compra, con sus ventanas intactas.

## B. La vista ventanas

- **B1.** Tocar una cinta lleva a su ventana y la alarga; sólo la activa lleva los **bastos**. El **color no cambia** al
  tocarla ni al dejarla: la activa y las demás, igual de vivas.
  Tocar la activa no hace nada.
- **B2.** Tocar el título de un contexto lo convierte en un campo. **Intro** guarda; **Escape**
  cancela; **tocar fuera** guarda. El nombre nuevo sobrevive a recargar.
- **B3.** Tocar el título del **General no hace nada**.
- **B4.** Un contexto sin notas dice «Esta ventana no tiene notas ni diagramas.».
- **B5.** Cerrar todas las ventanas con sus bastos: sale «No hay ninguna ventana» **con el
  engranaje**, que sigue funcionando, y la cruz de las cintas.

## C. La vista configuración

- **C1.** ⚙ abre la configuración; **✕** vuelve a **la misma ventana** de la que se entró.
- **C2.** Lo mismo con el **atrás del navegador**, y en Android con el **gesto o botón atrás del
  sistema**. Tiene que salir de la configuración, **no de la app**.
- **C3.** En la ventana principal (sin nada encima), el atrás no hace nada propio de la app.
- **C4.** La configuración **no tiene sección de ventanas**: sólo *Contextos*, *Idioma* y
  *Datos*. Las ventanas se gestionan desde sus cintas (secciones D e I).
- **C5.** *Borrar* un contexto **pregunta** («¿Borrar «X»? Sus notas seguirán en General.»).
  La pregunta es una **hoja desde abajo** con un botón rojo «Borrar», no un diálogo del
  navegador. Con *Cancelar*, Escape o el atrás, no pasa nada y **se sigue en la configuración**.
  Con «Borrar», se va el contexto **y su ventana**, y sus notas
  siguen en el General.
- **C6.** **Recargar con la configuración abierta** deja en la ventana, no en la configuración.
- **C7.** ⚠️ **Hazlo con datos que puedas perder.** Al final, en «Datos», **Borrar todo**
  pregunta con la hoja **contando lo que se pierde** («¿Borrar 2 notas, 1 diagrama y 1
  contexto, y las ventanas? …»), con el foco en *Cancelar*. *Cancelar* no borra nada. Con
  «Borrar todo», la página **se recarga en blanco**: sin notas, sin diagramas, sin contextos y
  con el General como única ventana. **Recargar otra vez**: sigue en blanco.

## D. Las cintas: reordenar y cerrar

Con el General, el calendario y tres o cuatro contextos de ventana:

- **D1.** **Mantener pulsada** una cinta del carril medio segundo la **levanta** (se aclara).
  Con el ratón, igual: mantener el botón.
- **D2.** Arrastrándola, las demás **se corren** para hacerle hueco; al soltar, **queda en ese
  puesto**. Sobrevive a recargar.
- **D3.** Soltarla en su sitio no cambia nada.
- **D4.** Con más cintas de las que caben: **deslizar** el carril con el dedo lo mueve **sin
  levantar ninguna**; arrastrando una levantada cerca del borde, se desliza solo. La activa
  queda siempre a la vista, y un nombre largo, de arriba abajo, se corta con «…». A 375 px caben
  **siete** cintas enteras con la cruz.
- **D5.** En el móvil, la pulsación larga **no** selecciona texto ni saca el menú del sistema.
- **D6.** El **General** y el **calendario** son cintas como las demás: en el carril, y se
  arrastran a cualquier puesto. El General, granate y con su nombre; el calendario, lapislázuli y
  con el **arco** en vez del nombre.
  Pulsar los **bastos** de la activa la cierra **sin preguntar** y pasa a la de su derecha (o a la
  de su izquierda si era la última); cerrar el General también vale.
- **D7.** **Con diez contextos de nombre largo** («Contexto con un nombre larguísimo número
  1»…), cada uno en su cinta, en un móvil de 375 px: las cintas se deslizan, cada nombre se corta
  con «…», la página **no se desliza de lado** y la cruz sigue a la vista. El color de cada cinta
  **no cambia** al reordenarlas, al cerrar otra ni al recargar.
- **D8.** **Tocar dos veces** una cinta de contexto sube la hoja **«Marcadores disponibles»**: diez
  cintas en una rejilla de cinco, **sin rótulos**, mezcladas (granate, verde, cielo estrellado,
  ocre, violeta, lapislázuli, pizarra, lis amarillas sobre negro, teja y oliva), y **Cancelar**. La
  que lleva ahora la cinta sale **más larga y con un filete de oro** debajo. Un solo toque, como
  siempre, sólo va a la ventana. Dos toques seguidos en **dos cintas distintas** no abren nada.
  Con una cinta **que no es la activa**, tocarla dos veces por su **mitad de abajo** (donde le
  salen los bastos al activarse) abre la hoja y **no la cierra**. Con el ratón, igual (doble clic).
- **D9.** Tocar el **cielo**: la hoja se cierra y la cinta queda azul noche con **estrellas de oro
  de dos tamaños**; su nombre se lee. Otra vez con doble toque, ahora el cielo es el señalado;
  tocar la **lis**: negra con **lis amarillas**, y su nombre se lee, también activa (a 375 px).
- **D10.** Con la hoja abierta, **Cancelar**, tocar **fuera** o el **atrás** la cierran **sin
  cambiar** la cinta.
- **D11.** El **General** y el **calendario** también: doble toque, elegir **verde** para el General
  y **teja** para el calendario; cambian. **Recargar**: todas siguen con lo elegido. **Cerrar** la
  cinta de contexto con sus bastos y **volverla a abrir** con la cruz: vuelve con su marcador. Las
  demás, las no tocadas, siguen con su color de siempre.
- **D12.** Tocar dos veces seguidas los **bastos** de la activa cierra **sólo ésa**: la que ocupa su
  hueco sigue abierta, y no se abre la hoja de ninguna.
- **D13.** Seleccionando en una lista (pulsación larga en una fila), el doble toque en una cinta
  **no** abre la hoja.

## E. La lista de un contexto

Con dos o tres notas en Compra (el **pergamino grande** de abajo, varias veces):

- **E0.** La lista es **un índice**: cada fila, sin caja, con una **viñeta** delante (una imagen
  pequeña: una **flor naranja** si es nota, una **flor azul** si es diagrama), el nombre, una **línea de puntos** y el tipo («nota», «diagrama») en
  cursiva al final; un nombre largo se corta con «…» y el tipo sigue a la vista. Abajo a la
  derecha, en vez de dos «+», **dos pergaminos** de crear: hojas verticales entre dos rodillos, con
  la espiral de cada rodillo a la derecha; el de nota, **escrito con sigilos** tras una inicial
  carmín; el de diagrama, con el **árbol de la vida** (diez círculos unidos por rayas, el de arriba
  azul y el del centro de oro). **Sin sello** en ninguno. El pequeño (diagrama), montado sobre la
  esquina de abajo a la izquierda del grande (nota), más solapado que antes. A 375 px, el de nota
  mide unos **70 px** de lado y el de diagrama unos **54 px**: un tercio más que antes (52 y 40).
- **E0c.** Los iconos con las **imágenes del usuario**: la viñeta de E0, de algo más que la altura
  de la letra (1,7 em), centrada en la fila, que crece un poco, como en la maqueta B, sin descolocarse; la **cruz de añadir**, en
  **verde**, y desvaída con el carril apagado (durante la selección, E7); los **bastos de salir** de
  la nota, el diagrama, el calendario y ⚙, **dibujados**, de madera lisa con su contorno (no una
  imagen), y los de la **punta de la cinta**, el mismo dibujo del color del papel; la **manícula** de «Abrir»
  en la burbuja de un enlace y la del asa de la nota (U1), **hacia la derecha**, y la de «Volver al
  día» y la del asa de la fila (L1), **hacia la izquierda**; la **calavera** en «Borrar todo» de ⚙, algo mayor que la letra y centrada con el texto; junto a ⚙,
  la **rueda del calendario** (la imagen redonda con el sol), casi el doble que el engranaje, mientras la
  cinta del calendario sigue con el **arco** dibujado.
  Servido `dist/pages` (tras `npm run build:pages`), ningún 404 de `assets/iconos`.
- **E0b.** **Los márgenes:** por el borde izquierdo de la página sube una **enredadera verde** con
  hojas, y por el derecho van **estrellitas de cuatro puntas**, de oro con un filete ámbar, una algo
  mayor y otra menor, por turnos. Están en el hueco de cada lado: **ninguna fila de la lista ni línea de una nota se monta
  sobre ellos**. Lo que llega hasta el borde pasa **por encima** de ellos, y se toca como siempre:
  las cintas, la raya de la cabecera, la rueda del calendario y ⚙ (tocarlos por su lado del borde los abre), y los
  pósits del lienzo al desplazarlo. Con una **nota**, un **diagrama** o **⚙** abiertos encima siguen
  ahí, salvo al pie, donde la barra de abajo los tapa (también la de la selección); con una **hoja**
  abierta, el velo los oscurece como al resto. Con la
  ventana más ancha que la página, van en el borde de la página, no en el del cuero.
- **E1.** El **pergamino grande** crea una «Nueva Nota» **en ese contexto** y entra en ella (desde
  Fase 4 · Notas). Desde el General la crea sin contexto: sale en el General y en ningún contexto.
- **E1b.** A 375 px y a 320 px, el pergamino de nota **se toca por su parte de arriba**, la que
  asoma sobre el de diagrama, y crea una nota, no un diagrama; el de diagrama, por su centro, crea
  un diagrama.
- **E2.** **Pulsación larga** (medio segundo) sobre una nota entra en modo selección y la marca.
  **Un toque corto no.** Si el dedo **se mueve** durante la pulsación, tampoco.
- **E3.** En el móvil, la pulsación larga **no** selecciona el texto, **no** saca el menú
  contextual ni, en iOS, el *callout*.
- **E4.** Dentro de la selección, **cada toque** marca o desmarca, **incluido el primero después
  de la pulsación larga**. Al desmarcar la última, se sale sola.
- **E5.** En escritorio: **clic derecho** y **Ctrl/Cmd+clic** entran; con el foco en una nota
  (Tab), **Espacio** entra o alterna.
- **E6.** Se sale con **Escape** y con **atrás** (en Android, el del sistema), sin salir de la
  app.
- **E7.** Durante la selección: abajo la barra con la cuenta, la papelera, *Mover a…* y, en un contexto, *Ocultar*; **los dos pergaminos de crear desaparecen**; **las cintas (con sus bastos), la cruz, la rueda del calendario y el engranaje se desvaen** y no responden.
- **E8.** En un contexto, con notas que **sólo están en él**, la papelera dice **«Borrar»**,
  **pregunta** con la hoja y, con «Borrar», las notas **no quedan en el General**: se han borrado.
- **E8b.** Desde el General, *Mover a…* otro contexto una nota de éste, para que esté en los dos.
  De vuelta en el primero, elegida sola, la papelera dice **«Quitar»**, **no pregunta**, y la nota
  **sigue en el otro contexto** y en el General. Elegida con otra que sólo está aquí: dice
  **«Borrar»**, y la pregunta **nombra sólo la que se borra**; con «Borrar», la primera sigue en
  el otro contexto y la segunda ya no está.
- **E9.** En el General dice **«Borrar»** y **pregunta** con la hoja de abajo. Con *Cancelar*,
  Escape o el atrás, se cierra **sólo la pregunta** y la selección sigue; con «Borrar», se
  borran de todas partes.
- **E10.** *Mover a…* desde un contexto: el selector **no ofrece ni el General ni el contexto
  actual**; al elegir, las notas **salen de aquí y aparecen allí**. No pregunta.
- **E11.** *Mover a…* desde el General: sólo **añade** al elegido; donde ya estuviera, sigue.

## F. Que no se repinte de más *(sólo escritorio)*

En Chrome o Brave, herramientas de desarrollo → *Elements*, con la lista de notas desplegada:
el navegador **resalta en color los nodos que cambian**.

- **F1.** Al seleccionar una nota, se resalta **esa fila**, no la lista entera.
- **F2.** Al renombrar el contexto por su título, **las filas de notas no se resaltan**.

## G. Una nota ilegible *(sólo escritorio: hace falta la consola)*

- **G1.** En la consola:

  ```js
  localStorage.setItem("elnotas:blob:notes/rota.json", btoa("no es json"))
  ```

  y recargar. La app **arranca**, con un aviso **flotando arriba** que nombra `notes/rota.json`
  —y dice «Sigue guardado», en singular—, y el resto de notas está. A los **6 segundos se
  difumina** solo; **tocarlo** lo quita antes.
- **G2.** Quitarla (`localStorage.removeItem("elnotas:blob:notes/rota.json")`) y recargar: el
  aviso desaparece.

## I. La cruz de las cintas

- **I1.** Al final de las cintas hay una **cruz trebolada verde**, en cualquier ventana.
- **I2.** Tocarlo sube una **hoja desde abajo** con tres botones en bloque de tinta, uno bajo otro —«+ Contexto
  nuevo», «+ Nota nueva» y «+ Diagrama nuevo»— y, debajo, **sólo lo que no tiene ventana** (el
  General no sale si ya es ventana; las notas, tras «Notas:»).
- **I3.** Elegir un contexto o una nota lo añade **al final** y **se va a él**: su cinta,
  activa. El General y el calendario, también al final.
- **I4.** «+ Contexto nuevo» crea uno y llega a él **con el título ya en edición**: escribir y
  Intro le pone el nombre.
- **I5.** La hoja se cierra **sin cambiar nada** con *Cancelar*, con **Escape**, **tocando fuera**
  y con el **atrás** (en Android, el del sistema), y en ningún caso se sale de la app.
- **I6.** Durante el modo selección, la cruz se desvae como las cintas, la rueda del calendario y el engranaje.
- **I7.** «+ Nota nueva» crea una «Nueva Nota» y llega a ella **con el título ya en edición**, como
  I4; «+ Diagrama nuevo», lo mismo con «Nuevo diagrama» y su lienzo. Los dos nacen **sin
  contexto**: salen en el General y en ningún contexto. Sobreviven a recargar, en su ventana.

## J. Dos pestañas no se pisan *(sólo escritorio)*

- **J1.** Abrir la app en **dos pestañas**, A y B. En A, renombrar una nota a «Desde A» y esperar
  un segundo. En B —que no se ha enterado—, renombrar la misma nota a «Desde B».
- **J2.** En B sale arriba, en rojo, **«No se están guardando los cambios. Otra pestaña ha
  cambiado lo mismo que esta…»** con un botón **Recargar**. En A, la nota sigue «Desde A».
- **J3.** **Recargar** en B: la nota dice «Desde A» y el aviso desaparece.

## K. Los ocultos de un contexto

Con Compra con cuatro notas y un diagrama, y una segunda ventana de contexto, Casa:

- **K1.** Sin nada oculto, **no hay fila «Ocultos»**. En la selección de un contexto, la barra
  lleva **«Ocultar»**; en la del General, **no**.
- **K2.** Seleccionar dos notas y **«Ocultar»**: se sale de la selección, las dos **desaparecen
  de la lista** y arriba sale **«Ocultos (2)»** con un **ojo cerrado** dibujado en lapislázuli, no un emoji, y
  ningún pergamino. En la barra, «Ocultar» lleva el **ojo
  cerrado**. En el **General siguen las dos**. Sobrevive a recargar.
- **K3.** Tocar «Ocultos (2)» abre **su lista encima**: la fila pasa a ser su título, con el
  **ojo turco** delante (almendrado y con las cuatro pestañas del cerrado, hacia arriba: lapislázuli por fuera, papel dentro, el iris azul claro y la pupila de tinta), y debajo sólo las dos ocultas, en el orden de la lista; **los
  pergaminos de crear desaparecen**. El ojo cambia de dibujo, sin moverse. Se
  cierra tocando la fila, y con el **atrás** (en Android, el del sistema), sin salir de la app.
- **K4.** Dentro, la selección funciona igual y la barra lleva **«Mostrar»**, con el **ojo
  abierto**, *Mover a…* y la papelera. **«Mostrar»** una: vuelve a **su sitio** en la lista del contexto, y la de los
  ocultos **sigue abierta** con «Ocultos (1)». **«Mostrar»** la última: la lista de los ocultos
  **se cierra sola** y la fila desaparece. En ningún caso se sale de la app.
- **K5.** Una oculta, **abrirla** desde la lista de los ocultos: se abre como desde la del
  contexto.
- **K6.** Una oculta en Compra, ***Mover a…* Casa** desde los ocultos: sale de Compra y en Casa
  se ve **en la lista, no oculta**. Lo mismo si ya estaba oculta en Casa.
- **K7.** La papelera en los ocultos, con una oculta que **sólo está en este contexto**, dice
  **«Borrar»** y pregunta; con «Borrar», ya no está en el General.
- **K8.** Una nota oculta de Compra **sigue siendo del contexto**: desde un diagrama de Compra,
  *Enlazar…* la ofrece y un toque en su nodo la abre; de vuelta en Compra, sigue en «Ocultos».

## L. Reordenar un contexto

Con Compra con cinco elementos, alguno oculto:

- **L1.** En la selección de un contexto, **cada fila** lleva una **manícula** (la mano que
  señala de los códices) a la derecha, apuntando a la fila; la de una fila elegida, igual, sobre el
  oro de la fila. Fuera de la
  selección, no. En la selección del **General** y en la lista de los **ocultos**, tampoco.
- **L2.** Con la selección, la fila «Ocultos (n)» **se queda en su sitio**, apagada: la lista
  **no sube** al entrar en la selección.
- **L3.** Con dos filas seleccionadas que no están juntas, **arrastrar la manícula** de una:
  **las dos filas siguen al dedo a la vez**, como un bloque, y una **raya de tinta** dice dónde caerán.
  Al soltar, las dos quedan
  **juntas, ahí, en el orden que tenían**, y **se sigue en la selección**, con las dos marcadas.
  Sobrevive a recargar.
- **L4.** Arrastrar la manícula de una fila **no seleccionada**: se suma a la selección y se mueve con
  las demás.
- **L5.** Soltar el bloque **donde estaba** no cambia nada. Tocar la manícula sin moverse **no marca
  ni desmarca** la fila.
- **L6.** Arrastrar por debajo de la última fila los deja **al final**. Lo oculto sigue oculto y
  en «Ocultos».
- **L7.** En el móvil, arrastrar la manícula **no desliza la página** ni selecciona texto; con la
  lista más larga que la pantalla, llevar el dedo al borde de arriba o de abajo **la desliza
  sola**.

## M. Los símbolos en los títulos *(Fase 13)*

Con una nota, un diagrama y un contexto con ventana, y la nota abierta encima:

- **M1.** Tocar el título para renombrarlo: a la **derecha del campo**, pegado a él, sale un
  **pentagrama** en un cuadrado de pergamino con filete de tinta, con el nombre **«Símbolos»** al
  pasar el ratón. Sin renombrar no se ve; tras Intro, Escape o tocar fuera, **se va**.
- **M2.** Con el cursor a mitad del nombre, tocar el pentagrama abre **«Elige un símbolo»**, que
  acaba en los **mágicos**: **sin el grupo «Imágenes»**, que sí sale detrás en la nota y en el lienzo. El
  título **sigue en edición** (no se guarda ni se cierra el campo). Elegir ☿: entra **en el
  cursor**, la hoja se cierra y se sigue escribiendo **detrás del ☿**. Con un trozo seleccionado,
  lo sustituye.
- **M3.** Abrir la hoja y cerrarla sin elegir —*Cancelar*, Escape, tocando fuera o con el atrás—:
  el título **sigue en edición** con el nombre tal cual.
- **M4.** Tras elegir, **Intro** guarda el nombre con el símbolo, y el título lo enseña en tinta
  con **nuestra letra** (no como emoji). **Escape** en el campo, en cambio, descarta también el
  símbolo. Tras M2 y M3, tocar fuera **guarda y cierra**, como siempre.
- **M5.** Lo mismo con el **diagrama** abierto encima, y con el título de la **ventana** de un
  contexto, de una nota y de un diagrama. En la del contexto, el pentagrama va **entre el campo y
  el calendario**, que no se mueven. En el General y en el calendario el título no se renombra:
  no sale.
- **M6.** A **320 px**, renombrando en la ventana de un contexto: el campo encoge y el pentagrama,
  el calendario y el engranaje se ven enteros; la página **no se desplaza** a lo ancho.
- **M7.** *(móvil, lo pasa el usuario)* Con el teclado abierto, tocar el pentagrama abre la hoja
  entera y el título **sigue en edición**; tras elegir, el teclado vuelve y se sigue escribiendo.

## H. No se pierde nada al salir

- **H1.** Crear una nota y **cerrar la pestaña enseguida**, sin esperar. Al volver a abrir, está.
- **H2.** En el móvil: crear una nota, **cambiar de app**, y cerrar el navegador desde el
  multitarea. Al volver, está.

---

## Hoja de resultados

**2026-10-10: el usuario dio esta lista por pasada**, tras instalar la app publicada en su móvil y
probarla, **sin anotar paso a paso**: por eso las tablas de abajo siguen vacías. Se había juntado
con las demás pendientes en `VERIFICACION-SENTADA.md`. La próxima pasada se anota aquí, como
siempre.

Una tabla por pasada. En *Resultado*: ✅, ❌ con lo que pasó, o «no se puede probar aquí» y por
qué.

### Pasada 8 — panel a 375 px, los iconos con imagen (Fase 13, 2026-12-31)

```
E0   ✅ — flor naranja en las notas y pez en los diagramas, 1,7 em, centrados; el corte con «…», sólo por CSS
E0c  ✅ — cruz verde y desvaída en la selección; bastos de imagen al salir y de dibujo en la cinta; manículas
         a la derecha («Abrir», asa de la nota) y a la izquierda («Volver al día», asa de la fila); calavera;
         sin 404 de assets/iconos en dist/pages
L1   ✅ — con Ctrl+clic, no con pulsación larga; sin ocultos en el contexto
U2   ✅ — la manícula, igual, junto al oro de la línea
```
Consola sin errores.

### Pasada 7 — escritorio, la papelera de un contexto (Fase 13)

| | |
|---|---|
| Fecha | 2026-12-28 |
| Quién | el verificador, en el panel (Chrome 156, escritorio) |
| Commit | `1b65a4f`, con la papelera de un contexto sin comitear |
| Origen | `localhost:8001`, la app en inglés |

| Paso | Resultado |
|---|---|
| E8, E8b, K7 | ✅ |
| E9 | ✅ — el atrás, con `history.back()` |

Notas: en E8b, para la segunda parte, la nota común se volvió a añadir al contexto desde la consola. En la consola, un 404 sin recurso identificado y sin fallo a la vista.

### Pasada 6 — panel a 390 px, las cintas sobre el título (Fase 13)

| | |
|---|---|
| Fecha | 2026-11-30 |
| Quién | el verificador, en el panel (Chrome 156, emulando un móvil) |
| Commit | `badd00c`, con las cintas sobre el título sin comitear |

| Paso | Resultado |
|---|---|
| A1 | ✅ — la activa tapa el principio del título y el arco; lo que no tapa responde |
| B1, B5 | ✅ |
| D1, D4, D5 | 🔁 simulado — pulsación larga y rueda, bien; deslizar con el dedo y el menú del sistema, del usuario |
| E7, I6 | ✅ |
| Eventos / Rutinas del calendario | ✅ — responden al toque tras acotar la regla a las cintas |

Notas: el arco y los bastos de salir, un 20 % mayores, siguen funcionando. Consola sin errores de la app.

### Pasada 5 — móvil, L7 y D (reordenar y pestañas, Fase 10)

| | |
|---|---|
| Fecha | 2026-11-03 |
| Quién | el usuario, en su móvil, con la app publicada |
| Commit | `5ea9dbd` |

| Paso | Resultado |
|---|---|
| L7 | ✅ |
| D1, D2, D4, D5 | ✅ |

Notas: el usuario las dio por buenas todas juntas («todo rula»), sin detalle paso a paso.

### Pasada 4 — escritorio, sólo L (reordenar, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-24 |
| Navegador y versión | Chrome 152, el navegador del panel (Claude/3.1623.0) |
| Quién | Claude, en el panel |
| Commit | `618ad5b`, árbol limpio |
| Origen | `localhost:8001`, con lo de la pasada 3 |

| Paso | Resultado |
|---|---|
| L1 | ✅ |
| L2 | ✅ |
| L3 | ✅ — Huevos y Pan, separadas, quedan juntas delante de Plano; sobrevive a recargar |
| L4 | ✅ |
| L5 | ✅ — la revisión del contexto no cambia |
| L6 | ✅ — «Nueva Nota» sigue oculta |
| L7 | ⏭ no se puede aquí — el arrastre con el dedo; lo pasa el usuario en el móvil |

Notas: en la primera vuelta, sobre `1023db8`, L5 cayó (❌): tocar el ⠿ de una fila sin
seleccionar la sumaba y movía el bloque. Arreglado en `618ad5b`: el arrastre empieza al mover
el dedo. La raya de dónde caerá se miró a mitad de arrastre con eventos de puntero lanzados
desde la consola.

### Pasada 3 — escritorio, sólo K (los ocultos, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-24 |
| Navegador y versión | Chrome 152, el navegador del panel (Claude/3.1623.0) |
| Quién | Claude, en el panel |
| Commit | `6b5329d`, árbol limpio |
| Origen | `localhost:8001`, empezando vacío |

| Paso | Resultado |
|---|---|
| K1 | ✅ |
| K2 | ✅ — sigue tras recargar; en el General, las cinco |
| K3 | ✅ — también Escape con la hoja «Añadir ventana» encima: cierra sólo la hoja |
| K4 | ✅ — el historial vuelve a la entrada base |
| K5 | ✅ — y el atrás de la nota vuelve a la lista de los ocultos |
| K6 | ✅ — Pan, oculta en Casa, queda a la vista |
| K7 | ✅ |
| K8 | ✅ |

Notas: el escenario de K6 y K7 —ocultar más, y Pan en Casa, oculta— se preparó con
`?depurar` desde la consola; lo probado es la pantalla. La de K3 con el atrás del sistema de
Android, en el móvil, sin pasar.

### Pasada 1 — escritorio

| | |
|---|---|
| Fecha | |
| Navegador y versión | |
| Commit (`git log --oneline -1`) | |
| ¿Árbol limpio? (`git status --short` vacío) | |

| Paso | Resultado |
|---|---|
| A1–A4 | |
| B1–B5 | |
| C1–C7 | |
| D1–D6 | |
| E1–E11 | |
| F1–F2 | |
| G1–G2 | |
| H1 | |
| I1–I6 | |
| J1–J3 | |
| K1–K8 | |
| L1–L6 | |

### Pasada 2 — móvil

| | |
|---|---|
| Fecha | |
| Dispositivo, sistema y navegador | |
| Commit | |
| ¿Árbol limpio? | |

| Paso | Resultado |
|---|---|
| A1–A4 | |
| B1–B5 | |
| C1–C7 (C2 con el atrás del sistema) | |
| D1–D6 (D4 y D5 son los que importan aquí) | |
| E1–E11 (E3 y E6 son los que importan aquí) | |
| H2 | |
| I1–I5 (I5 con el atrás del sistema) | |
| K1–K8 (K3 con el atrás del sistema) | |
| L1–L7 (L7 es el que importa aquí) | |
