/**
 * Los dibujos de la app, en SVG y hechos aquí: los bastos de cerrar, el
 * engranaje de la configuración, la cruz de añadir, el arco del calendario y
 * los que vayan llegando. Ninguno es un
 * carácter, porque Android pinta muchos como emojis de colores.
 *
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

const lienzo = (nombre: string, caja: string, ...partes: ReadonlyArray<SVGElement>): SVGSVGElement => {
  const el: SVGSVGElement = svg("svg")
  el.setAttribute("viewBox", caja)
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

/** Añadir: la cruz trebolada, cuatro brazos que acaban en tres lóbulos. */
export const cruzTrebolada = (): SVGSVGElement =>
  lienzo(
    "cruz",
    "0 0 100 100",
    ...[0, 90, 180, 270].map((giro: number): SVGGElement => {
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
    }),
  )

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
