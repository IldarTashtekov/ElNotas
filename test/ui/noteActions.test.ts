/**
 * Las acciones sobre lo que lista una ventana, compuestas con los casos de uso de
 * verdad: crear en el contexto, la papelera con sus dos significados y «Mover a…»,
 * con notas y con diagramas.
 */

import { test } from "node:test"
import assert from "node:assert/strict"

import type {
  AppState,
  ContentDraft,
  Context,
  ContextId,
  Diagram,
  DiagramId,
  IdGenerator,
  ItemRef,
  Note,
  NoteId,
  Store,
  UseCases,
} from "#core/index"
import { createStore, createUseCases, diagramId, diagramRef, noteId, noteRef, rootEnd, routineId } from "#core/index"
import { emptyAppState } from "#core/domain/AppState"
import type { ListItem } from "#ui/windowView"
import type { WindowRef, WindowsLayout } from "#ui/windows"
import { DEFAULT_LAYOUT, GENERAL } from "#ui/windows"
import { textos } from "#ui/textos/idioma"
import {
  contextsWith,
  createAsWindow,
  createDiagramIn,
  createLinked,
  createNoteIn,
  deleteQuestion,
  discardIfBlank,
  isBlankDefault,
  moveItems,
  moveTargets,
  reorderBefore,
  trashItems,
  trashPlan,
} from "#ui/noteActions"
import type { LinkedItem, TrashPlan } from "#ui/noteActions"

interface Escenario {
  readonly store: Store
  readonly useCases: UseCases
  readonly compra: ContextId
  readonly casa: ContextId
  readonly leche: NoteId
  readonly pan: NoteId
}

/** Compra con Leche y Pan; Casa vacía. */
const escenario = (): Escenario => {
  let n: number = 0
  const ids: IdGenerator = { next: (): string => `id-${n++}` }
  const store: Store = createStore(emptyAppState())
  const useCases: UseCases = createUseCases({ clock: { now: (): number => 1 }, ids, store })
  const ctx = (nombre: string): ContextId => {
    const c: Context | null = useCases.createContext(nombre)
    if (c === null) assert.fail("el contexto tenía que crearse")
    return c.id
  }
  const compra: ContextId = ctx("Compra")
  const casa: ContextId = ctx("Casa")
  const enCompra: WindowRef = { kind: "context", id: compra }
  const nota = (): NoteId => {
    const creada: Note | null = createNoteIn(useCases, enCompra)
    if (creada === null) assert.fail("la nota tenía que crearse")
    return creada.id
  }
  return { store, useCases, compra, casa, leche: nota(), pan: nota() }
}

const itemsDe = (state: AppState, id: ContextId): ReadonlyArray<NoteId> =>
  (state.contexts[id]?.items ?? []).map((i: ItemRef): NoteId => noteId(i.id))

test("+ Nota en un contexto crea una «Nueva Nota» DENTRO de él", (): void => {
  const { store, compra, leche, pan } = escenario()
  assert.equal(store.getState().notes[leche]?.name, textos.nombres.nuevaNota)
  assert.deepEqual(itemsDe(store.getState(), compra), [leche, pan])
})

test("+ Nota desde el General la crea sin contexto", (): void => {
  const { store, useCases, compra, casa } = escenario()
  const suelta: Note | null = createNoteIn(useCases, GENERAL)
  assert.notEqual(suelta, null)
  assert.equal(itemsDe(store.getState(), compra).length, 2)
  assert.equal(itemsDe(store.getState(), casa).length, 0)
})

test("+ Contexto nuevo como ventana: un «Nuevo contexto» vacío, y su ventana", (): void => {
  const { store, useCases, compra } = escenario()
  const ref: WindowRef | null = createAsWindow(useCases, "context")
  if (ref === null || ref.kind !== "context") return assert.fail("tenía que dar una ventana de contexto")

  assert.equal(store.getState().contexts[ref.id]?.name, textos.nombres.nuevoContexto)
  assert.equal(itemsDe(store.getState(), ref.id).length, 0)
  assert.equal(itemsDe(store.getState(), compra).length, 2)
})

