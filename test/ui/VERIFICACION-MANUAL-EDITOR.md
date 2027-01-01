# Verificación manual del editor (Fase 4 · Notas)

**Esto no es documentación de diseño: es un procedimiento**, como su vecina
`VERIFICACION-MANUAL.md`, que cubre Fase 4 · Contextos. Es el punto 10 del criterio de cierre de
Fase 4 · Notas.

## Por qué existe

Lo que el editor **decide** está probado en Node, fila a fila contra las tablas del teclado
(`test/ui/editor.test.ts`). Lo que no se puede probar ahí es **el tacto**: que el cursor no salte,
que el teclado del móvil haga lo mismo que el del ordenador, que los botones de la barra no cierren
el teclado. Probando a mano ya salieron dos fallos que ninguna prueba veía: la barra usaba un cursor
viejo, y partir una línea la dejaba con el texto antiguo en pantalla.

## Cuándo hay que volver a pasarla

- antes de cerrar Fase 4 · Notas;
- al tocar `src/ui/NoteEditor.ts`, que es donde viven el teclado y el cursor;
- al probar un navegador o un teclado de móvil nuevos.

**Cada pasada se anota abajo, debajo de la anterior.**

## Reglas al ejecutarla

> **Si algo no se puede provocar en ese navegador, se anota eso mismo.**

> **Se anota el commit, y qué ficheros llevaba sin comitear**, como dice `test/PASAR-LAS-LISTAS.md`.

> **Un comportamiento raro no es un fallo si está anotado abajo como conocido.** Se marca igual,
> pero con un «conocido»: lo que interesa es si se aguanta.

---

## Preparación

La misma que `VERIFICACION-MANUAL.md` (compilar con `npm run build:web`, servir, abrir por
`localhost` o, en el móvil, por la IP). Las secciones J–L, X5 y X6 usan la consola y sólo se
pasan en escritorio; J, X5 y X6 necesitan abrir la app con **`?depurar`** al final de la dirección.

Para cada sección, una nota nueva con el **pergamino grande** vale: nace vacía y se entra en ella.

---

## A. Abrir y salir

- **A1.** Tocar una nota de la lista la abre; **Intro** con el foco en la fila, también.
- **A2.** La cabecera lleva **sólo el título**, sin ⚙. Tocar el título lo renombra.
- **A3.** Abajo, la barra, sólo con símbolos: **☐**, **↳** (apagado), la cadena de enlazar, los romanos **I II III** y los **bastos** (sección V).
- **A3b.** Bajar del todo, en una nota vacía y en una de unas 60 líneas: la barra **toca el borde de
  abajo**, sin una franja de fondo debajo; la última línea se ve entera encima de ella, y la vacía
  no se desliza. Lo mismo en una ventana de tipo nota (sección I).
- **A4.** **✕ Salir** y el **atrás** (en Android, el del sistema) vuelven a **la misma ventana**.
- **A5.** Recargar con la nota abierta vuelve a la nota (las capas).

## B. Escribir sin perder nada

- **B1.** En una nota vacía, tocar **en cualquier sitio de la nota** —en «Toca para escribir» o en
  el hueco de debajo, hasta la barra— crea la primera línea y deja el cursor en ella. Igual en una
  ventana de tipo nota.
- **B2.** ⚠️ **La importante: escribir deprisa.** En una casilla **anidada**, escribir dos o tres
  frases largas seguidas, sin parar. El cursor **no salta**, no se pierde ninguna letra y no se
  duplica ninguna. (El guardado va por debajo mientras tanto.)
- **B3.** Recargar: lo escrito está.
- **B4.** **Tab** mete un hueco de tabulación dentro de la línea; no anida nada.
- **B5.** En una nota con líneas, tocar **el hueco de debajo de la última** deja el cursor **al
  final de la última que se ve**, aunque sea una hija anidada; 📱 se abre el teclado. Tocar una
  línea sigue dejando el cursor donde se toca.

## C. Intro

| | Estado | Dónde | Tiene que pasar |
|---|---|---|---|
| **C1** | casilla apagada | al final de un texto **en medio** de la nota | texto nuevo **justo debajo**, no al final de la nota |
| **C2** | casilla apagada | al final de una casilla anidada | texto nuevo debajo de **su casilla de la raíz** |
| **C3** | casilla encendida | al final de un texto | casilla debajo |
| **C4** | casilla encendida | al final de una casilla | casilla hermana, al mismo nivel |
| **C5** | encendida + anidar | al final de una casilla | casilla **hija**, y anidar **se apaga solo** |
| **C6** | encendida + anidar | al final de un texto | casilla hermana, y anidar **sigue armado** |
| **C7** | cualquiera | en medio de una línea | la parte; la mitad de abajo nace de la clase del interruptor |
| **C7b** | casilla apagada | en medio de una casilla **anidada** | la parte; la mitad de abajo sale como **texto** a la raíz, debajo de su casilla de la raíz |
| **C8** | encendida + anidar | en medio de una línea | la parte **sin anidar**, y anidar sigue armado |

## D. Retroceso al principio de una línea

- **D1.** En una **casilla de la raíz**: la primera pulsación **quita el cuadradito**; la segunda
  **une** con la de arriba. El cursor queda en el punto de unión.
- **D2.** En una **casilla anidada**: une directamente, con una sola pulsación.
- **D3.** En la **primera hija**: une con su madre.
- **D4.** Entre **dos textos normales**: une.
- **D4b.** Un texto justo debajo de una casilla **con hijas**: une con **la última hija**, la línea
  que se ve encima, no con la casilla.
- **D5.** En la **primera línea** de la nota, y en una **casilla con hijas**: no hace nada.
- **D6.** En cualquier otro sitio de la línea, borra la letra anterior como siempre.

## E. El interruptor y anidar

- **E1.** Encender **☐ Casilla** con el cursor **al principio** de un texto: la línea entera pasa a
  casilla. **En medio**: se parte y la mitad de abajo es casilla. **Al final**: aparece una casilla
  vacía debajo.
- **E2.** Apagarlo en una casilla de la raíz: vuelve a texto. En una casilla anidada: sigue siendo
  casilla (un texto no cabe ahí), pero el interruptor se apaga.
- **E3.** Con la casilla apagada, **↳ Anidar** está desactivado.
- **E4.** Armado, el botón **se ve distinto** (borde discontinuo), y su nombre al pasar por encima es «Anidar armado». ¿Se entiende sin que
  nadie lo explique? *(Anotar la impresión: es una de las tres preguntas del editor, en `TAREAS.md`.)*
- **E5.** Pulsar los botones de la barra **no cambia de línea** el cursor, y en el móvil **no cierra
  el teclado**.

## F. Marcar

- **F1.** Tocar el **☐** marca y desmarca: la caja, de tinta, con el **✓** de tinta dentro, sin rellenarse. Una
  marcada sale **en tinta suave y tachada en carmín**.
- **F2.** **Ctrl/Cmd+Intro** con el cursor en una casilla la marca.
- **F3.** Con **Tab** hasta el ☐, **Espacio** lo marca.
- **F4.** Marcar una casilla **no marca a sus hijas**.

## G. Moverse

- **G1.** **↑ ↓** pasan a la línea de arriba o de abajo, conservando la columna si cabe; en una línea
  larga que ocupa varias filas, primero recorren sus filas. **↑** desde la línea de debajo de una
  larga cae en su **última** fila, y **↓** desde la de encima, en la primera, en la columna que se
  ve. Igual desde una línea vacía, entre una casilla anidada y una de la raíz, y hacia una línea que
  empieza o acaba con un enlace guardado o lleva negritas; y con la larga partida en un espacio,
  ↑ a la columna 0 de su última fila (el cursor se pinta en ella, no al final de la de antes) y ↓
  con la columna más allá del final de su primera fila. Tras **Fin** en una fila que no es la
  última, ↓ va a la fila de debajo, sin saltarla. Al **principio de la última fila** de una larga
  (llegando con ↑, con **Inicio** o con un toque), un solo ↓ pasa a la línea de abajo; y con un
  toque tras el espacio del final de una fila partida, ↓ va a la siguiente, sin saltarla.
- **G2.** **←** al principio de una línea va al final de la de arriba; **→** al final, al principio
  de la de abajo.

## H. En el móvil *(sólo móvil)*

- **H1.** **Intro del teclado** del móvil hace lo mismo que en C (probar al menos C1, C3 y C5).
- **H2.** **Borrar** del teclado al principio de una línea hace lo mismo que en D1 y D2.
- **H3.** Con el **texto predictivo** o el autocorrector del teclado: escribir y aceptar una
  sugerencia no duplica ni pierde texto.
- **H4.** Tocar una palabra para poner el cursor en medio, y pulsar Intro: la línea se parte ahí.

## I. Ventanas de tipo nota

- **I1.** El **+** del final de la fila de pestañas → en la hoja, bajo «Notas:», elegir una nota. Aparece como
  pestaña, al final, y queda activa.
- **I2.** En esa ventana: las pestañas arriba, la cabecera con **el título, ▦ y ⚙**, el editor debajo y la barra **sin ✕ Salir**.
  Todo lo de B–G funciona igual.
- **I3.** Renombrarla por el título renombra la nota (se ve en el General).
- **I4.** Borrar esa nota desde el General (selección → Borrar): su ventana **desaparece en la
  misma sesión**.

## J. Un «marcar» que no cambia nada no toca la pantalla *(escritorio, con `?depurar`)*

Con una nota abierta que tenga una casilla **marcada en la raíz** (no anidada), en la consola:

```js
const { store, useCases } = window.elnotas
const nota = Object.values(store.getState().notes).find((n) => n.name === "NOMBRE DE LA NOTA")
const casilla = nota.content.find((c) => c.type === "checkbox" && c.checked)
let cambios = 0
new MutationObserver((m) => { cambios += m.length })
  .observe(document.querySelector(".vista-nota"), { subtree: true, childList: true, characterData: true, attributes: true })
useCases.setChecked(nota.id, casilla.id, true)   // ya lo estaba
setTimeout(() => console.log("cambios en pantalla:", cambios), 700)
```

