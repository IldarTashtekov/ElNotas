# Símbolos alquímicos, zodiacales y mágicos — diseño

Decidido con el usuario el 2026-12-02, sobre la maqueta `grimorio-maquetas/simbolos-01-letras.html`,
que trae los 47 símbolos dibujados uno a uno, la hoja de la paleta en el móvil y unas líneas de nota
de ejemplo.

## Para qué

En un grimorio de mago se escribe con los signos del oficio: «disolver ☿ con 🜍», «☽ en ♋». El
usuario quiere poder usarlos al escribir notas, **como caracteres del texto**, igual que una letra:
se copian, se pegan, se guardan dentro de la nota y se buscan como cualquier otra cosa. También
quiere que se vean **todos con un mismo dibujo**, el del grimorio, a pluma, y no cada uno según el
tipo de letra que encuentre el móvil.

**Objetivos:** escribirlos sin saber su código; que se vean iguales en la web y en Android; que
pegados fuera de la app sigan siendo el carácter estándar (menos el uroboros, abajo).

**Fuera:** formato del texto, símbolos que escriba el usuario a su gusto, más símbolos de los 47.

**Anti-objetivos:** mezclar sistemas (unos de una letra y otros como imagen); que Android los pinte
como emoji de colores; que la paleta tape lo que se escribe.

## Cómo se planteó

1. **La letra del sistema.** Se escriben los caracteres Unicode y se ven con lo que tenga el
   dispositivo. Cero trabajo, pero cada móvil los dibuja distinto, varios salen como emoji de
   colores y a algunos (los alquímicos) les falta letra: cuadraditos.
2. **Vectores aparte.** Cada símbolo, un dibujo SVG metido en la línea. Se ven igual en todas
   partes, pero **no son texto**: no se copian ni se guardan como carácter, y obligaría a otro
   sistema al lado del Markdown.
3. **Una letra propia (elegida).** Los 47 dibujados por nosotros en una tipografía que va dentro de
   la app, delante de IM Fell. Son caracteres de verdad y se ven igual en todas partes. Cuesta
   dibujarlos y montar la letra, pero es **un solo sistema**, que era lo que pedía el usuario.

## Lo decidido

### La paleta

- Un **botón nuevo en la barra de la nota**, junto a «Enlazar», con su propio icono dibujado (en la
  maqueta, `⌁` de marcador). Abre una **hoja**, como la de enlazar, con los símbolos en rejilla y
  **agrupados**: planetas y metales, alquimia, zodiaco, mágicos.
- Tocar un símbolo lo **escribe donde está el cursor**, como un carácter más, y cierra la hoja. Sin
  cursor no hace nada, como «☐ Casilla» y «Enlazar».
- *Propuesta de Claude:* lo mismo **al editar un nodo del lienzo** (el campo `posit-campo` de
  `DiagramCanvas.ts`), porque un diagrama de alquimia los pide igual. Cómo se llega a la paleta ahí
  lo decide el plan; si complica, se deja para otra tarea.
- *Propuesta de Claude:* si hay texto seleccionado, el símbolo lo **sustituye**, como al teclear.

### Los 47

| Grupo | Símbolos y código |
|---|---|
| Planetas y metales (12) | ☉ Sol / oro U+2609 · ☽ creciente 263D · ☾ menguante 263E · ☿ Mercurio 263F · ♀ Venus 2640 · ♁ Tierra 2641 · ♂ Marte 2642 · ♃ Júpiter 2643 · ♄ Saturno 2644 · ♅ Urano 2645 · ♆ Neptuno 2646 · ♇ Plutón 2647 |
| Alquimia (13) | 🜀 quintaesencia 1F700 · 🜁 aire 1F701 · 🜂 fuego 1F702 · 🜃 tierra 1F703 · 🜄 agua 1F704 · 🜍 azufre 1F70D · 🜏 azufre negro / cruz de Leviatán 1F70F · 🜔 sal 1F714 · ⚗ alambique 2697 · 🜚 oro 1F71A · 🜛 plata 1F71B · 🜞 vitriolo 1F71E · 🝊 tierra de los filósofos 1F74A |
| Zodiaco (12) | ♈ … ♓, U+2648–2653 |
| Mágicos (10) | ⛤ pentáculo 26E4 · ⬠ pentágono 2B20 · ✡ estrella de David 2721 · ☥ anj 2625 · ☩ cruz de Jerusalén 2629 · ⚸ Lilith 26B8 · uroboros (zona privada) · 👁 ojo 1F441 · ⚕ vara de Esculapio 2695 · ∞ infinito 221E |

