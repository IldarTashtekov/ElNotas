# Fase 13 — El aspecto de grimorio: diseño

Planteado con el usuario el 2026-11-26, con maquetas en el navegador. Las maquetas elegidas están junto
a este documento, en `grimorio-maquetas/` (se abren tal cual en el navegador; cargan las letras de
Google sólo para verse, la app no). Cada apartado dice cuál es la opción elegida en cada maqueta.

## 1. Qué es y por qué

ElNotas deja de parecer una **terminal de fósforo** (letras verdes que brillan sobre negro, letra
monoespaciada, líneas de barrido) y pasa a parecer un **grimorio de mago**: un libro antiguo de hechizos,
de papel crema iluminado con lapislázuli, oro, bermellón y verde, con letra gótica en los títulos y de
imprenta antigua en el texto, cintas de tela como marcapáginas e iconos dibujados con ese aire.

**El criterio que manda, dicho por el usuario:** es un grimorio **de mago** antes que un libro medieval.
El fondo medieval (letras, papel, iluminación) se queda, pero el sentido de cada icono viene de la
magia, el tarot y la astrología (el arco astral, la calavera, los bastos de Marsella), no de la
artesanía del copista (por eso se descartó el raspador para borrar).

**Las referencias del usuario** (en `/home/ubuntu/proyectos-dev/Arte medieval/`, fuera del repo): la
rueda zodiacal de un breviario, una página del *Libro de horas de Leonor de la Vega* y el mes de mayo
de las *Très Riches Heures du duc de Berry*. De ellas sale la paleta: papel casi blanco, color crema,
y lapislázuli, oro, bermellón y verde intensos.

**Es un cambio de aspecto, con unas pocas piezas de comportamiento visual** (el pergamino que se abre al desplegar, el ojo que se cierra al ocultar). **El dominio, los
puertos, el almacenamiento y el comportamiento de cada vista no cambian.**

## 2. Objetivos, lo que no es, y lo que lo haría fracasar

**Objetivos**
- Toda la app con el aspecto de grimorio: las cinco vistas, las hojas, las cintas y la barra del editor.
- Las dos letras, dentro de la app: funciona sin conexión, en la PWA y en Android, como hoy.
- Los iconos nuevos, dibujados a mano en SVG, propios, sin librería.

**Lo que no es (fuera de esta parte de la fase)**
- **El formato del texto** (negrita, cursiva, tachado, subrayado) y **el texto más grande**: son de la
  Fase 13 pero se plantean aparte.
- **Los ajustes a la correa larga** de la Fase 13: aparte.
- **El nombre nuevo de la app**: más adelante, dicho por el usuario.
- **El icono de la app** (un mago apuntando en un grimorio): lo busca el usuario. Mientras, se queda el
  actual. Si viene de fuera, su licencia tiene que permitir usarlo.
- **El diseño definitivo de los dos pergaminos** de «nota nueva» y «diagrama nuevo»: por ahora, el de
  la maqueta; se rediseñarán más adelante.
- **El arco grande como cabecera del calendario** (maqueta `grimorio-5-arco.html`, parte 2): descartado
  por ahora; el arco va sólo como icono.
- **Cambiar la papelera, ↳ anidar y los eslabones de enlazar**: se quedan como están, repintados a
  tinta. La guadaña quedó como idea para la papelera más adelante.

**Lo que lo haría fracasar aunque funcione**
- Que algo deje de funcionar o cambie de comportamiento: esto es aspecto.
- Iconos que no se reconocen a su tamaño real (20–30 px). Cada icono se mira a ese tamaño, no sólo en
  grande; varios se rediseñaron por eso (los romanos, la guadaña, los bastos).
- Un interruptor para elegir entre fósforo y grimorio: el fósforo **desaparece**.
- Cargar las letras de un servidor externo, o pintar iconos con caracteres que Android convierte en
  emojis de colores (☠, ♏, ⚙…): todo lo que se dibuja va en SVG.

