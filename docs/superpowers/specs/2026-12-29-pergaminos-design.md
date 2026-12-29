# Los pergaminos de crear: diseño

Pedido por el usuario el 2026-12-29: los dos botones de crear, nota y diagrama, como pergaminos de
hoja vertical con un rodillo arriba y otro abajo; el de diagrama con el árbol de la vida de la
cábala y el de nota con sigilos escritos. Un retoque más en `fase-13`. Es el rediseño que el diseño
del grimorio dejó para más adelante («el diseño definitivo de los dos pergaminos»). Maqueta:
`grimorio-maquetas/pergaminos-01-crear.html`.

## Para qué

Que los dos botones de crear sean dibujos del grimorio y digan qué crean por lo que llevan dentro:
escritura, o un esquema.

## Las formas que se miraron

- **Sin sello** *(elegida por el usuario)*: sólo el pergamino y lo que lleva dentro.
- Con el sello de «nuevo» de hoy (el disco con la cruz trebolada) en la esquina: tapaba los sigilos
  y la base del árbol, y a tamaño real llamaba más que el dibujo.
- El solape de los dos botones: el de hoy, **uno intermedio** *(elegido)* y uno mayor, que dejaba
  poco del de nota para tocarlo sin dar al de diagrama.

## Lo que se ve

- **Los dos pergaminos, iguales de forma**: hoja vertical de bordes ondulados entre dos rodillos, el
  de arriba y el de abajo, con la espiral de cada rodillo a la **derecha** (abren hacia la izquierda).
  Papel, el rodillo un tono más hondo y el contorno marrón (el `--filete`), en plano.
- **Nota nueva**: una inicial carmín y renglones de sigilos en tinta. Lo escrito no va espejado.
- **Diagrama nuevo**: el árbol de la vida entero, las diez sefirot y sus veintidós senderos, en
  tinta; Kéter, arriba, de lapislázuli; Tiféret, en el centro, de oro. (Se probó todo en tinta y el
  usuario se quedó con los colores.)
- **Sin sello** en ninguno de los dos.
- Un tercio más grandes que hoy, en el mismo sitio (nota 4.35rem, diagrama 3.35rem montado encima
  de su esquina de abajo), y **más solapados**: el de diagrama, a unos 1.85rem a la izquierda del
  borde del de nota, y el de nota, unos 1.2rem por encima del de diagrama. (Se probaron al tamaño de
  antes, 3.25rem y 2.5rem, y el usuario los pidió un tercio más grandes.)

## Cómo se hace *(propuesta de Claude)*

- `pergaminoNota` y `pergaminoDiagrama` en `src/ui/iconos.ts` se redibujan en SVG, como los demás
  dibujos, con sus colores por clase en `base.css`. El sello se va de los dos; `brazos` sigue
  sirviendo a la cruz trebolada.
- `pergaminoPlegado` (el de plegar en eventos, rutinas y enlaces) usa los mismos rodillos de hoy:
  **no cambia**. Si comparte `rodillo` o `pliego` con los nuevos, se separan.
- El solape, sólo en `barras.css` (`.mas` y `.mas-diagrama`).

## Cómo se comprueba

- Nada nuevo que decidir en lógica: sin pruebas en Node ni roturas nuevas.
- Un paso en la lista de verificación que toque la lista de un contexto: los dos pergaminos se ven,
  cada uno crea lo suyo y el de nota se puede tocar por la parte que asoma. Lo pasa el verificador
  en el panel, a tamaño de móvil y de escritorio; en el móvil de verdad, el usuario.

## Fuera

- El pergamino de plegar.
- Cualquier otro uso del sello o de la cruz trebolada.
