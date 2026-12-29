/**
 * Los dibujos de la app, en SVG y hechos aquí: los bastos de cerrar, el engranaje,
 * la cruz de añadir, el arco del calendario, los pergaminos (los de crear, con sigilos y con el árbol de la vida, y el de plegar), el ojo, el ojo turco, la manícula,
 * los sigilos de las viñetas, la casilla puesta, los romanos de «Ordenar», el pentagrama de los símbolos, lo del almanaque y la calavera.
 * Ninguno es un carácter, porque Android pinta muchos como emojis de colores.
 * Cada uno es un `<svg>` nuevo, oculto a los lectores de pantalla (el nombre lo
 * lleva el botón), con la clase `dibujo dibujo-<nombre>`. Sus colores los pone
 * la hoja de estilo, nunca el dibujo.
 */

/** Un elemento SVG: `elemento` crea los de HTML, y éstos van en otro espacio de nombres. */
export const svg = <K extends keyof SVGElementTagNameMap>(etiqueta: K): SVGElementTagNameMap[K] =>
  document.createElementNS("http://www.w3.org/2000/svg", etiqueta)

/** Un trazo con su clase, para que la hoja le dé color. */
const trazo = (d: string, clase: string): SVGPathElement => {
  const p: SVGPathElement = svg("path")
  p.setAttribute("d", d)
  p.setAttribute("class", clase)
  return p
}

const lienzo = (nombre: string, vista: string, ...partes: ReadonlyArray<SVGElement>): SVGSVGElement => {
  const el: SVGSVGElement = svg("svg")
  el.setAttribute("viewBox", vista)
  el.setAttribute("aria-hidden", "true")
  el.setAttribute("class", `dibujo dibujo-${nombre}`)
  el.append(...partes)
  return el
}

/** Un basto del Tarot de Marsella: la vara recta, con los cabos en bisel y tres muñones alternos. */
const basto = (giro: number): SVGGElement => {
  const g: SVGGElement = svg("g")
  g.setAttribute("transform", `rotate(${giro} 50 50)`)
  g.append(trazo("M46.8 6 L53.2 3 L54.4 94 L45.6 97 Z", "madera"))
  for (const [y, lado] of [
    [22, -1],
    [46, 1],
    [70, -1],
  ] as const) {
    const x: number = 50 + lado * 3.4
    g.append(trazo(`M${x} ${y} L${x + lado * 8} ${y - 6} L${x + lado * 10} ${y - 3} L${x} ${y + 4} Z`, "madera"))
  }
  return g
}

/** Cerrar: dos bastos en aspa, de madera lisa. */
export const bastos = (): SVGSVGElement => lienzo("bastos", "0 0 100 100", basto(-45), basto(45))

/** Un círculo con su clase. */
const disco = (cx: number, cy: number, r: number, clase: string): SVGCircleElement => {
  const c: SVGCircleElement = svg("circle")
  c.setAttribute("cx", String(cx))
  c.setAttribute("cy", String(cy))
  c.setAttribute("r", String(r))
  c.setAttribute("class", clase)
  return c
}

/** Una raya recta con su clase y su grosor. */
const raya = (x1: number, y1: number, x2: number, y2: number, grosor: number, clase: string): SVGLineElement => {
  const l: SVGLineElement = svg("line")
  for (const [nombre, valor] of [
    ["x1", x1],
    ["y1", y1],
    ["x2", x2],
    ["y2", y2],
    ["stroke-width", grosor],
  ] as const)
    l.setAttribute(nombre, String(Math.round(valor * 100) / 100))
  l.setAttribute("class", clase)
  return l
}

/** Los cuatro brazos de la cruz trebolada, cada uno acabado en tres lóbulos, en una caja de 100. */
const brazos = (): ReadonlyArray<SVGGElement> =>
  [0, 90, 180, 270].map((giro: number): SVGGElement => {
    const brazo: SVGGElement = svg("g")
    brazo.setAttribute("transform", `rotate(${giro} 50 50)`)
    const palo: SVGRectElement = svg("rect")
    palo.setAttribute("x", "45")
    palo.setAttribute("y", "22")
    palo.setAttribute("width", "10")
    palo.setAttribute("height", "28")
    palo.setAttribute("class", "lobulo")
    brazo.append(palo, disco(50, 12, 8, "lobulo"), disco(40.5, 21, 7, "lobulo"), disco(59.5, 21, 7, "lobulo"))
    return brazo
  })