test("+ Nota nueva como ventana: una «Nueva Nota» sin contexto, y su ventana", (): void => {
  const { store, useCases, compra, casa } = escenario()
  const ref: WindowRef | null = createAsWindow(useCases, "note")
  if (ref === null || ref.kind !== "note") return assert.fail("tenía que dar una ventana de nota")

  assert.equal(store.getState().notes[ref.id]?.name, textos.nombres.nuevaNota)
  assert.equal(itemsDe(store.getState(), compra).length, 2)
  assert.equal(itemsDe(store.getState(), casa).length, 0)
})

test("+ Diagrama nuevo como ventana: un «Nuevo diagrama» sin contexto, y su ventana", (): void => {
  const { store, useCases, compra, casa } = escenario()
  const ref: WindowRef | null = createAsWindow(useCases, "diagram")
  if (ref === null || ref.kind !== "diagram") return assert.fail("tenía que dar una ventana de diagrama")

  assert.equal(store.getState().diagrams[ref.id]?.name, textos.nombres.nuevoDiagrama)
  assert.equal(itemsDe(store.getState(), compra).length, 2)
  assert.equal(itemsDe(store.getState(), casa).length, 0)
})

/** Tira a la papelera de la ventana, como la barra: primero el plan, luego aplicarlo. */
const tirar = (e: Escenario, ventana: WindowRef, refs: ReadonlyArray<ItemRef>): void =>
  trashItems(e.useCases, ventana, trashPlan(e.store.getState(), ventana, refs))

test("trashPlan: el General lo borra todo", (): void => {
  const { store, leche, pan } = escenario()
  const refs: ReadonlyArray<ItemRef> = [noteRef(leche), noteRef(pan)]
  const plan: TrashPlan = trashPlan(store.getState(), GENERAL, refs)

  assert.deepEqual(plan.deletes, refs)
  assert.deepEqual(plan.removes, [])
})

test("trashPlan: un contexto borra lo que sólo está en él y quita lo que está en otro", (): void => {
  const { store, useCases, compra, casa, leche, pan } = escenario()
  moveItems(useCases, GENERAL, casa, [noteRef(leche)])
  const plan: TrashPlan = trashPlan(store.getState(), { kind: "context", id: compra }, [noteRef(leche), noteRef(pan)])

  assert.deepEqual(plan.deletes, [noteRef(pan)])
  assert.deepEqual(plan.removes, [noteRef(leche)])
})

test("trashPlan: una ventana sin lista no tira nada", (): void => {
  const { store, leche } = escenario()
  const vacio: TrashPlan = { deletes: [], removes: [] }

  assert.deepEqual(trashPlan(store.getState(), { kind: "note", id: leche }, [noteRef(leche)]), vacio)
  assert.deepEqual(trashPlan(store.getState(), { kind: "calendar" }, [noteRef(leche)]), vacio)
})

test("con nada elegido, la papelera no toca nada", (): void => {
  const e: Escenario = escenario()
  const antes: AppState = e.store.getState()
  tirar(e, { kind: "context", id: e.compra }, [])

  assert.strictEqual(e.store.getState(), antes)
})

test("la papelera de un contexto BORRA lo que sólo está en él: no queda en el General", (): void => {
  const e: Escenario = escenario()
  tirar(e, { kind: "context", id: e.compra }, [noteRef(e.leche)])

  assert.equal(e.store.getState().notes[e.leche], undefined)
  assert.deepEqual(itemsDe(e.store.getState(), e.compra), [e.pan])
})

