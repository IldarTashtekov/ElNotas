# Lo terminado de ElNotas

Lo que salió de `TAREAS.md` porque ya no pide nada a nadie: las fases cerradas, resumidas para leer
la historia de corrido, y en una línea las tareas sueltas terminadas, las descartadas, las
decisiones cerradas y los hitos. Lo vivo —lo pendiente, la deuda que dejó cada fase, lo sin
decidir y las ideas aparcadas— sigue en `TAREAS.md`; los principios, en `ARCHITECTURE.md`; la
crónica entera, en `git log`.

**Cada fase, 20 líneas como mucho** sin contar el título: qué se hizo, cuándo, la deuda que dejó y
sus commits clave. Lo vigila `npm run check:tareas`. **El `ARCHITECTURE.md` viejo**, el de antes de
la Fase 9, contaba también el diseño de cada funcionalidad, y las entradas de aquí lo citan por
sección; está entero en `git show ef1bcc6:ARCHITECTURE.md`.

---

## Fases cerradas

### Fase 1 — Dominio puro ✅ TERMINADA

El helper de copia por camino en sus dos primitivas (`updateContent.ts`, `updateContainerOf.ts`),
`Position` con sus tres casos, **las ocho operaciones de contenido** —fuera `indent`, `outdent` y
`move`—, los puertos `Clock` e `IdGenerator` (sólo interfaces) y la rebanada vertical (`Action`,
`reduce`, `Store`, `createUseCases`), que demostró que **tres despachos redundantes dan un solo
aviso** y no tocan `updatedAt`. Cada caso no-op con su prueba `strictEqual`, y cada
guarda rota a propósito. **Cerrada el 2026-09-06 con 99 pruebas**, sin deuda.
Commits clave: `475a585` (`npm test` deja de poder pasar en falso), `286e297` (el helper),
`26ed57a` (la primitiva B), `e1d5f7f` (`Position`), `9a6feee` (las ocho), `3a7f718` (los puertos),
`2abaaaf` (`check:purity`), `53cf667` (la rebanada).

### Fase 2 — Acciones, persistencia y memory ✅ TERMINADA

**De abajo arriba**: la persistencia entera primero —los tres puertos, `MemoryStorageAdapter` con
la suite de contratos y el write-behind en dos piezas (`diffState` y `writeBehind`)—, la prueba de
la cadena entera (un `set-checked` redundante **no llega a disco**), y sólo después las acciones:
**diecisiete**, no dieciséis como se planeó —el error lo cazó la prueba de los casos de uso, que
no estaba en el plan—. Más `schemaVersion`, el runner de migraciones (`MIGRATIONS` vacía) y
`hydrate`. **Cerrada el 2026-09-12 con 216 pruebas**, sin deuda. Tres cosas de diseño que salieron
al hacerla: el diff se calcula **contra lo último escrito**, no contra el aviso anterior, así que
una nota creada y borrada en la misma ráfaga no llega nunca a disco; **una copia equivalente SÍ
cuenta como cambio** (hay una prueba que lo fija, para que nadie compare por valor); y
`migrations` y `target` se inyectan para poder probar los caminos de encadenar y de «falta una
migración», inalcanzables mientras `CURRENT_SCHEMA_VERSION` valga 1.
Commits clave: `0591435` (memoria y write-behind), `0f128cb` (el catálogo de acciones),
`ddbaf6d` (migraciones e hidratación), `e492775` (la capa de casos de uso, y eran diecisiete).

### Fase 3 — Fichero local ✅ TERMINADA

Primero **el paso 0**: `Result<T, E>` y las dos taxonomías de error en `domain/errors/`, los
puertos y `runMigrations` sin un `throw`, y el write-behind con su estado *detenido*. Luego
`FileStorageAdapter`, que pasa la suite de contratos **sin tocarla**, las dos
implementaciones de `BlobStore` y una **tercera pasada** del contrato sobre `LocalStorageBlobStore`
real, que no estaba prevista y cazó fallos que las otras dos no veían. `check:fronteras` nació de
dos fugas reales —`encodeURIComponent` en `caminoDe` y `paso.migrate()`— que un guardián de
«ningún `throw`» habría dejado pasar. La lista manual de `DirectoryHandleBlobStore` se pasó el
**2026-09-13** sobre `dec4306` con el árbol sucio (Brave, las cinco secciones; Firefox, sólo
OPFS), usando `find` y `stat` como oráculo y no el explorador. **Cerrada con 314 pruebas**, y
declarada el 2026-09-19. Lo que dejó para la Fase 4 —`onError`, `onCorrupt` y la validación de
esquema— se hizo allí (`f406d96`, `473f566`, `8e2dba3`). **Deuda:** quitar `CarpetaRecorrible`, y
si OPFS entra en juego (en `TAREAS.md`).
Commits clave: `d198aaa` (se verifica a mano), `8d05bd9` (el paso 0, planteado), `bab97bb` (el
fichero local y los errores como valores), `61fe72a` (las pruebas a `test/`), `562c086` (las dos
fugas y `check:fronteras`), `f34d7c9` (la fase, TERMINADA).

### Fase 4 — UI ✅ CERRADA el 2026-10-03, por decisión del usuario y CON DEUDA

Sólo web, partida en **Fase 4 · Contextos** y **Fase 4 · Notas**. Nacen
`src/platform/web/` —`SystemClock`, `CryptoIdGenerator`, `boot`, la lista de ventanas en
`localStorage`— y `src/ui/`: las vistas ventanas, configuración y nota, la lista de un contexto
con selección y «Mover a…», la reconciliación por clave, el editor con casillas anidadas y los
bordes del teclado, `onCorrupt`, `onError` y la validación de esquema; sale el prototipo viejo
(`cdfb816`). **Ningún paquete nuevo.** El código acabó el 2026-09-29 con **489 pruebas** (423 al
terminar Contextos); el 2026-10-03 entraron, a petición del usuario, la regla nueva de `merge`,
conservar las referencias a lo ilegible, la escritura condicional y las ventanas con «+» y fichas
que se arrastran. **Cerrada con 532 pruebas y deuda**: las dos listas manuales y las tres
preguntas del editor. **Las listas, dadas por pasadas por el usuario el 2026-10-10** tras probar
la app instalada, sin anotar paso a paso. **Deuda:** las tres preguntas del editor y qué pasa con
lo guardado en `localStorage` al cambiar de destino (en `TAREAS.md`).
Commits clave: `473f566` (la rebanada vertical), `8b96c70` (la lista de ventanas), `296dd1b` (la
reconciliación), `9fab349` (el editor en pantalla), `56d838c` (el `set-checked` redundante no toca
el DOM), `f406d96` (`onError`), `935de4e` (la escritura condicional), `38b583d` (el cierre).

