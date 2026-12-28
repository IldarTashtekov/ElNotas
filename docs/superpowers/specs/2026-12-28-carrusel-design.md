# El mes en carrusel: diseño

Pedido por el usuario el 2026-12-28, tras probar deslizar el mes: «al deslizar no se ve como que
deslizas; ahora simplemente el gesto cambia de mes». Un retoque más en `fase-13`. Maqueta:
`grimorio-maquetas/timpano-03-carrusel.html`.

## Para qué

Que pasar de mes se sienta como pasar una hoja: el mes va con el dedo y, al soltar, termina de pasar.
Hoy el gesto funciona, pero nada en pantalla responde hasta que el mes cambia de golpe.

## Las formas que se miraron

- **A, sigue al dedo y cambia de golpe al soltar.** Sin animación: cumplía «nada se mueve» tal cual.
- **B, carrusel** *(elegida por el usuario, tras probar la maqueta)*: sigue al dedo y, al soltar,
  termina de pasar con un deslizamiento corto, o vuelve a su sitio. Más natural; pide pintar el mes
  vecino y abre una excepción a «nada se mueve».
- La velocidad: 160, 220 o 320 ms. *Elegida por el usuario: **220 ms**.*

## Lo que se ve

- **Mientras se arrastra de lado**, la rejilla va pegada al dedo y asoma, por el lado del que viene,
  la del mes vecino, con sus días, sus marcas y su página del libro.
- **Al soltar**, pasa al vecino si el dedo corrió **más de la cuarta parte del ancho** o fue **un golpe
  rápido** (más de 30 px a más de 0,5 px/ms). Si no, vuelve a su sitio. Las dos cosas, en **220 ms**,
  frenando al final (`ease-out`).
- **Sólo se mueve la rejilla.** El título y las iniciales de la semana se quedan quietos; el título
  cambia cuando el mes llega a su sitio.
- **Un gesto nuevo con el anterior aún pasando** lo acaba de golpe y empieza.
- **Quien tenga pedido en el sistema menos movimiento** (`prefers-reduced-motion`): el mes sigue al
  dedo, pero al soltar cambia de golpe, como la A. Igual que ya hacen las hojas.
- **En el borde del calendario** (sin mes vecino: antes de enero del año 1 o tras diciembre del 9999): de ese lado no asoma nada y
  el dedo no lo mueve.
- **Lo que ya había no cambia:** un arrastre corto no cambia de mes, el desplazamiento vertical de la
  página sigue siendo vertical, y soltar tras arrastrar no abre el día que había debajo.

## Cómo se pinta *(propuesta de Claude)*

- La rejilla va dentro de una **ventana** que recorta (`overflow: hidden`) y, dentro, una **cinta**
  con tres rejillas: el mes anterior, el que se ve y el siguiente. La cinta se desplaza con
  `transform`; las dos de los lados son `inert` (ni se tocan ni reciben el foco).
- Al acabar de pasar, el mes nuevo pasa a ser el del centro y la cinta vuelve a centrarse sin
  animación: no se nota.
- Lo que decide —si el gesto es de lado o en vertical, si al soltar pasa o vuelve, y cuánto se deja
  mover en el borde— es puro, en `gestures.ts`, con pruebas en Node. La animación, en
  `calendario.css`, con la duración allí.

## «Nada se mueve»

`CLAUDE.md` → *Aspecto* dice «Nada se mueve»; ya tenía excepciones de hecho (la hoja sube al
abrirse, las cintas de las ventanas se deslizan). Pasa a decir que **nada se mueve solo**, como
`ARCHITECTURE.md`: lo que se mueve responde a un gesto, como el mes al deslizar. *Decidido por el
usuario al elegir la B.*

## Cómo se comprueba

- En Node: las tres funciones puras, con sus roturas.
- En `VERIFICACION-CALENDARIO.md`: B2 y B2b siguen; un paso nuevo, **B2d**, para lo que se ve al
  arrastrar, al soltar a medias, el golpe rápido y el gesto encima de otro. El borde del rango,
  que no se alcanza a mano, lo cubre su prueba.
- En el móvil, lo prueba el usuario: que se sienta suave con el dedo y no pelee con el desplazamiento
  vertical ni con el atrás de Android.

## Fuera

- Mover también el título o las iniciales, y animar el botón «Hoy» (sigue cambiando de golpe).