/** Añadir: la cruz trebolada. */
export const cruzTrebolada = (): SVGSVGElement => lienzo("cruz", "0 0 100 100", ...brazos())

/** Medio anillo sobre la raya de abajo, de radio exterior `R` e interior `r`. */
const media = (R: number, r: number, clase: string): SVGPathElement =>
  trazo(`M${50 - R} 56 A${R} ${R} 0 0 1 ${50 + R} 56 L${50 + r} 56 A${r} ${r} 0 0 0 ${50 - r} 56 Z`, clase)

/** Los rayos de medio círculo, de `desde` a `hasta`, repartidos en `tramos`. */
const rayos = (
  cy: number,
  desde: number,
  hasta: number,
  tramos: number,
  bordes: boolean,
  grosor: number,
): ReadonlyArray<SVGLineElement> =>
  Array.from({ length: bordes ? tramos + 1 : tramos - 1 }, (_: unknown, i: number): SVGLineElement => {
    const a: number = Math.PI + ((bordes ? i : i + 1) / tramos) * Math.PI
    return raya(
      50 + desde * Math.cos(a),
      cy + desde * Math.sin(a),
      50 + hasta * Math.cos(a),
      cy + hasta * Math.sin(a),
      grosor,
      "oro",
    )
  })

/**
 * El calendario: el arco de las «Très Riches Heures», iluminado. Banda de papel
 * con filete y radios de oro, cielo de lapislázuli y el sol de oro saliendo.
 */
export const arcoIluminado = (): SVGSVGElement =>
  lienzo(
    "arco",
    "0 4 100 56",
    media(48, 38, "banda"),
    ...rayos(56, 38, 48, 8, false, 3),
    media(38, 0.1, "cielo"),
    ...[
      [24, 40],
      [32, 28],
      [70, 30],
      [78, 42],
      [44, 24],
      [60, 22],
    ].map(([x, y]: ReadonlyArray<number>): SVGCircleElement => disco(x ?? 0, y ?? 0, 2, "estrella")),
    disco(50, 50, 9, "sol"),
    ...rayos(50, 11, 19, 8, true, 2.6),
    raya(0, 56, 100, 56, 4, "oro"),
  )

/** Un rectángulo con su clase. */
const caja = (x: number, y: number, ancho: number, alto: number, clase: string): SVGRectElement => {
  const r: SVGRectElement = svg("rect")
  for (const [nombre, valor] of [
    ["x", x],
    ["y", y],
    ["width", ancho],
    ["height", alto],
  ] as const)
    r.setAttribute(nombre, String(valor))
  r.setAttribute("class", clase)
  return r
}

/** Una elipse con su clase. */
const ovalo = (cx: number, cy: number, rx: number, ry: number, clase: string): SVGEllipseElement => {
  const e: SVGEllipseElement = svg("ellipse")
  for (const [nombre, valor] of [
    ["cx", cx],
    ["cy", cy],
    ["rx", rx],
    ["ry", ry],
  ] as const)
    e.setAttribute(nombre, String(valor))
  e.setAttribute("class", clase)
  return e
}

/** Un rodillo del pergamino, a la altura `y`: el cilindro y sus dos pomos de oro. */
const rodillo = (y: number): ReadonlyArray<SVGElement> => [
  caja(14, y - 5, 72, 10, "rodillo"),
  ovalo(14, y, 4, 5, "pomo"),
  ovalo(86, y, 4, 5, "pomo"),
]

/** El pergamino abierto: el pliego entre sus dos rodillos, con lo que lleve escrito. */
const pliego = (...escrito: ReadonlyArray<SVGElement>): ReadonlyArray<SVGElement> => [
  caja(22, 20, 56, 62, "pliego"),
  ...escrito,
  ...rodillo(16),
  ...rodillo(82),
]