### Fase 5 — Diagramas ✅ CERRADA el 2026-10-08, con deuda; la deuda, saldada el 2026-10-10

Un lienzo libre con nodos y relaciones, partido en tres: **Modelo** —el `Diagram` nuevo,
las trece acciones (17 → 30), los catorce casos de uso y «Nota perdida» en `delete-note` y
`hydrate`—, hecho el 2026-10-03 con **643 pruebas**; **Lienzo** —la vista diagrama, los pósits,
los nodos-nota, «+ Diagrama» y el diagrama como ventana— con **693**; y **Relaciones** —las
líneas, el abanico, conectar, su menú y el texto a lo largo— con **712**, los dos el 2026-10-04.
Después, «Borrar todo» y el «+» azul, pedidos por el usuario: **723 pruebas** al cerrarla.
**Cerrada el 2026-10-08 sin pasar las listas de Lienzo y Relaciones**, para empezar la Fase 6; el
usuario las dio por pasadas el 2026-10-10, con la app instalada y sin anotar paso a paso.
**Deuda:** renombrar `NoteList`, las etiquetas junto a los «+» y el recorrido conjunto de las
listas, `test/ui/VERIFICACION-SENTADA.md` (en `TAREAS.md`).
Commits clave: `b14df06` (el modelo), `bb05a0b` (las trece acciones), `a87e012` (el arranque
limpia los diagramas), `57663f2` (la vista diagrama), `1997ace` (los nodos-nota y el nivel extra
de navegación), `7e2ebca` (las relaciones), `4ad85ba` (el texto de las líneas), `c1e86c9` («Borrar
todo»).

### Fase 6 — PWA: instalar la app en el móvil ✅ CERRADA el 2026-10-10

Que ElNotas se instale en el móvil como una app —icono, pantalla completa, sin conexión,
actualizándose sola—: manifiesto, iconos, *service worker* en `pwa/sw.js`, `npm run build:pages` y
GitHub Pages publicada por GitHub Actions. Las doce decisiones y su porqué, en el `ARCHITECTURE.md`
viejo. Construida el 2026-10-09 y publicada el 2026-10-10 en
**https://ildartashtekov.github.io/ElNotas/**, con **725 pruebas**, sin dependencias nuevas y sin
tocar el core. El usuario la instaló, la probó y la dio por cerrada, **sin anotar paso a paso** su
lista (`test/ui/VERIFICACION-MANUAL-PWA.md`); su bloque F —que se actualice sola en el móvil— no
consta que se viera. **Deuda:** el icono parece una ilustración de otra persona (en `TAREAS.md`).
Commits clave: `8f44d2d` (rutas relativas), `d007a3d` (manifiesto e icono), `ccd94c6`
(`build:pages`), `45b6242` (el *service worker*), `7791e24` (`persist()` y la versión), `926b8fd`
(la publicación), `af6dcf4` (la lista manual).

### Fase 7 — Refactor: ajustes de diseño y medir antes de tocar ✅ CERRADA el 2026-10-12

Planificada el 2026-10-11 y **cerrada el 2026-10-12 con 729 pruebas**, sin dependencias nuevas,
sin tocar el core y sin deuda en código: el usuario la probó en el móvil sin anotar paso a paso.
**Ajustes, pedidos con capturas del móvil:** la barra de la nota encima del teclado de Android
(`interactive-widget=resizes-content`; `visualViewport` no hizo falta); fuera la L azul en
horizontal (sin `theme-color` ni `theme_color`); los puntos del lienzo a media intensidad
(`--rejilla`); los pósits, de `10rem` a `8rem`; y nota o diagrama nuevos desde el «+» de la última
ventana, sin contexto (`createAsWindow`). **Medir antes de tocar:** arrancar con 20.000 notas no
duele (878 ms leer y 6,4 s pintar el General; el techo de `localStorage`, unas 4.000 notas, llega
antes); arrastrar un nodo sí dolía (1,3 s por movimiento con 500 nodos) y bajó a 10 ms redibujando
sólo las líneas del nodo (`relationsOf`) y midiendo todo antes de escribir. **Documentación:**
`CLAUDE.md` de 646 a 228 líneas, `ARCHITECTURE.md` de 4.590 a 3.896 y `TAREAS.md` de 1.769 a 543.
Negrita y texto más grande, fuera por decisión del usuario. **Deuda:** revisar los puertos al
llegar su segundo uso real (en `TAREAS.md`).
Commits clave: `710253a` (la barra y la L), `165eca9` (el arrastre de nodos), `cc0e311` (la
documentación adelgazada), `1815a2b` (nota o diagrama desde el «+»).

### Fase 8 — Aspecto de terminal: fósforo ámbar sobre negro ✅ CERRADA el 2026-10-12

Planificada, construida y **cerrada el 2026-10-12 con 742 pruebas**, sin dependencias nuevas y
**sin deuda**, en la rama `fase-8-terminal`: el usuario la revisó y la dio por hecha, **sin
anotar paso a paso** la lista (`test/ui/VERIFICACION-MANUAL-TERMINAL.md`). Una terminal de
fósforo de los 80, a partir de capturas del usuario: **sólo CSS**, más la pantalla de carga del
manifiesto. Los colores sueltos, a variables; una sola paleta oscura, la `--mono` del sistema en
toda la app y contraste medido (todo pasa de 4,5 menos `--dim`, que pinta lo desactivado); sin
esquinas ni sombras; brillo con `text-shadow` y líneas de barrido en una capa con
`pointer-events: none`; lo que crea o confirma, en vídeo inverso, y el rojo sólo para borrar.
Fuera el emoji de la papelera. **El verde, a elegir en ⚙** el mismo día, por el usuario:
`src/ui/phosphor.ts` y `elnotas:phosphor`, con dos fronteras más. El icono, con el fondo negro y
lluvia de letras verdes, elegido entre tres muestras. **Reabrió** el «+» verde (vídeo inverso),
la pantalla de carga azul (negra) y claro y oscuro según el sistema (sólo oscuro). Si arrastrar
pósits va a tirones en el móvil, el primer sospechoso es el brillo del lienzo (G3 de su lista).
Commits clave: `d832ac1` (el ámbar), `d2214b2` (el verde a elegir), `1157c81` (el icono).

