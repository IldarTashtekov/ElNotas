# Retoques de la Fase 13: diseño

Pedidos por el usuario el 2026-12-28, tras usar la app. Seis detalles sueltos, todos en `fase-13`,
una tarea por retoque.

## Para qué

Que la app no estorbe en el uso diario: el atrás hace lo que se espera, enlazar no obliga a salir
a crear antes, el calendario se maneja con el dedo, no se acumulan notas vacías y el teclado no
tapa lo que se escribe.

## Los seis

### 1. El atrás quita «⠿ Ordenar»

- Hoy el modo no apunta nada en el historial: el atrás se lo salta y cierra la nota.
- Entrar en «⠿ Ordenar» abre una capa en el `BackStack`, como ya hace la selección del lienzo
  (`DiagramCanvas.ts`, `alternarSeleccion`); el botón de salir del modo la cierra yendo atrás.
- Una hoja abierta encima (la papelera) se cierra antes, por cómo se apilan las capas.

### 2. Crear y enlazar a la vez

- En la hoja de enlazar (`linkSheet.ts`), al principio de cada grupo —notas, diagramas, eventos,
  rutinas— una fila «+ Nueva nota», «+ Nuevo diagrama», «+ Nuevo evento», «+ Nueva rutina». El
  grupo sale aunque hoy esté vacío, para que su fila de crear esté.
- Lo nuevo se llama como el texto del enlace; en blanco, con el nombre por defecto del idioma.
- Se crea, se enlaza y se sigue en la nota (o en el nodo): lo creado no se abre.
- Nota y diagrama van al contexto de la ventana activa, como su «+»; desde el General, sin contexto.
- Un evento necesita día: se abre su hoja de siempre, con el motivo relleno con el texto del
  enlace; al aceptarla se crea y se enlaza; si se cancela, no se enlaza nada.
- Vale igual desde «Enlazar…» de la nota y desde el lienzo, porque la hoja es la misma.
- Textos nuevos, en `es` y en `en`.
- *(pensar, de UI)*: **para tras plantearla**, con una maqueta de la hoja.

### 3. Deslizar el calendario para cambiar de mes

- Deslizar a la izquierda sobre el mes pasa al siguiente; a la derecha, al anterior. Con ratón,
  arrastrar igual.
- **Fuera las manículas** `‹`/`›` del mes (decidido por el usuario). La de «‹ Volver al día» se queda.
- Sin animación: el mes cambia de golpe («nada se mueve»).
- Un toque en un día sigue eligiéndolo; un deslizamiento no elige ningún día al soltar.
- Lo que decide si fue deslizar (distancia, dirección dominante), puro y con pruebas en Node.

### 4. Lo vacío con el nombre por defecto se borra al salir

- **Cambia una decisión cerrada** («Nota nueva… vacía se mantiene»): se actualiza `CLAUDE.md`.
- Se borra al salir —botón de salir o atrás— una nota sin ninguna línea con texto, o un diagrama
  sin nodos, si su nombre es el de por defecto en cualquiera de los dos idiomas («Nueva Nota» /
  «New Note», «Nuevo diagrama» / «New diagram»).
- Se borra como desde la papelera del General: sale de sus contextos. Un enlace que la apuntara
  queda roto, y se ve apagado, como cualquier enlace roto.
- Una nota o un diagrama que es ventana no se «sale» nunca: no se borra por esto.
- Qué cuenta como vacío y como nombre por defecto, puro y con pruebas en Node.

### 5. Espacio bajo la última línea

- Bajo la última línea de una nota, siempre unas tres líneas de espacio vacío, para que el
  navegador tenga sitio para subirla por encima del teclado.
- Sólo estilo, en `editor.css`. Lo prueba el usuario en el móvil; si aún la tapa, se añade que el
  editor suba la línea activa cuando aparece el teclado.

### 6. La papelera de un contexto borra

- **Cambia una decisión cerrada** («La papelera del General borra; la de un contexto, sólo
  quita»): se actualiza `CLAUDE.md`.
- Lo que se tira a la papelera desde un contexto y **sólo está en ese contexto** se borra del
  todo, como desde el General: no queda «sin contexto» en el General.
- Lo que **está también en otros contextos** sólo se quita de éste, como hoy, y sigue en los demás.
  (Se llega a varios con «Mover a…» desde el General, que añade sin quitar del que ya estaba.)
- En una selección mezclada, cada uno según lo suyo.
- Confirma, con hoja y el botón de borrar en carmín lleno, sólo si algo de la selección se va a
  borrar del todo; si todo se quita sin más, no confirma, como hoy.
- Qué se borra y qué se quita, puro y con pruebas en Node.

## Orden

1, 5, 4, 6, 3 y 2. Cada tarea, con su paso en la lista `VERIFICACION-*.md` que le toque y el
recorrido de siempre (check, revisor, verificador, roturas, commit).

## Fuera

- Abrir lo creado desde «Enlazar…».
- Borrar notas vacías con otro nombre, o al cambiar de ventana sin salir.