test("la papelera de un contexto QUITA lo que está también en otro, que sigue allí", (): void => {
  const e: Escenario = escenario()
  moveItems(e.useCases, GENERAL, e.casa, [noteRef(e.leche)])
  tirar(e, { kind: "context", id: e.compra }, [noteRef(e.leche)])

  assert.deepEqual(itemsDe(e.store.getState(), e.compra), [e.pan])
  assert.deepEqual(itemsDe(e.store.getState(), e.casa), [e.leche])
  assert.notEqual(e.store.getState().notes[e.leche], undefined)
})

test("la papelera del General BORRA de verdad, y de todos los contextos", (): void => {
  const e: Escenario = escenario()
  tirar(e, GENERAL, [noteRef(e.leche)])

  assert.equal(e.store.getState().notes[e.leche], undefined)
  assert.deepEqual(itemsDe(e.store.getState(), e.compra), [e.pan])
})

test("Mover a… desde un contexto MUEVE: quita de éste y añade al destino", (): void => {
  const { store, useCases, compra, casa, leche, pan } = escenario()
  moveItems(useCases, { kind: "context", id: compra }, casa, [noteRef(leche)])

  assert.deepEqual(itemsDe(store.getState(), compra), [pan])
  assert.deepEqual(itemsDe(store.getState(), casa), [leche])
})

test("Mover a… desde el General sólo añade: no toca donde ya estuviera", (): void => {
  const { store, useCases, compra, casa, leche, pan } = escenario()
  moveItems(useCases, GENERAL, casa, [noteRef(leche)])

  assert.deepEqual(itemsDe(store.getState(), compra), [leche, pan])
  assert.deepEqual(itemsDe(store.getState(), casa), [leche])
})

test("Mover a… una nota que ya estaba en el destino no la duplica", (): void => {
  const { store, useCases, compra, casa, leche } = escenario()
  moveItems(useCases, GENERAL, casa, [noteRef(leche)])
  moveItems(useCases, { kind: "context", id: compra }, casa, [noteRef(leche)])

  assert.deepEqual(itemsDe(store.getState(), casa), [leche])
})

test("los destinos: ni el General ni el contexto actual, por nombre", (): void => {
  const { store, compra } = escenario()
  const nombres = (desde: WindowRef): ReadonlyArray<string> =>
    moveTargets(store.getState(), desde).map((c: Context): string => c.name)

  assert.deepEqual(nombres({ kind: "context", id: compra }), ["Casa"])
  assert.deepEqual(nombres(GENERAL), ["Casa", "Compra"])
})

const filaNota = (name: string): ListItem => ({ ref: noteRef(noteId(name)), name })
const filaDiagrama = (name: string, d: DiagramId): ListItem => ({ ref: diagramRef(d), name })

test("la pregunta de borrar nombra lo que borra, o cuenta cuántas notas", (): void => {
  assert.match(deleteQuestion([filaNota("Leche")]), /«Leche»/)
  assert.match(deleteQuestion([filaNota("Leche"), filaNota("Pan")]), /2 notas/)
})

/* ──────────────────────────────── Diagramas ──────────────────────────────── */

/** Un diagrama creado en Compra, para las pruebas de abajo. */
type ConDiagrama = Escenario & { readonly mudanza: DiagramId }
const conDiagrama = (): ConDiagrama => {
  const e: Escenario = escenario()
  const d: Diagram | null = createDiagramIn(e.useCases, { kind: "context", id: e.compra })
  if (d === null) assert.fail("el diagrama tenía que crearse")
  return { ...e, mudanza: d.id }
}

const refsDe = (state: AppState, id: ContextId): ReadonlyArray<ItemRef> => state.contexts[id]?.items ?? []

test("+ Diagrama en un contexto crea un «Nuevo diagrama» DENTRO de él, detrás de las notas", (): void => {
  const { store, compra, leche, pan, mudanza } = conDiagrama()
  assert.equal(store.getState().diagrams[mudanza]?.name, textos.nombres.nuevoDiagrama)
  assert.deepEqual(refsDe(store.getState(), compra), [noteRef(leche), noteRef(pan), diagramRef(mudanza)])
})

