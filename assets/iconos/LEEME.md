# Los iconos con imagen

Imágenes de aire de códice para los iconos más vistos: la cruz de añadir (`cruz.png`), la manícula
(`manicula.png`), la calavera de «Borrar todo» (`calavera.png`),
la rueda del calendario de la cabecera (`calendario.png`, la `calendar_circulo` del usuario) y las
viñetas de las filas: una flor naranja para las notas (`vineta-nota.png`) y una flor azul para los
diagramas (`vineta-diagrama.png`; hasta el 2027-01-01, un pez).

Los bastos de salir fueron también una imagen suya, hasta que el usuario prefirió, el
2027-01-01, volver a los dibujados.

**Las trajo el usuario el 2026-12-31, editadas por él.** De dónde salen y con qué licencia, sin
apuntar todavía (`TAREAS.md` → *Sin decidir*).

Lo que se les hizo aquí, además de reducirlas a 128 px por su lado mayor:

- **`cruz.png`**: es una **máscara**; el alfa sale de lo oscuro de cada píxel y se quitó la tira de
  papel del borde. El CSS la pinta del verde de añadir, así que la imagen no lleva color.
- **`manicula.png`**: más clara y saturada que la original (brillo ×1,3, color ×1,5, contraste
  ×1,05). Señala a la izquierda; la que apunta a la derecha es la misma, volteada por el CSS.
- **`vineta-diagrama.png`**: el azul de la flor, de puro a uno de azurita apagada (tono 212°,
  saturación ~0,42), sacando las vetas de los pétalos de lo que variaba el tono de la original.
- Las demás, tal cual, con sus colores.
