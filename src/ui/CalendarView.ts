/**
 * El calendario como pantalla: el mismo contenido en la vista que se abre con
 * el icono de la cabecera —encima, con su ✕— y en la ventana de la lista.
 *
 * El contenido es `CalendarPanel`; aquí sólo va la cabecera de la vista.
 */

import type { CalendarPanel, CalendarPanelDeps, CalendarTarget } from "./CalendarPanel.js"
import { createCalendarPanel } from "./CalendarPanel.js"
import { elemento } from "./dom.js"
import { bastos } from "./iconos.js"
import { textos } from "./textos/idioma.js"

export interface CalendarViewDeps extends CalendarPanelDeps {
  readonly onExit: () => void
  /** Si una nota lo enlazó: lo que se enseña al abrirlo. */
  readonly target?: CalendarTarget
}

/** Devuelve la función que la desmonta. */
export const mountCalendarView = (raiz: HTMLElement, { onExit, target, ...deps }: CalendarViewDeps): (() => void) => {
  const titulo: HTMLHeadingElement = elemento("h1", textos.ventanas.calendario)
  titulo.className = "titulo"
  const salir: HTMLButtonElement = elemento("button")
  salir.append(bastos())
  salir.type = "button"
  salir.className = "flecha"
  salir.setAttribute("aria-label", textos.calendario.salir)
  salir.addEventListener("click", onExit)
  const cabecera: HTMLElement = elemento("header")
  cabecera.className = "cabecera"
  cabecera.append(titulo, salir)
  const panel: CalendarPanel = createCalendarPanel(deps)
  raiz.replaceChildren(cabecera, panel.element)
  /* Después de montar: la hoja que abre pone su entrada del atrás sobre la de la vista, no debajo. */
  let montada: boolean = true
  if (target !== undefined) {
    queueMicrotask((): void => {
      if (montada) panel.show(target)
    })
  }
  return (): void => {
    montada = false
    panel.destroy()
    raiz.replaceChildren()
  }
}
