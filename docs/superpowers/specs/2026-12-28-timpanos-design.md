# Las páginas del calendario de *Las muy ricas horas*, detrás de cada mes: diseño

Pedido por el usuario el 2026-12-28. Un retoque más del aspecto de grimorio, en `fase-13`. Maqueta:
`grimorio-maquetas/timpano-01-donde.html`.

## Para qué

Que cada mes del calendario tenga su propia estampa, sacada del libro de horas más conocido de
la Edad Media: el tímpano del mes (el semicírculo azul con el carro del sol y los signos del
zodiaco), con un poco de la escena de debajo.

## Lo que se ve

- **Detrás de la rejilla de los días**, desvaída (al 42 %, como en `timpano-02-meses.html`): la página del mes
  del libro. Los números, la crucecita de los eventos, el borde de las rutinas y el círculo de hoy,
  encima, como hoy.
- **Encaje:** la página llena el ancho de la rejilla, pegada arriba. Se ve sobre todo el tímpano y,
  debajo, el principio de la escena; lo que no cabe queda fuera. *Decidido por el usuario: «que se
  vea principalmente el tímpano; si se ve un poco más, no pasa nada; sin recorte forzoso».*
- **El borde de abajo, difuminado** *(propuesta de Claude)*: la imagen se va apagando en el último
  tramo, para que la escena no acabe en una raya cortada.
- Cada mes, su página: al deslizar a otro mes, cambia con él. En las dos pestañas (Eventos y
  Rutinas). Con la gráfica de una rutina encima, el mes está tapado y la imagen con él.
- **El tamaño del mes no cambia** (*decidido por el usuario*), ni hay imagen en otra vista.

## Las imágenes

- De Wikimedia Commons, **dominio público**: la serie `Les Très Riches Heures du duc de Berry
  <mes>.jpg`; mayo, de `Frères Limbourg - Très Riches Heures du duc de Berry - mois de mai - Google
  Art Project.jpg`, porque la serie no lo tiene. Las bajó el usuario a `~/Downloads/timpanos-berry/`.
- **Sin recortar**: la página entera, reducida a 600 px de ancho y en JPEG de calidad media
  *(propuesta de Claude)*: unos 80–100 KB cada una, alrededor de 1 MB las doce. Detrás de los días,
  desvaída, no se nota la pérdida.
- En `assets/meses/`, de `01.jpg` a `12.jpg`, con un `LEEME.md` que dice de dónde sale cada una y
  que son de dominio público, como las licencias de `assets/letras/`.

## Cómo se pinta

- La rejilla lleva el número de su mes en un atributo (`data-mes="12"`), que `CalendarPanel.ts`
  pone al pintar el mes.
- `calendario.css` pinta la imagen en un `::before` de la rejilla, detrás de los días, con una
  regla por mes (`[data-mes="12"]` → `url("../../../assets/meses/12.jpg")`). La ruta, relativa a la
  hoja de estilo, como las letras de `base.css`; ningún texto ni ruta en el código TypeScript.
- La copia publicada y el `.apk` llevan `assets/meses/` (`CARPETAS` de `tools/build-pages.mjs`), así
  que el *service worker* las guarda y se ven sin conexión.

## Cómo se comprueba

- Un paso nuevo en `test/ui/VERIFICACION-CALENDARIO.md`: la página del mes detrás de la rejilla, la
  de cada mes al deslizar, los días legibles encima, el borde de abajo difuminado, también a 375 px.
- Ningún guardián mira las rutas de las hojas de estilo (tampoco las de las letras): si falta una
  imagen, ese mes sale sin ella y la consola da un 404. Por eso el paso de la lista recorre los doce
  meses, en local y sirviendo `dist/pages/`.
- En el móvil, lo prueba el usuario: que se vea sin conexión tras instalar la PWA.

## Fuera

- Cambiar el tamaño del mes, poner imágenes en otras vistas, y recortar a mano cada tímpano.