### Fase 9 — Meta-desarrollo: que trabajar con agentes sea más automático ✅ CERRADA el 2026-10-17

Planificada el 2026-10-13 y **cerrada el 2026-10-17 con 846 pruebas** y 43 roturas a propósito,
todas cazadas; fusionada en `main` por *fast-forward*. Convertir en automático lo que dependía de
que el agente se acordara, **sin dependencias nuevas** y sin cambiar la app. **La base:** permisos
locales podados (de 103 reglas a 8), Node 26 leída de `.nvmrc` en casa y al publicar, seis opciones
estrictas de TypeScript y hooks que pasan los checks al editar y al terminar. **Guardianes:**
`check:descartes` con el sexto puerto, `Logger`; `check:roturas`, las roturas en una lista;
`check:paragrafos`; `check:exportaciones` (fuera `src/platform/index.ts`); `check:tareas`; y
`history.pushState` dentro de su frontera. La lista negra de `check:fronteras` a lista blanca, B3,
**descartada** (162 avisos para un agujero), y C4, ramas y PR, también. **Trabajo:** cada tarea
dice cómo se cierra, y Claude pasa las listas en el panel (la de la copia, la primera). **Limpieza:**
*worktrees* y ramas viejos, Drive fuera de dos cabeceras, el `unobserve` de los pósits borrados.
**Documentación:** `ARCHITECTURE.md` de anatomía a fundamento (de 4.215 a 754 líneas) y `CLAUDE.md`
a lo que nada automático vigila, con `check:arquitectura`. **Deuda:** C3, un agente que verifica, y
partir `DiagramCanvas.ts` (en `TAREAS.md`).
Commits clave: `018d576` (Node 26), `d9fc809` (los hooks), `f365120` (`Logger` y
`check:descartes`), `b161c23` (`check:roturas`), `6a00f9f` (`check:tareas`), `f07702e` (la lista
de la copia, en el panel), `db502a6` (`ARCHITECTURE.md`), `e9eaed9` (`CLAUDE.md`), `d3097d7` (el
cierre).

### Fase 9.1 — Correa larga: encadenar tareas y parar sólo ante decisiones ✅ CERRADA el 2026-10-18

Decidida y cerrada el 2026-10-18, con 848 pruebas y 58 roturas a propósito, todas cazadas. Que
Claude encadene las tareas de una lista y sólo pare ante lo que es del usuario, **sin perder
seguridad**. **La base:** los agentes viejos de `.claude/agents/`, fuera; un *sandbox* sin red y
sin escape, y los permisos ampliados encima; un hook que impide comitear en `main`;
`settings.local.json` podado. **La regla**, en `CLAUDE.md` → *Cómo se trabaja*: una rama por
bloque, un commit por tarea, *(mecánica)* y *(pensar)*, cuándo se para y el ritual de cierre.
**La documentación:** `check:referencias`, lo cerrado a este fichero (`check:tareas` lo exige) y
la primera auditoría, con 7 afirmaciones falsas corregidas. **Compactar:** umbral a 500.000
tokens, *Compact instructions* y un hook que, tras compactar, trae rama, cambios y pendientes.
**La tanda de prueba** (cuatro pendientes viejas, seguidas): lo desconocido no hace nada,
`build:pages` vigila el fondo del manifiesto, fuera `CarpetaRecorrible` y `NoteList` → `ItemList`.
De ella, tres ajustes a la regla. **Deuda:** la lista de `test/storage/blobs/` por pasar y ver el
umbral en una sesión nueva (en `TAREAS.md`).
Commits clave: `71c7bac` (el *sandbox*), `3fac90d` (el hook de `main`), `826bd10` (la regla),
`ecb4734` (`check:referencias`), `b766ed3` (compactar), `3abee67` (la regla ajustada), `c1aad28`
(la auditoría).

### Fase 10 — Funcionalidades nuevas: ocultos, reordenar, selección en el lienzo, texto, y Markdown ✅ CERRADA el 2026-11-03

Decidida el 2026-10-18 a partir de una lista que el usuario trajo de usar la app, y cerrada con
1349 pruebas y 199 roturas a propósito, todas cazadas. **Contextos:** ocultos (`hidden` ⊆ `items`)
y reordenar en bloque con el `⠿`. **Lienzo:** un modo de seleccionar junto a la mira, mover el
grupo en una acción, avanzar junto al borde y borrar lo marcado con una papelera; **un solo tipo
de nodo**, texto o enlace entero, con la primera migración de verdad (1→2). **Editor:** sólo la
línea activa se edita, se selecciona y copia de corrido, un subconjunto de Markdown con enlaces
internos por id, la burbuja, «Enlazar…», el enlace como bloque, las marcas escondidas y ordenar
líneas con `move`, la novena operación. **El calendario:** eventos y rutinas en el core, como
quinta vista y como ventana, con la gráfica de semanas. **Ventanas** como pestañas, y el estado
de la UI en un objeto que viaja en la copia v2. **Herramientas:** `check:roturas` de ~40 a ~2 min.
El móvil, pasado por el usuario el 2026-11-03. La auditoría de cierre halló 15 afirmaciones falsas
y 5 dudosas, corregidas. **Deuda:** tres detalles de los enlaces en *Sin decidir*, partir
`DiagramCanvas.ts` y si la Fase 10.2 reabre «Sin Markdown en el lienzo» (en `TAREAS.md`).
Commits clave: `6b5329d` (ocultos), `1023db8` (reordenar), `36bce45`–`38d905d` (Markdown),
`b98c6f3`–`76513b1` (calendario), `fcedb9a` (`move`), `67fb919` (pestañas), `adafa1f` (nodo
único), `cd05b4c` (roturas rápidas), `5ea9dbd` (borrar lo marcado).

