import assert from "node:assert/strict"
import { describe, it } from "node:test"
import type { AppState, Day, Routine, RoutineId } from "#core/index"
import { revision } from "#core/domain/Ids"
import { NO_ORDER } from "#ui/calendarOrder"
import {
  draggedBack,
  isDaySwipe,
  movedOrder,
  rowTap,
  routineList,
  shownWeek,
  touchedRoutineIds,
  weekHeadings,
  weekSummary,
} from "#ui/routineList"
import type { Tap } from "#ui/gestures"
import type { RoutineList, RoutineRow, WeekCell, WeekHeading, WeekRow } from "#ui/routineList"
import { monthView } from "#ui/calendarMonth"
import type { DayCell, MonthView } from "#ui/calendarMonth"

const d = (s: string): Day => s as Day
const rutina = (id: string, days: ReadonlyArray<string>, extra: { weeklyGoal?: number } = {}): Routine => ({
  id: id as RoutineId,
  name: id,
  days: days.map(d),
  updatedAt: 0,
  revision: revision("rev"),
  ...extra,
})
const estado = (...rs: ReadonlyArray<Routine>): AppState =>
  ({
    notes: {},
    diagrams: {},
    contexts: {},
    events: {},
    routines: Object.fromEntries(rs.map((r: Routine): [string, Routine] => [r.id, r])),
  }) as unknown as AppState

/* 2026-07-02 es jueves: su semana va del 29 de junio al 5 de julio. */
const HOY: Day = d("2026-07-02")

describe("routineList", (): void => {
  it("cuenta la semana de hoy y la meta", (): void => {
    const e: AppState = estado(rutina("a", ["2026-06-29", "2026-07-01"], { weeklyGoal: 2 }))
    const l: RoutineList = routineList(e, NO_ORDER, HOY)
    assert.deepEqual(
      l.visible.map((f: RoutineRow): unknown[] => [f.id, f.done, f.goal, f.met]),
      [["a", 2, 2, true]],
    )
  })

  it("separa las archivadas y respeta el orden guardado", (): void => {
    const e: AppState = estado(rutina("a", []), rutina("b", []), rutina("c", []))
    const l: RoutineList = routineList(e, { routines: ["b", "a"], archived: ["c"] }, HOY)
    assert.deepEqual(
      l.visible.map((f: RoutineRow): string => f.id),
      ["b", "a"],
    )
    assert.deepEqual(
      l.archived.map((f: RoutineRow): string => f.id),
      ["c"],
    )
  })

  it("sin hoy no cuenta la semana", (): void => {
    const l: RoutineList = routineList(estado(rutina("a", ["2026-07-01"])), NO_ORDER, null)
    assert.equal(l.visible[0]?.done, 0)
  })
})

describe("touchedRoutineIds", (): void => {
  it("sólo la tocada, y si es visible", (): void => {
    const e: AppState = estado(rutina("a", []), rutina("b", []))
    const l: RoutineList = routineList(e, { ...NO_ORDER, archived: ["b"] }, HOY)
    assert.deepEqual([...touchedRoutineIds(l, "a")], ["a"])
    assert.deepEqual([...touchedRoutineIds(l, "b")], [])
    assert.deepEqual([...touchedRoutineIds(l, "z")], [])
    assert.deepEqual([...touchedRoutineIds(l, null)], [])
  })
})

describe("weekHeadings", (): void => {
  it("inicial y número de cada día, con hoy señalado", (): void => {
    const w: WeekRow | null = shownWeek(rutina("a", []), HOY, 0)
    if (w === null) assert.fail("la semana tenía que existir")
    const h: ReadonlyArray<WeekHeading> = weekHeadings(w, HOY)
    assert.deepEqual(
      h.map((x: WeekHeading): string => `${x.initial}${x.number}`),
      ["L29", "M30", "X1", "J2", "V3", "S4", "D5"],
    )
    assert.deepEqual(
      h.map((x: WeekHeading): boolean => x.today),
      [false, false, false, true, false, false, false],
    )
  })
})