## 3. Cómo se construye (elegido por el usuario)

Se consideraron tres caminos:
1. **Sustituir a la vista, por capas — el elegido.** Primero la base común (colores, papel, letras, y
   fuera el fósforo y el CRT); después, vista a vista, cada una con sus iconos. La app funciona en todo
   momento y cada paso se comprueba solo. Nada se publica hasta que el usuario junta la rama con `main`.
2. Construirlo aparte, detrás de un interruptor, y cambiar al final. Descartado: obliga a mantener los
   dos aspectos a la vez, justo lo que el usuario no quiere.
3. Vista a vista sin base común. Descartado: cada vista traería sus colores y habría que unificar al
   final, contra la regla de «colores sólo en `base.css`».

## 4. Lo decidido, pieza a pieza

### 4.1 Base: papel, colores, letras

- **Papel crema** (`#f6eedb` en las maquetas) como fondo de la página; **cuero** (`#3b2416`) donde
  asome el fondo alrededor de la página. **La pantalla de carga y `--ground` se quedan negros
  (`#050301`) hasta que llegue el icono nuevo:** `build-pages.mjs` exige que `--ground` sea igual al
  fondo del icono adaptativo de Android y al de `capacitor.config.json`, y cambiarlo pondría el «nerd»
  actual sobre marrón. El cuero, por tanto, en otra variable. Tinta `#2b1d0e`, tinta suave `#6b5236`, bermellón de rúbrica `#8b1e1a`,
  oro `#c9a13b`, lapislázuli `#1b3a9c`, verde `#2f6b3a`. Los valores exactos, del constructor; los
  colores, como hoy, sólo en `base.css`.
- **Siempre en claro.** Sin modo oscuro, como hoy no hay modo claro.
- **Fuera el fósforo:** las tres variantes (verde, ámbar, magenta), su elección en ⚙, el brillo de las
  letras (`--brillo`, `--brillo-fuerte`) y las líneas de barrido (`body::after`).
- **Letras:** **UnifrakturMaguntia** (gótica) en los títulos, con la **primera letra en bermellón y
  algo mayor**; **IM Fell English** (imprenta antigua) en todo lo demás. Las dos, con licencia SIL Open
  Font License, **dentro del repo** en formato `woff2`, con su licencia al lado, cargadas con
  `@font-face`. Los números de IM Fell son «a la antigua» (de alturas distintas, el 1 parece una I);
  se quedan así, como en las maquetas del calendario, que el usuario aprobó.
- **Crear y confirmar** (hoy, vídeo inverso verde): **bloque de tinta** con letra crema.
- **Borrar:** **bloque bermellón lleno** con letra crema. El rojo ya no es «sólo para borrar» (es
  también la tinta de las iniciales y del «hoy»): borrar se distingue por ser rojo **lleno**.
- **Añadir:** la **cruz trebolada verde** (cada brazo acaba en tres pétalos redondos). El verde vuelve a
  ser el color de añadir.
- Esquinas, rectas como hoy. Sombras, ninguna.

### 4.2 Ventanas: cintas de tela

Maqueta `grimorio-1.html`, opción **A**; con iconos, `grimorio-18-editor.html`.
- Las pestañas pasan a ser **cintas de tela que cuelgan del borde de arriba**, con la punta en «V»; la
  activa, más larga. El nombre, **en vertical**, algo mayor que en la maqueta y cortado con «…» si no
  cabe.
- **Sin símbolo delante del nombre** (hoy ≡ ▤ ¶ ◇ ▦), **salvo la del calendario**, que lleva el **arco
  iluminado** (4.8) en vez del nombre.
- **El color de cada cinta**, de una paleta fija de tintas apagadas (granate, verde botella, ocre,
  morado…). **Es estable por ventana:** sale de su referencia (no de su posición), así que reordenar o
  cerrar otra no cambia los colores, y no se guarda nada. **El General y el calendario quedan fuera de
  esa rueda**, con color fijo: el General granate y el calendario lapislázuli.