---

### Fase 10.1 — Herramientas: el revisor, el verificador, el formateador y las roturas aparte ✅ CERRADA el 2026-11-05

Decidida el 2026-10-18 y hecha el 2026-11-05 en la rama `fase-10-1`, con 1349 pruebas y 200 roturas,
todas cazadas. **No cambia la app** salvo un arreglo de la tanda real. **Los filtros:** un subagente
puede usar el navegador del panel; el **revisor** (Opus, sólo lee) y el **verificador** (Sonnet,
pasa las listas sin tocar código), en `.claude/agents/`, cada uno probado con un fallo metido que
`check` deja pasar. Al verificador se le escapó el primero por la caché del panel: la ficha recarga
sin caché. Saldan la deuda C3 de la Fase 9. **Las roturas**, en una copia por pasada
(`tmp-roturas/<pid>/`, con su índice de git): van a la vez que `check` y enteras en cada tarea. El
revisor les vio dos fallos, y una rotura caducada por un recorte de `CLAUDE.md`. **Prettier**
3.9.10 a 120, sin punto y coma y sin los `.md`, dentro de `check`; el primer pase, solo (137
ficheros). **La tanda real:** el «+ Contexto» de ⚙ en inverso; las palabras cortadas en las pestañas,
descartadas por el usuario. **Ajustes que acepta:** el verificador sobre el cambio sin comitear y
sólo en los pasos que toca (las listas enteras, al cerrar la fase), y una parada tras plantear una
*(pensar)* de UI. **Desvío:** la tarea 6 se hizo con otro cómo que el acordado sin preguntar, y el
revisor lo marcó. **Deuda:** ninguna; queda *Sin decidir* importar en
`localStorage`, y aparcados elegir la carpeta de la copia y los extras de Android.
Commits clave: `4a3791a` (el panel), `6762c4e` y `ab4768d` (las roturas), `06202e1` (los agentes),
`24606f9`, `aaf473f` y `7f4b67b` (Prettier), `b3feff9` (el «+ Contexto»), `dd88575` (el recorrido).

---

### Fase 11 — Dos idiomas, español e inglés, y copiar casillas ✅ CERRADA el 2026-11-09

Pedida por el usuario el 2026-11-04 y hecha en la rama `fase-11`, con 1424 pruebas y 239 roturas,
todas cazadas. **Los textos:** unos 280, sacados de unos 20 ficheros de `src/ui/` a `src/ui/textos/`,
un objeto por idioma con el mismo tipo (si a `en` le falta uno, no compila), pedidos por su nombre al
usarlos; el core, sin tocar. **El idioma**, en ⚙ debajo de Pantalla, viaja en el `UiState`; de partida,
el del navegador, y cambiarlo recarga. Días y meses con `Intl`; los nombres por defecto, en el elegido
(«New Note»); el `manifest`, sin traducir. **Copiar y pegar casillas** con su marca y sus hijas, con
`insert` de varios bloques en el core. **Borrar y cortar una selección de varias líneas**, como en un
editor y sin confirmar (la opción A del usuario). **De paso:** ⚙ vuelve al recargar, como las demás
capas. **Las listas:** por decisión del usuario el 2026-11-09, **no se pasaron enteras**: sólo la del
editor (A–L y M15, en inglés, sin textos en español a la vista) y los pasos de cada tarea. Esa pasada
sacó G1, ↑ hacia una línea larga cae en su primera fila, que viene de antes de la fase. La auditoría
de cierre halló 8 afirmaciones falsas, corregidas; tres, del principio de no borrar sin confirmar,
que ahora recoge lo seleccionado como un texto.
Commits clave: `66dcbcc` (el planteamiento), `0b56e3c` (los textos en `es`), `34e01e7` (en `en`),
`62c363b` y `38d3b23` (elegir el idioma), `7f2cec0` (⚙ al recargar), `919dccc` (copiar casillas),
`88eadb7` (borrar una selección), `353c5c1` (exportar a Markdown, aparcada).

---

### Fase 12 — App Android autocontenida, con Capacitor ✅ CERRADA el 2026-11-11

Pedida por el usuario el 2026-11-04 y hecha en la rama `fase-12`, con 1492 pruebas y 280 roturas,
todas cazadas. **Las siete decisiones** del usuario (2026-11-10): sin `@capacitor/core`, por el puente
`window.Capacitor` y sólo desde `platform/`; las notas en OPFS, con el `DirectoryHandleBlobStore` de
siempre; la PWA sigue viva y las notas pasan con la copia; `.apk` a mano; una sola composición que
pregunta «¿estoy dentro de la app?»; el atrás, como el del navegador; exportar con «Compartir».
**La app:** Capacitor 8, el icono del «nerd» y la carga negra; el atrás escucha el puente y, sin
historial, saca la app; exportar dice «Copia enviada»; «Borrar todo» e importar vacían también OPFS.
**La *release***, firmada con una clave del usuario en `~/.elnotas/`, fuera del repo, con el Java 21
de Android Studio; una segunda se instala encima sin perder nada. **La copia automática**, en
`Documentos/ElNotas/`, como mucho cada 12 h y tres por instalación: tras reinstalar, Android no deja
tocar las de la vieja (lo vio el sondeo de la tarea 3), y el usuario eligió un nombre por copia.
**Las listas:** la de Android, entera en el móvil por el usuario; la de la copia y C7 de la manual,
por el verificador. **Aceptado tal cual:** la copia automática en Android 7–10, `allowBackup` y una
pulsación muerta del atrás tras recargar. La auditoría de cierre halló 12 afirmaciones falsas,
corregidas; una matiza el principio de la composición. **Deuda:** ninguna nueva.
Commits clave: `4ad5d08` (las decisiones), `5dc5948` (Capacitor), `9d427d1` (OPFS), `8080a47` (el
atrás), `5b0095e` («Compartir»), `c3de6e7` y `3433866` (el icono), `6abcdda` (la *release*),
`022707a` (la copia automática).

## Tareas sueltas terminadas

