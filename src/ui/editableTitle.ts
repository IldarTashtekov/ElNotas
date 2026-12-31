/**
 * Un título que se renombra tocándolo: se convierte en un campo, Intro o tocar
 * fuera guardan, Escape cancela. Mientras se edita, un pentagrama junto al campo
 * abre la paleta de los símbolos, sin las imágenes, y escribe el elegido en el cursor.
 *
 * Lo usan la vista ventanas (contexto, nota o diagrama), la vista nota y la vista diagrama. Mientras
 * se escribe, el título no se repinta: ahí manda lo que se teclea.
 */

import { elemento } from "./dom.js"
import { pentagrama } from "./iconos.js"
import type { Sheet } from "./sheet.js"
import type { Simbolo } from "./simbolos.js"
import { insertarSimbolo, SIMBOLOS_DE_NOMBRES } from "./simbolos.js"
import { openSymbolSheet } from "./symbolSheet.js"
import { textos } from "./textos/idioma.js"

export interface EditableTitle {
  readonly element: HTMLElement
  /** El título que se enseña, y si se puede renombrar. Se ignora mientras se edita. */
  readonly show: (titulo: string, renombrable: boolean) => void
  /** Lo pone a editar sin tocarlo, como si se hubiera tocado. Nada si no se puede renombrar. */
  readonly edit: () => void
  /** Guarda lo que se está escribiendo, si se escribe. Al salir: quitar el campo no siempre lanza su `blur`. */
  readonly commit: () => void
}

export const createEditableTitle = (
  etiqueta: string,
  hoja: Sheet,
  onRename: (nombre: string) => void,
): EditableTitle => {
  const titulo: HTMLHeadingElement = elemento("h1")
  titulo.className = "titulo"
  let actual: string = ""
  let renombrable: boolean = false
  let campo: HTMLInputElement | null = null
  let simbolos: HTMLButtonElement | null = null

  const terminar = (guardar: boolean): void => {
    if (campo === null) return
    const editado: HTMLInputElement = campo
    /* Se suelta ANTES de tocar el DOM: quitar el campo dispara su `blur`, que
       vuelve a llamar aquí y tiene que encontrarse con que ya no hay nada. */
    campo = null
    simbolos?.remove()
    simbolos = null
    const nombre: string = editado.value.trim()
    editado.replaceWith(titulo)
    if (guardar && nombre !== "" && nombre !== actual) onRename(nombre)
  }

  /** El pentagrama de ese campo: abre la paleta sin cerrar la edición. */
  const botonSimbolos = (nuevo: HTMLInputElement, alAbrir: () => void): HTMLButtonElement => {
    const boton: HTMLButtonElement = elemento("button")
    boton.type = "button"
    boton.className = "titulo-simbolos"
    boton.setAttribute("aria-label", textos.simbolos.boton)
    boton.title = textos.simbolos.boton
    /* Con Tab el foco saldría del campo y terminaría la edición antes de llegar aquí. */
    boton.tabIndex = -1
    boton.append(pentagrama())
    /* Sin quitar el foco al campo, que guarda dónde está el cursor. */
    boton.addEventListener("pointerdown", (evento: PointerEvent): void => evento.preventDefault())
    /* La pulsación larga tampoco abre el menú del sistema, que se llevaría el foco y cerraría la edición. */
    boton.addEventListener("contextmenu", (evento: MouseEvent): void => evento.preventDefault())
    boton.addEventListener("click", (): void => {
      if (campo !== nuevo) return
      const desde: number = nuevo.selectionStart ?? nuevo.value.length
      const hasta: number = nuevo.selectionEnd ?? desde
      alAbrir()
      openSymbolSheet(hoja, SIMBOLOS_DE_NOMBRES, (simbolo: Simbolo): void => {
        /* Con la hoja abierta la edición pudo terminar por otro lado: entonces no se escribe. */
        if (campo !== nuevo) return
        const escrito: { readonly texto: string; readonly cursor: number } = insertarSimbolo(
          nuevo.value,
          desde,
          hasta,
          simbolo.texto,
        )
        nuevo.value = escrito.texto
        nuevo.focus()
        nuevo.setSelectionRange(escrito.cursor, escrito.cursor)
      })
    })
    return boton
  }

  const empezar = (): void => {
    if (!renombrable || campo !== null) return
    const nuevo: HTMLInputElement = elemento("input")
    nuevo.className = "titulo"
    nuevo.value = actual
    nuevo.setAttribute("aria-label", etiqueta)
    /* Con la paleta abierta, el foco está en la hoja: ese `blur` no termina la edición. Al volver
       el foco al campo —se elija o se cancele— vuelve a contar. */
    let enPaleta: boolean = false
    nuevo.addEventListener("keydown", (evento: KeyboardEvent): void => {
      if (evento.key === "Enter") terminar(true)
      if (evento.key === "Escape") terminar(false)
    })
    nuevo.addEventListener("focus", (): void => {
      enPaleta = false
    })
    nuevo.addEventListener("blur", (): void => {
      if (!enPaleta) terminar(true)
    })
    const boton: HTMLButtonElement = botonSimbolos(nuevo, (): void => {
      enPaleta = true
    })
    campo = nuevo
    simbolos = boton
    titulo.replaceWith(nuevo)
    nuevo.after(boton)
    nuevo.focus()
    nuevo.select()
  }

  titulo.addEventListener("click", empezar)
  titulo.addEventListener("keydown", (evento: KeyboardEvent): void => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault()
      empezar()
    }
  })

  return {
    element: titulo,
    show: (texto: string, puede: boolean): void => {
      actual = texto
      renombrable = puede
      if (campo !== null) return
      if (titulo.textContent !== texto) titulo.textContent = texto
      titulo.classList.toggle("renombrable", puede)
      titulo.tabIndex = puede ? 0 : -1
      if (puede) titulo.setAttribute("role", "button")
      else titulo.removeAttribute("role")
    },
    edit: empezar,
    commit: (): void => terminar(true),
  }
}