/** Un número con dos decimales como mucho, para que el dibujo no lleve colas de coma flotante. */
const dosDecimales = (n: number): number => Math.round(n * 100) / 100

/** Un rodillo de los pergaminos de crear, a la altura `y`, de `x1` a `x2`: el cilindro, su boca y la espiral. */
const rodilloCrear = (y: number, x1: number, x2: number): ReadonlyArray<SVGElement> => {
  const r: number = 6.5
  return [
    trazo(`M${x1},${y - r} L${x2 - 2},${y - r} Q${x2 + 2},${y} ${x2 - 2},${y + r} L${x1},${y + r} Z`, "rodillo-crear"),
    disco(x1, y, r, "rodillo-crear"),
    trazo(`M${x1 + 0.5},${y} a1.6,1.6 0 1,1 -2.4,-1.2 a3,3 0 1,1 4.6,3.4 a4.6,4.6 0 1,1 -7.2,-5.2`, "espiral"),
  ]
}

/** La hoja o los rodillos, en un espejo: así las espirales quedan a la derecha y el pergamino abre hacia la izquierda. */
const espejado = (...partes: ReadonlyArray<SVGElement>): SVGGElement => {
  const g: SVGGElement = svg("g")
  g.setAttribute("transform", "translate(104 0) scale(-1 1)")
  g.append(...partes)
  return g
}

/** La hoja vertical de los pergaminos de crear, con lo que lleve dentro entre ella y sus dos rodillos. */
const hojaCrear = (...dentro: ReadonlyArray<SVGElement>): ReadonlyArray<SVGElement> => [
  espejado(
    trazo("M24,14 C28,28 21,40 25,54 C28,66 22,76 26,86 L80,86 C76,72 83,58 79,44 C76,32 82,22 78,12 Z", "hoja-crear"),
  ),
  ...dentro,
  espejado(...rodilloCrear(12, 22, 82), ...rodilloCrear(87, 24, 84)),
]

/** Las diez sefirot: su columna (0, 1, 2) y su fila, de Kéter arriba a Maljut abajo. */
const SEFIROT: Readonly<Record<string, readonly [number, number]>> = {
  K: [1, 0],
  Ch: [2, 1],
  B: [0, 1],
  Che: [2, 3],
  G: [0, 3],
  T: [1, 4],
  N: [2, 6],
  H: [0, 6],
  Y: [1, 7],
  M: [1, 9],
}

/** Los veintidós senderos que unen las sefirot. */
const SENDEROS: ReadonlyArray<readonly [string, string]> = [
  ["K", "Ch"],
  ["K", "B"],
  ["K", "T"],
  ["Ch", "B"],
  ["Ch", "T"],
  ["Ch", "Che"],
  ["B", "T"],
  ["B", "G"],
  ["Che", "G"],
  ["Che", "T"],
  ["Che", "N"],
  ["G", "T"],
  ["G", "H"],
  ["T", "N"],
  ["T", "H"],
  ["T", "Y"],
  ["N", "H"],
  ["N", "Y"],
  ["N", "M"],
  ["H", "Y"],
  ["H", "M"],
  ["Y", "M"],
]

/** El árbol de la vida: los senderos debajo y las sefirot encima; Kéter, de lapislázuli, y Tiféret, de oro. */
const arbolDeLaVida = (): ReadonlyArray<SVGElement> => {
  const columnas: ReadonlyArray<number> = [40, 52, 64]
  const posicion = (clave: string): readonly [number, number] => {
    const [columna, fila]: readonly [number, number] = SEFIROT[clave] ?? [0, 0]
    return [columnas[columna] ?? 0, dosDecimales(22 + fila * 5.7)]
  }
  const senderos: ReadonlyArray<SVGLineElement> = SENDEROS.map(([a, b]: readonly [string, string]): SVGLineElement => {
    const [x1, y1]: readonly [number, number] = posicion(a)
    const [x2, y2]: readonly [number, number] = posicion(b)
    return raya(x1, y1, x2, y2, 1.1, "sendero")
  })
  const sefirot: ReadonlyArray<SVGCircleElement> = Object.keys(SEFIROT).map((clave: string): SVGCircleElement => {
    const [cx, cy]: readonly [number, number] = posicion(clave)
    const color: string = clave === "K" ? " sefira-keter" : clave === "T" ? " sefira-tiferet" : ""
    return disco(cx, cy, 3.3, `sefira${color}`)
  })
  return [...senderos, ...sefirot]
}