- **Fase 10, tarea 1: ocultos por contexto** 2026-10-24, rama `fase-10` (`6b5329d`): `Context.hidden`
  ⊆ `items`, ocultar y mostrar, la fila «Ocultos (n)»; `hydrate` y `schema.ts` tiran lo que no esté en `items`.
- **Fase 10, tarea 2: reordenar en un contexto** (`1023db8`, `618ad5b`): con el `⠿` del modo selección,
  lo marcado se mueve en bloque y en su orden; en el General no hay `⠿`. El móvil, pasado el 2026-11-03.
- **Fase 10, tarea 3: selección de nodos en el lienzo**: un modo junto a la mira, el rectángulo marca, el
  grupo se mueve en una acción, y todo arrastre de nodos avanza junto al borde. El móvil, pasado el 2026-11-03.
- **Fase 10, tarea 6: Markdown en pantalla** (6a `36bce45` a 6g `38d905d`): negrita, cursiva, título y
  enlaces web e internos; la burbuja, «Enlazar…», el enlace como bloque y las marcas escondidas en la línea
  activa. El móvil, pasado el 2026-11-03; tres detalles, en *Sin decidir*.
- **Fase 10, tarea 4: seleccionar y copiar texto** 2026-10-24 (`17ddeb6`, `67102cd`): sólo la línea activa se
  edita, el resto se selecciona de corrido y se copia como texto plano; el usuario lo probó en su móvil.
- **Fase 10, tarea 7: el calendario** 2026-10-29 (7a `b98c6f3` a 7n `76513b1`; los retoques, hasta `032c014`):
  `Day` y `Time` como texto con sus cuentas puras; eventos y rutinas en el core y en el guardado
  (`events/`, `routines/`), el calendario como quinta vista y como ventana, el mes con `*` en los días con
  eventos, y las rutinas como tabla donde la fila tocada pinta sus días con borde brillante. **Los grupos de
  eventos**, hechos en la 7f, se quitaron en la 7m por decisión del usuario. Los pasos del móvil, pasados por el usuario el 2026-11-03.
- **Fase 10, tarea 8: la documentación** 2026-10-29 (`ea46ee8`, `e9ce575`): `CLAUDE.md` y `ARCHITECTURE.md` recogen
  el texto, las capas, los ocultos, reordenar, el calendario y la excepción de los enlaces; la auditoría halló 22 puntos.
- **Fase 10, tareas 9 y 10: enlazar eventos y rutinas** 2026-10-30 (`46e04c0`): «Enlazar…» ofrece también
  eventos y rutinas; un evento abre el calendario en su hoja de edición, una rutina la pestaña Rutinas con su fila
  tocada. Una casilla cuyo texto es sólo un enlace a rutina es un atajo: marca o desmarca **hoy** con
  `set-routine-day` y se ve según los días de la rutina (nada se guarda en la nota). Sin cambios en el core.
- **Fase 10, tarea 9: el estado de la UI en un objeto** 2026-11-02: fósforo, ventanas, encuadres, orden de las
  rutinas y pestaña del calendario (que ahora se guarda), en `elnotas:ui` con un solo adaptador; fuera los cuatro
  viejos y sus claves, que se borran al arrancar. La copia pasa a la versión 2 con `uiState`; una v1 importa sólo notas.
- **Fase 10, tarea 10: rutinas con un clic y doble clic, y el mes quieto** 2026-11-03: un clic en el nombre toca la
  rutina y el doble clic (o Intro) abre su hoja y la deja tocada (`nameTap`); en una archivada, sólo el doble. En
  Rutinas los días del mes no hacen nada (`daysOpenSheet`), y el cumplido de otro mes, borde sin resplandor.
- **Fase 10, tarea 11: la gráfica de semanas de una rutina** 2026-11-03: en Rutinas, `%`/`▦` cambia el mes por la
  gráfica de la tocada (días cumplidos por semana, de 0 a 7, con la meta discontinua); zoom a lo ancho con la rueda y
  dos dedos (`chartAxis`), y el modo y el tramo de cada rutina, en `routineCharts` del `UiState`. Eventos, siempre el mes.
- **Fase 10, el doble clic en toda la fila de una rutina** 2026-11-03, a petición del usuario: el toque y el doble
  toque (`rowTap`, antes `nameTap`) se escuchan en toda la fila, menos en las casillas de los días, que sólo marcan.
- **Fase 10, el sitio del mes, fijo** 2026-11-03, a petición del usuario: la rejilla reserva siempre seis filas y la
  gráfica se apila encima del mes tapado, con su mismo alto: Eventos | Rutinas ya no se mueve.
- **Fase 10, tarea 12: ordenar las líneas de una nota** 2026-11-03: `move`, la novena operación, lleva varias
  líneas con sus hijas, juntas y en orden de lectura, a una `Position` (con `before`, su cuarto caso); con un texto,
  sólo a la raíz. En pantalla, «⠿ Ordenar»: tocar elige, se arrastra por el `⠿`, la profundidad la da el dedo y una
  raya enseña dónde cae (`lineOrder`, `orderMode`). El móvil, pasado por el usuario el 2026-11-03.
- **Fase 10, tarea 13: las ventanas como pestañas** 2026-11-03: una fila de pestañas sobre la vista ventanas, con
  símbolo por tipo, la activa en vídeo inverso y su ✕, y un «+» al final; todas iguales,
  también el General y el calendario (`addWindow`, `closeWindowAt`). Fuera los ◀ ▶ y las fichas de ⚙. El móvil, pasado por el usuario el 2026-11-03.
- **Pestañas más estrechas** 2026-11-04, a petición del usuario: a lo sumo 6,25rem, para que quepan tres a 375 px.
- **La barra de la nota, sólo con símbolos** 2026-11-04, a petición del usuario: ☐ ↳ ⠿ ✕ y, para enlazar, una
  cadena en SVG (ningún carácter monocromo la tiene), con su nombre en `aria-label` y `title`, en un renglón
  que se desliza en vez de saltar de línea.
