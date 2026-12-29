/**
 * Los marcadores elegidos para las cintas, sin DOM: cuál lleva cada ventana si
 * se le eligió uno con doble toque, los diez que se pueden elegir y en qué
 * orden salen, y dónde se recuerdan. Sin elegir, la cinta lleva el de siempre.
 *
 * Es de cada dispositivo: se guarda con el resto del estado de la UI, aparte de
 * las notas, y va en la copia de seguridad con él.
 */

import type { AppState, ContextId, DiagramId, Logger, NoteId, Result, StorageError, Store } from "#core/index"
import type { RibbonTint } from "./windowView.js"
import { ribbonKey, ribbonTint } from "./windowView.js"
import type { WindowRef } from "./windows.js"

/** El marcador elegido de cada ventana, por su clave (`general`, `calendar` o `tipo:id`). */
export type RibbonMarks = Readonly<Record<string, RibbonTint>>

export const NO_RIBBON_MARKS: RibbonMarks = {}

/** Los que se pueden elegir, en el orden de la hoja: los estampados, entre los lisos. */
export const RIBBON_CHOICES: ReadonlyArray<RibbonTint> = ["general", 1, "starry", 2, 3, "calendar", 4, "lilies", 5, 6]

/** Dónde se guarda. Lo pone `platform/`. Ninguno de los dos lanza. */
export interface RibbonMarksPersistence {
  /** Lo guardado tal cual, sin validar, o `null` si nunca se guardó nada. */
  readonly load: () => Result<unknown, StorageError>
  readonly save: (marks: RibbonMarks) => Result<void, StorageError>
}

type Registro = Record<string, unknown>

const esRegistro = (x: unknown): x is Registro => typeof x === "object" && x !== null && !Array.isArray(x)

const esMarcador = (x: unknown): x is RibbonTint => RIBBON_CHOICES.some((t: RibbonTint): boolean => t === x)

/** Lo guardado → los marcadores. Lo que no sea uno de los diez se descarta, sin fallar. */
export const parseRibbonMarks = (guardado: unknown): RibbonMarks => {
  if (!esRegistro(guardado)) return NO_RIBBON_MARKS
  return Object.fromEntries(
    Object.entries(guardado).filter(([, valor]: [string, unknown]): boolean => esMarcador(valor)),
  ) as RibbonMarks
}

/** Si lo que señala la clave sigue en el almacén. El General y el calendario, siempre. */
const sigue = (clave: string, state: AppState): boolean => {
  if (clave === "general" || clave === "calendar") return true
  const dos: number = clave.indexOf(":")
  if (dos < 0) return false
  const tipo: string = clave.slice(0, dos)
  const id: string = clave.slice(dos + 1)
  if (tipo === "context") return state.contexts[id as ContextId] !== undefined
  if (tipo === "note") return state.notes[id as NoteId] !== undefined
  if (tipo === "diagram") return state.diagrams[id as DiagramId] !== undefined
  return false
}

/** Sin los marcadores de lo que ya no está. Lo MISMO si no sobra ninguno. */
export const guardRibbonMarks = (marks: RibbonMarks, state: AppState): RibbonMarks => {
  const claves: ReadonlyArray<string> = Object.keys(marks)
  const vivas: ReadonlyArray<string> = claves.filter((c: string): boolean => sigue(c, state))
  if (vivas.length === claves.length) return marks
  return Object.fromEntries(
    Object.entries(marks).filter(([clave]: [string, RibbonTint]): boolean => sigue(clave, state)),
  )
}

export interface RibbonMarksSetting {
  readonly marks: () => RibbonMarks
  /** Lo pone y lo guarda al momento. No hace nada si la cinta ya lleva ése. */
  readonly choose: (ref: WindowRef, tint: RibbonTint) => void
}

export interface RibbonMarksSettingDeps {
  readonly store: Store
  readonly persistence: RibbonMarksPersistence
  readonly logger: Logger
}

export const createRibbonMarksSetting = ({
  store,
  persistence,
  logger,
}: RibbonMarksSettingDeps): RibbonMarksSetting => {
  const leido: Result<unknown, StorageError> = persistence.load()
  /* Si no se puede leer, los de siempre: sólo se pierde lo elegido. */
  let actual: RibbonMarks = guardRibbonMarks(
    leido.ok ? parseRibbonMarks(leido.value) : NO_RIBBON_MARKS,
    store.getState(),
  )

  return {
    marks: (): RibbonMarks => actual,
    choose: (ref: WindowRef, tint: RibbonTint): void => {
      const clave: string = ribbonKey(ref)
      if ((actual[clave] ?? ribbonTint(ref)) === tint) return
      actual = guardRibbonMarks({ ...actual, [clave]: tint }, store.getState())
      /* Un fallo al guardar no se avisa, como el del encuadre: se ve igual y sólo
         se pierde al recargar. Queda en la consola. */
      const guardado: Result<void, StorageError> = persistence.save(actual)
      if (!guardado.ok) logger.failure("no se guardó el marcador de la cinta", guardado.error)
    },
  }
}