- **J1.** `setChecked` devuelve `null`, y a los 700 ms dice **`cambios en pantalla: 0`**.

## K. El aviso de que no se guarda *(escritorio)*

- **K1.** En la consola:

  ```js
  Storage.prototype.setItem = function () { throw new DOMException("lleno", "QuotaExceededError") }
  ```

  y escribir algo en una nota. Al poco sale arriba, en rojo, **«No se están guardando los
  cambios»**, con el motivo. La app sigue funcionando.
- **K2.** Recargar: lo escrito después del aviso **no está** (es lo que el aviso dice), y lo de
  antes sí.

## L. Una nota con forma rota *(escritorio)*

- **L1.** En la consola, una nota que es JSON válido pero no es una nota:

  ```js
  localStorage.setItem("elnotas:blob:notes/rara.json", btoa(JSON.stringify({ id: "rara", name: "Rara", updatedAt: 0, revision: "r", content: "no es una lista" })))
  ```

  y recargar. La app arranca con el aviso que nombra `notes/rara.json`.
- **L2.** Quitarla (`localStorage.removeItem("elnotas:blob:notes/rara.json")`) y recargar.

---

## M. Seleccionar, copiar y pegar

Con una nota de un texto, una línea vacía, una casilla marcada con dos hijas, y otro texto. (Desde
la Fase 10 las líneas que no se escriben se ven **formateadas**, sección N. Desde la Fase 11, lo
copiado de una línea a otra va **como se guarda**: casillas con su marca, formato con sus marcas.)

- **M1.** Al abrir la nota, **ninguna línea tiene cursor**. Tocar en medio de una palabra pone el
  cursor **donde se tocó**, y sólo esa línea se edita. *(Con la consola.)*
  `document.querySelectorAll("[contenteditable]").length` vale **1**.
- **M2.** *(Escritorio.)* Arrastrar desde la mitad de la primera línea hasta la mitad de una hija:
  la selección va **de corrido**, cruzando la casilla, en **vídeo inverso** (también sobre texto
  formateado). ⚠️ Hacia arriba
  igual, y **la línea vacía también se pinta**: un hueco ahí era el fallo de la pasada 4.
- **M3.** ⚠️ Copiar (Ctrl/Cmd + C) y pegarlo **fuera de la app**, en un editor de texto: **una
  línea por renglón**, sin renglones vacíos de más, y **las líneas enteras**, aunque la selección
  empezara o acabara en medio. Cada casilla con su marca, `- [x] ` o `- [ ] `, y las hijas **dos
  espacios más adentro**; los textos, como se guardan, con sus `**` o `[](…)`. (Con la consola se
  puede lanzar el `copy` y leer el resultado, como en la pasada 3.)
- **M4.** *(Móvil.)* ⚠️ **Pulsación larga** en una palabra de una línea que no se está
  escribiendo: sale la selección del sistema, con sus **asas**, que **cruzan líneas**. *Copiar*,
  en su menú, copia como en M3.
- **M5.** Con algo seleccionado, **un toque sin arrastrar** en una línea la hace editable con el
  cursor ahí, y la selección se va. ⚠️ También tocando **encima** de lo seleccionado.
- **M6.** Intro, Retroceso al principio y las flechas, como en C, D y G: **la que se edita pasa a
  ser la línea a la que va el cursor**, y la anterior deja de serlo.
- **M7.** ⚠️ Copiar de la casilla marcada a su segunda hija (M3), ir al **final** del último texto y
  **pegar** (Ctrl/Cmd + V): aparecen **debajo** la casilla **marcada** y sus dos hijas **anidadas**,
  y el cursor queda al final de la última hija. Recargar: siguen ahí.
- **M8.** Pegarlo con el cursor **en medio** de un texto: la línea se parte, y lo pegado queda
  **entre las dos mitades**. Al **principio** de una línea con texto: entra **encima** de ella. En la
  **línea vacía**: ocupa su sitio, sin dejar una vacía de más.
- **M9.** Con el cursor al final de una **hija**, pegar dos casillas (copiadas de otra nota): entran
  como **hermanas** de esa hija. Pegar algo que lleve **un texto**: entra **debajo de su casilla de
  la raíz**, no entre las hijas.
- **M10.** Pegar **una sola palabra** (copiada de dentro de una línea): entra **dentro de la línea**,
  donde el cursor, como siempre. Pegar una lista de fuera con `- [ ] uno` y `- [x] dos`: salen
  **casillas**, la segunda marcada.
- **M10b.** *(Móvil, la PWA en Chrome.)* ⚠️ Seleccionar con las asas del sistema de una casilla a
  otra (alguna **marcada** y alguna **con hija**), **Copiar** en su menú, tocar el final de otra
  línea, mantener pulsado y **Pegar**: entran **casillas**, con su marca y su anidado, no líneas de
  texto que empiezan por `- [ ]`.
- **M10c.** *(La red, simulada desde la consola.)* Con el cursor **en medio** de un texto
  (`hola mundo`, tras `hola `), lanzar
  `document.execCommand("insertText", false, "- [x] uno\n  - [ ] hija\n- [ ] dos")`: el navegador lo
  mete en la línea sin pasar por `paste`, y aun así la línea queda **partida** en `hola ` y `mundo`
  con las **casillas** entre las dos mitades (`uno` marcada, con su hija), como en M8. En una línea
  **vacía**, ocupan su sitio. Recargar: siguen ahí, y ninguna línea guarda un salto dentro. Escribir
  normal, y pegar una palabra, **no** parten nada.
- **M11.** *(Escritorio.)* ⚠️ Seleccionar desde la mitad del primer texto hasta la mitad de la
  **segunda hija** y pulsar **Supr**: se va sólo lo seleccionado, como en un editor de texto. El
  primer texto se queda con lo de antes y se le une lo que queda de la hija; la vacía, la casilla y
  la primera hija se van; el cursor, donde empezaba la selección. Recargar: sigue así. Con
  **Retroceso**, igual.
- **M12.** Seleccionar desde la mitad de un texto hasta la mitad de **una casilla con hijas** y pulsar
  Supr: la casilla **no se une**, sólo pierde lo seleccionado, y sus hijas siguen debajo. Hasta la
  mitad de **la primera hija**: la casilla se queda **vacía**, con la segunda hija.
- **M13.** ⚠️ **Cortar** (Ctrl/Cmd + X) de una línea a otra: la nota queda como en M11, y pegarlo
  (Ctrl/Cmd + V) en otra línea devuelve las líneas, con su marca y sus hijas, como en M7. Cortar un
  trozo **dentro de la línea que se escribe** lo corta el navegador, como siempre.
- **M14.** Con una línea `a **Pan**` y debajo `[Sal](#…) y fin` (un enlace a otra nota), seleccionar
  desde la mitad de «Pan» hasta la mitad de «Sal» y pulsar Supr: queda **una** línea con «Pan»
  **partido y aún en negrita** y **el enlace «Sal» entero**, que no se parte, sin `**` ni `](`
  sueltos a la vista.
- **M15.** ⚠️ Con líneas seleccionadas, abrir la hoja del enlace (🔗) o ⚙ encima, y pulsar Retroceso
  y Supr ahí (también dentro de un campo de texto): **la nota de debajo no cambia**. Cerrar la capa:
  siguen todas.

## N. Formato de las líneas

Las líneas que **no se escriben** se ven formateadas; **la activa, en crudo**. Con una nota nueva
y, en cada línea, uno de estos textos (la consola es la de la sección M):

```
una **negrita** y una *cursiva* y \*suelta\*
# Un título
mira [la web](https://example.com) o www.example.com.
**sin cerrar y *esta tampoco
```

- **N1.** Al abrir la nota, ninguna línea está activa y todas se ven formateadas: la **negrita**
  **más gruesa**, la *cursiva* inclinada, **sin ver los `**` ni los `*`**; el título
  (`# `) en **versalitas, con la inicial en carmín**, algo mayor, con una **raya debajo** y sin el `# `; los enlaces
  **en el azul de siempre, subrayados de raya continua**, y sin los corchetes ni el paréntesis; uno roto, apagado.
- **N2.** `www.example.com.` se detecta **solo** como enlace, **sin el punto final** (el punto
  queda fuera del subrayado).
- **N3.** Con `\*suelta\*` se ve `*suelta*`, con los asteriscos, **sin cursiva**: la barra invertida
  escribe la marca literal y no se ve. Una marca **sin cerrar** (`**sin cerrar y *esta tampoco`) se
  ve **como texto**, con sus asteriscos.
- **N4.** Tocar la línea la **activa en crudo**, en la misma letra y **sin raya ni fondo** que la marquen:
  salen todas las marcas (`**`, `[`, `](…)`, la barra, el `# `), sin formato. Tocar **otra** línea la devuelve a formateada, y la nueva pasa a
  crudo.
- **N5.** ⚠️ Un toque **en medio de una palabra formateada** (dentro de la negrita, de un enlace)
  deja el cursor **en su sitio del texto crudo**, sobre la misma letra que se tocó, **aunque haya
  marcas delante** (escribir una letra la pone ahí). En el **borde** de un enlace o de una negrita
  cae **a la izquierda de las marcas**. Tocar al principio de un título lo deja tras el `# `.
- **N6.** Tocar **el hueco bajo la última línea** deja el cursor **al final de la última, en
  crudo**, aunque estuviera formateada (como B5).
- **N7.** `document.querySelectorAll("[contenteditable]").length` sigue valiendo **1**: sólo la
  activa es editable (como M1).
- **N8.** ⚠️ Seleccionar con el ratón **dentro** de una línea formateada y **copiar**: sale **texto
  plano sin marcas** (sin `**`, `*`, `# ` ni `[](…)`; un enlace, **como su texto**). De una línea a
  otra, en cambio, salen **enteras y en crudo**, como en M3. *(Con un `copy` lanzado desde la
  consola; pegarlo fuera de la app, el usuario.)*
- **N9.** Escribir en la línea activa una marca cerrada (`*x*`) no la formatea **hasta que se
  deja**; al tocar otra línea se ve formateada.

## O. Burbuja y enlaces