/** Los ocho sigilos con que se escribe en el pergamino de nota, cada uno en una caja de 6 × 7. */
const GLIFOS: ReadonlyArray<string> = [
  "M0,7 L3,0 L6,7 M1,4.5 H5",
  "M3,0 V7 M0,2 H6 M1,7 L3,5 L5,7",
  "M0,0 L6,7 M6,0 L0,7 M3,0 V2.5",
  "M0,3.5 H6 M3,0 V7 M0,0 L1.5,1.5 M6,7 L4.5,5.5",
  "M0,7 V0 L6,3.5 Z",
  "M1,0 C6,1 0,6 5,7 M0,3.5 H2.5",
  "M3,0 L6,3.5 L3,7 L0,3.5 Z M3,2.5 V4.5",
  "M0,0 H6 L0,7 H6",
]

/** Los renglones del pergamino de nota: dónde empieza cada uno, a qué altura y cuántos sigilos lleva. */
const RENGLONES: ReadonlyArray<readonly [number, number, number]> = [
  [46, 21, 3],
  [46, 31, 3],
  [32, 41, 5],
  [32, 51, 5],
  [32, 61, 5],
  [32, 71, 3],
]

/** Lo escrito: la inicial carmín y, detrás, renglones de sigilos en tinta. */
const sigilosEscritos = (): ReadonlyArray<SVGElement> => {
  const glifos: ReadonlyArray<SVGGElement> = RENGLONES.flatMap(
    ([x0, y, cuantos]: readonly [number, number, number], renglon: number): ReadonlyArray<SVGGElement> => {
      const antes: number = RENGLONES.slice(0, renglon).reduce(
        (suma: number, r: readonly [number, number, number]): number => suma + r[2],
        0,
      )
      return Array.from({ length: cuantos }, (_: unknown, i: number): SVGGElement => {
        const n: number = antes + i
        const g: SVGGElement = svg("g")
        g.setAttribute("transform", `translate(${dosDecimales(x0 + i * 8.2)} ${y})`)
        g.append(trazo(GLIFOS[(n * 5 + 3) % GLIFOS.length] ?? "", "sigilo-escrito"))
        return g
      })
    },
  )
  return [trazo("M33,30 L37.5,19 L42,30 M34.6,26 H40.4 M37.5,19 V16", "inicial-crear"), ...glifos]
}

/** Nota nueva: un pergamino de hoja vertical entre dos rodillos, escrito con sigilos tras una inicial carmín. */
export const pergaminoNota = (): SVGSVGElement => lienzo("crear", "0 0 100 100", ...hojaCrear(...sigilosEscritos()))

/** Diagrama nuevo: el mismo pergamino, con el árbol de la vida de la cábala. */
export const pergaminoDiagrama = (): SVGSVGElement => lienzo("crear", "0 0 100 100", ...hojaCrear(...arbolDeLaVida()))

/** Plegar y desplegar: el pergamino enrollado, cerrado con su cinta, o abierto con renglones. */
export const pergaminoPlegado = (abierto: boolean): SVGSVGElement =>
  abierto
    ? lienzo(
        "plegado",
        "0 0 100 100",
        ...pliego(...[34, 46, 58, 70].map((y: number): SVGLineElement => raya(30, y, 70, y, 4, "renglon"))),
      )
    : lienzo(
        "plegado",
        "0 0 100 100",
        caja(8, 28, 84, 44, "rodillo"),
        ovalo(8, 50, 7, 22, "pomo"),
        ovalo(92, 50, 7, 22, "pomo"),
        caja(43, 26, 14, 48, "cinta"),
      )

