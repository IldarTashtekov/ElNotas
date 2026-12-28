/**
 * Lo que se hace sobre lo que lista una ventana: crear una nota o un diagrama, la
 * papelera, «Mover a…» y ocultar; y crear un
 * contexto, una nota o un diagrama como ventana nueva; y lo que «Enlazar» crea
 * para enlazarlo.
 *
 * Cada una compone casos de uso que ya existen —crear y añadir, quitar y
 * añadir—, así que el core no se toca y cada acción sigue siendo una operación.
 * Lo que cambia según la ventana: en el General la papelera BORRA de verdad; en un
 * contexto, borra lo que sólo está en él y QUITA de él lo que está también en otro.
 */

import type { AppState, Content, Context, ContextId, Diagram, ItemRef, Note, UseCases } from "#core/index"
import { diagramRef, noteRef } from "#core/index"
import type { ListItem } from "./windowView.js"
import type { WindowRef, WindowsLayout } from "./windows.js"
import { GENERAL, sameWindow } from "./windows.js"
import { en } from "./textos/en.js"
import { es } from "./textos/es.js"
import { textos } from "./textos/idioma.js"

/** Una nota en la ventana: dentro del contexto, o sin contexto desde el General. Sin nombre, «Nueva Nota». */
export const createNoteIn = (
  useCases: UseCases,
  ventana: WindowRef,
  nombre: string = textos.nombres.nuevaNota,
): Note | null => {
  const nota: Note | null = useCases.createNote(nombre)
  if (nota !== null && ventana.kind === "context") useCases.addItem(ventana.id, noteRef(nota.id))
  return nota
}

/** Un diagrama en la ventana, igual que una nota. Sin nombre, «Nuevo diagrama». */
export const createDiagramIn = (
  useCases: UseCases,
  ventana: WindowRef,
  nombre: string = textos.nombres.nuevoDiagrama,
): Diagram | null => {
  const diagrama: Diagram | null = useCases.createDiagram(nombre)
  if (diagrama !== null && ventana.kind === "context") {
    useCases.addItem(ventana.id, diagramRef(diagrama.id))
  }
  return diagrama
}

/** Lo que crea «Enlazar» sin pedir más que un nombre. El evento, no: necesita su día. */
export type LinkedKind = "note" | "diagram" | "routine"

/** Lo recién creado, con lo que hace falta para enlazarlo. */
export interface LinkedItem {
  readonly id: string
  readonly name: string
}

/**
 * Lo nuevo que «Enlazar» crea para enlazarlo: con el nombre escrito o, en blanco,
 * el de por defecto. La nota y el diagrama, en la ventana como «+»; la rutina,
 * que no va en contextos, sin meta. `null` si no se pudo crear.
 */
export const createLinked = (
  useCases: UseCases,
  ventana: WindowRef,
  kind: LinkedKind,
  nombre: string,
): LinkedItem | null => {
  const limpio: string = nombre.trim()
  const creado: { readonly id: string; readonly name: string } | null =
    kind === "note"
      ? createNoteIn(useCases, ventana, limpio === "" ? textos.nombres.nuevaNota : limpio)
      : kind === "diagram"
        ? createDiagramIn(useCases, ventana, limpio === "" ? textos.nombres.nuevoDiagrama : limpio)
        : useCases.createRoutine(limpio === "" ? textos.nombres.rutina : limpio, null)
  return creado === null ? null : { id: creado.id, name: creado.name }
}

/**
 * Un contexto, una nota o un diagrama nuevos para enseñarlos en una ventana
 * nueva, desde el «+» de la última o desde la configuración. La nota y el
 * diagrama nacen sin contexto, como desde el General. Devuelve la ventana que
 * los enseña, o `null` si no se pudo crear.
 */
export const createAsWindow = (useCases: UseCases, kind: "context" | "note" | "diagram"): WindowRef | null => {
  if (kind === "context") {
    const contexto: Context | null = useCases.createContext(textos.nombres.nuevoContexto)
    return contexto === null ? null : { kind: "context", id: contexto.id }
  }
  if (kind === "note") {
    const nota: Note | null = createNoteIn(useCases, GENERAL)
    return nota === null ? null : { kind: "note", id: nota.id }
  }
  const diagrama: Diagram | null = createDiagramIn(useCases, GENERAL)
  return diagrama === null ? null : { kind: "diagram", id: diagrama.id }
}

/** Lo que la papelera hace con cada uno: borrarlo del todo, o sólo quitarlo de este contexto. */
export interface TrashPlan {
  readonly deletes: ReadonlyArray<ItemRef>
  readonly removes: ReadonlyArray<ItemRef>
}

/**
 * Qué borra y qué quita la papelera de esta ventana. El General lo borra todo. Un
 * contexto borra lo que sólo está en él, y quita lo que está también en otro. Una
 * ventana sin lista no tira nada.
 */
export const trashPlan = (state: AppState, ventana: WindowRef, refs: ReadonlyArray<ItemRef>): TrashPlan => {
  if (ventana.kind === "general") return { deletes: refs, removes: [] }
  if (ventana.kind !== "context") return { deletes: [], removes: [] }
  const enOtro = (ref: ItemRef): boolean =>
    contextsWith(state, ref).some((ctx: Context): boolean => ctx.id !== ventana.id)
  return {
    deletes: refs.filter((ref: ItemRef): boolean => !enOtro(ref)),
    removes: refs.filter(enOtro),
  }
}