describe("shownWeek", (): void => {
  it("la semana de hoy con sus siete días y los futuros", (): void => {
    const r: Routine = rutina("a", ["2026-06-30", "2026-06-23"], { weeklyGoal: 1 })
    const w: WeekRow | null = shownWeek(r, HOY, 0)
    assert.deepEqual([w?.done, w?.met, w?.goal], [1, true, 1])
    assert.deepEqual(w?.cells.map((c: WeekCell): string => c.day).slice(0, 2), ["2026-06-29", "2026-06-30"])
    assert.deepEqual(
      w?.cells.map((c: WeekCell): boolean => c.future),
      [false, false, false, false, true, true, true],
    )
    assert.deepEqual(
      w?.cells.map((c: WeekCell): boolean => c.marked),
      [false, true, false, false, false, false, false],
    )
  })

  it("null donde el calendario se acaba", (): void => {
    assert.equal(shownWeek(rutina("a", []), d("9999-12-31"), 0), null)
    assert.equal(shownWeek(rutina("a", []), d("0001-01-10"), 30), null)
  })

  it("corrida hacia atrás: otros siete días, con sus marcas, y la cuenta sigue siendo la de la semana de hoy", (): void => {
    const r: Routine = rutina("a", ["2026-06-30", "2026-06-26", "2026-06-23"], { weeklyGoal: 1 })
    const w: WeekRow | null = shownWeek(r, HOY, 4)
    assert.deepEqual(
      w?.cells.map((c: WeekCell): string => c.day),
      ["2026-06-25", "2026-06-26", "2026-06-27", "2026-06-28", "2026-06-29", "2026-06-30", "2026-07-01"],
    )
    assert.deepEqual(
      w?.cells.map((c: WeekCell): boolean => c.marked),
      [false, true, false, false, false, true, false],
    )
    /* Sólo el 30 de junio es de la semana de hoy: la cuenta no mira lo que se ve. */
    assert.deepEqual([w?.done, w?.met, w?.goal], [1, true, 1])
    /* Corrida, ya no se ve ningún día por llegar. */
    assert.deepEqual(
      w?.cells.some((c: WeekCell): boolean => c.future),
      false,
    )
  })

  it("hacia delante no se corre: un número negativo es la semana de hoy", (): void => {
    const dias = (atras: number): ReadonlyArray<string> =>
      shownWeek(rutina("a", []), HOY, atras)?.cells.map((c: WeekCell): string => c.day) ?? []
    assert.deepEqual(dias(-7), dias(0))
    assert.deepEqual(dias(2.4), dias(2))
  })

  it("la raya va en el lunes que no es la primera columna; sin correr, en ninguna", (): void => {
    const raya = (atras: number): ReadonlyArray<boolean> =>
      shownWeek(rutina("a", []), HOY, atras)?.cells.map((c: WeekCell): boolean => c.weekBreak) ?? []
    assert.deepEqual(raya(0), [false, false, false, false, false, false, false])
    assert.deepEqual(raya(4), [false, false, false, false, true, false, false])
    assert.deepEqual(raya(7), [false, false, false, false, false, false, false])
  })
})

describe("weekHeadings, corrida", (): void => {
  it("la inicial es la del día que se ve, no la de su columna, y lleva la raya de su casilla", (): void => {
    const w: WeekRow | null = shownWeek(rutina("a", []), HOY, 4)
    if (w === null) assert.fail("los días tenían que existir")
    const h: ReadonlyArray<WeekHeading> = weekHeadings(w, HOY)
    assert.deepEqual(
      h.map((x: WeekHeading): string => `${x.initial}${x.number}`),
      ["J25", "V26", "S27", "D28", "L29", "M30", "X1"],
    )
    assert.deepEqual(
      h.map((x: WeekHeading): boolean => x.weekBreak),
      [false, false, false, false, true, false, false],
    )
    /* Hoy (el 2) ya no se ve. */
    assert.deepEqual(
      h.some((x: WeekHeading): boolean => x.today),
      false,
    )
  })
})

describe("deslizar los días", (): void => {
  it("isDaySwipe: de lado, más de lo que tiembla el dedo y más que de arriba abajo", (): void => {
    assert.equal(isDaySwipe(11, 0), true)
    assert.equal(isDaySwipe(-30, 12), true)
    assert.equal(isDaySwipe(10, 0), false)
    assert.equal(isDaySwipe(20, 25), false)
    assert.equal(isDaySwipe(0, 40), false)
  })

  it("draggedBack: una columna a la derecha, un día atrás; a la izquierda, de vuelta, sin pasar de hoy", (): void => {
    assert.equal(draggedBack(0, 30, 30, HOY), 1)
    assert.equal(draggedBack(0, 44, 30, HOY), 1)
    assert.equal(draggedBack(0, 46, 30, HOY), 2)
    assert.equal(draggedBack(3, -60, 30, HOY), 1)
    assert.equal(draggedBack(3, 300, 30, HOY), 13)
    /* A la izquierda desde la semana de hoy no hay nada: el futuro no se enseña. */
    assert.equal(draggedBack(0, -90, 30, HOY), 0)
    assert.equal(draggedBack(2, -500, 30, HOY), 0)
  })

  it("draggedBack: sin medida de columna o más allá del principio del calendario, se queda donde estaba", (): void => {
    assert.equal(draggedBack(2, 100, 0, HOY), 2)
    assert.equal(draggedBack(2, -100, 0, HOY), 2)
    assert.equal(draggedBack(2, Number.NaN, 30, HOY), 2)
    assert.equal(draggedBack(0, 30 * 400, 30, d("0001-06-15")), 0)
    assert.equal(draggedBack(0, 30, 30, d("0001-06-15")), 1)
  })
})

