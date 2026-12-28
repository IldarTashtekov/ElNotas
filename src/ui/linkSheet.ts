/**
 * La hoja de elegir a qué enlazar: arriba el texto que llevará el enlace, luego
 * un campo para pegar una dirección web y, debajo, las notas, los diagramas, los
 * eventos (los pasados, plegados) y las rutinas que se pueden enlazar, cada
 * grupo con una fila primera que crea uno nuevo. La usan «Enlazar…» y «Cambiar»;
 * qué se hace con lo elegido o con lo pedido (y con el texto, que puede ir en
 * blanco) lo decide quien la abre.
 */

import type { CalendarEvent, Day, UseCases } from "#core/index"
import { elemento } from "./dom.js"
import type { EventInput } from "./eventForm.js"
import { openEventSheet } from "./eventSheet.js"
import { pergaminoPlegado } from "./iconos.js"
import type { LinkChoice, LinkChoices, LinkKind } from "./linkActions.js"
import { isWebAddress } from "./linkActions.js"
import type { LinkedItem } from "./noteActions.js"
import { createLinked } from "./noteActions.js"
import type { Sheet } from "./sheet.js"
import type { WindowRef } from "./windows.js"
import { textos } from "./textos/idioma.js"

export interface LinkSheetOptions {
  readonly title: string
  readonly choices: LinkChoices
  /** Lo que lleva el campo del texto al abrirla; sin él, vacío. */
  readonly initialText?: string
  /** Lo que lleva el campo de la dirección al abrirla; sin él, vacío. */
  readonly initialAddress?: string
  /** Se pegó una dirección web válida, con el texto del campo tal cual; la hoja ya se cerró. */
  readonly onPickAddress: (direccion: string, texto: string) => void
  /** Se eligió algo de la lista, con el texto del campo tal cual; la hoja ya se cerró. */
  readonly onPick: (kind: LinkKind, id: string, name: string, texto: string) => void
  /** Se pidió crear uno nuevo de ese tipo, con el texto del campo tal cual; la hoja ya se cerró. */
  readonly onCreate: (kind: LinkKind, texto: string) => void
}