Con una nota con un enlace **a la web** (`[la web](https://example.com)`), una dirección suelta
(`www.example.com`), un enlace **a otra nota** (`[la otra](#id)`, que se crea con P) y uno a un
diagrama.

- **O1.** Con el cursor **estrictamente dentro** de un enlace guardado (no en el borde) sale, **bajo
  la línea**, la burbuja con **«Abrir»** (con su manícula delante), **«Cambiar»** y **«Quitar»**. En una **dirección suelta**,
  sólo **«Abrir»**. Fuera del enlace, o en el borde, **se va**.
- **O2.** Mover el cursor con **← →** a través del enlace la saca y la esconde; tocar otra línea la
  esconde.
- **O3.** ⚠️ Pulsar un botón de la burbuja **no quita el foco ni mueve el cursor** (en el móvil, el
  teclado no se cierra). *(Móvil, el teclado.)*
- **O4.** «Abrir» en un enlace **web** abre una pestaña nueva. *(En el panel se simula:
  registrando `window.open`; se apunta como 🔁.)*
- **O5.** «Abrir» en un enlace **a una nota** o **a un diagrama** lo abre **apilado encima**; el
  **atrás** (o ✕ Salir) vuelve a la nota de antes, con la burbuja escondida.
- **O6.** Desde esa nota, abrir **otra más** (que tenga un enlace). El atrás las deshace **una a
  una** (Q1).
- **O7.** ⚠️ **Recargar con la cadena abierta restaura toda la cadena**: las mismas capas, en el
  mismo orden (como en `VERIFICACION-MANUAL-CAPAS.md`); el atrás sigue deshaciéndolas.
- **O8.** Un enlace a algo **borrado** (la nota o el diagrama ya no están) se ve **apagado**, con el
  color `--dim`, **sin** «(perdido)» ni texto añadido. Con el cursor dentro, la burbuja **sigue
  saliendo**; **«Abrir»** muestra durante ~1,5 s **«El enlace ya no existe»** y **no apila nada**.
- **O9.** Con la nota abierta, **borrar el destino** (por la consola, `useCases` con `?depurar`, o
  desde otra ventana del navegador) **apaga el enlace al momento**, sin recargar.
- **O10.** ⚠️ Un enlace a un **contexto** escrito a mano (`[x](#id-de-un-contexto)`) se ve **como
  roto** (apagado, «El enlace ya no existe»): por ahora no se enlazan.
- **O11.** **«Quitar»** deja el texto sin marcas (`[la web](https://…)` pasa a `la web`) y el
  **cursor justo tras él**, en la línea activa y en crudo; una dirección suelta no lo lleva.

## P. «Enlazar…» y «Cambiar»

- **P1.** En la barra de la nota, **«Enlazar…»** va **tras «↳ Anidar»**. En una ventana de tipo nota
  (I2) también.
- **P2.** Al pulsarlo sale una **hoja** con un campo **«Pega una dirección»** y las listas
  **«Notas»** y **«Diagramas»**, por nombre: **sin la nota actual** y **sin contextos**. Sin
  diagramas, la lista sale igual, con sólo su fila de crear (P16).
- **P3.** Elegir una **nota**, con el cursor en una línea **sin selección**: se escribe
  `[nombre de la nota](#id)` **donde estaba el cursor**.
- **P4.** Con una **selección** dentro de la línea: el enlace lleva **el texto seleccionado**
  (`[lo seleccionado](#id)`), que sustituye a la selección.
- **P5.** ⚠️ Si la selección lleva **`[` o `]`**, no sirve de texto: se usa **el nombre** de la
  nota y el enlace va **tras** la selección, sin borrarla.
- **P6.** Elegir un **diagrama**: igual que P3 y P4.
- **P7.** Escribir una **dirección** (`https://example.com`) **con selección**: `[texto](dirección)`;
  **sin selección**: la dirección **sola**, sin corchetes. Se acepta con Intro o con «Enlazar».
- **P8.** Una dirección **inválida** (`example`, o vacía) **marca el campo** en rojo y **no inserta**
  nada; seguir escribiendo quita la marca.
- **P9.** **Cancelar** (o el **atrás**) cierra la hoja y **no toca la línea**.
- **P10.** Al insertar, el **cursor queda tras lo insertado**, la línea queda **activa en crudo** y
  tiene el foco.
- **P11.** **«Cambiar»** en la burbuja de un enlace guardado: abre la hoja («Cambiar enlace»).
  Elegir **otra nota** o **pegar una dirección** cambia **sólo el destino**: el **texto** del enlace
  se queda; el cursor queda tras el enlace.
- **P12.** ⚠️ «Cambiar» a una dirección que lleva **`)`** avisa **«Esa dirección no se puede
  enlazar»** (~1,5 s) y **no cambia nada**.
- **P13.** ⚠️ Un enlace de la línea cuyo texto lleva `*` o `[` queda bien escapado
  (`[a\*b](#id)`) y se ve `a*b`.
- **P14.** *(Móvil.)* La hoja **se desplaza** si la lista es larga, y el **teclado no sale solo**
  al abrirla.
- **P15.** Con un evento **de hoy o futuro** y otro **pasado**: en la hoja, bajo **«Eventos»** sale
  sólo el primero, y debajo una fila **«Eventos pasados (1)»**, **cerrada**, con un pergamino
  enrollado delante. Pulsarla la abre (el pergamino, **desplegado**) y enseña el pasado, con su día; pulsarla otra vez lo esconde. Elegir el pasado **enlaza**
  como cualquier otro. Cerrar la hoja y volver a abrirla: **cerrada** otra vez. Sin eventos pasados,
  la fila **no sale**; con **sólo** pasados, el rótulo **«Eventos»** sale igual, con la fila debajo.
  En la hoja de enlazar del **lienzo**, igual.
- **P16.** *(Fase 13, retoques.)* Bajo cada rótulo —**Notas, Diagramas, Eventos, Rutinas**— la
  primera fila es **«Nueva nota»**, **«Nuevo diagrama»**, **«Nuevo evento»**, **«Nueva rutina»**:
  en **bloque de tinta** (fondo de tinta, letra de papel, sin ❧). Los cuatro grupos salen **aunque
  estén vacíos**, con su fila. En **«Cambiar»** (P11), igual. Con la app en inglés, «New note»…
- **P17.** En una nota abierta desde un **contexto**: escribir **«Cena»** en el texto del enlace y
  pulsar **«Nueva nota»**. La hoja se cierra, se escribe `[Cena](#id)` donde estaba el cursor
  (como en P3, con el cursor tras él), **no se abre** nada, y al salir el **contexto** lista una
  nota **«Cena»**. Desde el **General**, la nota nueva no está en **ningún contexto**. Con el texto
  **en blanco**: la nota se llama **«Nueva Nota»** y el enlace lleva ese nombre. Tocar el enlace la
  abre.
- **P18.** **«Nuevo diagrama»**, igual que P17: con texto, se llama así; en blanco, «Nuevo
  diagrama»; en el contexto de la ventana.
- **P19.** **«Nueva rutina»** con **«Correr»**: enlaza `[Correr](#id)`; en el calendario, pestaña de
  rutinas, está **«Correr»**, **sin meta**. En blanco, se llama **«Rutina»**. Una casilla cuyo texto
  es sólo ese enlace es el atajo de T.
- **P20.** **«Nuevo evento»** con **«Cena con Ana»**: se cierra la hoja de enlazar y sube **«Evento
  nuevo»** con **Día** (hoy), **Hora** (vacía) y **Motivo** («Cena con Ana»). Cambiar la hora a
  `21:00` y **Guardar**: se escribe `[Cena con Ana](#id)`, y en el calendario está el evento ese día
  a esa hora. Con el texto en blanco y el motivo vacío, el evento se llama **«Evento»**.
- **P21.** ⚠️ En «Evento nuevo», un **día vacío** dice por qué en rojo y **no se cierra**.
  **Cancelar**, el **atrás** o tocar fuera la cierran y **no crean ni enlazan nada**: la línea, tal
  cual, y el calendario sin evento nuevo. Al cancelarla, el **foco vuelve a la nota**, como al
  cancelar sólo la de enlazar (P9): `document.activeElement` no es el `body`. Tras cancelarla, un
  atrás más **sale de la nota** (no queda una capa colgada).

## Q. Capas en cadena y el atrás

- **Q1.** Nota A → su enlace a la nota B → desde B, el enlace a un diagrama: tres capas. El
  **atrás** (o ✕ Salir) las cierra **de una en una**, **diagrama, B, A**, y la última vuelve a la
  ventana. Ninguna burbuja queda colgada al volver.
- **Q2.** En mitad de la cadena, recargar (O7) y luego el atrás: igual.

## R. El enlace como bloque en la línea activa *(Fase 10, 6f)*

En la línea **activa**, un enlace **guardado** (`[texto](destino)`) ya no se ve en Markdown: es un
**bloque** con su texto. Lo guardado en la nota **sigue siendo la cadena Markdown**. Esta sección
**sustituye** lo que decían N4, N5, O1, O2, O11, P3, P4, P7 y P11 de los enlaces en la línea activa
(el resto de esos pasos sigue valiendo). Con una nota con, al menos, otra nota y un diagrama a los
que enlazar, y una línea `ve a [la otra](#id-de-otra-nota) y mira www.example.com ya` (`id` real,
con `?depurar`: `window.elnotas.store`).

- **R1.** Tocar esa línea la activa: `[la otra](#…)` se ve **como un bloque subrayado con su texto
  («la otra»), sin corchetes ni destino**; el resto, **en crudo** (`www.example.com` completa,
  `**` con sus asteriscos). `document.querySelectorAll(".texto .md-enlace[contenteditable=false]")`
  da **uno** y su `data-raw` es el Markdown entero. Un enlace a algo **borrado** lleva además
  `md-roto` (apagado).
- **R2.** ⚠️ **Tocar el bloque** deja el cursor **justo después** de él y sale **su burbuja**
  («Abrir», «Cambiar», «Quitar»), **bajo el bloque**. Tocar un enlace de una línea **formateada**
  (que se activa) hace lo mismo con **ese** enlace, también si hay **varios** en la línea. El
  cursor **nunca** queda dentro del bloque.