test("+ Diagrama desde el General lo crea sin contexto", (): void => {
  const { store, useCases, compra, casa } = escenario()
  const suelto: Diagram | null = createDiagramIn(useCases, GENERAL)
  assert.notEqual(suelto, null)
  assert.equal(refsDe(store.getState(), compra).length, 2)
  assert.equal(refsDe(store.getState(), casa).length, 0)
})

test("la papelera de un contexto QUITA el diagrama que está en otro, y sigue existiendo", (): void => {
  const e: ConDiagrama = conDiagrama()
  moveItems(e.useCases, GENERAL, e.casa, [diagramRef(e.mudanza)])
  tirar(e, { kind: "context", id: e.compra }, [diagramRef(e.mudanza)])
  assert.equal(refsDe(e.store.getState(), e.compra).length, 2)
  assert.notEqual(e.store.getState().diagrams[e.mudanza], undefined)
})

test("la papelera de un contexto BORRA el diagrama que sólo está en él", (): void => {
  const e: ConDiagrama = conDiagrama()
  tirar(e, { kind: "context", id: e.compra }, [diagramRef(e.mudanza)])
  assert.equal(e.store.getState().diagrams[e.mudanza], undefined)
})

test("la papelera del General BORRA el diagrama de verdad, y lo quita de los contextos", (): void => {
  const e: ConDiagrama = conDiagrama()
  tirar(e, GENERAL, [diagramRef(e.mudanza)])
  assert.equal(e.store.getState().diagrams[e.mudanza], undefined)
  assert.equal(refsDe(e.store.getState(), e.compra).length, 2)
})

test("la papelera del General con una nota y un diagrama borra los dos", (): void => {
  const e: ConDiagrama = conDiagrama()
  const { store, leche, mudanza } = e
  tirar(e, GENERAL, [noteRef(leche), diagramRef(mudanza)])
  assert.equal(store.getState().notes[leche], undefined)
  assert.equal(store.getState().diagrams[mudanza], undefined)
})

test("Mover a… mueve un diagrama igual que una nota", (): void => {
  const { store, useCases, compra, casa, mudanza } = conDiagrama()
  moveItems(useCases, { kind: "context", id: compra }, casa, [diagramRef(mudanza)])
  assert.deepEqual(refsDe(store.getState(), casa), [diagramRef(mudanza)])
  assert.equal(refsDe(store.getState(), compra).length, 2)
})

test("la pregunta de borrar cuenta diagramas, o elementos si van mezclados", (): void => {
  const d: DiagramId = conDiagrama().mudanza
  assert.match(deleteQuestion([filaDiagrama("Mudanza", d)]), /«Mudanza»/)
  assert.match(deleteQuestion([filaDiagrama("A", d), filaDiagrama("B", d)]), /2 diagramas/)
  assert.match(deleteQuestion([filaNota("Leche"), filaDiagrama("Mudanza", d)]), /2 elementos/)
})

/* ────────────────────── Una nota nueva desde un diagrama ──────────────────── */

test("contextsWith da los contextos que listan algo, por nombre", (): void => {
  const { store, useCases, compra, casa, mudanza } = conDiagrama()
  useCases.addItem(casa, diagramRef(mudanza))
  const nombres: ReadonlyArray<string> = contextsWith(store.getState(), diagramRef(mudanza)).map(
    (c: Context): string => c.name,
  )
  assert.deepEqual(nombres, ["Casa", "Compra"])
  assert.deepEqual(
    contextsWith(store.getState(), diagramRef(mudanza)).map((c: Context): ContextId => c.id),
    [casa, compra],
  )
})

test("contextsWith no confunde un diagrama con una nota del mismo id", (): void => {
  const { store, leche } = escenario()
  assert.deepEqual(contextsWith(store.getState(), diagramRef(leche as unknown as DiagramId)), [])
})

