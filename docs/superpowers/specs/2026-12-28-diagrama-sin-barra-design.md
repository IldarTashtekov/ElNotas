# El diagrama, sin barra: diseño

Pedido por el usuario el 2026-12-28: abierto desde un contexto, el diagrama lleva «una barra baja
marrón»; en una ventana, dos botones abajo, «queda mejor y no le veo sentido a que sean dos
maneras». Un retoque más en `fase-13`. Maqueta: `grimorio-maquetas/diagrama-01-sin-barra.html`.

## Para qué

Que el diagrama se vea y se maneje igual venga de donde venga: el mismo lienzo, con los mismos
botones, abierto encima o como ventana.

## Las formas que se miraron

- **Dónde va el salir, sin la barra:**
  - **Los bastos sueltos, abajo a la izquierda** *(elegida por el usuario)*: el mismo dibujo con que
    sale la nota, sin texto, en la esquina contraria a los otros botones.
  - Sin botón, sólo con el atrás: en el ordenador obliga al atrás del navegador.

## Lo que se ve

- **Abierto encima** (desde un contexto, el General o un enlace): sin barra. Abajo a la derecha,
  sueltos sobre el lienzo, **seleccionar y la mira**, como en una ventana; con el modo de
  seleccionar puesto, la **papelera** a la izquierda de seleccionar. Abajo a la izquierda, **los
  bastos** sueltos, que salen del diagrama.
- **En una ventana**: como hoy, sin bastos.
- Los bastos, en un botón como los otros dos (cuadrado, pergamino con filete), sin texto; su nombre
  («Salir»), para el lector de pantalla y al pasar el ratón, como el de la nota.
- El lienzo llega hasta abajo del todo: no hay barra que le quite sitio.
- Salir hace lo mismo que hoy: cierra el modo de seleccionar si está puesto y sale de una vez.

## Cómo se hace *(propuesta de Claude)*

- El lienzo pone siempre sus botones sueltos: la opción `floatingCrosshair` de `DiagramCanvas`,
  que hoy elige entre barra y sueltos, se va.
- `DiagramView` deja de montar la barra y añade los bastos dentro del lienzo, en un botón `.salir`
  que el CSS pone abajo a la izquierda, como `.lienzo > .mira` lo pone a la derecha.
- Fuera del CSS lo que sólo servía a la barra (`.barra-diagrama`), y el texto
  `textos.diagrama.salir` («Salir» con texto) si deja de usarse: el nombre es `textos.comun.salir`,
  el de la nota.

## Cómo se comprueba

- Nada que decidir en lógica: sin pruebas en Node ni roturas nuevas.
- `VERIFICACION-MANUAL-LIENZO.md` (B8, I1, I8, I9) y sus copias en `VERIFICACION-SENTADA.md`: los
  botones, sueltos también en la vista diagrama; los bastos abajo a la izquierda, sólo encima.
  Lo pasa el verificador en el panel, a tamaño de móvil y de escritorio.

## Fuera

- La barra de la nota, que no cambia. Mover los botones de la ventana.
