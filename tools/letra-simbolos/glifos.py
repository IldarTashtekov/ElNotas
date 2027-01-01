"""
Los dibujos de los 47 símbolos del grimorio, tal cual los fija la maqueta
docs/superpowers/specs/grimorio-maquetas/simbolos-01-letras.html (el árbol de la vida, la
simbolos-04-arbol.html): cada uno, sus
elementos SVG sobre una caja de 24 × 24, en el orden en que se pintan.

Sin clase, un trazo de grosor uniforme; con «f», el mismo trazo, fino. Con otra clase: «r» relleno con borde grueso, «m»
relleno con borde fino, «h» hueco con borde fino, «o» un agujero y «k» relleno
separado de lo de detrás por un filo vacío.
"""

GLIFOS = [
    # Planetas y metales · Sol · oro
    (0x2609, '<circle cx="12" cy="12" r="8"/><circle class="r" cx="12" cy="12" r="1.6"/>'),
    # Planetas y metales · Luna creciente · plata
    (0x263D, '<path class="m" d="M5.75 4.64A8.5 8.5 0 1 1 5.75 19.36A7.61 7.61 0 1 0 5.75 4.64Z"/>'),
    # Planetas y metales · Luna menguante
    (0x263E, '<path class="m" d="M18.25 4.64A8.5 8.5 0 1 0 18.25 19.36A7.61 7.61 0 1 1 18.25 4.64Z"/>'),
    # Planetas y metales · Mercurio
    (0x263F, '<circle cx="12" cy="10.5" r="4"/><path d="M8 2.5A4 4 0 0 0 16 2.5M12 14.5V22M8.8 18.3H15.2"/>'),
    # Planetas y metales · Venus · cobre
    (0x2640, '<circle cx="12" cy="8.5" r="5.5"/><path d="M12 14V22M8.5 18H15.5"/>'),
    # Planetas y metales · Tierra
    (0x2641, '<circle cx="12" cy="15.5" r="5.5"/><path d="M12 10V2M8.5 5.5H15.5"/>'),
    # Planetas y metales · Marte · hierro
    (0x2642, '<circle cx="9.5" cy="14.5" r="6"/><path d="M14 10 20.5 3.5M15 3.5H20.5V9"/>'),
    # Planetas y metales · Júpiter · estaño
    (0x2643, '<path d="M4.5 8C4.5 3.5 10.5 2.5 10.5 7C10.5 10.5 6.5 14 4.5 16.5H20M16 3.5V22"/>'),
    # Planetas y metales · Saturno · plomo
    (0x2644, '<path d="M5 6H12M8 2.5V17M8 12C10 9 16 9 16 13C16 16 13 17 14 20C14.5 21.5 16 21.5 17 20.5"/>'),
    # Planetas y metales · Urano
    (0x2645, '<path d="M6 3V14M18 3V14M6 8.5H18M12 3V16"/><circle cx="12" cy="18.5" r="2.5"/>'),
    # Planetas y metales · Neptuno
    (0x2646, '<path d="M5 4C5 11.5 19 11.5 19 4M12 3V22M8 17.5H16"/>'),
    # Planetas y metales · Plutón
    (0x2647, '<circle cx="12" cy="6.5" r="2.6"/><path d="M6 4A6 6 0 0 0 18 4M12 10V22M8.5 17H15.5"/>'),
    # Alquimia · Aire
    (0x1F701, '<path d="M12 3 21 20H3Z M6.2 13.5H17.8"/>'),
    # Alquimia · Fuego
    (0x1F702, '<path d="M12 3 21 20H3Z"/>'),
    # Alquimia · Tierra
    (0x1F703, '<path d="M12 21 3 4H21Z M6.2 10.5H17.8"/>'),
    # Alquimia · Agua
    (0x1F704, '<path d="M12 21 3 4H21Z"/>'),
    # Alquimia · Azufre
    (0x1F70D, '<path d="M12 2 18 12H6Z M12 12V22M8 17H16"/>'),
    # Alquimia · Azufre negro · cruz de Leviatán
    (0x1F70F, '<path d="M12 2.5V18M8.5 6H15.5M7 10H17M12 18C14 15.3 19 15.3 19 18C19 20.7 14 20.7 12 18C10 15.3 5 15.3 5 18C5 20.7 10 20.7 12 18Z"/>'),
    # Alquimia · Sal
    (0x1F714, '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12H20.5"/>'),
    # Alquimia · Alambique
    (0x2697, '<path d="M10 3H14M10.5 3V9.5L5 19.5H17L13.5 9.5V3M13.5 6.5 20 5"/><path d="M7 15.5H15"/>'),
    # Alquimia · Oro
    (0x1F71A, '<circle cx="12" cy="12" r="8.5"/><circle class="r" cx="12" cy="12" r="1.8"/>'),
    # Alquimia · Plata
    (0x1F71B, '<path class="h" d="M5.75 4.64A8.5 8.5 0 1 1 5.75 19.36A7.61 7.61 0 1 0 5.75 4.64Z"/>'),
    # Alquimia · Vitriolo
    (0x1F71E, '<circle cx="12" cy="9" r="6"/><path d="M12 3V22M8.5 18.5H15.5"/>'),
    # Alquimia · Tierra de los filósofos
    (0x1F74A, '<path d="M4 4H20V20H4Z M4 4 20 20M20 4 4 20"/>'),
    # Zodiaco · Aries
    (0x2648, '<path d="M12 21V9C12 3.5 4 2.5 4 7.5C4 9.5 5.5 10.5 7 10M12 9C12 3.5 20 2.5 20 7.5C20 9.5 18.5 10.5 17 10"/>'),
    # Zodiaco · Tauro
    (0x2649, '<circle cx="12" cy="15" r="5.8"/><path d="M3.5 3.5C5.5 9 18.5 9 20.5 3.5"/>'),
    # Zodiaco · Géminis
    (0x264A, '<path d="M4.5 3.5C9 6 15 6 19.5 3.5M4.5 20.5C9 18 15 18 19.5 20.5M9 5.2V18.8M15 5.2V18.8"/>'),
    # Zodiaco · Cáncer
    (0x264B, '<circle cx="7" cy="9" r="2.6"/><path d="M7 6.4C11 4.5 17 4.8 20.5 8"/><circle cx="17" cy="15" r="2.6"/><path d="M17 17.6C13 19.5 7 19.2 3.5 16"/>'),
    # Zodiaco · Leo
    (0x264C, '<circle cx="7" cy="15.5" r="3"/><path d="M10 15.5C8 9 9 3.5 13.5 3.5C18 3.5 18.5 8.5 15.5 12C13 15 14 20.5 19 19.5"/>'),
    # Zodiaco · Virgo
    (0x264D, '<path d="M3.5 6V18M3.5 8.5C3.5 5 8 5 8 8.5V18M8 8.5C8 5 12.5 5 12.5 8.5V17C12.5 21 16 21 17.5 17.5C18.5 15 17 13 14.5 14.5L11 21"/>'),
    # Zodiaco · Libra
    (0x264E, '<path d="M3.5 20H20.5M3.5 16H8A4.5 4.5 0 1 1 16 16H20.5"/>'),
    # Zodiaco · Escorpio
    (0x264F, '<path d="M3.5 6V18M3.5 8.5C3.5 5 8 5 8 8.5V18M8 8.5C8 5 12.5 5 12.5 8.5V16C12.5 19.5 16 19.5 19.5 17M17 15.5 19.5 17 18.5 19.8"/>'),
    # Zodiaco · Sagitario
    (0x2650, '<path d="M4 20 20 4M13 4H20V11M7.5 10.5 13.5 16.5"/>'),
    # Zodiaco · Capricornio
    (0x2651, '<path d="M3 5.5 7 17.5 10 7.5C11 4 14.5 4.5 14.5 9V16C14.5 21 21 21 21 16.5C21 13 17 12 14.5 15.5"/>'),
    # Zodiaco · Acuario
    (0x2652, '<path d="M3 10 6 7 9 10 12 7 15 10 18 7 21 10M3 17 6 14 9 17 12 14 15 17 18 14 21 17"/>'),
    # Zodiaco · Piscis
    (0x2653, '<path d="M5 3C10 8 10 16 5 21M19 3C14 8 14 16 19 21M6.5 12H17.5"/>'),
    # Mágicos · Pentáculo
    (0x26E4, '<circle cx="12" cy="12" r="9.5"/><path d="M12 4.4 16.47 18.15 4.77 9.65H19.23L7.53 18.15Z"/>'),
    # Mágicos · Pentágono
    (0x2B20, '<path d="M12 3 20.6 9.2 17.3 19.3H6.7L3.4 9.2Z"/>'),
    # Mágicos · Estrella de David
    (0x2721, '<path d="M12 2.5 20.2 16.7H3.8Z M12 21.5 3.8 7.3H20.2Z"/>'),
    # Mágicos · Anj
    (0x2625, '<ellipse cx="12" cy="6.5" rx="3.6" ry="4.5"/><path d="M12 11V22M5 13H19"/>'),
    # Mágicos · Cruz de Jerusalén
    (0x2629, '<path d="M12 3V21M3 12H21M8.5 3H15.5M8.5 21H15.5M3 8.5V15.5M21 8.5V15.5"/>'),
    # Mágicos · Lilith
    (0x26B8, '<path class="r" d="M15 2.8A6 6 0 1 0 15 13.2A5.35 5.35 0 1 1 15 2.8Z"/><path d="M11 14V22M7.5 18.5H14.5"/>'),
    # Mágicos · Uroboros
    (0xE000, '<path class="h" d="M20.76 14.81 L20.56 15.65 L20.30 16.47 L19.99 17.26 L19.62 18.01 L19.20 18.72 L18.73 19.38 L18.22 20.00 L17.67 20.55 L17.08 21.05 L16.47 21.49 L15.82 21.87 L15.16 22.18 L14.48 22.42 L13.79 22.59 L13.10 22.69 L12.40 22.73 L11.71 22.69 L11.03 22.59 L10.36 22.42 L9.71 22.18 L9.08 21.88 L8.48 21.52 L7.91 21.10 L7.37 20.63 L6.88 20.11 L6.42 19.54 L6.01 18.93 L5.65 18.29 L5.33 17.61 L5.07 16.91 L4.86 16.18 L4.70 15.44 L4.59 14.69 L4.54 13.93 L4.55 13.18 L4.60 12.42 L4.71 11.68 L4.87 10.96 L5.07 10.26 L5.33 9.58 L5.79 9.78 L5.63 10.44 L5.51 11.11 L5.45 11.80 L5.43 12.48 L5.46 13.16 L5.53 13.83 L5.65 14.49 L5.82 15.13 L6.02 15.75 L6.27 16.34 L6.55 16.91 L6.87 17.44 L7.22 17.93 L7.60 18.38 L8.01 18.79 L8.44 19.16 L8.89 19.47 L9.35 19.74 L9.83 19.96 L10.32 20.12 L10.81 20.23 L11.30 20.29 L11.80 20.30 L12.28 20.25 L12.76 20.15 L13.22 20.01 L13.67 19.81 L14.10 19.57 L14.51 19.29 L14.90 18.96 L15.26 18.60 L15.59 18.20 L15.89 17.77 L16.16 17.30 L16.39 16.82 L16.59 16.31 L16.75 15.79 L16.88 15.25 L16.97 14.70 L17.02 14.15Z"/><path class="r" d="M4.55 7.95 L4.87 7.34 L5.22 6.76 L5.61 6.21 L6.03 5.69 L6.48 5.21 L6.96 4.76 L7.46 4.36 L7.99 4.00 L8.54 3.68 L9.10 3.41 L9.69 3.19 L10.28 3.01 L10.89 2.89 L11.50 2.81 L12.11 2.79 L12.73 2.82 L13.34 2.89 L13.95 3.02 L14.55 3.20 L15.14 3.43 L15.71 3.71 L16.26 4.03 L16.80 4.40 L17.31 4.81 L17.79 5.27 L18.25 5.76 L18.68 6.29 L19.07 6.85 L19.43 7.45 L19.76 8.07 L20.04 8.72 L20.29 9.40 L20.49 10.09 L20.65 10.79 L20.77 11.51 L20.85 12.24 L20.88 12.97 L20.86 13.71 L20.81 14.44 L20.71 15.16 L16.99 14.37 L17.06 13.91 L17.10 13.45 L17.12 12.98 L17.12 12.51 L17.08 12.05 L17.03 11.58 L16.94 11.13 L16.84 10.68 L16.70 10.24 L16.55 9.81 L16.37 9.40 L16.17 9.01 L15.94 8.64 L15.70 8.28 L15.44 7.95 L15.16 7.65 L14.86 7.37 L14.55 7.12 L14.22 6.89 L13.88 6.70 L13.53 6.54 L13.18 6.41 L12.81 6.31 L12.44 6.24 L12.07 6.21 L11.70 6.22 L11.32 6.25 L10.95 6.32 L10.58 6.43 L10.22 6.57 L9.87 6.74 L9.53 6.94 L9.19 7.17 L8.88 7.43 L8.57 7.72 L8.28 8.04 L8.01 8.38 L7.76 8.75 L7.53 9.14 L7.32 9.55Z"/><path class="r" d="M4.6 6.6 L3.4 7.6 L2.9 11.9 L5.1 9.5 L6.3 12.2 L7.9 10.2 L8.3 9.2Z"/><circle class="o" cx="5.02" cy="8.09" r="0.45"/>'),
    # Mágicos · Ojo
    (0x1F441, '<path d="M2.5 12C7 5 17 5 21.5 12C17 19 7 19 2.5 12Z"/><circle class="r" cx="12" cy="12" r="3.2"/>'),
    # Mágicos · Vara de Esculapio
    (0x2695, '<path d="M12 2V22M9.5 7C15 7.5 15.5 10.5 12 11.5C8.5 12.5 8.5 15.5 12 16.3C15 17 15 19.3 11.5 20.3"/><ellipse class="m" cx="8.6" cy="6.6" rx="1.6" ry="1.1"/>'),
    # Mágicos · Infinito
    (0x221E, '<path d="M12 12C14 9.3 19.5 9.3 19.5 12C19.5 14.7 14 14.7 12 12C10 9.3 4.5 9.3 4.5 12C4.5 14.7 10 14.7 12 12Z"/>'),
    # Mágicos · Árbol de la vida: sin código en Unicode, detrás de las imágenes. Los senderos, finos.
    (0xE00B, '<path class="f" d="M12 2L17.5 4.22M12 2L6.5 4.22M12 2L12 10.88M17.5 4.22L6.5 4.22M17.5 4.22L12 10.88M17.5 4.22L17.5 8.66M6.5 4.22L12 10.88M6.5 4.22L6.5 8.66M17.5 8.66L6.5 8.66M17.5 8.66L12 10.88M17.5 8.66L17.5 15.32M6.5 8.66L12 10.88M6.5 8.66L6.5 15.32M12 10.88L17.5 15.32M12 10.88L6.5 15.32M12 10.88L12 17.54M17.5 15.32L6.5 15.32M17.5 15.32L12 17.54M17.5 15.32L12 21.98M6.5 15.32L12 17.54M6.5 15.32L12 21.98M12 17.54L12 21.98"/><circle class="m" cx="12" cy="2" r="1.25"/><circle class="m" cx="17.5" cy="4.22" r="1.25"/><circle class="m" cx="6.5" cy="4.22" r="1.25"/><circle class="m" cx="17.5" cy="8.66" r="1.25"/><circle class="m" cx="6.5" cy="8.66" r="1.25"/><circle class="m" cx="12" cy="10.88" r="1.25"/><circle class="m" cx="17.5" cy="15.32" r="1.25"/><circle class="m" cx="6.5" cy="15.32" r="1.25"/><circle class="m" cx="12" cy="17.54" r="1.25"/><circle class="m" cx="12" cy="21.98" r="1.25"/>'),
]
