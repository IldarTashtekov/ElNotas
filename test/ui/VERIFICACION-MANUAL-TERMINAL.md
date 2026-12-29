# Verificación manual del aspecto (Fase 8; grimorio desde la Fase 13)

**Esto no es documentación de diseño: es un procedimiento**, como sus vecinas
`VERIFICACION-MANUAL.md` y `VERIFICACION-MANUAL-LIENZO.md`. Pasarla en escritorio **y** en el
móvil es el criterio de cierre de la Fase 8 (`TERMINADAS.md`).

## Por qué existe

El aspecto es CSS, letras y dibujos: ninguna prueba de Node lo ve. Lo que puede romperse es **lo
que se ve y lo que se toca**: un texto que no se lee sobre el papel, un botón que no se distingue
de otro, una letra que no carga (sobre todo sin conexión) o un icono que se vuelve emoji.

## Cuándo hay que volver a pasarla

- antes de cerrar la Fase 8;
- al tocar `src/ui/styles/base.css` (la paleta o las letras) o `assets/letras/`;
- T10, al tocar el idioma (`src/ui/language.ts`, `src/ui/dateNames.ts` o los textos);
- al probar un navegador o un móvil nuevos.

**Cada pasada se anota abajo, debajo de la anterior.**

## Reglas al ejecutarla

> **Se anota el commit, y qué ficheros llevaba sin comitear**, como dice `test/PASAR-LAS-LISTAS.md`.

> **Si algo no se puede provocar en ese navegador, se anota eso mismo.**

---

## Preparación

La misma que `VERIFICACION-MANUAL.md`: `npm run build:web`, servir, y abrir por `localhost` o,
en el móvil, por la IP del ordenador. Hace falta **un contexto con alguna nota con casillas** y
**un diagrama con nodos y relaciones**. Para T7 y T11, la copia publicada.

---

## T. El aspecto

- **T1.** Todo es **tinta sobre pergamino**, más tostado hacia los bordes, con una aguada verde arriba a la derecha y otra violeta abajo a la izquierda, y **cuero** a los lados cuando la ventana es más
  ancha que la página; **sin esquinas redondeadas ni sombras**. Con el sistema en **modo oscuro**,
  igual: no hay versión oscura.
- **T2.** Las dos letras **están cargadas**: en la consola,
  `[...document.fonts].filter(f => f.status === "loaded").map(f => f.family)` incluye **IM Fell
  English** e **IM Fell English SC** (`document.fonts.check` no vale: da `true` también sin letra). El texto corrido va en
  la de imprenta antigua; los títulos de cabecera (General, Configuración, Calendario), en **versalitas** (IM Fell English SC),
  con la **primera letra en carmín** y algo mayor. **No hay líneas de barrido** ni nada que brille,
  y **nada se mueve ni parpadea**.
- **T3.** Lo que crea o confirma va en **bloque de tinta** (fondo de tinta, letra crema): «+ Contexto»,
  «+ Nota nueva» y las barras de abajo. Nota nueva y diagrama nuevo, abajo a la derecha, son **dos
  pergaminos** dibujados, no bloques: hojas verticales entre dos rodillos, el de nota escrito con
  sigilos y el de diagrama con el árbol de la vida, sin sello.
- **T4.** Lo de borrar es un **bloque carmín** con letra crema: «Borrar» en ⚙, «Borrar todo», el
  botón de la pregunta antes de borrar y la opción de borrar de una hoja. El aviso de guardado
  detenido lleva el borde carmín.
- **T5.** Las pestañas con un nombre largo lo **cortan con «…»**, sin partirlo ni desbordar.
- **T6.** El **foco del teclado** (tabulador) es un recuadro **carmín**, recto, no el anillo azul
  y redondo del navegador. Dentro de una barra de tinta, el recuadro es **oro**. Lo seleccionado con
  el ratón sale sobre **oro claro**. Lo apagado se distingue de la tinta y se lee: el «+» de las
  ventanas desactivado (al seleccionar), los días de otro mes en el calendario, los días sin marcar
  de una rutina (también en la columna de hoy) y un enlace roto.
- **T10.** En ⚙, una sección propia, **Idioma** (**Language** en inglés), debajo de **Contextos**,
  con **Español** y **English** y el del navegador en bloque de tinta. Pulsar **English**: la app **recarga** y sale **toda en inglés**, ⚙ incluida, con
  **English** marcado. En el calendario, el mes es **«November 2026»**, la semana **M T W T F S S**
  y lo que se lee de un día, **«November 8, 2026»**; en la gráfica de una rutina, el lunes de cada
  semana va **mes/día** («11/2»); en la lista de eventos, en la hoja de enlazar un evento y en lo que
  se lee de la casilla de un día de una rutina, el día va como **«November 8, 2026»**, no
  «2026-11-08». Recargar: **sigue en inglés**. Volver a **Español**: recarga,
  **«noviembre de 2026»**, **L M X J V S D** y la gráfica en **día/mes** («2/11»). Pulsar el ya
  elegido **no recarga**.
- **T12.** En ⚙, cada sección lleva su **rótulo en carmín y versalitas** (Contextos, Idioma,
  Datos) con un **filete rojo que se desvanece** hacia la derecha. El campo de «Nuevo contexto» es
  **una línea** para escribir encima, sin caja, con el texto de ayuda en cursiva. **«Borrar todo»**,
  en carmín lleno, lleva a su izquierda una **calavera** dibujada en crema; ningún otro botón la
  lleva.