- **R3.** La burbuja **se va** al teclear, al mover el cursor con ← → lejos del bloque, al tocar
  otra línea o al apagarse la línea. Con el cursor **dentro** de la dirección suelta
  (`www.example.com`), sale la burbuja con sólo «Abrir», como antes.
- **R4.** ⚠️ **Retroceso** con el cursor **justo tras** el bloque lo borra **entero** (de una
  pulsación) y el cursor queda donde estaba; **Suprimir** con el cursor **justo antes** de un
  bloque, igual. La nota deja de llevar el Markdown de ese enlace (`document.querySelector(…)` o
  recargar). Con un enlace **pegado a otro**, cada tecla quita el suyo.
- **R5.** ⚠️ **Escribir pegado al bloque** (antes, después, entre dos bloques, con el bloque al
  principio o al final de la línea, sin texto al lado) mete el texto **fuera** del bloque, **no
  pierde el cursor** y el bloque **no cambia**. Tabulador, Intro y las flechas funcionan con la
  línea con bloques (Intro parte la línea sin romper el enlace; ← → saltan el bloque de un paso).
- **R6.** **Seleccionar y copiar** dentro de la línea activa, abarcando un bloque, copia **su
  texto** (sin Markdown). *(Con un `copy` lanzado desde la consola.)*
- **R7.** **«Enlazar…»** abre la hoja con un campo **«Texto del enlace»** encima del de la
  dirección. Con **texto seleccionado** que sirve, el campo **lo lleva**; sin selección, **vacío**.
  Elegir una nota con el campo **vacío** da `[nombre de la nota](#id)`; con texto escrito,
  `[ese texto](#id)`. Pegar una dirección con el campo vacío da `[host](dirección)` (el dominio sin
  `www.` ni ruta, p. ej. `example.com`); con texto, `[ese texto](dirección)`. Intro en el campo del
  texto pasa al de la dirección. El enlace nuevo **se ve como bloque**, con el cursor tras él.
- **R8.** Una dirección con `)` pegada en «Enlazar…» avisa **«Esa dirección no se puede
  enlazar»** (~1,5 s) y **no inserta nada**.
- **R9.** **«Cambiar»** abre la hoja con el campo del texto **relleno con el texto actual** (y, si
  era un enlace web, la dirección). Cambiar **sólo el texto**, eligiendo la misma nota, reescribe el
  texto; cambiar **sólo el destino** (dejando el texto), también; los dos, igual. Texto en blanco:
  el de por defecto (R7). Tras cambiar, el cursor queda **tras el bloque** nuevo. Un destino con `)`
  avisa como R8 y no cambia nada.
- **R10.** ⚠️ **Recargar** la nota: la línea sigue llevando el enlace, **formateado** (subrayado,
  con su texto) y, al activarla, **de nuevo como bloque**; el Markdown de la nota es el escrito
  (`store.getState()` con `?depurar`).

## S. Las marcas de negrita y cursiva, escondidas en la línea activa *(Fase 10, 6g)*

En la línea **activa**, las marcas `*` y `**` **no se ven** salvo con el cursor **dentro de la
palabra con formato o pegado a ella** (dentro del intervalo cerrado del par, marcas incluidas); la
palabra, mientras, ya se ve en negrita o cursiva. Las marcas siguen siendo **texto real** (escondido
por CSS): lo guardado es Markdown y las posiciones no cambian. Esto **sustituye** lo que R1 decía del
`**` «con sus asteriscos». Con `?depurar`, `document.querySelectorAll(".texto .md-marca")` da las
marcas y `md-viva` marca las que se ven.

- **S1.** Escribir `hola **mundo** y *cursiva* fin` y llevar el cursor **fuera** de las dos
  palabras: la línea activa muestra `hola mundo y cursiva fin`, «mundo» en **negrita** y «cursiva» en
  *cursiva*, **sin ningún asterisco**.
- **S2.** El cursor **dentro** de «mundo», o **pegado** a él por cualquier lado, **revela sus `**`**
  (atenuados) y **sólo los suyos**; los de «cursiva» siguen escondidos. Moverlo fuera (con el dedo, el
  ratón o las flechas) los esconde de nuevo. El cursor **nunca** se ve atascado en un hueco ni
  necesita una pulsación de más para cruzar una marca escondida.
- **S3.** ⚠️ Teclear el `*` que **cierra** un par (`hola *a` y luego `*`) lo convierte en cursiva **en
  el momento**, y el cursor **no salta**: lo siguiente que se teclee sale pegado tras la marca de
  cierre. Igual con `**` (dos pulsaciones) y con la marca de apertura escrita **después** de la de
  cierre.
- **S4.** ⚠️ Con el cursor pegado a una marca revelada, **Retroceso** la borra de a una y **deshace el
  par**: la palabra vuelve a texto normal, con el asterisco que quedaba a la vista como texto. Suprimir,
  igual por el otro lado. Escribir **dentro** de la palabra con formato **no cambia nada** más que el
  texto.
- **S5.** Anidados: `***a***` y `**a *b* c**`. Con el cursor dentro de «b» se ven las marcas de **los
  dos** pares que lo contienen; dentro de «a» (en el segundo), sólo las del par de fuera. Fuera de
  todos, ninguna.
- **S6.** **Escribir seguido** (palabras, espacios, signos) a lo largo de una línea con formato, y con
  **enlaces guardados** en la misma línea (bloques de R): el texto sale donde se espera, el bloque no
  cambia, el cursor no salta y Intro parte la línea con el Markdown **crudo** correcto (con sus `*`
  aunque estuvieran escondidos).
- **S7.** ⚠️ **Recargar** la nota: lo guardado es el Markdown escrito (`window.elnotas.store`, con
  `?depurar`), asteriscos incluidos; la línea formateada se ve como en N, y al activarla vuelve a
  esconder las marcas.
