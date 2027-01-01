/**
 * La hoja de la paleta de los símbolos: por grupos (planetas y metales,
 * alquimia, zodiaco, mágicos, imágenes), una rejilla de botones con su carácter y su
 * nombre para los lectores de pantalla. Tocar uno cierra la hoja y lo entrega;
 * qué símbolos ofrece y dónde se escribe lo decide quien la abre.
 */

import { elemento } from "./dom.js"
import type { Sheet } from "./sheet.js"
import type { GrupoSimbolos, Simbolo } from "./simbolos.js"
import { textos } from "./textos/idioma.js"

/** Los grupos, en el orden en que salen sus símbolos. */
const grupos = (simbolos: ReadonlyArray<Simbolo>): ReadonlyArray<GrupoSimbolos> => [
  ...new Set<GrupoSimbolos>(simbolos.map((s: Simbolo): GrupoSimbolos => s.grupo)),
]

export const openSymbolSheet = (
  sheet: Sheet,
  simbolos: ReadonlyArray<Simbolo>,
  onPick: (simbolo: Simbolo) => void,
): void => {
  const contenido: ReadonlyArray<HTMLElement> = grupos(simbolos).map((grupo: GrupoSimbolos): HTMLElement => {
    const seccion: HTMLElement = elemento("section")
    seccion.className = "simbolos-grupo"
    seccion.dataset["grupo"] = grupo
    const nombre: HTMLHeadingElement = elemento("h3", textos.simbolos.grupos[grupo])
    const fila: HTMLDivElement = elemento("div")
    fila.className = "simbolos-fila"
    fila.append(
      ...simbolos
        .filter((s: Simbolo): boolean => s.grupo === grupo)
        .map((s: Simbolo): HTMLButtonElement => {
          const boton: HTMLButtonElement = elemento("button", s.texto)
          boton.type = "button"
          const etiqueta: string = textos.simbolos.nombres[s.clave]
          boton.setAttribute("aria-label", etiqueta)
          boton.title = etiqueta
          boton.addEventListener("click", (): void => {
            sheet.close()
            onPick(s)
          })
          return boton
        }),
    )
    seccion.append(nombre, fila)
    return seccion
  })
  sheet.open(textos.simbolos.titulo, contenido)
}
