# Verificación manual de volver a lo abierto al recargar

**Esto no es documentación de diseño: es un procedimiento**, como sus vecinas
`VERIFICACION-MANUAL.md` y `VERIFICACION-MANUAL-TERMINAL.md`. Se pasa en escritorio **y** en el
móvil, con la app instalada.

## Por qué existe

Las pruebas de Node ven qué se guarda y qué se descarta (`test/ui/openLayers.test.ts`), pero no
ven las vistas volver a montarse, ni el atrás después de recargar, ni el caso que lo motivó: **el
móvil cerrando la app en segundo plano**, que no se puede provocar desde Node.

## Cuándo hay que volver a pasarla

- al tocar `src/ui/App.ts`, `src/ui/backStack.ts` o `src/ui/openLayers.ts`;
- al probar un navegador o un móvil nuevos.

**Cada pasada se anota abajo, debajo de la anterior.**

## Reglas al ejecutarla

> **Se anota el commit, y qué ficheros llevaba sin comitear**, como dice `test/PASAR-LAS-LISTAS.md`.

> **Si algo no se puede provocar en ese navegador, se anota eso mismo.**

---

## Preparación

La misma que `VERIFICACION-MANUAL.md`: `npm run build:web`, servir, y abrir por `localhost` o,
en el móvil, por la IP del ordenador. Para C6, la copia publicada e instalada. Hace falta **una
ventana con una nota** en la lista y **un diagrama con un nodo que enlaza a una nota**, también puesto como ventana.

---

## C. Volver a lo abierto

- **C1.** Abrir una nota desde la lista de una ventana y **recargar**. Se ve **esa nota**, no la
  ventana. **Salir** lleva a la ventana.
- **C2.** En la ventana del diagrama, abrir la nota de un nodo y **recargar**. Se ve **la nota**;
  salir lleva **al diagrama** que hace de ventana.
- **C3.** Abrir el diagrama en su vista (desde una lista), abrir encima la nota de un nodo y
  **recargar**. Se ve la nota. **El atrás** del navegador lleva al diagrama, y otro atrás a la
  ventana.
- **C4.** Abrir ⚙ y **recargar**. Se ve **la configuración**, y salir lleva a la ventana. Lo mismo
  al cambiar de idioma en ⚙. Tras **importar una copia** o **«Borrar todo»**, en cambio, se ve la ventana.
- **C5.** Abrir una nota, salir, y **recargar**. Se ve la ventana: salir olvida lo abierto.
- **C6.** *(Móvil, app instalada.)* Abrir una nota encima del diagrama, pasar a otras apps
  pesadas hasta que el sistema cierre ElNotas (o cerrarla desde las recientes) y volver. Se ve
  **la nota**.
- **C7.** Con la nota abierta, borrarla desde otra pestaña y recargar esta. Se abre lo de debajo
  (el diagrama, o la ventana), **sin aviso ni fallo**.

## D. Lo vacío se borra al salir

Salir es con los bastos, salvo donde se diga el atrás del navegador.

- **D1.** En una ventana de contexto, crear una nota con el «+» y **salir** sin escribir nada. La
  nota **no está** en la lista del contexto ni en la del General. Otra vez, saliendo con **el
  atrás**: tampoco está.
- **D2.** Lo mismo, escribiendo una línea antes de salir. La nota **sigue** en las dos listas.
- **D3.** Lo mismo, sin escribir pero **renombrándola** antes de salir. Sigue.
- **D4.** Crear un diagrama y salir sin poner nodos: **no está**. Con un nodo: sigue.
- **D5.** Una nota vacía y con su nombre por defecto puesta **como ventana** (con el «+» de las
  cintas): abrirla encima desde la lista del General y salir. **Sigue** en la lista y en su cinta.
  Lo mismo con un diagrama vacío como ventana: sigue.
- **D6.** Crear una nota y, sin escribir, **recargar**: vuelve abierta. Salir: **no está**.
- **D7.** Crear un diagrama (se abre con el nombre en edición), teclear un nombre y, **sin Intro
  ni tocar fuera**, salir con **el atrás**. El diagrama **sigue**, con el nombre tecleado. Lo
  mismo en una nota, tocando su título para renombrarla.
- **D8.** Una «Nueva Nota» vacía que sobreviva: crearla como ventana con el «+» de las cintas y
  cerrar su cinta. En una nota con texto, una línea con un enlace a ella. Abrir el
  enlace y salir: se vuelve a la primera nota, **sin cerrarla**, con el enlace **apagado** y sin
  fallo en la consola.

---

## Pasadas

- **2026-10-13**, sin commit todavía (árbol con el cambio a medio comitear). Validado por el
  usuario en el móvil, por la red de casa (`http://<IP>:8000`, sin instalar): «validado». No se
  anotó paso a paso.
- **2026-12-28**, sobre `6273136` con la tarea «lo vacío se borra al salir» sin comitear. El
  verificador, en el panel (Chrome 156, escritorio, `localhost:8001`): D1–D8 ✅ y C5 ✅. El atrás,
  con `history.back()`. Un 404 en la consola sin recurso identificado ni fallo a la vista.
