# El sol y la luna junto al mes: diseño

Pedido por el usuario el 2026-12-28: «que al lado del mes haya un símbolo de un sol y uno de la
luna, al estilo medieval, con caras». Un retoque más en `fase-13`. Maqueta:
`grimorio-maquetas/astros-03-grabados.html`.

## Para qué

Que la barra del mes, en el calendario, parezca la cabecera de un almanaque antiguo: el nombre del
mes entre un sol y una luna con cara, como en los grabados y los blasones.

## Las formas que se miraron

- **Dibujados por Claude en SVG.** Una primera versión, con caras redondas y sonrientes, al usuario
  le parecieron «de dibujos animados»; una segunda, al estilo de un blasón que trajo de referencia,
  quedó mejor, pero la luna «muy gorda» y el sol «demasiado sonriente».
- **Dos grabados antiguos que trajo el usuario** *(elegida)*: un sol de frente con rayos en llama y
  una luna creciente con un perfil de hombre, en tinta negra sobre blanco. **De dominio público**,
  según el usuario.
- **El sitio**: A, pequeños a cada lado del título; B, en los extremos de la barra; C, grandes,
  abrazando el título. *Elegida por el usuario: **la A**.*
- **La pintura**: iluminados (el sol en oro, la luna en plata) o a pluma (sólo tinta). *Elegida
  por el usuario: **iluminados**.*

## Lo que se ve

- En la barra del mes, **el sol a la izquierda del nombre y la luna a la derecha**, pegados a él y a
  la altura de la letra: el sol, de 1,9 rem; la luna, **más pequeña** (unas tres cuartas partes del
  alto del sol), *pedido por el usuario*. «Hoy» sigue a la derecha del todo.
- **La tinta del grabado, del color de la tinta de la app** (`--tinta`); lo que encierra cada
  dibujo, pintado: **el sol en `--oro-suave`**, **la luna en plata azulada** (`--lapislazuli-claro`
  mezclado con `--papel`).
- Los dos, **iguales en todos los meses**: no siguen la fase real de la luna.
- **No se mueven** al deslizar: van en la barra, que el carrusel deja quieta.
- La **inicial carmín** sigue en la primera letra del nombre del mes, no en el sol.
- Son adorno: **ni se tocan ni se leen** (`aria-hidden`).

## Cómo se pinta *(propuesta de Claude)*

- De cada grabado salen **dos PNG en negro con transparencia**: la tinta (lo oscuro, opaco; el
  blanco, fuera) y el relleno (lo que encierra la silueta). Se usan como **máscaras de CSS**
  (`mask-image`) sobre un fondo del color de `base.css`: así **ningún color vive en la imagen** y la
  tinta es la de la app. Van en `assets/astros/`, con un `LEEME.md` que dice de dónde salen y cómo
  se sacaron.
- En `CalendarPanel.ts`, el título del mes pasa a llevar tres piezas: el sol, el nombre (donde se
  escribe el mes) y la luna. Las medidas y los colores, en `calendario.css`.
- `assets/astros` entra en lo que se publica y en lo que se mete en la app de Android, como
  `assets/meses`.

## «Iconos dibujados en SVG, propios»

`CLAUDE.md` → *Aspecto* pide iconos en SVG propios. El sol y la luna **no son iconos**: no se tocan
ni dicen nada; son adorno, como las páginas de los meses, que también son imágenes ajenas de dominio
público. La regla de los iconos no cambia.

## Cómo se comprueba

- Nada que decidir en lógica: sin pruebas en Node ni roturas nuevas.
- En `VERIFICACION-CALENDARIO.md`, un paso nuevo, **B2e**: el sol y la luna a los lados del nombre,
  la luna más pequeña, de oro y de plata, la inicial carmín en el nombre, quietos al deslizar, sin
  rebosar la barra a 375 px con el mes más largo («Septiembre de 2026»), y sin 404 al servir
  `dist/pages`.
- En el móvil, lo mira el usuario.

## Fuera

- La luna según la fase real del día. Moverlos, o ponerlos en otro sitio que la barra del mes.
