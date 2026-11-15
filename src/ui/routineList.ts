/**
 * La lista de rutinas, sin DOM: sus filas en el orden guardado con cómo va la
 * semana de hoy, cuál pinta el mes, los siete días que se ven de una rutina
 * (la semana de hoy, o corrida hacia atrás al deslizar) y la cabecera de la tabla.
 *
 * El orden y qué rutinas están archivadas son de presentación (`calendarOrder`); aquí sólo se lee y se calcula.
 */

import type { AppState, Day, Routine, WeekProgress } from "#core/index"
import { addDays, compareDays, dayOfWeek, weekProgress } from "#core/index"
import type { CalendarOrder } from "./calendarOrder.js"
import { reconcileOrder } from "./calendarOrder.js"
import type { Tap } from "./gestures.js"
import { MOVE_TOLERANCE_PX, isDoubleTap } from "./gestures.js"
import { weekdayInitials } from "./dateNames.js"

export interface RoutineRow {
  readonly id: string
  readonly name: string
  readonly archived: boolean
  readonly goal: number | null
  /** Días marcados esta semana; 0 sin «hoy». */
  readonly done: number
  /** Esta semana llega a la meta. */
  readonly met: boolean
}

export interface RoutineList {
  readonly visible: ReadonlyArray<RoutineRow>
  readonly archived: ReadonlyArray<RoutineRow>
}

/** Un día de los que se ven: marcado o no, y si aún no ha llegado (no se puede marcar). */
export interface WeekCell {
  readonly day: Day
  readonly marked: boolean
  readonly future: boolean
  /** Es lunes y no va el primero: a su izquierda acaba otra semana. */
  readonly weekBreak: boolean
}

export interface WeekRow {
  readonly cells: ReadonlyArray<WeekCell>
  readonly done: number
  readonly goal: number | null
  readonly met: boolean
}

export const routineList = (state: AppState, order: CalendarOrder, hoy: Day | null): RoutineList => {
  const rutinas: ReadonlyArray<Routine> = Object.values<Routine>(state.routines)
  const ids: ReadonlyArray<string> = reconcileOrder(order.routines, rutinas.map((r: Routine): string => r.id).sort())
  const filas: ReadonlyArray<RoutineRow> = ids.flatMap((id: string): ReadonlyArray<RoutineRow> => {
    const r: Routine | undefined = state.routines[id as Routine["id"]]
    if (r === undefined) return []
    const semana: WeekProgress | null = hoy === null ? null : weekProgress(r, hoy)
    return [
      {
        id,
        name: r.name,
        archived: order.archived.includes(id),
        goal: r.weeklyGoal ?? null,
        done: semana?.done ?? 0,
        met: semana?.met ?? false,
      },
    ]
  })
  return {
    visible: filas.filter((f: RoutineRow): boolean => !f.archived),
    archived: filas.filter((f: RoutineRow): boolean => f.archived),
  }
}

/** La rutina tocada pinta el mes si sigue entre las visibles; las archivadas nunca. */
export const touchedRoutineIds = (lista: RoutineList, tocada: string | null): ReadonlySet<string> =>
  new Set<string>(lista.visible.map((f: RoutineRow): string => f.id).filter((id: string): boolean => id === tocada))

/** Lo que hace pulsar la fila de una rutina: qué queda tocado y si se abre su hoja. */
export interface RowTap {
  readonly touched: string | null
  readonly openSheet: boolean
}

/**
 * Pulsar la fila, fuera de las casillas de los días: un toque la toca o la
 * suelta; el segundo de un doble toque abre su hoja y la deja tocada, sin
 * esperar a ver si llega. En una archivada sólo cuenta el doble toque.
 */
export const rowTap = (
  previo: Tap | null,
  actual: Tap,
  tocada: string | null,
  id: string,
  archivada: boolean,
): RowTap => {
  if (isDoubleTap(previo, actual)) return { touched: archivada ? tocada : id, openSheet: true }
  if (archivada) return { touched: tocada, openSheet: false }
  return { touched: tocada === id ? null : id, openSheet: false }
}