test("Mover a… deja a la vista en el destino lo que allí estaba oculto", (): void => {
  const { store, useCases, compra, casa, leche, pan } = escenario()
  useCases.addItem(casa, noteRef(leche))
  useCases.hideItems(casa, [noteRef(leche)])
  moveItems(useCases, { kind: "context", id: compra }, casa, [noteRef(leche), noteRef(pan)])

  assert.deepEqual(store.getState().contexts[casa]?.hidden, [])
  assert.deepEqual(itemsDe(store.getState(), casa), [leche, pan])
})

test("Mover a… sale de lo oculto del origen, al salir del origen", (): void => {
  const { store, useCases, compra, casa, leche } = escenario()
  useCases.hideItems(compra, [noteRef(leche)])
  moveItems(useCases, { kind: "context", id: compra }, casa, [noteRef(leche)])

  assert.deepEqual(store.getState().contexts[compra]?.hidden, [])
})

/* ─────────────────────────── Reordenar arrastrando ──────────────────────────── */

test("reorderBefore: el hueco cuenta sólo las filas que no se mueven", (): void => {
  const [a, b, c, d] = ["a", "b", "c", "d"].map((x: string): ItemRef => noteRef(noteId(x)))
  if (a === undefined || b === undefined || c === undefined || d === undefined) return assert.fail()
  const visibles: ReadonlyArray<ItemRef> = [a, b, c, d]

  assert.deepEqual(reorderBefore(visibles, [b, d], 0), a)
  assert.deepEqual(reorderBefore(visibles, [b, d], 1), c)
  assert.equal(reorderBefore(visibles, [b, d], 2), null, "por debajo de todas: al final")
})

/* ── Lo vacío con su nombre por defecto, que se borra al salir ── */

/** Una nota suelta con ese nombre y esas líneas, por los casos de uso. */
const notaCon = (useCases: UseCases, nombre: string, lineas: ReadonlyArray<ContentDraft>): NoteId => {
  const creada: Note | null = useCases.createNote(nombre)
  if (creada === null) return assert.fail("la nota tenía que crearse")
  if (lineas.length > 0) useCases.insertLines(creada.id, lineas, rootEnd)
  return creada.id
}

test("isBlankDefault: «Nueva Nota» sin líneas, o con sólo líneas en blanco, está vacía", (): void => {
  const { store, useCases } = escenario()
  const sinNada: NoteId = notaCon(useCases, "Nueva Nota", [])
  const enBlanco: NoteId = notaCon(useCases, "Nueva Nota", [
    { type: "text", text: "" },
    { type: "text", text: "   " },
  ])
  const casillaVacia: NoteId = notaCon(useCases, "Nueva Nota", [
    {
      type: "checkbox",
      text: "",
      checked: false,
      children: [{ type: "checkbox", text: " ", checked: true, children: [] }],
    },
  ])

  assert.equal(isBlankDefault(store.getState(), noteRef(sinNada)), true)
  assert.equal(isBlankDefault(store.getState(), noteRef(enBlanco)), true)
  assert.equal(isBlankDefault(store.getState(), noteRef(casillaVacia)), true)
})

test("isBlankDefault: el nombre por defecto vale en los dos idiomas, y sólo tal cual", (): void => {
  const { store, useCases } = escenario()
  const inglesa: NoteId = notaCon(useCases, "New Note", [])
  const conEspacio: NoteId = notaCon(useCases, "Nueva Nota ", [])
  const otra: NoteId = notaCon(useCases, "Compra", [])

  assert.equal(isBlankDefault(store.getState(), noteRef(inglesa)), true, "creada con la app en inglés")
  assert.equal(isBlankDefault(store.getState(), noteRef(conEspacio)), false)
  assert.equal(isBlankDefault(store.getState(), noteRef(otra)), false)
})