- **El «+» del final**, la cruz trebolada verde.
- **La ✕ de la cinta activa:** los bastos pequeños, en crema, en la parte baja de la cinta, bajo el
  nombre.
- El comportamiento, el de hoy: se deslizan de lado si no caben, se reordenan con pulsación larga, la
  ✕ sólo en la activa y sin confirmar.
- **Las cintas sólo son la fila de la vista ventanas, como hoy las pestañas.** Una nota, un diagrama,
  el calendario o ⚙ abiertos encima siguen tapándolas. La maqueta del editor dibuja las cintas sobre una
  nota, pero representa **una ventana de nota**, no una nota abierta encima.

### 4.3 General y listas: un índice

Maqueta `grimorio-3.html`, parte 1.
- Cada nota o diagrama, **una entrada de índice**: viñeta roja (❧ nota, ⌘ diagrama), el nombre y una
  línea de puntos hasta el tipo en cursiva.
- **Nota nueva y diagrama nuevo:** dos **pergaminos iluminados** (maqueta `grimorio-6-botones.html`,
  versión B): un rollo con renglones y la primera letra en rojo (nota) y otro con tres cartelas unidas
  (diagrama), con borde y rodillos de oro y un sello con la cruz trebolada verde. **El pequeño (diagrama)
  se monta sobre el grande (nota)**, tapándole una esquina; no al lado como en la maqueta.
- **Ocultar y mostrar** (hoy, ojo tachado): **el ojo enseña la acción del botón**, como su texto:
  **cerrado** en «Ocultar» y **abierto** en «Mostrar». Con una selección mezclada, el botón hace lo que
  ya decide hoy la lógica, y el ojo va con esa acción.
- **Plegar y desplegar:** **un pergamino enrollado** cuando está plegado y **abierto** cuando está
  desplegado. Vale para **todos**: los ▸/▾ de «eventos pasados» (en el calendario y en la hoja de
  enlazar) y de «rutinas archivadas», y el ◀ de la fila de ocultos.
- **Ni el pergamino ni el ojo se animan:** se cambia un dibujo por otro, sin movimiento. «Nada se mueve»
  sigue en pie.
- La ✓ de elegida al seleccionar y el asa de reordenar de la lista: como en el editor (4.5).

### 4.4 Configuración (⚙)

Maqueta `grimorio-3.html`, parte 1.
- Cada apartado, con un **rótulo en bermellón y versalitas** con un filete que se desvanece; los campos,
  una línea para escribir encima.
- **Sin el apartado del fósforo.**
- **«Borrar todo»**, bloque bermellón con una **calavera** dibujada a su izquierda, en crema. La
  calavera, **sólo ahí**: es lo único que se lo lleva todo sin vuelta atrás.
- **⚙ se queda** como engranaje («una tecnología medieval», dice el usuario), dibujado a tinta.

### 4.5 Editor de notas

Maqueta `grimorio-18-editor.html`, opción **A**; «Ordenar», `grimorio-7-ordenar.html`, opción **A**.
- **La barra de abajo, clara:** papel con una línea fina encima, iconos en tinta; el botón puesto, en
  bloque de tinta.
- **La línea activa** (la del cursor, que se ve en crudo): **una pauta dorada debajo**. Lo crudo va en
  **la letra del libro**, con los signos de Markdown (`[ ] ( )` …) **en gris**, no en monoespaciada.
- **Los títulos `# ` de una nota**, en gótica con la inicial en bermellón, como los demás títulos.
  **La negrita**, con la negrita que imita el navegador sobre IM Fell (que no tiene negrita propia).
  Se revisa cuando se plantee el formato del texto, que es otra parte de la Fase 13.
- **Casilla:** se queda como está (☐, y ✓ al marcarla), a tinta. El ☑ del botón «Casilla» puesto se
  dibuja en SVG con el mismo aspecto, porque Android lo pinta como emoji. Marcada, el texto **tachado en
  bermellón** y en tinta suave.