/** Lo que dice la cabecera de una columna de la tabla. */
export interface WeekHeading {
  readonly initial: string
  readonly number: number
  readonly today: boolean
  /** Como en su `WeekCell`: aquí va la raya entre dos semanas. */
  readonly weekBreak: boolean
}

/** La cabecera de la tabla: inicial y número de cada día que se ve, con hoy señalado. */
export const weekHeadings = (semana: WeekRow, hoy: Day): ReadonlyArray<WeekHeading> => {
  const iniciales: ReadonlyArray<string> = weekdayInitials()
  return semana.cells.map((c: WeekCell): WeekHeading => ({
    initial: iniciales[dayOfWeek(c.day)] ?? "",
    number: Number(c.day.slice(8)),
    today: c.day === hoy,
    weekBreak: c.weekBreak,
  }))
}

/**
 * Los siete días que enseña la tabla de una rutina: la semana de `hoy`, corrida
 * `atras` días hacia el pasado (0, la de hoy tal cual, con sus días por llegar).
 * La cuenta y la meta son SIEMPRE las de la semana de hoy, se vea lo que se vea.
 * `null` si algún día se sale del rango del calendario.
 */
export const shownWeek = (routine: Routine, hoy: Day, atras: number): WeekRow | null => {
  const semana: WeekProgress | null = weekProgress(routine, hoy)
  if (semana === null) return null
  /* Hacia delante no se corre nunca: de la semana de hoy no se pasa. */
  const corrida: number = Math.max(0, Math.round(atras))
  const dias: ReadonlyArray<Day | null> = semana.week.map((d: Day): Day | null => addDays(d, -corrida))
  if (dias.some((d: Day | null): boolean => d === null)) return null
  return {
    cells: dias.flatMap((d: Day | null, i: number): ReadonlyArray<WeekCell> =>
      d === null
        ? []
        : [
            {
              day: d,
              marked: routine.days.includes(d),
              future: compareDays(d, hoy) > 0,
              weekBreak: i > 0 && dayOfWeek(d) === 0,
            },
          ],
    ),
    done: semana.done,
    goal: semana.goal,
    met: semana.met,
  }
}

/**
 * ¿Es deslizar los días? Mover el dedo de lado más de lo que tiembla, y más de
 * lado que de arriba abajo: lo otro es la página, o mantener pulsado para mover la fila.
 */
export const isDaySwipe = (dx: number, dy: number): boolean =>
  Math.abs(dx) > MOVE_TOLERANCE_PX && Math.abs(dx) > Math.abs(dy)

/**
 * Cuántos días atrás queda la tabla tras arrastrar `dx` píxeles sobre columnas de
 * `columna` píxeles, partiendo de `inicio`: arrastrar a la derecha trae el pasado.
 * Nunca pasa de la semana de hoy (0) hacia el futuro, ni del principio del
 * calendario hacia atrás; sin medida de columna, se queda donde estaba.
 */
export const draggedBack = (inicio: number, dx: number, columna: number, hoy: Day): number => {
  if (!(columna > 0) || !Number.isFinite(dx)) return inicio
  const pedido: number = Math.max(0, inicio + Math.round(dx / columna))
  /* El lunes de la semana de hoy, corrido, es el primer día que se vería. */
  const lunes: Day | null = addDays(hoy, -dayOfWeek(hoy))
  return lunes !== null && addDays(lunes, -pedido) !== null ? pedido : inicio
}

/** «3/4» con meta, «3» sin ella, y «✓» detrás cuando la semana la cumple. */
export const weekSummary = (done: number, goal: number | null, met: boolean): string =>
  `${goal === null ? done : `${done}/${goal}`}${met ? " ✓" : ""}`

/**
 * El orden que se guarda al mover una fila visible de `de` a `a`: las visibles
 * como quedan, y detrás las archivadas como estaban.
 */
export const movedOrder = (
  visibles: ReadonlyArray<string>,
  archivados: ReadonlyArray<string>,
  de: number,
  a: number,
): ReadonlyArray<string> => {
  const movido: string | undefined = visibles[de]
  if (movido === undefined) return [...visibles, ...archivados]
  const resto: ReadonlyArray<string> = visibles.filter((_: string, i: number): boolean => i !== de)
  return [...resto.slice(0, a), movido, ...resto.slice(a), ...archivados]
}