- **S8.** `# título con **negrita**`: el `# ` **se ve** (no es una marca de énfasis) y la negrita
  esconde sus `**` como en S1. Una barra `\` también se ve.
- **S9.** *(móvil, el usuario)* **Teclear y autocorrección** en una línea con formato: el teclado **no
  se cierra**, el cursor **no salta** ni siquiera al cerrar un par con `*`, y aceptar una sugerencia
  junto a una palabra con formato deja el texto bien. Copiar una selección **dentro** de la línea
  activa (con marcas) copia **el Markdown**, asteriscos incluidos (a decidir si se aguanta).

## T. Enlaces a eventos y rutinas, y la casilla-atajo *(Fase 10, tareas 9 y 10)*

Con la hora de hoy en el calendario: un evento (`Dentista`, 10:30), una rutina (`Leer`) y una nota con
tres líneas: texto con `[Dentista](#id-del-evento)`; una **casilla** con sólo `[Leer](#id-de-la-rutina)`;
otra casilla con `hoy [Leer](#id-de-la-rutina)`; y una línea de texto con `[Leer](#id-de-la-rutina)`.

- **T1.** «Enlazar…» (y «Cambiar») ofrece, además de notas y diagramas, **«Eventos»** (con su día y
  hora delante, los de hoy en adelante primero y luego los pasados) y **«Rutinas»** (todas, las
  archivadas también). Un grupo vacío no sale.
- **T2.** «Abrir» en el enlace al **evento** abre el **calendario encima**, en el mes del evento y con
  **su hoja de edición** abierta. El atrás cierra la hoja, otro atrás el calendario y otro vuelve a la
  nota.
- **T3.** «Abrir» en el enlace a la **rutina** de una línea normal abre el calendario en la pestaña
  **Rutinas** con **esa fila tocada**.
- **T4.** La casilla cuyo texto es **sólo** el enlace a la rutina se ve **desmarcada**; pulsarla marca
  **hoy** en la rutina (la fila del calendario lo muestra) y la casilla se ve **marcada**; pulsarla
  otra vez lo quita. El `checked` de la línea **no cambia**.
- **T5.** Con la rutina marcada hoy, otra casilla de la misma nota (`hoy [Leer](…)`, con texto al
  lado) **no se ve marcada** y se marca sola, como una normal.
- **T6.** Marcar o desmarcar **desde el calendario** actualiza la casilla-atajo al momento. Al día
  siguiente (cambiando «hoy» o los días de la rutina) sale sin marcar.
- **T7.** Borrar la rutina o el evento: sus enlaces se ven **apagados**, «Abrir» dice «El enlace ya no
  existe» y la casilla-atajo es una **casilla normal**.

## U. Ordenar las líneas *(Fase 10, tarea 12)*

Una nota con: texto `Compra semanal`; casilla `Fruta` con hijas `Manzanas` y `Peras`; casillas
`Limpieza` y `Pagar luz`.

- **U1.** «Ordenar» (los romanos) en la barra: se pone en bloque de tinta **de arriba abajo de la
  barra**, sin que el dibujo se mueva, cada línea enseña a su izquierda una **manícula** que la señala, y
  «☐ Casilla», «↳ Anidar», «Enlazar…» y «Símbolos» se apagan. Tocar una línea **no** pone el cursor ni abre el
  teclado, y no se selecciona texto.
- **U2.** Tocar `Manzanas` y `Pagar luz` las elige (fondo de oro; la manícula, igual); tocar otra vez una la
  suelta. Tocar la caja de una casilla elige la línea, **no** la marca.
- **U3.** Arrastrar la manícula de `Pagar luz` (elegida) hasta debajo de `Compra semanal`, sin irse a la
  derecha: mientras se arrastra, las elegidas se ven apagadas y una **raya** enseña dónde caerán; al
  soltar quedan `Manzanas` y `Pagar luz` **juntas, en ese orden**, bajo `Compra semanal`, en la raíz. Las
  dos siguen elegidas.
- **U4.** Arrastrar la manícula de una línea **sin elegir** la mueve sólo a ella.
- **U5.** Arrastrar `Limpieza` bajo `Peras` yéndose a la derecha: la raya se corre un nivel por cada
  sangría, hasta uno más que la de encima; al soltar queda como hija o nieta según la raya. Volver a la
  izquierda del todo la saca del árbol.
- **U6.** Entre una casilla y su primera hija la raya **no** sale a la raíz. Arrastrando un **texto**
  (o una selección con uno), la raya no se mete nunca: entre hijas desaparece y soltar no hace nada.
- **U7.** Una casilla que se mueve **lleva a sus hijas** y conserva su marca. Soltar donde estaban no
  cambia nada (ni la fecha de la nota).
- **U8.** En una nota larga, con el dedo junto al borde de arriba o de abajo la nota **se desplaza
  sola** y la raya la sigue.
- **U9.** Volver a pulsar «Ordenar» sale: las manículas desaparecen, se olvida la elección y tocar una
  línea vuelve a escribir en ella.
- **U10.** *(móvil, el usuario)* Arrastrar con el dedo desde la manícula **no** desplaza la página; desde el
  resto de la línea, sí. La barra, en un renglón a 375 px.
- **U11.** *(Fase 13, retoques)* Con «Ordenar» puesto y una línea elegida, el **atrás** del navegador
  sale del modo, como U9, y **sigue en la nota**. Otro atrás sale de la nota.
- **U12.** Con «Ordenar» puesto, una línea elegida y la hoja de la papelera abierta: el primer atrás
  cierra la hoja y el modo **sigue puesto**; el segundo quita el modo; el tercero sale de la nota.
- **U13.** Con «Ordenar» puesto, los **bastos** salen de la nota de una vez, y el atrás de después no
  vuelve a ella (vuelve a lo que hubiera debajo, o no hace nada).
- **U14.** En una nota que es **ventana**, con «Ordenar» puesto, el atrás quita el modo. Con el modo
  puesto, pasar a otra ventana y volver: el modo no sigue puesto, y un atrás después **no hace nada**:
  se sigue en la misma pantalla, sin salir de la página.
- **U15.** En la vista nota, tocar «Ordenar» tres veces seguidas, deprisa: el modo queda **puesto**, se
  sigue en la nota, y un atrás lo quita.
- **U16.** En una nota abierta desde un enlace de otra, poner «Ordenar», quitarlo con su botón y en
  seguida pulsar los bastos: se vuelve a **la nota de antes**, no más atrás.

## V. La barra, sólo con símbolos

- **V1.** La barra de la nota es **clara**, papel con un filete fino encima, y lleva sólo símbolos a
  tinta: **☐** (con la casilla puesta, una caja con su visto **dibujada**, en bloque de tinta), **↳**
  (armado, con borde discontinuo de tinta), una **cadena** de dos eslabones en diagonal (enlazar), un
  **pentagrama** de trazo fino, la estrella sin círculo (los símbolos), los
  romanos **I, II y III** en vertical, más altos que los demás (ordenar) y, en la vista nota, los
  **bastos** a la derecha. Al pasar el ratón,
  cada uno dice su nombre: «Casilla», «Anidar», «Enlazar…», «Símbolos», «Ordenar», «Salir».
- **V2.** A 375 px va **en un renglón**; si no cupiera, se desliza de lado, sin saltar de línea.
- **V3.** Cada uno hace lo de antes: ☐ la casilla, ↳ anidar, la cadena abre la hoja «Enlazar», los
  romanos el modo Ordenar, los bastos salen.

## W. Borrar en «Ordenar» *(Fase 10, tarea 14)*

Con una nota de prueba: un texto, una casilla «Fruta» con dos hijas «Manzanas» y «Peras», y otra
casilla suelta.

- **W1.** Sin el modo, en la barra **no hay papelera**. Con **Ordenar** puesto aparece justo a su derecha,
  dibujada a tinta y **apagada** mientras no haya nada elegido. Al salir del modo, se va.
- **W2.** Se eligen el texto y «Peras», y se pulsa la papelera: la hoja pregunta
  **«¿Borrar 2 líneas?»** con «Borrar» en rojo. **Cancelar** no borra nada; «Borrar» se lleva las dos.
- **W3.** Se elige sólo «Fruta»: la hoja cuenta **también sus hijas** («¿Borrar 2 líneas?», con la
  «Manzanas» que queda), y «Borrar» se lleva la casilla con todo su árbol.
- **W4.** Tras borrar no queda nada elegido y la papelera vuelve a estar apagada.

## X. La paleta de los símbolos *(Fase 13)*

Una nota con la línea `Disolver  con` (dos espacios en medio).

- **X1.** Con el cursor entre los dos espacios, el **pentagrama** de la barra abre la hoja «Elige un
  símbolo»: cinco grupos con su nombre en versalitas («Planetas y metales», «Alquimia», «Zodiaco»,
  «Mágicos», «Imágenes») y en cada uno su rejilla, 12, 12, 12, 11 y 10 (el último de los mágicos, el árbol de la vida): las imágenes, al final y en color; los
  demás, dibujados todos con el mismo trazo anguloso (el árbol, diez discos con los senderos finos, entero y
  sin cuadradito, también en la línea al elegirlo). Al pasar el ratón cada uno dice su nombre
  («Calavera», «Mercurio», «Azufre», «Aries»…).
- **X2.** Tocar ☿ cierra la hoja y deja `Disolver ☿ con`, con **el cursor justo detrás** del ☿, y se
  sigue escribiendo ahí sin tocar nada.
- **X3.** Con `con` seleccionado, elegir 🜍 lo **sustituye**: `Disolver ☿ 🜍`.
- **X4.** Sin cursor en ninguna línea (recién abierta la nota), el pentagrama **no hace nada**. Con
  «Ordenar» puesto está apagado.
- **X5.** *(escritorio, con `?depurar`)* Con el cursor en la línea, se abre la hoja y, con ella abierta,
  se cambia la línea desde la consola:

  ```js
  const { store, useCases } = window.elnotas
  const nota = Object.values(store.getState().notes).find((n) => n.name === "NOMBRE DE LA NOTA")
  const linea = nota.content.find((c) => c.text.startsWith("Disolver"))
  useCases.setText(nota.id, linea.id, "Disolver otra cosa")
  ```

  Al elegir un símbolo **no se escribe nada**: la línea queda `Disolver otra cosa`, sin aviso. Igual
  si en vez de cambiarla se borra (`useCases.remove(nota.id, [linea.id])`): no se escribe ni falla.
  *(Otra pestaña no sirve para esto: ésta no se entera hasta guardar, y lo que sale es el aviso de
  «Recargar».)*
- **X5b.** Cancelar, Escape, tocar fuera y el atrás cierran la hoja **sin escribir**, y el cursor
  sigue en la línea donde estaba: se sigue escribiendo sin tocarla.
- **X6.** Elegir ♈ (que lleva el selector de texto invisible detrás): la **flecha** lo cruza de una
  vez, sin pararse en medio, y un **retroceso** detrás lo borra entero; no queda nada suelto
  (con `?depurar`, la línea guardada no lleva un `\uFE0E` solo).
- **X7.** Copiar la línea con ☿ y ♈ y pegarla dentro de otra nota: salen iguales. Pegada en otra app
  del sistema, ☿ y ♈ son los caracteres de siempre; el **uroboros** y el **árbol de la vida**, un cuadradito (aceptado).
- **X8.** *(móvil, el usuario)* Con el teclado abierto, el pentagrama abre la hoja sin que el teclado
  la tape, y al elegir, el teclado vuelve con el cursor detrás del símbolo. ♈, ⚕ y 👁 salen con nuestra letra, en tinta, **no como emoji de
  colores**, en la PWA y en la app de Android.
- **X9.** *(las imágenes)* En la línea, elegir la granada, la seta y el ángel del grupo «Imágenes»:
  salen **en color**, de unas **dos veces y media** el alto de la letra y centradas con ella, cada
  una con su ancho (el ángel, ancho), y **la línea no crece**: la imagen se monta sobre la de arriba
  y la de abajo. Igual con la línea ya sin el cursor y en un nodo del lienzo, escritas desde su
  paleta (la del título no las lleva: M2 de `VERIFICACION-MANUAL.md`). Un **retroceso** detrás de una la borra
  entera, y la flecha la cruza de una vez. *(móvil, el usuario)* En color también en la PWA y en la
  app de Android.

## Y. Sitio bajo la última línea *(Fase 13, retoques)*

- **Y1.** En una nota más larga que la pantalla (unas 60 líneas, como en A3b), al bajar del todo
  quedan **unas tres líneas** vacías entre la última y la barra; en una nota que es ventana, igual.
  (En una nota corta no se nota: el papel ya llega hasta la barra.) Tocar en ese hueco hace lo de
  B5, y en una nota vacía, lo de B1.
- **Y2.** *(móvil, el usuario, en la PWA y en la app de Android)* En una nota más larga que la
  pantalla, escribir en la **última** línea con el teclado abierto, y pulsar Intro varias veces: la
  línea en la que se escribe se ve siempre **por encima de la barra**, que va sobre el teclado.
- **Y3.** En la nota de Y1, con la **última** línea activa, subir la página del todo (sin tocar
  ninguna línea) y escribir una letra: la página baja sola y la línea queda **entera por encima de
  la barra**, no debajo; en una nota que es ventana, igual. *(móvil, el usuario)* Lo mismo con el
  teclado abierto.

## Comportamientos conocidos

No son fallos; se anotan para que no se marquen como tales, y para decidir si se aguantan:

- **Varias «Nueva Nota» iguales** en el selector de ventanas: toda nota nace con ese nombre. Es
  decisión (2026-09-29): pueden existir notas con el mismo nombre; lo que las distingue es su id.
- **No hay `indent` ni `outdent`**: para cambiar de nivel una línea, se arrastra en «Ordenar»
  (sección U). Si además hacen falta como órdenes sueltas es una pregunta del editor, en `TAREAS.md`.
- **Una selección que empieza en la línea que se está escribiendo no sale de ella**: el navegador
  no deja que salga de un campo editable. Para seleccionar varias, se empieza en otra línea.
- **La burbuja del enlace flota bajo la línea activa y puede tapar la siguiente.** Decisión del
  usuario (2026-10-25): se queda así; en el móvil se mira con el dedo (se aparta tocando otra
  parte).
- **Una dirección insertada pegada a texto sin espacio lo absorbe**: junto a una palabra, la
  dirección se lee como parte de ella y puede dejar de verse como enlace. Se escribe con un espacio.
- **Una línea activa que pierde el foco sigue en crudo y editable** hasta que se toca otra línea
  (por ejemplo, al abrir la hoja de «Enlazar…»).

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
| A1–A5 | |
| B1–B5 (**B2**) | |
| C1–C8 | |
| D1–D6 | |
| E1–E5 | |
| F1–F4 | |
| G1–G2 | |
| I1–I4 | |
| J1 | |
| K1–K2 | |
| L1–L2 | |

### Pasada 2 — móvil

| | |
|---|---|
| Fecha | |
| Dispositivo, sistema, navegador y teclado | |
| Commit | |
| ¿Árbol limpio? | |

| Paso | Resultado |
|---|---|
| A1–A5 (A4 con el atrás del sistema) | |
| B1–B3 (**B2**) | |
| C1, C3, C5, C7 | |
| D1–D2 | |
| E1, E5 | |
| F1, F4 | |
| H1–H4 | |
| I1–I4 | |

### Pasada 3 — escritorio, sólo M (seleccionar y copiar, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-24 |
| Navegador y versión | Chrome 152, el navegador del panel (Claude/3.1623.0) |
| Quién | Claude, en el panel |
| Commit | `17ddeb6`; pasada sobre el mismo código, justo antes de comitearlo |
| Origen | `localhost:8001`, con la nota de M |

| Paso | Resultado |
|---|---|
| M1 | ✅ — una sola línea editable, y el cursor donde se toca |
| M2 | ✅ |
| M3 | ✅ con un `copy` lanzado desde la consola: «ro del día\nCompra\nLeche\nPa». ⏭ pegarlo fuera de la app, el usuario |
| M4 | ⏭ móvil, el usuario |
| M5 | ✅ |
| M6 | ✅ — Retroceso, ↓, Intro y juntar líneas |

Notas: un arrastre entre líneas soltaba un clic en el hueco que llevaba el cursor a la última
línea y perdía la selección; arreglado antes del commit.

### Pasada 4 — escritorio, sólo M2 y M5 (tras el aviso del usuario)

| | |
|---|---|
| Fecha | 2026-10-24 |
| Navegador y versión | Chrome 152, el navegador del panel (Claude/3.1623.0) |
| Quién | Claude, en el panel |
| Commit | el siguiente a `82ca056`; pasada sobre el mismo código, justo antes de comitearlo |
| Origen | `localhost:8001`, con la nota de M |

| Paso | Resultado |
|---|---|
| M2 | ❌ → ✅ — el usuario vio la selección cortada en una línea vacía: no tenía nada que pintar y quedaba un hueco. Ahora lleva un `<br>` y se pinta; la copia ya salía entera |
| M5 | ❌ → ✅ — tocar encima de la selección no activaba la línea: el navegador la quita después del `click`. Ahora cuenta lo que se movió el puntero |

Notas: la pasada 3 dio M5 por bueno tocando fuera de la selección. Escribir en una línea vacía,
partirla con Intro y juntarla con Retroceso siguen igual. ⏭ en el móvil, el usuario.

### Pasada 5 — escritorio, N–Q (Markdown en pantalla y enlaces, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-25 |
| Navegador y versión | Chrome 152, el navegador del panel (Claude/3.1623.0) |
| Quién | Claude, en el panel |
| Commit | `225385d`, árbol limpio de código |
| Origen | `localhost:8001`, con notas y un diagrama de prueba, borrados al acabar |

| Paso | Resultado |
|---|---|
| N1–N7 | ✅ |
| N8 | ✅ con un `copy` lanzado desde la consola (sin marcas de formato). ⏭ pegarlo fuera de la app, el usuario |
| N9 | ✅ |
| O1, O2 | ✅ |
| O3 | ✅ con el ratón. ⏭ el teclado del móvil, el usuario |
| O4 | 🔁 con `window.open` simulado: se comprobó que se llama con la dirección, sin abrir nada |
| O5–O11 | ✅ |
| P1–P6 | ✅ |
| P7 | ✅ — sin selección, una dirección pegada a texto sin espacio sale como «textowww.example.net»: es el comportamiento conocido, no un fallo |
| P8 | ✅ |
| P9 | ✅ — Cancelar y el atrás cierran la hoja sin tocar la línea |
| P10 | ✅ |
| P11 | ✅ — a otra nota y a una dirección: el texto se queda y el cursor queda tras el enlace |
| P12 | ✅ — avisa y desaparece a los ~1,5 s; la línea no cambia |
| P13 | ✅ |
| P14 | ⏭ móvil, el usuario |
| Q1, Q2 | ✅ |

Notas: «Enlazar…» (no «Cambiar») con una dirección que lleva `)` y sin selección la inserta tal
cual, sin corchetes (P7); sólo «Cambiar» avisa. L7 (reordenar) y I y J del lienzo se anotan en
sus listas.

### Pasada 6 — móvil, M4 y N–Q

| | |
|---|---|
| Fecha | |
| Navegador y versión | |
| Quién | |
| Commit | |
| Origen | |

| Paso | Resultado |
|---|---|
| M4 | |
| N1–N7 | |
| N8 (pegar fuera de la app) | |
| O1–O3, O5–O8 | |
| O4 (abrir una dirección en el móvil) | |
| P1–P13 | |
| P14 | |
| Q1, Q2 | |

Notas:

### Pasada 7 — escritorio y móvil, R (el enlace como bloque, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-27 |
| Navegador y versión | Chrome, el navegador del panel (escritorio) |
| Quién | Claude, en el panel; el móvil, el usuario |
| Commit | `9f86d3c` más los cambios de la 6f-2 sin comitear (el commit de la pieza los recoge) |
| Origen | `localhost:8001`, con la nota de prueba «Nueva Nota» |

| Paso | Resultado |
|---|---|
| R1, R2 | ✅ un clic real sobre el bloque lo deja tras él y saca «↗ Abrir», «Cambiar» y «Quitar»; `data-raw` lleva el Markdown. Varios enlaces en la línea: sin probar |
| R3 | ⏭ sin pasar |
| R4 | ✅ Retroceso tras el bloque y Suprimir antes de él lo quitan entero, de una pulsación. Dos enlaces pegados: sin probar |
| R5 | ✅ escribir tras el bloque lo deja fuera de él. Antes, entre dos y bloque solo: sin probar |
| R6 | ⏭ sin pasar |
| R7, R8 | ✅ R7: con selección el campo «Texto» la lleva; una dirección con texto da `[Wikipedia](https://es.wikipedia.org)`; una nota elegida con texto seleccionado da `[mira](#id)`. ⏭ texto vacío (dominio o nombre) y R8, sin pasar |
| R9 | ✅ «Cambiar» abre con el texto actual; cambiar texto y destino a la vez reescribe el enlace. «Quitar» deja el texto. ⏭ sólo texto, sólo destino, destino con `)` |
| R10 | ⏭ sin pasar |

Notas: al seleccionar una dirección y pulsar «Enlazar…», el campo «Texto» se rellena con la propia
dirección en vez de con el dominio; a decidir con el usuario. Móvil: el usuario, otro día.

### Pasada 8 — escritorio y móvil, S (las marcas escondidas, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-27 |
| Navegador y versión | Chrome, el navegador del panel (escritorio) |
| Quién | Claude, en el panel; el móvil, el usuario |
| Commit | `7d84b31` más los cambios de la 6g-2 sin comitear (el commit de la pieza los recoge) |
| Origen | `localhost:8001`, con la nota de prueba «Nueva Nota» |

| Paso | Resultado |
|---|---|
| S1, S2 | ✅ `hola **mundo** y *cursiva* fin`: sin asteriscos al activar; con el cursor en «mundo» salen sus `**` atenuados y sólo los suyos; con el cursor al final de `**mundo**` siguen; un paso más allá se esconden |
| S3 | ✅ teclear `**nuevo*` deja la cursiva de `*nuevo*`; el `*` que cierra lo pasa a negrita al momento, el cursor queda al final y lo que se escribe después va a su sitio |
| S4 | ✅ Retroceso sobre una marca revelada borra un asterisco y el par se deshace |
| S5 | ⏭ `***a***` y `**a *b* c**`: el reparto de marcas sale bien en lo puro; en pantalla, sin pasar |
| S6, S8 | ⏭ sin pasar |
| S7 | ✅ lo guardado es el Markdown escrito (`hola **mundo** y *cursiva* fin **nuevo** z`); recargar, sin pasar |
| S9 (móvil) | ⏭ el usuario |

Notas: el CSS se carga desde `src/ui/styles/` y el navegador lo guarda en caché: recargar a fondo
con las herramientas de desarrollo abiertas. Copiar dentro de la línea activa, con asteriscos
escondidos, a decidir.

### Pasada 9 — escritorio, lo que faltaba de R y S (Fase 10)

| | |
|---|---|
| Fecha | 2026-10-28 |
| Navegador y versión | Chrome 152, el navegador del panel (`Claude/3.1623.0`, Linux) |
| Quién | Claude, en el panel; el móvil, el usuario |
| Commit | `6af8356`, árbol sin cambios en `src/` |
| Origen | `localhost:8001`, con `?depurar` y la nota «Pruebas R» |

| Paso | Resultado |
|---|---|
| R1 | ✅ un solo bloque con `data-raw` el Markdown entero; un enlace a algo borrado lleva `md-roto` (apagado) |
| R3 | ✅ la burbuja se oculta al llevar el cursor lejos del bloque; con el cursor dentro de `www.example.com` sale sólo «↗ Abrir» (Cambiar y Quitar, ocultos) |
| R6 | ✅ seleccionando toda la línea activa con un bloque, la selección da su texto visible, sin Markdown del enlace. 🔁 simulado: el portapapeles no se lee desde la página; se mira `getSelection().toString()`, que es lo que copia el navegador |
| R10 | ✅ tras recargar la línea sale formateada (subrayada, con su texto) y, al activarla, de nuevo con el bloque; el Markdown de la nota no cambia |
| S5 | ✅ `***a***`: dentro de «a», las cuatro marcas; fuera, ninguna. `**a *b* c**`: dentro de «b», las de los dos pares; dentro de «a», sólo las de fuera |
| S6 | ✅ teclear seguido tras un bloque y una negrita deja el texto en su sitio y el bloque intacto; Intro parte la línea y el Markdown crudo queda con sus `*` (`*` y `*a *b* c** fin`) |
| S8 | ✅ `# título con **negrita** y \\ barra`: el `# ` y las barras se ven; los `**` se esconden |

Notas: R3 «se va al teclear» sólo se probó con el cursor dentro de una dirección suelta, donde la
burbuja se queda (correcto, el cursor sigue dentro). Sin probar todavía: varios enlaces pegados con
Retroceso, R5 entre dos bloques, R7 con texto vacío, R8 y R9 por separado. Copiar dentro de la
línea activa **sí** saca los `**` escondidos (`getSelection().toString()` los incluye): es la duda
ya apuntada en *A decidir*. Móvil: el usuario.

### Pasada 10 — escritorio, T (enlaces a eventos y rutinas, Fase 10)

| | |
|---|---|
| Fecha | 2026-10-30 |
| Navegador y versión | el navegador del panel (Linux) |
| Quién | Claude, en el panel; el móvil, el usuario |
| Commit | `46e04c0`, árbol con sólo cambios de documentación |
| Origen | `localhost:8001`, con `?depurar`, la nota «Pruebas», el evento «Dentista» y la rutina «Leer» |

| Paso | Resultado |
|---|---|
| T1 | ✅ la hoja lista «Eventos» (`2026-10-30 10:30 · Dentista`) y «Rutinas» (`Leer`) |
| T2 | ✅ «Abrir» abre el calendario en octubre con la hoja «Editar evento» (día, hora y motivo del evento); tres atrás, uno a uno, deshacen hoja, calendario y nota |
| T3 | ✅ «Abrir» abre el calendario en Rutinas con la fila «Leer» tocada |
| T4 | ✅ pulsar la casilla-atajo pone el día de hoy en la rutina y la casilla pasa a «✓ Desmarcar hoy»; otra vez lo quita; el `checked` guardado sigue en `false` |
| T5 | ✅ la casilla con texto al lado sigue en «Marcar», sin marcar |
| T6 | ✅ marcar o desmarcar la rutina desde fuera cambia la casilla al momento; con sólo el día anterior marcado, sale sin marcar |
| T7 | ✅ al borrar la rutina, los tres enlaces salen apagados (`md-roto`) y las dos casillas dicen «Marcar» |

Notas: «El enlace ya no existe» al pulsar «Abrir» de uno roto no se repitió (es el mismo camino de O8).
Sin probar: la lista de ⚙ de «Cambiar» con estos tipos, y el móvil (el usuario).

### Pasada 11 — escritorio, U (ordenar las líneas, Fase 10)

| | |
|---|---|
| Fecha | 2026-11-03 |
| Navegador y versión | el navegador del panel (Linux) |
| Quién | Claude, en el panel; el móvil, el usuario |
| Commit | el de la tarea 12, con el árbol a punto de comitear |
| Origen | `localhost:8001`, con `?depurar`, la nota «Prueba ordenar» |

| Paso | Resultado |
|---|---|
| U1 | ✅ el botón en vídeo inverso, los `⠿` a la vista y Casilla, Anidar y Enlazar apagados |
| U2 | ✅ tocar `Manzanas` y `Pagar luz` las deja elegidas, y nada más |
| U3 | ✅ arrastrando el `⠿` de `Pagar luz` con el ratón bajo `Compra semanal`: quedan `Manzanas`, `Pagar luz` en la raíz, en ese orden, y siguen elegidas |
| U5 | ✅ (con eventos de puntero lanzados a mano) `Limpieza` bajo `Peras` dos sangrías a la derecha: la raya, a la altura del final de `Peras` y dos niveles dentro; al soltar, nieta de `Fruta` |
| U6 | ✅ (igual) `Compra semanal` entre `Fruta` y su hija: la raya se oculta y soltar no mueve nada |
| U9 | ✅ salir: sin `⠿` ni elegidas, y tocar `Compra semanal` la pone a escribir |

Sin probar: U4, U7 y U8 en pantalla (U7 lo cubren las pruebas de `move`), y U10 en el móvil (el usuario).


### Pasada 12 — móvil, lo que pedía el dedo de M, N–S y U (Fase 10)

| | |
|---|---|
| Fecha | 2026-11-03 |
| Quién | el usuario, en su móvil, con la app publicada |
| Commit | `5ea9dbd` |

| Paso | Resultado |
|---|---|
| M4 | ✅ |
| N8 (pegar fuera de la app) | ✅ |
| O3, O4 | ✅ |
| P14 | ✅ |
| S9 | ✅ |
| U4, U7, U8, U10 | ✅ |

Notas: el usuario las dio por buenas todas juntas («todo rula»), sin detalle paso a paso. Cierra
lo del móvil de las pasadas 6, 7, 8 y 11; lo de R sin probar en el ordenador (varios enlaces
pegados, texto vacío, R8) sigue sin pasar.


### Pasada 13 — escritorio, A–L y M15, con la app en inglés (Fase 11)

| | |
|---|---|
| Fecha | 2026-11-09 |
| Navegador y versión | el navegador del panel (Linux), Chrome 152 |
| Quién | el verificador, en el panel |
| Commit | `88eadb7`, con `CLAUDE.md` sin comitear |
| Origen | `localhost:8001`, vaciado, con `?depurar` y `language: "en"` |

| Paso | Resultado |
|---|---|
| A1–A5 | ✅ la nota nueva se llama «New Note» |
| B1–B5 | ✅ el teclado del móvil, sin probar |
| C1–C8, C7b | ✅ |
| D1–D6, D4b | ✅ |
| E1–E5 | ✅ el borde discontinuo de «Nest armed» sólo se aprecia de cerca |
| F1–F4 | ✅ al ☐ se llega con Shift+Tab, porque Tab mete un tabulador |
| G1 | ❌ ↓ recorre las filas de una línea larga, pero ↑ desde la línea de debajo cae en su **primera** fila, no en la última. Viene de antes de la fase |
| G2 | ✅ |
| I1–I3 | ✅ |
| I4 | 🔁 la pulsación larga, con eventos de puntero lanzados a mano |
| J1, K1, K2, L1, L2 | ✅ |
| M15 | ✅ con «Link to» y con ⚙ encima, Retroceso y Supr no tocan la nota y los campos se editan normal |

Notas: ningún texto en español a la vista con la app en inglés (pantallas, hojas, avisos y los
`aria-label`, `title` y `placeholder` de todo el DOM); sólo los mensajes de la consola.


### Pasada 14 — escritorio, G1 y G2 tras el arreglo de G1 (2026-11-10)

| | |
|---|---|
| Fecha | 2026-11-10 |
| Navegador y versión | el navegador del panel (Linux), Chrome 152, a 360×700 |
| Quién | el verificador, en el panel, en tres vueltas con el revisor |
| Commit | `fbbfd67`, con el arreglo sin comitear |
| Origen | `localhost:8001`, una nota nueva |

| Paso | Resultado |
|---|---|
| G1 | ✅ ↑ desde una corta cae en la última fila de la larga, en la misma x, y ↓ recorre sus filas una a una; desde una vacía, ↑ cae en el principio de la última fila y ↓ en la primera; hacia y desde un enlace guardado, la columna que se ve; tras Fin o Inicio en una fila de en medio, ↓ ↑ no se la saltan, también partida dentro de una palabra. En una segunda vuelta, al principio de la última fila (con ↑, Inicio o un toque), un solo ↓ sale; con un toque tras el espacio del final de una fila, o ←, ↓ no se salta la siguiente. Un primer toque desde fuera dejó el cursor pintado al principio de la fila de debajo, y ↓ fue a la otra: bien para donde se veía; no se repitió |
| G2 | ✅ |

Notas: sin errores en la consola.


### Pasada 15 — escritorio, P15: los eventos pasados, plegados (2026-11-15)

| | |
|---|---|
| Fecha | 2026-11-15 |
| Navegador y versión | el navegador del panel (Linux), Chrome 156, a 800×600 |
| Quién | el verificador, en el panel, en dos vueltas con el revisor |
| Commit | `547ab30`, con el cambio sin comitear |
| Origen | `localhost:8001/?depurar`, en inglés, con los eventos creados desde la consola |

| Paso | Resultado |
|---|---|
| P15 | ✅ bajo «Events» sólo el de hoy; «▸ Past events (1)» cerrada, sin caja y en su renglón; se abre (▾) y se cierra; elegir el pasado enlaza; al reabrir la hoja, cerrada; sin pasados, no sale; con sólo pasados, el rótulo sale una vez con la fila debajo. A igual día y hora, por título. En la hoja del lienzo, igual (sin repetir «sin pasados») |

Notas: un `corrupt` en la consola, de una nota que el verificador creó sin nombre desde la consola.
Sin probar: crear el evento pasado desde la interfaz, y el móvil.


### Pasada 16 — escritorio, M7, M8, M10 y M10c: el pegado y su red (2026-11-15)

| | |
|---|---|
| Fecha | 2026-11-15 |
| Navegador y versión | el navegador del panel (Linux), Chrome 156 |
| Quién | el verificador, en el panel, en tres vueltas con el revisor |
| Commit | `775d48d`, con el cambio sin comitear |
| Origen | `localhost:8001/?depurar`, con notas creadas desde la consola |

| Paso | Resultado |
|---|---|
| M7 | ✅ con un `paste` lanzado a mano (el panel no deja leer el portapapeles): la casilla marcada y sus dos hijas, debajo, y el cursor al final de la última; tras recargar, igual |
| M8 | ✅ (igual) en medio, entre las dos mitades; al principio, encima; en la vacía, en su sitio |
| M10 | ✅ (igual) una palabra entra dentro de la línea; `- [ ] uno` y `- [x] dos`, dos casillas, la segunda marcada |
| M10c | ✅ en medio de un texto, al final, en una línea vacía y en una hija (entran como hermanas): casillas de verdad en el modelo y ningún `text` con salto; tras recargar, igual. También con los saltos como `<br>` y un `input` de `insertFromPaste`, y con lo colado en plena composición (se recoge en el `compositionend`). Escribir, Intro, Retroceso, Tabulador, una palabra insertada y una composición normal (`á`) no parten nada |
| M10b | ✅ en el móvil, el usuario, el 2026-11-26, con el código de `4c1cea6` publicado |

Notas: lo colado en una composición como `x` + salto + casilla deja `x` en una línea de texto propia,
como al pegarlo. Sin errores nuevos en la consola.


### Pasada 17 — escritorio, el aspecto del grimorio en el editor (2026-11-29)

| | |
|---|---|
| Fecha | 2026-11-29 |
| Navegador y versión | el navegador del panel (Linux), Chrome 156, a 758×818 |
| Quién | el verificador, en el panel |
| Commit | `3eb303d`, con la tarea 7 del grimorio sin comitear |
| Origen | `localhost:8001/?depurar`, con una nota «Recetario» creada desde la consola |

| Paso | Resultado |
|---|---|
| A3 | ✅ ☐, ↳ apagado, la cadena, los romanos I II III y los bastos, en un renglón |
| F1 | ✅ caja y ✓ de tinta, sin relleno; marcada, tinta suave y tachado bermellón; se desmarca |
| N1 | ✅ título en gótica con la inicial bermellón y su raya; negrita y cursiva sin marcas; enlace bermellón punteado; el roto, apagado. Sin probar `\*suelta\*` ni `www.example.com.` |
| N4 | ✅ la activa con la pauta de oro, en la letra del libro; los `**` y los enlaces, como dicen R y S |
| O1 | ✅ «Abrir» con su manícula, «Cambiar» y «Quitar» bajo la línea. Sin probar la dirección suelta |
| U1 | ✅ «Ordenar» en bloque de tinta de arriba abajo de la barra, sin mover el dibujo; una manícula por línea; lo de escribir, apagado; sin cursor |
| U2 | ✅ las elegidas con fondo de oro y la manícula bermellón; la caja elige, no marca |
| U9 | ✅ se van las manículas y la elección; tocar una línea vuelve a escribir |
| V1 | ✅ barra crema con su filete; la casilla puesta, dibujada, en bloque de tinta; ↳ armado con borde discontinuo de tinta; los nombres al pasar el ratón |
| V3 | ✅ cada botón hace lo de antes |
| W1 | ✅ la papelera sólo en el modo, a tinta y apagada sin nada elegido |

Notas: sin errores en la consola.

### Pasada 18 — escritorio y 375 px, X: la paleta de los símbolos (2026-12-02)

| | |
|---|---|
| Fecha | 2026-12-02 |
| Navegador y versión | el navegador del panel (Linux), Chrome 156, en escritorio y a 375×812 |
| Quién | el verificador, en el panel |
| Commit | `e61be6d`, con el cambio sin comitear |
| Origen | `localhost:8001/?depurar`, en inglés |

| Paso | Resultado |
|---|---|
| X1 | ✅ «Pick a symbol», cuatro grupos de 12, 12, 12 y 10, con su nombre en el `title`; a 375 px entra entera |
| X2 | ✅ `Disolver ☿ con`, y lo escrito después cae detrás del ☿; también a 375 px |
| X3 | ✅ `con` seleccionado, sustituido por 🜍 |
| X4 | ✅ sin cursor no abre la hoja; con «Ordenar», apagado |
| X5 | ✅ la línea cambiada por consola con la hoja abierta: no se escribe; Cancelar, Escape, fuera y el atrás cierran sin escribir. Con la versión anterior del paso: sin el borrado ni el cursor tras cerrar |
| X6 | ✅ guardado `2648 fe0e`; la flecha lo cruza de una vez y el retroceso lo borra entero |
| X7 | 🔁 simulado (el panel no deja usar el portapapeles): copiado `Disolver ☿ ♈︎`, y pegado en otra nota con los mismos códigos. Fuera de la app, sin probar |
| X8 | ⏭ lo pasa el usuario en el móvil |
| V1–V3 | ✅ la barra con el pentagrama detrás de la cadena, «Symbols», en un renglón a 375 px |
| U1 | ✅ sólo «Symbols» apagado con «Ordenar» |

Notas: sin errores en la consola. La hoja tarda en asentarse al subir y un toque antes cae fuera de los
botones. Una línea cambiada por consola mientras se edita sigue enseñando el texto viejo hasta reabrir
la nota (de antes de esta tarea).

### Pasada 19 — escritorio y 375 px, P2, P9, P11 y P16–P21: crear y enlazar a la vez (2026-12-28)

| | |
|---|---|
| Fecha | 2026-12-28 |
| Navegador y versión | el navegador del panel (Linux), Chrome 156 (Claude 6.28899.6), en escritorio (1024×768) y a 375×812 |
| Quién | el verificador, en el panel |
| Commit | `5dff83f`, más lo sin comitear (`CLAUDE.md`, `android/.idea/deploymentTargetSelector.xml`, `src/ui/{App,CalendarPanel,DiagramCanvas,DiagramView,NoteEditor,NoteView,WindowsView,linkSheet,noteActions,sheet,eventSheet}.ts`, `src/ui/styles/hojas.css`, `src/ui/textos/{Textos,en,es}.ts`, `test/ui/VERIFICACION-MANUAL-{EDITOR,LIENZO}.md`, `test/ui/noteActions.test.ts`, `tools/roturas.mjs`) |
| Origen | `localhost:8001/?depurar`, en español; P16 también en inglés |

| Paso | Resultado |
|---|---|
| P2 | ✅ la hoja con «Pega una dirección» y «Notas», «Diagramas», «Eventos» y «Rutinas»; sin la nota actual (7 notas en el almacén, 6 en la hoja) y sin contextos. Sin diagramas: no se pudo comprobar (había 3); con eventos y rutinas vacíos, los dos grupos salen con su fila de crear |
| P9 | ✅ con Cancelar y con el atrás la hoja se cierra y la línea queda como estaba |
| P11 | ✅ «Cambiar enlace» con los cuatro grupos y sus filas de crear; elegir otra nota (`Cena`) cambia sólo el destino: el texto sigue siendo `Cena2` y el cursor queda tras el enlace |
| P16 | ✅ las cuatro filas de crear (`Nueva nota`, `Nuevo diagrama`, `Nuevo evento`, `Nueva rutina`) con fondo `rgb(43, 29, 14)`, letra `rgb(236, 220, 180)` y `::before` `none`; una fila normal: fondo `rgb(224, 204, 156)`, letra `rgb(43, 29, 14)`, `::before` `"❧ "`. Cuatro grupos aunque vacíos, la fila de crear la primera de cada uno. Igual en «Cambiar» y a 375 px (la hoja se desplaza, sin desborde horizontal). En inglés: «New note», «New diagram», «New event», «New routine» (hoja «Link to») |
| P17 | ✅ con «Cena»: se escribe `[Cena](#id)`, el cursor queda tras él (un `X` tecleado cae detrás), no se abre nada, y `Alfa` lista «Cena». Desde el General, la nota nueva no está en ningún contexto. En blanco: «Nueva Nota», con el enlace `[Nueva Nota](#id)`. Tocar el enlace saca la burbuja (Abrir, Cambiar, Quitar) y «Abrir» abre la nota. A 375 px, igual con «Cena3» |
| P18 | ✅ «Plano» desde el General: diagrama «Plano», en ningún contexto; en blanco: «Nuevo diagrama». Desde una nota de `Alfa`, «Mapa» queda en `Alfa` |
| P19 | ✅ «Correr»: `[Correr](#id)`; en el calendario, pestaña Rutinas, está «Correr», sin meta (la rutina sólo lleva `days: []`). En blanco: «Rutina». La casilla-atajo, sin probar |
| P20 | ✅ la hoja de enlazar se cierra y sube «Evento nuevo» con Día `2026-12-28`, Hora vacía y Motivo «Cena con Ana». Con `21:00` y Guardar: `[Cena con Ana](#id)`, y en el calendario, pestaña Eventos, «28 de diciembre de 2026 21:00 Cena con Ana». Con texto en blanco y motivo vacío: evento «Evento» (sin hora). A 375 px, «Cena con Luis» a las `20:00`: igual |
| P21 | ✅ con el día vacío y Guardar: «Pon un día válido.» en rojo y la hoja no se cierra. Cancelar, el atrás y Escape la cierran sin crear nada (eventos antes y después: 2; la línea con la misma longitud) y `document.activeElement` es `SPAN.texto` (no el `body`) las tres veces. Tras Escape, un atrás más sale de la nota a la ventana (`history.state` `null`). «Tocar fuera»: sin probar |

Notas: la consola, sólo `Failed to load resource: the server responded with a status of 404 (File not found)`, una vez por cada carga de la página (tres), con casi toda seguridad `/favicon.ico` (responde 404). La hoja tarda en asentarse al subir y un clic antes cae fuera de lo que se busca; en una hoja más alta que el panel, «Nuevo evento» y «Nueva rutina» quedan abajo y hay que desplazar. La hora, con `type`, no entra en el campo `time`: se puso con `form_input`. Una nota vacía con el nombre por defecto se borra al salir, así que el enlace a ella queda apagado (como dice la lista).

### Pasada 20 — escritorio, N1: el enlace en azul (2026-12-30)

| | |
|---|---|
| Fecha | 2026-12-30 |
| Navegador y versión | el navegador del panel (Linux), Chrome 156 (Claude 6.28899.6), en escritorio |
| Quién | el verificador, en el panel |
| Commit | `85b597a`, más lo sin comitear (`src/ui/styles/{base,editor}.css`, `test/ui/VERIFICACION-MANUAL-EDITOR.md`) |
| Origen | `localhost:8001/?depurar`, en español |

| Paso | Resultado |
|---|---|
| N1 | ✅ sólo los enlaces: el vivo, `rgb(0, 0, 238)` con subrayado continuo, sin corchetes ni paréntesis; el roto, apagado (`rgb(122, 101, 70)`). Igual con la línea activa, donde el enlace es un bloque que no se edita por dentro. Negrita, cursiva y título, sin probar |