/** Aplica el plan: borra del todo lo que se borra, y quita de este contexto lo que se quita. */
export const trashItems = (useCases: UseCases, ventana: WindowRef, plan: TrashPlan): void => {
  for (const ref of plan.deletes) {
    if (ref.kind === "note") useCases.deleteNote(ref.id)
    else useCases.deleteDiagram(ref.id)
  }
  if (ventana.kind !== "context") return
  for (const ref of plan.removes) useCases.removeItem(ventana.id, ref)
}

/**
 * Mueve, no copia: las quita de este contexto y las añade al destino. Desde el
 * General sólo añade —no es un contexto—, y es como se devuelve a un contexto
 * una nota que se quitó. Si ya estaba en el destino, añadirla no hace nada. En
 * el destino quedan a la vista, aunque allí estuvieran ocultas.
 */
export const moveItems = (
  useCases: UseCases,
  desde: WindowRef,
  destino: ContextId,
  refs: ReadonlyArray<ItemRef>,
): void => {
  for (const ref of refs) {
    useCases.addItem(destino, ref)
    if (desde.kind === "context") useCases.removeItem(desde.id, ref)
  }
  useCases.showItems(destino, refs)
}

/**
 * Delante de cuál caen los que se arrastran: `hueco` cuenta las filas que NO se
 * mueven y quedan por encima. Por debajo de todas, `null`, que es al final.
 */
export const reorderBefore = (
  visibles: ReadonlyArray<ItemRef>,
  mueven: ReadonlyArray<ItemRef>,
  hueco: number,
): ItemRef | null => {
  const quedan: ReadonlyArray<ItemRef> = visibles.filter(
    (v: ItemRef): boolean => !mueven.some((m: ItemRef): boolean => m.kind === v.kind && m.id === v.id),
  )
  return quedan[hueco] ?? null
}

/** Adónde se puede mover: los contextos, ni el General ni el de esta ventana. */
export const moveTargets = (state: AppState, desde: WindowRef): ReadonlyArray<Context> =>
  [...Object.values<Context>(state.contexts)]
    .filter((ctx: Context): boolean => desde.kind !== "context" || ctx.id !== desde.id)
    .sort((a: Context, b: Context): number => a.name.localeCompare(b.name))

/** Cómo se cuentan varios: notas, diagramas, o elementos si van mezclados. */
const cuantos = (items: ReadonlyArray<ListItem>): string => {
  const notas: number = items.filter((i: ListItem): boolean => i.ref.kind === "note").length
  if (notas === items.length) return textos.lista.variasNotas(items.length)
  if (notas === 0) return textos.lista.variosDiagramas(items.length)
  return textos.lista.variosElementos(items.length)
}

/** La pregunta de la papelera cuando borra, con uno o con varios: sólo de lo que borra. */
export const deleteQuestion = (items: ReadonlyArray<ListItem>): string => {
  const [uno] = items
  return items.length === 1 && uno !== undefined
    ? textos.lista.preguntaBorrarUno(uno.name)
    : textos.lista.preguntaBorrarVarios(cuantos(items))
}

/** Los contextos que listan esto, por nombre. */
export const contextsWith = (state: AppState, ref: ItemRef): ReadonlyArray<Context> =>
  [...Object.values<Context>(state.contexts)]
    .filter((ctx: Context): boolean => ctx.items.some((i: ItemRef): boolean => i.kind === ref.kind && i.id === ref.id))
    .sort((a: Context, b: Context): number => a.name.localeCompare(b.name))

/* ── Lo vacío con su nombre por defecto, que se borra al salir ── */

/** El nombre con que nace, en los dos idiomas: lo creado antes de cambiar de idioma también cuenta.
    Por eso se leen `es` y `en` y no `textos`: no se enseñan, se comparan. */
const nombresPorDefecto = (kind: ItemRef["kind"]): ReadonlyArray<string> =>
  kind === "note" ? [es.nombres.nuevaNota, en.nombres.nuevaNota] : [es.nombres.nuevoDiagrama, en.nombres.nuevoDiagrama]

/** Una línea sin nada escrito, ni ella ni sus hijas. */
const sinTexto = (linea: Content): boolean =>
  linea.text.trim() === "" && (linea.type === "text" || linea.children.every(sinTexto))

/**
 * Si es una nota sin nada escrito, o un diagrama sin nodos, con el nombre con que
 * nació, tal cual. Lo que no está, no.
 */
export const isBlankDefault = (state: AppState, ref: ItemRef): boolean => {
  if (ref.kind === "note") {
    const nota: Note | undefined = state.notes[ref.id]
    return nota !== undefined && nombresPorDefecto("note").includes(nota.name) && nota.content.every(sinTexto)
  }
  const diagrama: Diagram | undefined = state.diagrams[ref.id]
  return (
    diagrama !== undefined &&
    nombresPorDefecto("diagram").includes(diagrama.name) &&
    Object.keys(diagrama.nodes).length === 0
  )
}

/**
 * Al salir de una nota o de un diagrama: si está vacío y con su nombre por defecto,
 * se borra como desde la papelera del General. Lo que es ventana se queda: de una
 * ventana no se sale.
 */
export const discardIfBlank = (useCases: UseCases, state: AppState, windows: WindowsLayout, ref: ItemRef): void => {
  const comoVentana: WindowRef = ref.kind === "note" ? { kind: "note", id: ref.id } : { kind: "diagram", id: ref.id }
  if (windows.windows.some((w: WindowRef): boolean => sameWindow(w, comoVentana))) return
  if (!isBlankDefault(state, ref)) return
  trashItems(useCases, GENERAL, trashPlan(state, GENERAL, [ref]))
}