describe("rótulos", (): void => {
  it("weekSummary", (): void => {
    assert.equal(weekSummary(3, null, false), "3")
    assert.equal(weekSummary(3, 4, false), "3/4")
    assert.equal(weekSummary(4, 4, true), "4/4 ✓")
  })
})

describe("monthView con rutinas", (): void => {
  it("cuenta por día las elegidas que lo tienen marcado", (): void => {
    const e: AppState = estado(rutina("a", ["2026-07-01"]), rutina("b", ["2026-07-01", "2026-07-02"]))
    const v: MonthView | null = monthView(e, { year: 2026, month: 7 }, HOY, new Set(["a", "b"]))
    const dias: ReadonlyArray<DayCell> = v?.weeks.flat() ?? []
    assert.deepEqual(
      dias
        .filter((c: DayCell): boolean => c.day === "2026-07-01" || c.day === "2026-07-02")
        .map((c: DayCell): number[] => [c.routinesDone, c.routinesTotal]),
      [
        [2, 2],
        [1, 2],
      ],
    )
  })

  it("sin elegidas no hay progreso", (): void => {
    const e: AppState = estado(rutina("a", ["2026-07-01"]))
    const v: MonthView | null = monthView(e, { year: 2026, month: 7 }, HOY)
    assert.ok((v?.weeks.flat() ?? []).every((c: DayCell): boolean => c.routinesTotal === 0 && c.routinesDone === 0))
  })
})

describe("orden", (): void => {
  it("movedOrder mueve una fila visible y deja las archivadas detrás", (): void => {
    assert.deepEqual(movedOrder(["a", "b", "c"], ["z"], 0, 2), ["b", "c", "a", "z"])
    assert.deepEqual(movedOrder(["a", "b", "c"], ["z"], 2, 0), ["c", "a", "b", "z"])
    assert.deepEqual(movedOrder(["a", "b", "c"], [], 1, 1), ["a", "b", "c"])
    assert.deepEqual(movedOrder(["a"], [], 5, 0), ["a"])
  })
})

describe("pulsar la fila", (): void => {
  const toque = (time: number, target: string = "a", x: number = 10): Tap => ({ x, y: 10, time, target })

  it("un toque toca la rutina, y otro, más tarde, la suelta", (): void => {
    assert.deepEqual(rowTap(null, toque(0), null, "a", false), { touched: "a", openSheet: false })
    assert.deepEqual(rowTap(toque(0), toque(1000), "a", "a", false), { touched: null, openSheet: false })
  })

  it("un toque en otra cambia la tocada", (): void => {
    assert.deepEqual(rowTap(null, toque(0, "b"), "a", "b", false), { touched: "b", openSheet: false })
  })

  it("el segundo de un doble toque abre la hoja y la deja tocada, aunque el primero la soltara", (): void => {
    assert.deepEqual(rowTap(toque(0), toque(200), null, "a", false), { touched: "a", openSheet: true })
    assert.deepEqual(rowTap(toque(0), toque(200), "a", "a", false), { touched: "a", openSheet: true })
  })

  it("dos toques en dos rutinas no son un doble toque", (): void => {
    assert.deepEqual(rowTap(toque(0, "a"), toque(100, "b"), "a", "b", false), { touched: "b", openSheet: false })
  })

  it("en una archivada un toque no hace nada y el doble abre la hoja sin tocar nada", (): void => {
    assert.deepEqual(rowTap(null, toque(0), "b", "a", true), { touched: "b", openSheet: false })
    assert.deepEqual(rowTap(toque(0), toque(200), "b", "a", true), { touched: "b", openSheet: true })
  })
})