- **Tarea 15b de la Fase 10, un solo tipo de nodo** 2026-11-03, rama `nodo-unico`: el nodo es posición,
  «hecho» y texto con Markdown; fuera el tipo, el nodo-nota, `loseNote`, «Nota perdida» y `addNoteNode`, y
  `delete-note` ya no toca los diagramas. La primera migración real, 1→2 (`nodoUnico`): un nodo-nota pasa a
  `[nombre](#id)`, o a «Nota perdida» o «Nota ilegible» (el arranque le dice qué es ilegible con `refOf`).
  `buildLink` baja al core para escapar igual. Hasta la 16, el lienzo enseña el nombre de la nota de un nodo
  que sólo la enlaza y la abre al tocarlo (`soleLink`). Probada con un esquema 1 escrito a mano
  (`test/platform/web/esquemaUno.ts`), arrancado y en una copia v1 importada.
- **Tarea 16 de la Fase 10, el nodo-enlace** 2026-11-04, rama `nodo-unico`: en el lienzo no se ve ni se escribe
  Markdown. `nodeContent` lee un nodo como texto (sin las barras de escape) o como un enlace entero, que enseña el
  nombre de ahora de lo enlazado, o su texto si es una web o está roto; con la raya gruesa, y apagado si está
  roto. Un toque abre nota, diagrama, evento, rutina o web; «Editar» enseña sólo lo que se ve, escapa al
  guardar y no sale en un enlace a algo de la app. El lienzo recibe los cuatro `onOpen…`.
- **Tarea 17 de la Fase 10, poner, cambiar y quitar el enlace de un nodo** 2026-11-04, rama `nodo-unico`: el menú
  de crear es Texto, Enlazar… y Nota nueva («Nota existente» se va: la hoja de enlazar ya trae las notas); el de un
  nodo, Enlazar… en uno de texto, y Cambiar enlace y Quitar enlace en un nodo-enlace. Es la hoja de las notas, en una
  segunda hoja del lienzo: el cierre de la de los menús, que llega después, vaciaría la misma. Sin texto, el
  enlace toma el nombre o el host (`linkNodeText`); quitarlo deja lo que se veía (`unlinkedNodeText`).
- **Sin «Nota nueva» en el lienzo, y el lienzo de una ventana cabe** 2026-11-04, rama `nodo-unico`: el menú de
  crear queda en Texto y Enlazar… (`createNoteForDiagram`, fuera); con un diagrama, la vista ventanas es una
  columna del alto de la pantalla y la mira y seleccionar ya no salen cortadas.
- **Borrar lo marcado en el lienzo** 2026-11-04, rama `nodo-unico`: en el modo de seleccionar, una papelera junto
  al botón, apagada sin marcados, como la de Ordenar en las notas; pregunta con hoja y borra con una acción
  nueva, `remove-nodes` (`removeNodes`, con las líneas que tocan a cualquiera). `removeNode` es ya uno de ellos.
- **`check:roturas` en ~2 min, no ~40** 2026-11-04, rama `nodo-unico`: se compila una vez; cada rotura traduce a
  JS sólo el fichero roto (`transpileModule`, sin mirar tipos) y pasa sólo su fichero de pruebas, el espejo o
  el de `pruebasEn`. Cierra la idea aparcada de acelerarla; generar las roturas solas sigue descartado.
- **Tarea 15a de la Fase 10, un arranque que migra de verdad** 2026-11-03, rama `arranque-que-migra`: con
  migraciones aplicadas, `boot` guarda las entidades que cambian —cada una esperando su revisión— y sólo
  después apunta la versión; cortado a medias, el siguiente arranque repite sobre la mezcla, y por eso
  una `Migration` tiene que poder pasar dos veces. El ensayo y la importación pasan por ahí. Probado con
  una migración de prueba (`test/platform/web/migracionDePrueba.ts`), cortada en las dos mitades; que
  `schema.ts` acepte la forma vieja depende de la forma, y va con la 15b.
- **Tarea 14 de la Fase 10, borrar en «⠿ Ordenar»** 2026-11-03, rama `borrar-en-ordenar`: una papelera
  dibujada en la barra, sólo con el modo y apagada sin nada que borrar; la hoja «¿Borrar N líneas?» y una
  sola acción. `remove` acepta varias, y una casilla se va con todo su árbol, por decisión del usuario
  (antes, con hijas era no-op); `linesToDelete` cuenta lo mismo. Recortar al portapapeles, descartado: pegar junta las líneas en una. Lista W del
  editor, pasada en el panel a 375 px.
- **Compactar antes, de verdad** 2026-10-24, rama `fase-10`: `autoCompactWindow` sí actúa; el
  indicador cuenta sobre esa ventana y compacta al agotar su hueco libre. A 283.000, por el usuario,
  para compactar hacia los 250.000.
- **Exportar e importar las notas (JSON)** ✅ 2026-10-12, rama `feat/backup`, 803 pruebas: en ⚙ →
  Datos, sustituye todo tras un ensayo; su lista, pasada en la Fase 9 (C5). `9e1288e`.
- **Ventanas, hueco y encuadre** ✅ 2026-10-13, 828 pruebas: ⚙ crea lo mismo que el «+», tocar el
  hueco de la nota, el encuadre recordado (`elnotas:framing`) y la mira. `61fb9e6`.
- **Volver a lo abierto al recargar** ✅ 2026-10-13, 844 pruebas: `elnotas:capas` en `localStorage`;
  su lista, `VERIFICACION-MANUAL-CAPAS.md`, validada en el móvil. `42ce609`.
- **Pasar de Node 20 a uno con soporte** ✅ 2026-10-13: la 26, en la Fase 9 (A2). `018d576`.
- **Que `CLAUDE.md` no vuelva a llenarse de lo que caduca** ✅ 2026-10-17: `check:arquitectura`
  falla con más de 300 líneas, una fecha o un recuento de pruebas. `ddb542a`.
- **Que una posición o una acción desconocidas no hagan nada** ✅ 2026-10-18, rama `fase-9.1`:
  `satisfies never` y devolver lo recibido en `insert` y en el reducer; dos pruebas, tres roturas.
- **El porqué de «carpetas con `tsconfig`, no monorepo»** ✅ 2026-10-18: vale el de
  `ARCHITECTURE.md` §8.1, por decisión del usuario.
