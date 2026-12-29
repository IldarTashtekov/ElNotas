/**
 * La hoja de los marcadores de una cinta: los diez que se pueden elegir,
 * mezclados y sin rótulos, con el que lleva ahora señalado. Tocar uno cierra la
 * hoja y lo entrega; a qué cinta va lo decide quien la abre.
 */

import { elemento } from "./dom.js"
import { RIBBON_CHOICES } from "./ribbonMarks.js"
import type { Sheet } from "./sheet.js"
import { textos } from "./textos/idioma.js"
import type { RibbonTint } from "./windowView.js"

export const openRibbonSheet = (sheet: Sheet, actual: RibbonTint, onPick: (tint: RibbonTint) => void): void => {
  const rejilla: HTMLDivElement = elemento("div")
  rejilla.className = "marcadores"
  rejilla.append(
    ...RIBBON_CHOICES.map((tinte: RibbonTint): HTMLButtonElement => {
      const boton: HTMLButtonElement = elemento("button")
      boton.type = "button"
      boton.className = "marcador"
      const cinta: HTMLSpanElement = elemento("span")
      cinta.className = "muestra-cinta"
      cinta.dataset["tinte"] = String(tinte)
      boton.append(cinta)
      const etiqueta: string = textos.ventanas.nombresMarcadores[String(tinte) as `${RibbonTint}`]
      boton.setAttribute("aria-label", etiqueta)
      boton.title = etiqueta
      boton.setAttribute("aria-pressed", tinte === actual ? "true" : "false")
      boton.addEventListener("click", (): void => {
        sheet.close()
        onPick(tinte)
      })
      return boton
    }),
  )
  sheet.open(textos.ventanas.marcadores, [rejilla])
}
