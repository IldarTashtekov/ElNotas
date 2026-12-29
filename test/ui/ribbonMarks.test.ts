/**
 * Los marcadores de las cintas, sin DOM: leer lo guardado, la guarda de lo que
 * ya no está, los diez de la hoja y el ajuste que elige y guarda.
 */

import { describe, it } from "node:test"
import assert from "node:assert/strict"

import type { AppState, Result, StorageError, Store } from "#core/index"
import { err, ok } from "#core/index"
import type { RibbonMarks, RibbonMarksPersistence, RibbonMarksSetting } from "#ui/ribbonMarks"
import {
  NO_RIBBON_MARKS,
  RIBBON_CHOICES,
  createRibbonMarksSetting,
  guardRibbonMarks,
  parseRibbonMarks,
} from "#ui/ribbonMarks"
import type { RibbonTint, WindowTab } from "#ui/windowView"
import { ribbonKey, ribbonTint, windowTabs } from "#ui/windowView"
import type { WindowRef } from "#ui/windows"
import { CALENDAR, GENERAL } from "#ui/windows"
import type { RecordingLogger } from "../core/ports/FakeLogger"
import { createRecordingLogger, silentLogger } from "../core/ports/FakeLogger"

/** Un estado con esas notas, contextos y diagramas, sólo con lo que mira la guarda. */
const estado = (
  notas: ReadonlyArray<string>,
  contextos: ReadonlyArray<string> = [],
  diagramas: ReadonlyArray<string> = [],
): AppState => {
  const de = (ids: ReadonlyArray<string>): Record<string, { readonly id: string; readonly name: string }> =>
    Object.fromEntries(ids.map((id: string): [string, { id: string; name: string }] => [id, { id, name: id }]))
  return {
    notes: de(notas),
    contexts: de(contextos),
    diagrams: de(diagramas),
    events: {},
    routines: {},
  } as unknown as AppState
}
const almacenDe = (e: AppState): Store => ({ getState: (): AppState => e }) as unknown as Store

const LECHE: WindowRef = { kind: "note", id: "leche" } as WindowRef
const COMPRA: WindowRef = { kind: "context", id: "compra" } as WindowRef
const PLANO: WindowRef = { kind: "diagram", id: "plano" } as WindowRef

describe("leer lo guardado", (): void => {
  it("lo que no es un registro, ningún marcador", (): void => {
    assert.strictEqual(parseRibbonMarks(null), NO_RIBBON_MARKS)
    assert.strictEqual(parseRibbonMarks(["general"]), NO_RIBBON_MARKS)
    assert.strictEqual(parseRibbonMarks("starry"), NO_RIBBON_MARKS)
  })

  it("los diez se leen; lo que no es uno de ellos se descarta", (): void => {
    const todos: Record<string, RibbonTint> = Object.fromEntries(
      RIBBON_CHOICES.map((t: RibbonTint, i: number): [string, RibbonTint] => [`note:${i}`, t]),
    )
    assert.deepEqual(parseRibbonMarks(todos), todos)
    assert.deepEqual(parseRibbonMarks({ general: "lilies", "note:a": 7, "note:b": "1", "note:c": "dorado" }), {
      general: "lilies",
    })
  })
})

describe("la guarda", (): void => {
  it("quita los de lo que ya no está; el General y el calendario se quedan", (): void => {
    const marks: RibbonMarks = {
      general: "starry",
      calendar: 3,
      "note:leche": "lilies",
      "note:borrada": 2,
      "context:compra": 4,
      "context:ida": 5,
      "diagram:plano": 6,
      "diagram:ido": 1,
      raro: "general",
    }
    assert.deepEqual(guardRibbonMarks(marks, estado(["leche"], ["compra"], ["plano"])), {
      general: "starry",
      calendar: 3,
      "note:leche": "lilies",
      "context:compra": 4,
      "diagram:plano": 6,
    })
  })

  it("devuelve lo MISMO si no sobra ninguno", (): void => {
    const marks: RibbonMarks = { general: "starry", "note:leche": "lilies" }
    assert.strictEqual(guardRibbonMarks(marks, estado(["leche"])), marks)
  })
})

describe("los diez de la hoja", (): void => {
  it("en su orden: los estampados, entre los lisos, sin repetir", (): void => {
    assert.deepEqual(RIBBON_CHOICES, ["general", 1, "starry", 2, 3, "calendar", 4, "lilies", 5, 6])
    assert.equal(new Set<RibbonTint>(RIBBON_CHOICES).size, 10)
  })
})