test("isBlankDefault: un solo símbolo, o el texto de una hija, ya no es vacía", (): void => {
  const { store, useCases } = escenario()
  const simbolo: NoteId = notaCon(useCases, "Nueva Nota", [{ type: "text", text: "⚗" }])
  const hija: NoteId = notaCon(useCases, "Nueva Nota", [
    {
      type: "checkbox",
      text: "",
      checked: false,
      children: [{ type: "checkbox", text: "pan", checked: false, children: [] }],
    },
  ])

  assert.equal(isBlankDefault(store.getState(), noteRef(simbolo)), false)
  assert.equal(isBlankDefault(store.getState(), noteRef(hija)), false)
})

test("isBlankDefault: un diagrama por defecto sin nodos está vacío; con un nodo, aunque vacío, no", (): void => {
  const { store, useCases } = escenario()
  const crear = (nombre: string): DiagramId => {
    const d: Diagram | null = useCases.createDiagram(nombre)
    if (d === null) return assert.fail("el diagrama tenía que crearse")
    return d.id
  }
  const nuevo: DiagramId = crear("Nuevo diagrama")
  const ingles: DiagramId = crear("New diagram")
  const conNodo: DiagramId = crear("Nuevo diagrama")
  useCases.addTextNode(conNodo, "", 0, 0)
  const otro: DiagramId = crear("Plano")

  assert.equal(isBlankDefault(store.getState(), diagramRef(nuevo)), true)
  assert.equal(isBlankDefault(store.getState(), diagramRef(ingles)), true)
  assert.equal(isBlankDefault(store.getState(), diagramRef(conNodo)), false)
  assert.equal(isBlankDefault(store.getState(), diagramRef(otro)), false)
})

test("isBlankDefault: lo que no está en el estado no está vacío", (): void => {
  const { store } = escenario()
  assert.equal(isBlankDefault(store.getState(), noteRef(noteId("no-existe"))), false)
})

test("discardIfBlank borra la nota vacía, y la quita de su contexto", (): void => {
  const { store, useCases, compra, leche, pan } = escenario()
  discardIfBlank(useCases, store.getState(), DEFAULT_LAYOUT, noteRef(leche))

  assert.equal(store.getState().notes[leche], undefined)
  assert.deepEqual(itemsDe(store.getState(), compra), [pan])
})

test("discardIfBlank no toca una nota con texto", (): void => {
  const { store, useCases, leche } = escenario()
  useCases.insertText(leche, "leche entera", rootEnd)
  const antes: AppState = store.getState()
  discardIfBlank(useCases, antes, DEFAULT_LAYOUT, noteRef(leche))

  assert.strictEqual(store.getState(), antes)
})

test("discardIfBlank no borra la nota vacía que es una ventana", (): void => {
  const { store, useCases, leche } = escenario()
  const conVentana: WindowsLayout = { windows: [GENERAL, { kind: "note", id: leche }], active: GENERAL }
  const antes: AppState = store.getState()
  discardIfBlank(useCases, antes, conVentana, noteRef(leche))

  assert.strictEqual(store.getState(), antes)
})

test("discardIfBlank borra el diagrama vacío, salvo si es una ventana", (): void => {
  const { store, useCases } = escenario()
  const crear = (): DiagramId => {
    const d: Diagram | null = useCases.createDiagram("Nuevo diagrama")
    if (d === null) return assert.fail("el diagrama tenía que crearse")
    return d.id
  }
  const suelto: DiagramId = crear()
  const ventana: DiagramId = crear()
  const conVentana: WindowsLayout = { windows: [GENERAL, { kind: "diagram", id: ventana }], active: GENERAL }

  discardIfBlank(useCases, store.getState(), conVentana, diagramRef(suelto))
  assert.equal(store.getState().diagrams[suelto], undefined)

  const antes: AppState = store.getState()
  discardIfBlank(useCases, antes, conVentana, diagramRef(ventana))
  assert.strictEqual(store.getState(), antes)
})