- **Quitar `CarpetaRecorrible`** ✅ 2026-10-18 (`689cbbd`): `values()` ya viene en `lib.dom`. **Segunda
  excepción** a repasar la lista entera: el usuario dio por buena la pasada con OPFS (A, B y D).
- **Los colores de la app, repetidos fuera de `base.css`** ✅ 2026-10-18, rama `fase-9.1`: `build:pages`
  falla si el `background_color` del manifiesto no es el `--ground`; con su rotura.
- **Renombrar `NoteList`** ✅ 2026-10-18, rama `fase-9.1`: ahora `ItemList`, la palabra del dominio
  (`Context.items`, `ItemRef`), elegida por el usuario.
- **`npm test` no puede pasar en falso** ✅ (`475a585`): `require-tests.mjs` y `clean-tmp-test.mjs`.
- **`check:purity`** ✅ (`2abaaaf`): el reloj y el azar en el core, quitando comentarios y cadenas.
- **Las pruebas, a `test/`, espejo de `src/`** ✅ (`61fe72a`), con las mismas 314. §8.3.
- **Tipo explícito en todo `src/`** ✅ (`2f74a06`), con la **primera excepción** a repasar la lista
  de `DirectoryHandleBlobStore.ts`: mismo código una vez quitados los comentarios, medido por sha256.
- **Las cabeceras del código, cortas** ✅ (`3135831`, 2026-09-19): de 1035 a 328 líneas. §8.7.
- **`.js` en los imports relativos y `check:extensiones`** ✅ (`1037ea1`). §8.2.
- **`npm run build:web` e `index.html`** ✅ (`473f566`): `src/` a `dist/web/` en ESM, sin bundler.
- **Una declaración sin tipo en `test/ui/editor.test.ts`** ✅ (`5e49a5a`, 2026-09-29).
- **Archivar rutinas, de la presentación** (2026-10-30): `Routine` ya no lleva `archived` ni existe `set-routine-archived`; lo archivado es una lista de ids en `elnotas:calendario-orden` (`CalendarOrder.archived`), por dispositivo y dentro de la copia. Los enlaces de una nota ofrecen también las archivadas.
- **El «+ Contexto» de ⚙, en vídeo inverso** (2026-11-05, Fase 10.1, la primera tarea con el revisor y el verificador): como el «+ Contexto nuevo» de la hoja; T3 de la lista del terminal pasa en los tres fósforos.
- **Eventos sin «hecho»** (2026-11-02): `CalendarEvent` pierde `done` y el core `set-event-done`; fuera la casilla, el tachado, el asterisco atenuado y el atajo de casilla a un evento (el de rutina sigue). Los eventos son citas, no tareas; lo guardado con `done` quedaría ilegible (no había ninguno).
- **Retoques de uso, 1: los eventos pasados, plegados en la hoja de enlazar** (2026-11-15, rama `retoques-de-uso`):
  `linkChoices` da `pastEvents` aparte, y la hoja los pone bajo «▸ Eventos pasados (N)», cerrada cada vez que se
  abre; en la nota y en el lienzo. El orden, el de la lista de eventos del calendario. P15 de la lista del editor.
- **Retoques de uso, 2: la columna de hoy, más clara en la tabla de rutinas** (2026-11-15): fondo suave en la
  cabecera y en la casilla de hoy de cada fila, un tono más en la fila tocada o levantada; de paso, la cabecera
  lleva el borde lateral de las filas y sus columnas caen justo encima. E1b de la lista del calendario.
- **Retoques de uso, 3: pegar casillas con el «Pegar» del menú del móvil** (`4c1cea6`; cerrada el 2026-11-26):
  si el `paste` no le da el texto al editor, `strayPaste` recoge la línea con saltos en el `input` y en el
  `compositionend`; `pastedLines` acepta espacios duros, marcas invisibles y cualquier salto. M10b, en el móvil.
- **Retoques de uso, 4: los días de las rutinas, deslizables hacia atrás** (`4af0b04`; cerrada el 2026-11-26): arrastrando de lado sobre
  los días la tabla corre día a día hacia el pasado, con tope en la semana de hoy; raya entre domingo y lunes; la
  cuenta, siempre la de la semana de hoy; sin mes en la cabecera; no se guarda, y vuelve a hoy al dejar de verse
  (`shownWeek`, `draggedBack`, `isDaySwipe`). El dominio no cambia. *Decidido por el usuario.* E3 a E3e; E3b y
  E3e, también con el dedo.
- **G1: ↑ ↓ por la columna que se ve** (2026-11-10, tras cerrar la Fase 11, deuda que sacó su pasada): el salto
  entre líneas mide en pantalla en vez de contar letras; ↑ hacia una línea larga cae en su última fila. Sin
  medida, como antes. Sin prueba en Node: el paso G1 de la lista del editor, ampliado. Donde una fila se
  parte, la Selection API no dice en cuál se pinta el cursor: se le pregunta al navegador con `modify`.

- **Retoques tras usar la app, 1: el atrás quita «⠿ Ordenar»** (`493b986`, 2026-12-28, rama `fase-13`).
- **Retoques tras usar la app, 2: espacio bajo la última línea**, para que el teclado no la tape (`6273136`).
- **Retoques tras usar la app, 3: lo vacío con el nombre por defecto de cualquier idioma se borra al salir**, salvo si es ventana (`1b65a4f`).
- **Retoques tras usar la app, 4: la papelera de un contexto borra lo que sólo está ahí** y quita lo que está en otro (`abb859c`).
- **Retoques tras usar la app, 5: el mes del calendario se pasa deslizando** (`5dff83f`).
- **Retoques tras usar la app, 6: «Enlazar» también crea** nota, diagrama, evento o rutina, en el contexto de la ventana activa (`ba85d02`). P16–P21 del editor, F14–F16 del lienzo.
- **La línea que se escribe, por encima de la barra de la nota** (2026-12-29): al bajar solo, el navegador la dejaba tras la barra; Y3 del editor.

## Descartadas

- ❌ **Un guardián para la regla de tipos explícitos**: no caza ningún fallo, sólo hace que un
  diff se lea mejor; la regla se queda y su comprobación no. El criterio, en `ARCHITECTURE.md` §2.4.