- **El dibujo de cada uno es el de la maqueta**, con las correcciones del usuario: el pentáculo, con
  las puntas dentro del círculo; las lunas, afiladas, rellenas y de la misma silueta; la plata, la
  luna hueca; el oro, un solo círculo con punto (el Sol y el oro son **el mismo dibujo**, a
  propósito: es el mismo signo); el ojo, una sola pupila; el uroboros, el primero de la maqueta.
- **El uroboros no tiene código Unicode.** Va en la **zona de uso privado** (U+E000 en adelante).
  Dentro de la app se ve; copiado fuera, sale un cuadradito. Aceptado por el usuario.

### La letra

- **Una tipografía propia**, en `assets/letras/` como las otras, en `.woff2`, con su `@font-face` en
  `base.css` y **delante de IM Fell** en `--letra-libro` y `--letra-titulos`, para que los
  símbolos salgan siempre de ella y el resto del texto, de IM Fell.
- *Propuesta de Claude:* su `@font-face` lleva `unicode-range` con sólo los 47 códigos, así que el
  navegador no la usa (ni la descarga) para nada más.
- **El estilo, «A pluma»**: el trazo de una pluma de punta ancha inclinada, grueso y fino según la
  dirección, como en la maqueta. Una letra para el navegador es contorno relleno de un color; el
  efecto de la pluma se dibuja en el contorno mismo.
- **Se monta con fonttools y `skia-pathops`** (Python), los dos instalados por el usuario en su
  máquina (`skia-pathops` 0.9.2, decidido el 2026-12-02): fonttools escribe la letra y
  `skia-pathops` **une** los trazos de la pluma en una sola silueta y abre los huecos (lo que la
  maqueta pinta encima en color papel, en una letra son agujeros). Sólo para fabricarla: ni la app
  ni lo publicado los usan. La fuente de los dibujos y el programa que monta la letra viven en el
  repo; el `.woff2` montado también se sube, para que `build:web`, la publicación y quien no tenga
  Python no lo necesiten.
- **Antes de meterla en la app, una muestra.** La pluma de la maqueta es una imitación con trazos
  SVG; la letra montada se parecerá, no será idéntica (uniones, puntas, tamaño de texto). La primera
  tarea fabrica la letra y enseña al usuario los 47 ya como letra, en una página de muestra; **se
  para hasta su visto bueno**, y sólo después van el botón, la paleta y la cascada de letras.
- **Licencia:** dibujo propio; *propuesta de Claude*, OFL como las otras, con su fichero al lado.

### Android y los emoji

El zodiaco, ⚕ y 👁 son, para Android, **emoji**: si los pinta con su letra de emoji salen de
colores. Con nuestra letra la primera de la lista no debería pasar, pero no es seguro.
*Propuesta de Claude:* la paleta escribe detrás de cada uno de esos el **selector de texto**
(U+FE0E, un carácter invisible que pide «dibújalo como letra, no como emoji»), y la letra lo
incluye vacío. Se verifica **en el móvil**, en la PWA y en la app; eso lo pasa el usuario.

## Lo que queda para el plan

- Dónde vive la lista de los 47 (nombre, código, grupo) y sus **nombres en `es` y `en`**, para las
  etiquetas de accesibilidad y los títulos de los grupos (`textos`).
- El formato de la fuente de los dibujos (SVG por símbolo, o los trazos en el propio programa) y cómo
  se convierte el trazo de pluma en contorno relleno, antes de unirlo con `skia-pathops`.
- El icono del botón de la barra.
- Qué se prueba en Node (la lista, escribir en el cursor, el selector de texto) y qué con una lista
  `VERIFICACION-*.md`; las roturas nuevas.
- Comparar el estilo calculado de las letras antes y después, como pide `CLAUDE.md`.