export const openLinkSheet = (
  sheet: Sheet,
  { title, choices, initialText, initialAddress, onPickAddress, onPick, onCreate }: LinkSheetOptions,
): void => {
  const texto: HTMLInputElement = elemento("input")
  texto.type = "text"
  texto.className = "enlazar-texto"
  texto.placeholder = textos.enlaces.textoDelEnlace
  texto.setAttribute("aria-label", textos.enlaces.textoDelEnlace)
  texto.autocapitalize = "off"
  texto.spellcheck = false
  texto.value = initialText ?? ""
  const campo: HTMLInputElement = elemento("input")
  campo.type = "text"
  campo.placeholder = textos.enlaces.pegarDireccion
  campo.setAttribute("aria-label", textos.enlaces.pegarDireccion)
  campo.autocapitalize = "off"
  campo.spellcheck = false
  campo.value = initialAddress ?? ""
  const enlazar: HTMLButtonElement = elemento("button", textos.enlaces.enlazar)
  enlazar.type = "button"
  const pegar: HTMLElement = elemento("div")
  pegar.className = "enlazar-direccion"
  pegar.append(campo, enlazar)

  const intentar = (): void => {
    const direccion: string = campo.value.trim()
    const valida: boolean = isWebAddress(direccion)
    campo.classList.toggle("invalido", !valida)
    if (!valida) return
    sheet.close()
    onPickAddress(direccion, texto.value)
  }
  enlazar.addEventListener("click", intentar)
  campo.addEventListener("keydown", (evento: KeyboardEvent): void => {
    if (evento.key !== "Enter" || evento.isComposing) return
    evento.preventDefault()
    intentar()
  })
  /* Intro en el texto pasa a la dirección. */
  texto.addEventListener("keydown", (evento: KeyboardEvent): void => {
    if (evento.key !== "Enter" || evento.isComposing) return
    evento.preventDefault()
    campo.focus()
  })
  campo.addEventListener("input", (): void => campo.classList.remove("invalido"))

  const lista: HTMLElement = elemento("div")
  lista.className = "selector"
  const fila = (kind: LinkKind, { id, name, detail }: LinkChoice<string>): HTMLButtonElement => {
    const sinNombre: string = name === "" ? textos.nombres.sinNombre : name
    const b: HTMLButtonElement = elemento("button", detail === undefined ? sinNombre : `${detail} · ${sinNombre}`)
    b.type = "button"
    b.addEventListener("click", (): void => {
      sheet.close()
      onPick(kind, id, name, texto.value)
    })
    return b
  }
  const rotulo = (texto: string): HTMLElement => {
    const grupo: HTMLElement = elemento("span", texto)
    grupo.className = "grupo"
    return grupo
  }
  /* Crear, en bloque de tinta y la primera del grupo: por eso el grupo sale aunque esté vacío. */
  const crear = (kind: LinkKind, rotuloCrear: string): HTMLButtonElement => {
    const b: HTMLButtonElement = elemento("button", rotuloCrear)
    b.type = "button"
    b.className = "enlazar-crear"
    b.addEventListener("click", (): void => {
      sheet.close()
      onCreate(kind, texto.value)
    })
    return b
  }
  const grupo = (
    titulo: string,
    tipo: LinkKind,
    rotuloCrear: string,
    elegibles: ReadonlyArray<LinkChoice<string>>,
  ): void => {
    lista.append(rotulo(titulo), crear(tipo, rotuloCrear))
    lista.append(...elegibles.map((c: LinkChoice<string>): HTMLElement => fila(tipo, c)))
  }
  grupo(textos.enlaces.grupoNotas, "note", textos.enlaces.nuevaNota, choices.notes)
  grupo(textos.enlaces.grupoDiagramas, "diagram", textos.enlaces.nuevoDiagrama, choices.diagrams)
  grupo(textos.enlaces.grupoEventos, "event", textos.enlaces.nuevoEvento, choices.events)
  /* Los pasados, plegados: con el tiempo serían casi toda la lista. Cerrados cada vez que se abre la hoja. */
  if (choices.pastEvents.length > 0) {
    const pasados: ReadonlyArray<HTMLElement> = choices.pastEvents.map((c: LinkChoice<string>): HTMLElement =>
      fila("event", c),
    )
    const plegar: HTMLButtonElement = elemento("button")
    plegar.type = "button"
    plegar.className = "selector-pasados"
    const pintarPlegado = (abiertos: boolean): void => {
      plegar.replaceChildren(pergaminoPlegado(abiertos), textos.enlaces.eventosPasados(pasados.length))
      plegar.setAttribute("aria-expanded", abiertos ? "true" : "false")
      for (const p of pasados) p.hidden = !abiertos
    }
    plegar.addEventListener("click", (): void => pintarPlegado(plegar.getAttribute("aria-expanded") !== "true"))
    pintarPlegado(false)
    lista.append(plegar, ...pasados)
  }
  grupo(textos.enlaces.grupoRutinas, "routine", textos.enlaces.nuevaRutina, choices.routines)
  sheet.open(title, [texto, pegar, lista])
}

/** Lo que hace falta para crear lo que se pide en la hoja de enlazar. */
export interface CreateToLinkDeps {
  readonly useCases: UseCases
  /** La hoja donde sube la del evento nuevo: la misma de enlazar. */
  readonly sheet: Sheet
  /** La ventana en la que se está: lo nuevo va a su contexto. */
  readonly activeWindow: () => WindowRef
  readonly today: () => Day | null
}

/**
 * Crea lo pedido con «Nueva nota», «Nuevo evento»… y lo da a `pick` como si se
 * hubiera elegido de la lista, con el mismo texto. El evento pide antes su hoja;
 * cancelarla no crea ni enlaza nada.
 */
export const createToLink = (
  { useCases, sheet, activeWindow, today }: CreateToLinkDeps,
  kind: LinkKind,
  texto: string,
  pick: LinkSheetOptions["onPick"],
): void => {
  if (kind !== "event") {
    const creado: LinkedItem | null = createLinked(useCases, activeWindow(), kind, texto)
    if (creado !== null) pick(kind, creado.id, creado.name, texto)
    return
  }
  openEventSheet(sheet, {
    initialTitle: texto.trim(),
    today: today(),
    onCreate: ({ day, time, title }: EventInput): void => {
      const evento: CalendarEvent | null = useCases.createEvent(day, time, title)
      if (evento !== null) pick("event", evento.id, evento.title, texto)
    },
  })
}