/** Ocultar y mostrar: el ojo enseña la acción, cerrado para ocultar y abierto para mostrar. */
export const ojo = (abierto: boolean): SVGSVGElement =>
  abierto
    ? lienzo(
        "ojo",
        "0 0 24 24",
        trazo("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "ojo-trazo"),
        disco(12, 12, 3, "pupila"),
      )
    : lienzo(
        "ojo",
        "0 0 24 24",
        trazo("M2 10c4 6 16 6 20 0", "ojo-trazo"),
        trazo("M5 13.5 3.5 16M9.5 15.5 9 18.5M14.5 15.5 15 18.5M19 13.5 20.5 16", "ojo-trazo"),
      )

/** El ojo turco de la fila de ocultos abierta: una almendra de lapislázuli, con las cuatro pestañas del ojo cerrado hacia arriba, y otra de papel dentro, el
    iris azul claro y la pupila. */
export const nazar = (): SVGSVGElement =>
  lienzo(
    "nazar",
    "0 0 24 24",
    trazo("M5.5 7.7 4 5.2M9.5 6.3 9 3.3M14.5 6.3 15 3.3M18.5 7.7 20 5.2", "nazar-pestanas"),
    trazo("M1 12C5.5 4 18.5 4 23 12C18.5 20 5.5 20 1 12Z", "nazar-fuera"),
    trazo("M3.5 12C7.5 6 16.5 6 20.5 12C16.5 18 7.5 18 3.5 12Z", "nazar-blanco"),
    disco(12, 12, 3.9, "nazar-claro"),
    disco(12, 12, 1.9, "nazar-pupila"),
  )

/** Las viñetas de las filas: un sigilo de nota, un círculo con un asterisco de tres trazos. */
export const sigiloNota = (): SVGSVGElement =>
  lienzo(
    "sigilo-nota",
    "0 0 24 24",
    disco(12, 12, 9, "sigilo-trazo"),
    trazo("M12 3v18M5 8l14 8M19 8 5 16", "sigilo-trazo"),
  )

/** Y el de diagrama: un círculo con un triángulo y un punto en medio. */
export const sigiloDiagrama = (): SVGSVGElement =>
  lienzo(
    "sigilo-diagrama",
    "0 0 24 24",
    disco(12, 12, 9, "sigilo-trazo"),
    trazo("M12 4.5 19 17H5Z", "sigilo-trazo"),
    disco(12, 12.5, 1.6, "sigilo-punto"),
  )

/** La manícula de los márgenes de los códices: puño de camisa, mano cerrada y el índice estirado. */
export const manicula = (hacia: "izquierda" | "derecha"): SVGSVGElement => {
  const mano: SVGGElement = svg("g")
  if (hacia === "izquierda") mano.setAttribute("transform", "translate(64 0) scale(-1 1)")
  mano.append(
    trazo("M3 9 L13 8 L13 25 L3 24 Z", "mano"),
    trazo("M7 9 L7 24 M10 8.5 L10 24.5", "pliegue"),
    trazo(
      "M13 9 C17 7 22 7 26 9 L56 9 C60 9 60 15 56 15 L34 15 C36 17 36 19 34 20 C36 21 36 24 33 25 C34 27 33 29 30 29 L18 29 C15 29 13 27 13 25 Z",
      "mano",
    ),
    trazo("M33 20 L24 20 M33 25 L24 25 M34 15 L26 15 M18 9 C20 4 26 4 30 9", "pliegue"),
  )
  return lienzo("manicula", "0 0 64 32", mano)
}

/** El botón «Casilla» puesto: la caja con el visto dentro, a trazo y en el color del texto. */
export const casillaPuesta = (): SVGSVGElement =>
  lienzo(
    "casilla",
    "0 0 24 24",
    caja(4, 4, 16, 16, "casilla-trazo"),
    trazo("M7.5 12.5 10.5 15.5 16.5 8.5", "casilla-trazo"),
  )

/** Un número romano de palos, centrado y con su remate arriba y abajo, entre `y` e `y + 10`. */
const palos = (cuantos: number, y: number): ReadonlyArray<SVGRectElement> =>
  Array.from({ length: cuantos }, (_: unknown, i: number): ReadonlyArray<SVGRectElement> => {
    const x: number = 15 + (i - (cuantos - 1) / 2) * 6.5
    return [
      caja(x - 1.6, y, 3.2, 10, "numeral"),
      caja(x - 3, y, 6, 1.6, "numeral"),
      caja(x - 3, y + 8.4, 6, 1.6, "numeral"),
    ]
  }).flat()

/** «Ordenar»: I, II y III, uno debajo de otro, como los capítulos de un códice. */
export const romanos = (): SVGSVGElement =>
  lienzo("romanos", "0 0 30 42", ...palos(1, 1), ...palos(2, 16), ...palos(3, 31))

/** Un día con eventos: la crucecita patada (✠), de brazos que se abren hacia fuera. */
export const crucecita = (): SVGSVGElement =>
  lienzo(
    "crucecita",
    "0 0 24 24",
    trazo("M12 12 8.6 2.5H15.4ZM12 12 21.5 8.6V15.4ZM12 12 15.4 21.5H8.6ZM12 12 2.5 15.4V8.6Z", "brazo-cruz"),
  )

/** Hoy: un círculo rodeado a mano, algo torcido y con los cabos que se pasan. */
export const circuloHoy = (): SVGSVGElement =>
  lienzo(
    "circulo-hoy",
    "0 0 40 40",
    trazo("M10 9C17 3 32 4 35 14 38 25 29 35 18 34 8 33 3 24 6 15 8 10 13 7 19 6", "trazo-hoy"),
  )

/** El botón de la paleta de los símbolos: un pentagrama, la estrella de cinco puntas de un trazo, sin círculo. */
export const pentagrama = (): SVGSVGElement =>
  lienzo("pentagrama", "0 0 24 24", trazo("M12 2.6 17.88 20.69 2.49 9.51H21.51L6.12 20.69Z", "pentagrama-trazo"))

/** Un día marcado de una rutina: un aspa de tinta, de dos trazos a mano. */
export const aspa = (): SVGSVGElement =>
  lienzo("aspa", "0 0 24 24", trazo("M6 6.5C10 10 14 14 18 18M17.5 6C13 10 10 14 6.5 18", "aspa-trazo"))

/**
 * «Borrar todo»: una calavera, el cráneo en el color del texto y las cuencas
 * huecas, del color del botón. Sólo ahí: es lo único que no tiene vuelta atrás.
 */
export const calavera = (): SVGSVGElement =>
  lienzo(
    "calavera",
    "0 0 24 24",
    trazo("M12 2.5c-5 0-8.5 3.4-8.5 8 0 2.7 1.3 4.6 3 5.6v2.4h11v-2.4c1.7-1 3-2.9 3-5.6 0-4.6-3.5-8-8.5-8z", "craneo"),
    caja(8.5, 18, 7, 3.5, "craneo"),
    disco(8.6, 11, 2.3, "cuenca"),
    disco(15.4, 11, 2.3, "cuenca"),
    trazo("M12 13.4 10.7 16h2.6z", "cuenca"),
    ...[10.5, 12, 13.5].map((x: number): SVGLineElement => raya(x, 18.4, x, 21.5, 0.9, "cuenca-raya")),
  )

/** La configuración: un engranaje de ocho dientes, hueco en el centro. */
export const engranaje = (): SVGSVGElement => {
  const aro: SVGCircleElement = svg("circle")
  aro.setAttribute("cx", "12")
  aro.setAttribute("cy", "12")
  aro.setAttribute("r", "6")
  aro.setAttribute("class", "aro")
  const dientes: ReadonlyArray<SVGRectElement> = [0, 45, 90, 135, 180, 225, 270, 315].map(
    (giro: number): SVGRectElement => {
      const diente: SVGRectElement = svg("rect")
      diente.setAttribute("x", "10")
      diente.setAttribute("y", "1.5")
      diente.setAttribute("width", "4")
      diente.setAttribute("height", "4.5")
      diente.setAttribute("transform", `rotate(${giro} 12 12)`)
      diente.setAttribute("class", "diente")
      return diente
    },
  )
  return lienzo("engranaje", "0 0 24 24", aro, ...dientes)
}
