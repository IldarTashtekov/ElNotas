# Grimorio de mago — diseño (Fase 13, segunda vuelta)

Decidido con el usuario el 2026-11-30, sobre las maquetas
`grimorio-maquetas/grimorio-20-mago.html` (siete ideas; eligió la 7), `grimorio-21-mezcla-detalle.html`
(cambio a cambio) y `grimorio-22-letras.html` (letras para los títulos). Sigue al diseño
`2026-11-26-grimorio-design.md`, ya construido: esto lo retoca, no lo sustituye.

## Para qué

La primera vuelta quedó **libro medieval**: un códice ordenado, de copista. El usuario lo quiere
**grimorio de mago**, entre el manuscrito Voynich y un grimorio ocultista, y sin miedo a los
colores. De las siete ideas eligió la mezcla del círculo de invocación con las aguadas del
Voynich, también porque es la que menos cambia. Sólo cambia el aspecto: el comportamiento no se
toca.

**Anti-objetivos:** que parezca oscuro o de terror; que algo se mueva; que el adorno se coma sitio
del móvil o tape lo que se lee.

## Lo que cambia

1. **El fondo.** El papel pasa a **pergamino** `#ecdcb4`, más tostado hacia los bordes, con dos
   **aguadas** de acuarela (arriba a la derecha y abajo a la izquierda) y una mancha vieja. Sólo
   CSS, con degradados; sin imágenes. *Decisión de Claude:* las aguadas, con el verde y el violeta
   de la paleta (no con los «hoja» y «agua» de la maqueta, que el usuario quitó).
2. **La paleta.** Se quedan pergamino, tinta, tinta suave, oro, lapislázuli y el **verde de antes**
   (`#2f6b3a`). El bermellón sube a **carmín** `#b0182a`. Entra el **violeta** `#5b2a86`. Fuera el
   «hoja» y el «agua» de la maqueta.
   *Decisiones de Claude:* la variable `--bermellon` pasa a llamarse `--carmin` (el nombre diría
   otra cosa), y con ella los documentos que dicen «bermellón»; la tinta suave y los filetes se
   oscurecen lo justo para leerse sobre el pergamino (`#5e4126`, `#8c6a3c`, `#cdb07a`), y la tinta
   se queda como está.
3. **La letra de los títulos:** **IM Fell English SC** (las versalitas de la del texto), con la
   inicial en carmín. Sale la gótica UnifrakturMaguntia y sus ficheros. La nueva ya está en
   `assets/letras/` con su licencia (`IMFellEnglishSC-Regular.woff2`, `OFL-IMFellEnglishSC.txt`),
   puesta por el usuario.
4. **La cabecera, como está.** Ni el círculo con pentáculo ni las lunas de la maqueta. Más
   adelante se le añadirá algún adorno de fondo; no se apunta todavía.
5. **Los márgenes, los dos:** una **enredadera** verde con hojas que sube por la izquierda y
   **sigilos** sueltos por la derecha. Adorno fijo: no se toca ni se mueve.
   *Decisión de Claude:* en el `padding` que ya tiene el cuerpo (1rem por lado), sin quitar ancho;
   con `mask-image` y el color de la variable, para que el color siga viviendo sólo en `base.css`.
6. **Las viñetas de las filas:** dos **sigilos** dibujados en SVG, uno de nota y otro de diagrama,
   en lugar de ❧ y ⌘ (quita además la duda de que salgan con la letra del sistema en Android).
   Su **color, fijo por elemento**, sacado de su id como el de las cintas: no cambia al reordenar
   ni al recargar. *Decisión de Claude:* de cuatro, verde, lapislázuli, violeta y carmín.
7. **Las casillas, como ahora:** cuadradas, de tinta, con ✓.
8. **El calendario, como ahora:** el círculo de hoy y la crucecita, los dos en carmín.
9. **Algo más grandes** el botón del calendario (el arco) y los bastos de cerrar.
   *Decisión de Claude:* un 20 % más; «los bastos de cerrar» se lee como los de la cabecera de lo
   que se abre encima, no los pequeños de la punta de las cintas.
10. **Las cintas más arriba del título.** Hoy sobra aire entre lo de arriba y el título, porque se
    dejó sitio para que las cintas no llegaran a él. Se quita: las cintas pueden **tapar un poco**
    el título cuando cuelgan mucho; el usuario lo acepta.

Lo demás (lienzo, calendario, ⚙, hojas) no se rediseña: hereda el fondo, la paleta y la letra.

## Lo que choca con decisiones cerradas de `CLAUDE.md`

Cambian, y se reescriben en `CLAUDE.md` al hacerlo:

- «Dos letras en la app: **gótica en los títulos**, inicial bermellón; IM Fell en lo demás» →
  IM Fell English SC en los títulos, inicial carmín; IM Fell en lo demás.
- «Grimorio… papel crema, tinta, **bermellón**, oro, lapislázuli y verde» → pergamino, tinta,
  carmín, oro, lapislázuli, verde y violeta.
- «borrar, en **bermellón** lleno» → en carmín lleno.

Se mantienen: siempre en claro, sin esquinas ni sombras, nada se mueve, iconos propios en SVG.

## Enfoques

Hay uno sensato: el de la primera vuelta. Los colores, como variables en `base.css`; los dibujos
nuevos (enredadera, sigilos, viñetas), en `src/ui/iconos.ts` o como máscaras en `base.css`; las
letras, en `assets/letras/`. Una hoja de estilos aparte por «tema», o un cambio de tema en ⚙, no
encajan: hay un solo aspecto y no se elige.

## Lo que queda al que lo construya

- La forma exacta de la enredadera y de los sigilos (de margen y de viñeta), partiendo de la
  maqueta 21.
- Cómo bajan las cintas sobre la cabecera (punto 10) sin que el carril pierda el desliz.
- Las listas `VERIFICACION-*.md` que nombran gótica, bermellón, ❧ o ⌘, al día.
- Si la copia publicada (`tools/build-pages.mjs`, `pwa/sw.js`) necesita algo para la letra nueva.
