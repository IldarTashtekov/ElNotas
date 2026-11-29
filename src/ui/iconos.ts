/**
 * Los dibujos de la app, en SVG y hechos aquí: los bastos de cerrar, el
 * engranaje de la configuración y los que vayan llegando. Ninguno es un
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