- **Enlace:** bermellón con subrayado punteado.
- **«Ordenar»:** el botón, con **I, II y III en vertical** (más gruesos y algo más alto que los demás
  botones, sobresaliendo un poco de la barra cuando está puesto). **El asa** de cada línea, una
  **manícula** (la manita de los márgenes de los códices) que señala la línea; la elegida, con fondo
  dorado y la manícula en bermellón.
- **Cerrar:** los bastos (4.8).

### 4.6 Diagramas

Maqueta `grimorio-2.html`, diagrama **A**.
- **Pergamino limpio, sin la rejilla de puntos.**
- **Cada nodo, una cartela** de doble filete en tinta. **«Hecho»**, tachado en bermellón.
- **Las relaciones**, en tinta; el texto de una relación, en cursiva bermellón.
- **La mira** (volver al origen, ×1): se queda como mira, a tinta.
- **Selección:** **como hoy**, repintada a tinta: el botón del modo, el rectángulo que se dibuja al
  arrastrar con su **línea discontinua**, y la marca de los nodos elegidos. Sin brillo. (Se pensó en un
  círculo mágico con línea brillante; el usuario lo descartó.)

### 4.7 Calendario

Maqueta `grimorio-2.html`, calendario **A**; flechas, `grimorio-9-cerrar.html`.
- Un **almanaque**: sin casillas, los días entre filetes finos; el mes en gótica con inicial roja; las
  iniciales L M X… en bermellón.
- **Hoy, rodeado a mano:** un círculo de tinta bermellón algo torcido.
- **Día con evento:** una crucecita bermellón (✠) en la esquina, en vez del asterisco. Dibujada.
- **Rutinas:** los días marcados, una **✗ de tinta**; los no marcados, un punto apagado; la columna de
  hoy, sombreada en oro suave. La ✓ de meta cumplida y el % de la gráfica, como están.
- **Mes anterior y siguiente:** **manículas** señalando a izquierda y derecha.
- Pestañas Eventos y Rutinas, subrayadas en bermellón la activa.

### 4.8 Hojas y los iconos que se ven siempre

Hojas, maqueta `grimorio-3.html`, parte 2, opción **A**.
- **Hojas** (las que suben desde abajo): papel crema con un **doble filete** de tinta, título en gótica,
  opciones con ❧ roja, botones como en 4.1.
- **Cerrar (✕):** **dos bastos del Tarot de Marsella en aspa**, finos, con los muñones de las ramas y los
  cabos en bisel, **en madera lisa** (maqueta `grimorio-11-bastos-marsella.html`, opción **A**). En
  **todos** los ✕: la cinta activa, la nota, el calendario, ⚙ y el «✕ Salir» del diagrama.
- **Los que se quedan como caracteres**, porque Android no los convierte en emoji: `⋮` (el menú),
  `↳` (anidar), y el `▦`/`%` del interruptor entre el mes y la gráfica de rutinas. El `▦` de ese
  interruptor no es el icono del calendario: dice «ver el mes» y se queda.
- **Calendario (▦):** el **arco de las *Très Riches Heures*, iluminado**: banda de oro, cielo
  lapislázuli con estrellas, sol de oro (maqueta `grimorio-5-arco.html`, parte 1, opción **B**). Al ser
  medio círculo, se centra en la altura de los demás iconos.
- **Criterio de color:** los iconos que se ven siempre (el arco, los pergaminos, la cruz, los bastos),
  en color; los de las barras y las listas, a tinta.

### 4.9 Lo que se apunta como propuesta de Claude (el usuario no la discutió)

