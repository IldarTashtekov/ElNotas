/**
 * La hoja de un evento nuevo que sube desde «Enlazar»: el día (de partida, hoy),
 * la hora y el motivo (de partida, el texto del enlace), y «Guardar». Con lo que
 * vale, se cierra y pasa lo leído a quien la abrió; si no vale, dice por qué y
 * sigue abierta. Cancelarla no pasa nada.
 */

import type { Day } from "#core/index"
import { elemento } from "./dom.js"
import type { EventFormResult, EventInput } from "./eventForm.js"
import { parseEventForm } from "./eventForm.js"
import type { Sheet } from "./sheet.js"
import { textos } from "./textos/idioma.js"

export interface EventSheetOptions {
  /** El motivo con que abre: el texto del enlace. */
  readonly initialTitle: string
  /** El día con que abre; `null` lo deja vacío. */
  readonly today: Day | null
  /** Se guardó un evento que vale; la hoja ya se cerró. */
  readonly onCreate: (input: EventInput) => void
}

/** Un campo del formulario de un evento: su rótulo encima y la entrada. */
export const eventField = (rotulo: string, entrada: HTMLInputElement | HTMLTextAreaElement): HTMLLabelElement => {
  const l: HTMLLabelElement = elemento("label")
  l.className = "campo"
  l.append(elemento("span", rotulo), entrada)
  return l
}

export const openEventSheet = (sheet: Sheet, { initialTitle, today, onCreate }: EventSheetOptions): void => {
  const dia: HTMLInputElement = elemento("input")
  dia.type = "date"
  dia.value = today ?? ""
  const hora: HTMLInputElement = elemento("input")
  hora.type = "time"
  const motivo: HTMLTextAreaElement = elemento("textarea")
  motivo.rows = 2
  motivo.placeholder = textos.eventos.motivo
  motivo.value = initialTitle

  const problema: HTMLParagraphElement = elemento("p")
  problema.className = "problema"
  problema.setAttribute("role", "alert")
  problema.hidden = true

  const guardar: HTMLButtonElement = elemento("button", textos.comun.guardar)
  guardar.type = "button"
  guardar.className = "hoja-nuevo"
  guardar.addEventListener("click", (): void => {
    const leido: EventFormResult = parseEventForm(dia.value, hora.value, motivo.value)
    if (!leido.ok) {
      problema.textContent = leido.problem
      problema.hidden = false
      return
    }
    sheet.close()
    onCreate(leido.input)
  })
  const acciones: HTMLElement = elemento("div")
  acciones.className = "hoja-nuevos"
  acciones.append(guardar)

  const formulario: HTMLElement = elemento("div")
  formulario.className = "evento-hoja"
  formulario.append(
    eventField(textos.eventos.dia, dia),
    eventField(textos.eventos.hora, hora),
    eventField(textos.eventos.motivo, motivo),
    problema,
    acciones,
  )
  sheet.open(textos.eventos.eventoNuevo, [formulario])
}