- ❌ **Que «contexto» y «diagrama» quepan enteras en las pestañas** (Fase 10.1), 2026-11-05: les
  faltan 2 px en la inactiva y unos 19 en la activa, por su ✕; al usuario no le parece un problema.
- ❌ **`check:fronteras` de lista negra a lista blanca** (Fase 9, B3), 2026-10-13: sobreingeniería.
- ❌ **Ramas, *pull requests* y CI en los PR** (Fase 9, C4), 2026-10-13: no hay `push` a otras ramas.
- ❌ **Un adaptador de Google Drive**, 2026-10-12: guarda ficheros, y manda el modelo (*La nube*).
- ❌ **Los enlaces del texto en el core** (Fase 10, tarea 5), 2026-10-24: pasarlos a «perdido» al
  borrar costaba mucho; un enlace roto se ve roto en pantalla y vuelve si vuelve lo que señalaba.
- ❌ **La Fase 10.2, formato en los pósits del lienzo**, 2026-11-04: al usuario sólo le importaba el
  enlace, ya hecho en la Fase 10; se queda «Sin Markdown en el lienzo».

## Decisiones cerradas

- **Las siete de la Fase 1**: (a), (c) y (g) por eliminación; (b) `remove` de una casilla con hijas
  es no-op; (d) tres casos de `Position`; (e) dos primitivas; (f) ocho operaciones.
- **Del editor (Fase 4)**, 2026-09-20: anidar actúa en la siguiente, las cuatro esquinas del
  teclado, `WritingMode`, el alcance de `onCorrupt` y `onError`, y `LocalStorageBlobStore`.
- **De la navegación y el alcance (Fase 4)**, 2026-09-27: sin bundler, ventanas en `localStorage`
  (opción C), «Mover a…» mueve, se recuerda la ventana activa y una nota vacía se mantiene.
- **Al construir el editor y las ventanas (Fase 4)**, 2026-09-29: `.js` en los imports, «☐ Casilla»,
  Intro con `after`, ventanas sin aviso al fallar y nombres repetidos.
- **De los Diagramas (Fase 5)**, 2026-10-03: lienzo libre, multigrafo, «Nota perdida», «doble = menú
  o crear», la nota nueva en todos los contextos del diagrama y la fase en tres.
- **⚙ crea lo mismo que el «+», y el encuadre se recuerda** en el dispositivo, 2026-10-13.
- **Escritura condicional con `revision`** ante dos pestañas, 2026-10-03: ante `stale`, Recargar. §6.5.
- **`schemaVersion` es el mecanismo de migración** y vive en `StorageAdapter`, no en `AppState`. §6.1.
- **El arranque tenía dos fases**: la mitad pura en la 2 y `boot.ts` en la 4 (`473f566`).
- **La Fase 3 se verifica a mano**, con una lista escrita y sin runner de navegador. §6.3.
- **Los casos de uso devuelven la entidad protagonista, o `null`** (`646f44f`, 2026-09-19): no es
  `Result` ni undo; las lecciones de sus pruebas, en `test/core/app/useCases.test.ts`.
- **Conservar las referencias a lo ilegible** cuando `onCorrupt` se salta una nota (`17278d9`). §6.5.
- **Las reglas `deny` sobre carpetas que ya no existían**, quitadas el 2026-10-03 (`a5da04e`).
- **Borrar una rama de casillas** no se construye: se borran una a una, 2026-10-03. §5.
- **Snabbdom se reabre por fallos de sincronizar el DOM**, no por tamaño, 2026-10-03.
- **Las fichas de agentes, desfasadas**: borradas los cuatro, 2026-10-18 (Fase 9.1, tarea 1).
- **La lista manual de la Fase 3** vive junto a sus pruebas, con sus pasadas en una hoja.
- **El `manifest.json` lleva sólo `{ schemaVersion }`**, sin índice. §6.1.
- **`CompositeStorage` y el outbox**, desaparcados el 2026-10-12: un sincronizador, en *La nube*.
- **El editor de grafos de los Diagramas**, desaparcado el 2026-10-03: fue la Fase 5.
- **Tres de la Fase 10, dadas por buenas**, 2026-10-24: en el modo de seleccionar del lienzo un
  toque marca o desmarca el pósit; «Salir» y cambiar de ventana cierran antes el modo abierto; lo
  seleccionado de una nota, en vídeo inverso.
- **El sync entre dispositivos**, diseñado el 2026-10-12 con la copia en conflicto (*La nube*).
- **La nube, aparcada** el 2026-11-04: la copia de seguridad basta por ahora (*Ideas aparcadas*).
- **Los shells de Capacitor y Tauri**, desaparcados el 2026-11-04: las fases 12 y 13, autocontenidas.
- **La copia automática en Android 7 a 10**, aceptada el 2026-11-11 tal cual: sin el permiso de
  escribir en Documentos falla, y lo dice la línea de ⚙; las notas y «Exportar copia» van igual.
- **Las notas de `localStorage` al cambiar de destino** (deuda de la Fase 4): se migran con la copia
  de seguridad; las de la PWA pasaron así a la app de Android el 2026-11-11.
- **`allowBackup` se queda** en la app de Android, 2026-11-11: si Android devuelve los datos al
  reinstalar, vuelven las notas, a cambio de alguna copia automática vieja que ya no se borra.
- **OPFS es composición, no adaptador** (la pregunta abierta de la Fase 3), cerrada por la Fase 12: es
  el mismo `DirectoryHandleBlobStore` con otro handle, y así lo usa la app de Android.

## Hitos

- **Versión 1**, 2026-10-13, etiqueta **`v1.0.0`** (`4a3b708`), con 828 pruebas: las fases 0 a 8 y
  las dos tandas sin fase.
- **Versión 1.1**, 2026-10-13, etiqueta **`v1.1.0`** (`0558b4a`), con 844 pruebas: la 1 más volver a
  lo abierto al recargar.
- **Versión 1.2**, 2026-11-03, etiqueta **`v1.2.0`**, con 1349 pruebas: la Fase 10 entera —ocultos,
  reordenar, Markdown y enlaces, el calendario, las pestañas, ordenar líneas y el lienzo con
  selección y un solo tipo de nodo—.