describe("las cintas", (): void => {
  it("con marcador, el elegido; sin él, el de siempre", (): void => {
    const tabs: ReadonlyArray<WindowTab> = windowTabs(
      { windows: [GENERAL, LECHE, CALENDAR, COMPRA], active: GENERAL },
      estado(["leche"], ["compra"]),
      { [ribbonKey(LECHE)]: "lilies", calendar: "starry" },
    )
    assert.deepEqual(
      tabs.map((t: WindowTab): RibbonTint => t.tint),
      ["general", "lilies", "starry", ribbonTint(COMPRA)],
    )
  })

  it("la clave de una cinta: el General, el calendario o su tipo y su id", (): void => {
    assert.equal(ribbonKey(GENERAL), "general")
    assert.equal(ribbonKey(CALENDAR), "calendar")
    assert.equal(ribbonKey(LECHE), "note:leche")
    assert.equal(ribbonKey(PLANO), "diagram:plano")
  })
})

interface AlmacenFalso extends RibbonMarksPersistence {
  readonly guardados: () => ReadonlyArray<RibbonMarks>
}

const persistencia = (leido: Result<unknown, StorageError> = ok(null)): AlmacenFalso => {
  let guardados: ReadonlyArray<RibbonMarks> = []
  return {
    load: (): Result<unknown, StorageError> => leido,
    save: (m: RibbonMarks): Result<void, StorageError> => {
      guardados = [...guardados, m]
      return ok(undefined)
    },
    guardados: (): ReadonlyArray<RibbonMarks> => guardados,
  }
}

describe("el ajuste", (): void => {
  it("empieza en lo guardado, sin los de lo que ya no está", (): void => {
    const g: RibbonMarksSetting = createRibbonMarksSetting({
      store: almacenDe(estado(["leche"])),
      persistence: persistencia(ok({ "note:leche": "lilies", "note:ida": 2 })),
      logger: silentLogger,
    })
    assert.deepEqual(g.marks(), { "note:leche": "lilies" })
  })

  it("sin poder leer, ninguno", (): void => {
    const g: RibbonMarksSetting = createRibbonMarksSetting({
      store: almacenDe(estado([])),
      persistence: persistencia(err({ kind: "io", cause: "roto" })),
      logger: silentLogger,
    })
    assert.deepEqual(g.marks(), {})
  })

  it("elegir lo guarda, y lo releído es lo mismo", (): void => {
    const p: AlmacenFalso = persistencia()
    const g: RibbonMarksSetting = createRibbonMarksSetting({
      store: almacenDe(estado(["leche"])),
      persistence: p,
      logger: silentLogger,
    })
    g.choose(LECHE, "starry")
    g.choose(GENERAL, 5)
    const esperado: RibbonMarks = { "note:leche": "starry", general: 5 }
    assert.deepEqual(g.marks(), esperado)
    assert.deepEqual(p.guardados()[p.guardados().length - 1], esperado)
    const otra: RibbonMarksSetting = createRibbonMarksSetting({
      store: almacenDe(estado(["leche"])),
      persistence: persistencia(ok(p.guardados()[p.guardados().length - 1])),
      logger: silentLogger,
    })
    assert.deepEqual(otra.marks(), esperado)
  })

  it("elegir el que ya lleva no escribe, sea elegido o el de siempre", (): void => {
    const p: AlmacenFalso = persistencia(ok({ "note:leche": "lilies" }))
    const g: RibbonMarksSetting = createRibbonMarksSetting({
      store: almacenDe(estado(["leche"])),
      persistence: p,
      logger: silentLogger,
    })
    const antes: RibbonMarks = g.marks()
    g.choose(LECHE, "lilies")
    g.choose(GENERAL, "general")
    g.choose(COMPRA, ribbonTint(COMPRA))
    assert.equal(p.guardados().length, 0)
    assert.strictEqual(g.marks(), antes)
  })

  it("un fallo al guardar queda en el registro, y la cinta lo lleva igual", (): void => {
    const registro: RecordingLogger = createRecordingLogger()
    const g: RibbonMarksSetting = createRibbonMarksSetting({
      store: almacenDe(estado([])),
      persistence: {
        load: (): Result<unknown, StorageError> => ok(null),
        save: (): Result<void, StorageError> => err({ kind: "io", cause: "lleno" }),
      },
      logger: registro.logger,
    })
    g.choose(CALENDAR, "lilies")
    assert.deepEqual(g.marks(), { calendar: "lilies" })
    assert.deepEqual(registro.logged(), ["no se guardó el marcador de la cinta"])
  })
})