test("reorderBefore + reorder-items: soltar el bloque donde estaba no cambia nada", (): void => {
  const { store, useCases, compra, leche, pan } = escenario()
  const antes: Context | undefined = store.getState().contexts[compra]
  // Leche, encima de Pan: el hueco 0 de las que quedan es Pan.
  const before: ItemRef | null = reorderBefore([noteRef(leche), noteRef(pan)], [noteRef(leche)], 0)
  assert.equal(useCases.reorderItems(compra, [noteRef(leche)], before), null)
  assert.strictEqual(store.getState().contexts[compra], antes)
})

/** Los contextos que listan algo con ese id, por id. */
const dondeEsta = (state: AppState, id: string): ReadonlyArray<ContextId> =>
  Object.values(state.contexts)
    .filter((c: Context): boolean => c.items.some((i: ItemRef): boolean => i.id === id))
    .map((c: Context): ContextId => c.id)

test("createLinked: lo nuevo lleva el nombre escrito, sin los espacios de los lados", (): void => {
  const { store, useCases } = escenario()
  const nota: LinkedItem | null = createLinked(useCases, GENERAL, "note", "  Cena con Ana ")
  const diagrama: LinkedItem | null = createLinked(useCases, GENERAL, "diagram", "Plano")
  const rutina: LinkedItem | null = createLinked(useCases, GENERAL, "routine", "Correr")
  if (nota === null || diagrama === null || rutina === null) assert.fail("tenían que crearse")
  assert.deepEqual(nota, { id: nota.id, name: "Cena con Ana" })
  assert.equal(store.getState().notes[noteId(nota.id)]?.name, "Cena con Ana")
  assert.equal(store.getState().diagrams[diagramId(diagrama.id)]?.name, "Plano")
  assert.equal(store.getState().routines[routineId(rutina.id)]?.name, "Correr")
})

test("createLinked: en blanco, con el nombre por defecto de cada tipo", (): void => {
  const { store, useCases } = escenario()
  const nota: LinkedItem | null = createLinked(useCases, GENERAL, "note", "   ")
  const diagrama: LinkedItem | null = createLinked(useCases, GENERAL, "diagram", "")
  const rutina: LinkedItem | null = createLinked(useCases, GENERAL, "routine", "")
  assert.equal(nota?.name, textos.nombres.nuevaNota)
  assert.equal(diagrama?.name, textos.nombres.nuevoDiagrama)
  assert.equal(rutina?.name, textos.nombres.rutina)
  assert.equal(store.getState().routines[routineId(rutina?.id ?? "")]?.name, textos.nombres.rutina)
})

test("createLinked: desde un contexto, la nota y el diagrama quedan en él; desde el General, en ninguno", (): void => {
  const { store, useCases, compra } = escenario()
  const enCompra: WindowRef = { kind: "context", id: compra }
  const nota: LinkedItem | null = createLinked(useCases, enCompra, "note", "Dentro")
  const diagrama: LinkedItem | null = createLinked(useCases, enCompra, "diagram", "Dentro")
  const suelta: LinkedItem | null = createLinked(useCases, GENERAL, "note", "Fuera")
  const deNota: LinkedItem | null = createLinked(useCases, { kind: "note", id: noteId("x") }, "note", "Fuera")
  if (nota === null || diagrama === null || suelta === null || deNota === null) assert.fail("tenían que crearse")
  assert.deepEqual(dondeEsta(store.getState(), nota.id), [compra])
  assert.deepEqual(dondeEsta(store.getState(), diagrama.id), [compra])
  assert.deepEqual(dondeEsta(store.getState(), suelta.id), [])
  assert.deepEqual(dondeEsta(store.getState(), deNota.id), [])
})

test("createLinked: una rutina no entra en ningún contexto, y nace sin meta", (): void => {
  const { store, useCases, compra } = escenario()
  const rutina: LinkedItem | null = createLinked(useCases, { kind: "context", id: compra }, "routine", "Correr")
  if (rutina === null) assert.fail("tenía que crearse")
  assert.deepEqual(dondeEsta(store.getState(), rutina.id), [])
  assert.equal(store.getState().routines[routineId(rutina.id)]?.weeklyGoal, undefined)
})
