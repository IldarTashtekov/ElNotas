# El sol y la luna

Dos grabados antiguos, un sol de frente con rayos en llama y una luna creciente con un perfil de
hombre. Van a los lados del nombre del mes, en la barra del calendario.

**Dominio público**: los trajo el usuario el 2026-12-28 como tales.

De cada grabado (tinta negra sobre blanco) salen dos PNG, en negro y con transparencia, que el CSS
usa como **máscaras** sobre los colores de `base.css`; por eso la imagen no lleva color:

- **`…-tinta.png`**: el trazo. El alfa sale de lo oscuro de cada píxel; el blanco y las motas del
  JPEG quedan transparentes.
- **`…-relleno.png`**: lo que encierra la silueta (la cara del sol con sus rayos, el cuerpo de la
  luna), para pintarlo debajo del trazo.

Recortadas al dibujo: el sol, de 380 × 389 px; la luna, de 189 × 220.
