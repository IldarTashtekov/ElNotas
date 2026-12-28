# La carga de Android, con el sabio: diseño

Pedido por el usuario el 2026-12-28, al abrir el apk con el icono nuevo: la pantalla de carga
enseñaba «una rueda rara» (el sigilo de las notas) y «tiene que ser igual que el de la app». Un
retoque más en `fase-13`. Maqueta: `grimorio-maquetas/carga-01-sabio.html`.

## Para qué

Que lo primero que se ve al abrir la app de Android sea lo mismo que se tocó para abrirla: el sabio
del icono, no otro dibujo.

## Lo que cambia de lo decidido

`CLAUDE.md` → *PWA* decía «en la app de Android, pergamino con un sigilo» (Fase 13, commit
`341b035`). El usuario lo cambia: **pergamino con el sabio**. El sigilo de la carga se va; los
sigilos de la lista y del lienzo no se tocan.

## Las formas que se miraron

- **A · Pergamino** *(elegida por el usuario)*: el fondo de la carga sigue siendo el papel de la app;
  al abrir, el sabio y luego la app, sin cambio de color.
- **B · Negro**, el fondo del icono: el sabio se funde con él, pero al salir la app salta de negro a
  pergamino.

## Lo que se ve

- Al abrir la app, en cualquier versión de Android: el fondo, el pergamino de siempre; en el centro,
  **el sabio redondo, entero**, del mismo tamaño en que Android pinta el icono de una carga (un
  círculo de 192 dp).
- Sin destello blanco ni negro antes de la app, como hasta ahora.

## Cómo se pinta *(propuesta de Claude)*

- La carga apunta a **`@mipmap/ic_launcher_foreground`**, el primer plano del icono adaptativo: el
  sabio ocupa ahí el círculo de 72 dp de un lienzo de 108 dp, dos tercios, que es justo lo que la
  carga enseña sin recortar (192 de 288 dp). Así la carga y el icono salen del mismo fichero: si el
  sabio cambia, cambian los dos.
- `drawable/carga_sigilo.xml` se borra. El fondo (`carga_fondo`) y el del visor, igual.
- El guardián de `build:android` (`tools/build-pages.mjs`) sigue exigiendo que la carga apunte a lo
  suyo, ahora al primer plano del icono; las comprobaciones de los colores del sigilo se van con él.

## Cómo se comprueba

- Las roturas de `tools/roturas.mjs` que rompían el sigilo se van; la que comprobaba que la carga
  no volviera al icono pasa a comprobar lo contrario: que no apunte a otra cosa (el icono entero,
  que Android recortaría).
- `VERIFICACION-ANDROID.md` → **D2**: el sabio entero sobre pergamino. Lo pasa el usuario en el
  móvil.

## Fuera

- La carga de la PWA (negra, la del navegador) no cambia. Animar el sabio, tampoco.
