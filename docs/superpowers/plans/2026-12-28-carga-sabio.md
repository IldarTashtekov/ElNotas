# La carga de Android, con el sabio — plan de tareas

> **Para quien lo ejecute:** el recorrido de cada tarea es el de `CLAUDE.md` → *Cómo se trabaja*
> (código → `npm run check` → revisor → verificador si se ve → `check:roturas` en segundo plano →
> un commit por tarea en `fase-13`, `git add` por nombre). Ese recorrido manda sobre el de
> cualquier *skill*. Los pasos van con casilla (`- [ ]`).

**Objetivo:** la pantalla de carga de la app de Android enseña el sabio del icono sobre el
pergamino, en vez del sigilo.

**Cómo:** `windowSplashScreenAnimatedIcon` apunta a `@mipmap/ic_launcher_foreground`; el sigilo y lo
que lo vigilaba, fuera.

**Con qué:** nada nuevo en `package.json`.

**Diseño:** `docs/superpowers/specs/2026-12-28-carga-sabio-design.md`. Maqueta:
`grimorio-maquetas/carga-01-sabio.html`, la variante **A, pergamino**.

## Restricciones

- El fondo de la carga, `@color/carga_fondo` (el `--papel`), en `android:background` y en
  `windowSplashScreenBackground`, como hoy.
- Sin `windowSplashScreenIconBackgroundColor`: el sabio ya es redondo y lleva su fondo.

## Lo que más puede fallar sin que lo pille ninguna prueba

1. **Una rotura que se quede sin fichero**: las que rompen `carga_sigilo.xml` fallarían al no
   encontrarlo; se quitan todas, y la del comentario de `styles.xml` se ajusta al comentario nuevo.
2. **Un comentario XML nuevo con «--»** o «-» antes del cierre: Gradle no compila (lo vigila
   `build:android`).
3. **El sabio cortado en la carga**: si se apunta a `ic_launcher` (el icono entero) en vez de al
   primer plano, Android recorta los bordes. Lo pasa el usuario en el móvil (D2).

---

### Tarea 0: el diseño, el plan y la maqueta, comiteados *(mecánica, corta: Claude)*

**Ficheros:** el diseño, este plan, `grimorio-maquetas/carga-01-sabio.html`, `TAREAS.md`.

- [ ] **Paso 1:** en `TAREAS.md`, dentro de la Fase 13, «La carga de Android, con el sabio», pedida
  el 2026-12-28, que señala el diseño y el plan y **se cierra cuando** la tarea 1 está comiteada en
  `fase-13` y el usuario lo ha visto en el móvil.
- [ ] **Paso 2:** `npm run -s check`, mirado por su código de salida.
- [ ] **Paso 3:** commit `docs: diseño y plan de la carga con el sabio, con su maqueta`.

---

### Tarea 1: el sabio en la carga *(mecánica, corta: Claude)*

**Ficheros:**
- Borrar: `android/app/src/main/res/drawable/carga_sigilo.xml`
- Modificar: `android/app/src/main/res/values/styles.xml`, `tools/build-pages.mjs`,
  `tools/roturas.mjs`, `CLAUDE.md`, `test/platform/web/VERIFICACION-ANDROID.md`

- [ ] **Paso 1:** en `styles.xml`, `windowSplashScreenAnimatedIcon` a
  `@mipmap/ic_launcher_foreground`, y su comentario: en el centro, el sabio del icono.
- [ ] **Paso 2:** en `build-pages.mjs`, el atributo exigido pasa a `@mipmap/ic_launcher_foreground`
  y el mensaje lo nombra; fuera la lectura de `carga_sigilo.xml` y las copias de sus colores, y los
  comentarios al día.
- [ ] **Paso 3:** en `roturas.mjs`, fuera las cuatro que rompen `carga_sigilo.xml`; la del «-»
  pegado al cierre, sobre el comentario nuevo de `styles.xml`; la de «vuelve a enseñar el icono»
  pasa a «la carga apunta al icono entero, que Android recorta» (pone `@mipmap/ic_launcher`).
- [ ] **Paso 4:** `CLAUDE.md` → *PWA*: «en la app de Android, pergamino con el sabio».
  `VERIFICACION-ANDROID.md` → D2: en el centro, el sabio entero, redondo; no el sigilo.
- [ ] **Paso 5:** `npm run build:web && npm run build:android` (salida 0), `npm run check` (salida
  0) → revisor → `check:roturas` en segundo plano. Sin verificador: no se ve en el navegador.
- [ ] **Paso 6:** commit `feat: la carga de Android, con el sabio`, con todo lo de arriba por
  nombre (el borrado, con `git rm`).