El usuario puede cambiar cualquiera; el constructor no.
- El papel **crema** en vez del pergamino tostado de las primeras maquetas.
- **Manícula también** en «‹ Volver al día» (formulario de un evento) y en «↗ Abrir» (un enlace).
- El sello de los pergaminos, **con la cruz trebolada verde**.
- **La pantalla de carga, negra todavía**, para no tocar el icono actual (4.1).
- Los números «a la antigua» de IM Fell, sin cambiar.
- **El color de cada cinta, estable por ventana**; General granate y calendario lapislázuli (4.2).
- **La ✕ de la cinta activa**, abajo en la cinta (4.2).
- **El ojo enseña la acción**, y **el pergamino de plegar vale para todos los pliegues** (4.3).
- **Títulos `# ` en gótica** y **negrita imitada** por ahora (4.5).
- **Bastos en todos los ✕**, y `⋮`, `↳` y `▦`/`%` como caracteres (4.8).

## 5. Lo que toca en el repo

- **`src/ui/styles/`**: `base.css` entero (tokens, letras, fuera brillo y barrido) y cada CSS de vista.
- **Las letras:** una carpeta nueva para los `woff2` y su licencia, **añadida a lo que publica
  `tools/build-pages.mjs`** (y por tanto a la caché del *service worker* y a la app de Android).
  **Las descarga el usuario**: el *sandbox* no tiene red.
- **El manifiesto, Android y `capacitor.config.json`:** no cambian. `--ground` sigue negro (4.1), y
  `build-pages.mjs` sigue comparándolo como hoy.
- **El fósforo, fuera del código:** `src/ui/phosphor.ts` y su prueba, el campo `phosphor` del `UiState`,
  su apartado en `SettingsView.ts`, su cableado en `main.ts`, los textos en `es` y `en`, y **sus cuatro
  roturas en `tools/roturas.mjs`** (una guarda que se va se lleva su rotura). Un `UiState` o una copia
  de seguridad viejos que traigan `phosphor` **se leen sin quejarse** y el campo se ignora; la clave
  heredada `elnotas:phosphor` sigue en la lista de las que se borran.
- **Los iconos:** SVG dibujados en código, como ya hacen la papelera, los eslabones y la mira. Dónde
  viven (un módulo de iconos en `src/ui/` o junto a cada vista), del constructor.
- **Lo que decide sin DOM** (por ejemplo, el color de cada cinta), puro y con pruebas en Node.
- **Textos nuevos** (las etiquetas accesibles de los iconos nuevos, si cambian), en `es` y `en`.
- **`README.md`:** descripción nueva de la app, con el aspecto de grimorio. Al final de la fase.
- **`CLAUDE.md` → *Aspecto*** (y lo que toque de *Navegación y UI* y *Diagramas*): se reescribe con lo de
  aquí. Choques con decisiones cerradas de hoy, que caen:
  - «Terminal de fósforo: verde, ámbar o magenta, a elegir en ⚙ · siempre en oscuro».
  - «Letra monoespaciada del sistema, sin fuente propia».
  - «Crear o confirmar, en vídeo inverso; el rojo, sólo para borrar y los errores. Sin verde de crear».
  - «CRT suave y fijo».
  - «Icono … el nerd con lluvia de letras verdes … carga negra»: **no cae todavía**. Cambia con el
    icono nuevo, más adelante.
  - «Ventanas en pestañas» (pasan a cintas, con el mismo comportamiento).
- **Las listas de verificación:** las que hablan del fósforo o del aspecto de terminal
  (`test/ui/VERIFICACION-MANUAL-TERMINAL.md` sobre todo, y los pasos sueltos de las demás) se
  reescriben para el grimorio.

## 6. Lo que queda al constructor

- Los valores exactos de cada color, tamaño, grosor y separación, partiendo de las maquetas.
- El dibujo final de cada icono a partir de las maquetas, **mirado a su tamaño real**.
- El orden de las tareas dentro de «base primero, luego vista a vista», y cómo se parte en commits.
- Dónde viven los iconos en `src/ui/`.
- Qué pasos de qué listas se reescriben y cuáles se añaden.