- **T13.** Las **hojas** que suben desde abajo (la cruz de las cintas, la pregunta antes de borrar,
  el ⋮ de un nodo) son pergamino con **doble filete de tinta**: uno grueso arriba y otro fino por
  dentro, sin el asa de antes. El título, si lo lleva (no la pregunta antes de borrar), va en
  **versalitas en tinta, con la inicial en carmín**; los demás rótulos de dentro (el día en el calendario, el
  nombre de una rutina, «Evento nuevo» en su formulario), rúbricas rojas en versalitas. Las opciones
  que se eligen llevan una **❧ roja** delante, y los rótulos de grupo («Notas:», «Diagramas:») son
  rúbricas rojas pequeñas, **sin caja**. Un nombre larguísimo, con espacios o sin ellos, se corta
  con «…» en una línea y la hoja **no se desliza de lado**. Los campos (también los del formulario
  de un evento) son **una línea** de tinta, con un **fondo de oro claro** al escribir; en «Enlazar», una dirección que no
  vale se marca en **carmín**. Crear sigue en bloque de tinta y borrar en carmín lleno.

## G. Que los toques sigan llegando

- **G1.** ⚠️ **Todo responde al primer toque**: las pestañas, ▦, ⚙, abrir
  una nota, las casillas, los botones de las barras, las hojas. *(En el navegador del panel, los
  clics simulados de ⚙ fallaron a ratos y por código funcionaba: aquí se mira con el dedo y el
  ratón de verdad.)*
- **G2.** ⚠️ En el lienzo: **arrastrar el fondo, la rueda, el pellizco, la pulsación larga y
  arrastrar un pósit** funcionan como en `VERIFICACION-MANUAL-LIENZO.md` (B y D).

## P. La PWA

- **T7.** *(Móvil.)* **Publicar, desinstalar y reinstalar**: la **pantalla de carga es negra**, no
  azul (hasta que llegue el icono nuevo). Las barras del sistema salen con el color del sistema.
- **T11.** *(Móvil, la PWA instalada y la app de Android.)* **Sin conexión** (modo avión), abrir la
  app: los títulos siguen en **versalitas** y el texto en la letra de imprenta, no en la del sistema.

---

## Pasadas

```
Fecha:        2026-11-05
Navegador:    Chrome/152.0.7977.167 (el del panel)
Quién:        el verificador (subagente), en el panel
Commit:       7f4b67b más el arreglo del «+ Contexto» en ajustes.css, sin comitear
Origen:       localhost:8001, recargado sin caché

T3  ✅ — sólo este paso, tras el arreglo: el «+ Contexto» de ⚙ en inverso en verde, ámbar y
         magenta, también con el ratón encima
```

```
Fecha:        2026-11-05
Navegador:    Chrome/152.0.7977.167 (el del panel), viewport 1024x768
Quién:        el verificador (subagente), en el panel
Commit:       06202e1, árbol limpio salvo TAREAS.md, que esta lista no mira
Origen:       localhost:8001, recargado sin caché

T1  ✅
T2  ✅
T3  ❌ — el «+ Contexto» de ⚙: fondo transparente, sin borde, letra del fósforo; no va en inverso
T4  ✅ — el aviso de guardado detenido, con un `div.aviso.aviso-guardado` metido en la página
T5  ❌ — los largos se cortan con «…», pero «contexto» sale «contex…» (72 px frente a 70) y,
         en la activa, «cont…»
T6  ✅
T8  ✅
T9  ✅
G1  ⏭ no se puede aquí — dedo y ratón de verdad; lo pasa el usuario. Con los clics del panel
         respondió todo a la primera
G2  ⏭ no se puede aquí — pellizco, pulsación larga y arrastre con el dedo; lo pasa el usuario.
         Con el ratón del panel: fondo, rueda, mira y arrastrar un pósit, bien
G3  ⏭ no se puede aquí — la fluidez en el móvil; lo pasa el usuario
T7  ⏭ no se puede aquí — la PWA publicada; lo pasa el usuario en el móvil

Notas: consola sin errores. Los dos ❌ abren tarea en TAREAS.md → Sin fase asignada. En T8,
«las líneas» que cambian de color son los bordes y las del lienzo: las de barrido son negras.
```

```
Fecha:        2026-11-29
Navegador:    Chrome/156.0.8078.100 (el del panel), 1024x768
Quién:        el verificador (subagente), en el panel; T4 repasado por Claude tras el arreglo
Commit:       ddebd78 más la tarea 2 del grimorio, sin comitear
Origen:       localhost:8000, recargado sin caché

T1  ✅ — tinta sobre crema, cuero a los lados; sin radios ni sombras; con el sistema oscuro, igual
T2  ✅ — las dos letras cargadas; títulos en gótica con la inicial bermellón; sin barrido ni animaciones
T3  ✅ — crear en bloque de tinta; el «+» pequeño de diagrama, en hueco
T4  ✅ — tras el arreglo del revisor: «Borrar» de ⚙ y «Borrar todo», bloque bermellón con letra crema
T5  ✅ — «…» sin desbordar; «contexto» activa sale «con…», como en la pasada anterior
T6  ✅ — foco bermellón y recto; lo elegido sobre oro; lo apagado se distingue (el apagado se oscureció después)
T10 ✅ parcial — idioma ida y vuelta; sin comprobar la gráfica de rutinas ni la lista de eventos
G1  ✅ con el ratón del panel; con el dedo, pendiente del usuario
```

```
Fecha:        2026-11-30
Quién:        el verificador, en el panel (Chrome 156), 390 px
Commit:       3b8e99c, con los títulos en versalitas sin comitear
Pasos:        T2, T13

T2   ✅ — cargadas IM Fell English e IM Fell English SC; títulos en versalitas, inicial carmín y mayor
T13  ✅ — «Añadir ventana» en versalitas con la A carmín; rúbricas rojas; «Borrar» en carmín lleno
```
