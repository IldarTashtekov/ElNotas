/**
 * La lista de rutinas bajo el mes, como una tabla: una fila por rutina con los
 * siete días de la semana de hoy, que se marcan pulsándolos; deslizando sobre
 * ellos se va día a día hacia atrás, para corregir los pasados. Tocar una fila la
 * deja «tocada» y sólo ella pinta sus días en el mes. Pulsarla dos veces, fuera
 * de los días, abre la hoja con renombrar, meta, archivar y borrar; las
 * archivadas van en una vista aparte. Mantener pulsada una fila la mueve. Un
 * botón en la cabecera cambia el mes por la gráfica de la tocada, y al revés.
 *
 * Qué filas hay y cómo va la semana lo calcula `routineList`; aquí sólo se
 * pinta, se escucha y se guarda el orden.
 */

import type { Day, Logger, Routine, RoutineId, Store, UseCases } from "#core/index"
import { parseDay } from "#core/index"
import type { BackStack } from "./backStack.js"
import type { CalendarOrder, CalendarOrderPersistence } from "./calendarOrder.js"
import { dayTitle } from "./calendarMonth.js"
import { NO_ORDER, parseCalendarOrder } from "./calendarOrder.js"
import { attachDragReorder } from "./dragReorder.js"
import { elemento } from "./dom.js"
import { aspa, pergaminoPlegado } from "./iconos.js"
import type { Tap } from "./gestures.js"
import type { RoutineChartView } from "./routineCharts.js"
import type { RoutineList, RoutineRow, RowTap, WeekCell, WeekHeading, WeekRow } from "./routineList.js"
import {
  draggedBack,
  isDaySwipe,
  movedOrder,
  routineList,
  rowTap,
  shownWeek,
  touchedRoutineIds,
  weekHeadings,
  weekSummary,
} from "./routineList.js"
import type { Confirm, Sheet } from "./sheet.js"
import { createSheet } from "./sheet.js"
import { textos } from "./textos/idioma.js"

export interface RoutinesPanelDeps {
  readonly store: Store
  readonly useCases: UseCases
  readonly back: BackStack
  readonly confirm: Confirm
  readonly today: () => Day | null
  readonly calendarOrder: CalendarOrderPersistence
  readonly logger: Logger
  /** Cambió la rutina tocada: el mes se vuelve a pintar. */
  readonly onTouched: () => void
  /** Qué ocupa el sitio del mes: el botón de la cabecera enseña a qué se cambia. */
  readonly chartView: () => RoutineChartView
  /** Se pulsó el botón: del mes a la gráfica o al revés. */
  readonly onToggleView: () => void
}

export interface RoutinesPanel {
  readonly element: HTMLElement
  /** La rutina que pinta el mes ahora (vacío si ninguna está tocada). */
  readonly touched: () => ReadonlySet<string>
  /** Repinta con lo que haya en el almacén. */
  readonly update: () => void
  /** Deja esa rutina «tocada», como si se pulsara su fila, y la trae a la vista. */
  readonly touch: (id: RoutineId) => void
  /** Si hay tabla, con su cabecera y el botón de la gráfica: sin rutinas o sin «hoy», no. */
  readonly hasTable: () => boolean
  /** Deja la tabla en la semana de hoy, si se había deslizado hacia atrás. Lo llama quien esconde el panel. */
  readonly rewind: () => void
  readonly destroy: () => void
}

const boton = (texto: string, alPulsar: () => void, clase: string): HTMLButtonElement => {
  const b: HTMLButtonElement = elemento("button", texto)
  b.type = "button"
  b.className = clase
  b.addEventListener("click", alPulsar)
  return b
}

export const createRoutinesPanel = ({
  store,
  useCases,
  back,
  confirm,
  today,
  calendarOrder,
  logger,
  onTouched,
  chartView,
  onToggleView,
}: RoutinesPanelDeps): RoutinesPanel => {
  /* Estado de pantalla: nada de esto se guarda. Al empezar ninguna está tocada y el mes no pinta rutinas. */
  let tocada: string | null = null
  let verArchivadas: boolean = false
  let toqueFila: Tap | null = null

  const raiz: HTMLElement = elemento("section")
  raiz.className = "grupos rutinas"
  const cabeza: HTMLElement = elemento("div")
  const lista: HTMLUListElement = elemento("ul")
  lista.className = "grupos-lista"
  const archivadas: HTMLUListElement = elemento("ul")
  archivadas.className = "grupos-lista grupos-archivados"
  const pie: HTMLElement = elemento("div")
  pie.className = "grupos-pie"
  const hoja: Sheet = createSheet(back)
  const caja: HTMLElement = elemento("div")
  caja.className = "grupo-hoja"
  raiz.append(cabeza, lista, archivadas, pie, hoja.element)

  const leerOrden = (): CalendarOrder => {
    const leido: ReturnType<CalendarOrderPersistence["load"]> = calendarOrder.load()
    return leido.ok ? parseCalendarOrder(leido.value) : NO_ORDER
  }
  const filas = (): RoutineList => routineList(store.getState(), leerOrden(), today())

  /* ── La tabla: una fila por rutina, con siete días: los de esta semana, o corridos hacia atrás ── */

  /** Cuántos días atrás está corrida la tabla. No se guarda: al volver, la semana de hoy. */
  let atras: number = 0

  /** Pone en una columna de la cabecera lo que le toca; al deslizar se reescribe la misma. */
  const ponerColumna = (col: HTMLElement, h: WeekHeading): void => {
    col.textContent = `${h.initial}\n${h.number}`
    col.classList.toggle("hoy", h.today)
    col.classList.toggle("lunes", h.weekBreak)
  }

  const cabecera = (semanaDeEjemplo: WeekRow, hoy: Day): HTMLElement => {
    const fila: HTMLElement = elemento("div")
    fila.className = "rutinas-cabecera"
    fila.append(elemento("span"))
    fila.append(
      ...weekHeadings(semanaDeEjemplo, hoy).map((h: WeekHeading): HTMLElement => {
        const col: HTMLElement = elemento("span")
        col.className = "rutinas-dia"
        ponerColumna(col, h)
        return col
      }),
    )
    /* Encima de la cuenta, el cambio entre el mes y la gráfica: enseña a qué se pasa. */
    const grafica: boolean = chartView() === "chart"
    const cambiar: HTMLButtonElement = boton(
      grafica ? "▦" : "%",
      (): void => {
        onToggleView()
        pintar()
      },
      "rutinas-vista",
    )
    cambiar.setAttribute("aria-label", grafica ? textos.rutinas.verElMes : textos.rutinas.verLaGrafica)
    fila.append(cambiar)
    return fila
  }

  /** Pone en una casilla el día que le toca; al deslizar se reescribe la misma, sin cambiarla por otra. */
  const ponerCelda = (b: HTMLButtonElement, r: Routine, c: WeekCell, hoy: Day): void => {
    /* Marcado, un aspa de tinta; sin marcar, un punto apagado. */
    b.replaceChildren(c.marked ? aspa() : "·")
    b.dataset["day"] = c.day
    /* Un día por llegar no se marca. No va con `disabled`: hay navegadores que a un botón
       desactivado no le mandan el puntero, y sobre él no se podría empezar a deslizar. */
    b.setAttribute("aria-disabled", c.future && !c.marked ? "true" : "false")
    b.classList.toggle("marcado", c.marked)
    /* La columna de hoy se ve de arriba abajo, no sólo en la cabecera. */
    b.classList.toggle("hoy", c.day === hoy)
    b.classList.toggle("lunes", c.weekBreak)
    b.setAttribute("aria-pressed", c.marked ? "true" : "false")
    b.setAttribute("aria-label", `${r.name}, ${dayTitle(c.day)}`)
  }

  const celdas = (r: Routine, s: WeekRow, hoy: Day): ReadonlyArray<HTMLButtonElement> =>
    s.cells.map((c: WeekCell): HTMLButtonElement => {
      const b: HTMLButtonElement = boton(
        "",
        (): void => {
          /* El día se lee de la casilla al pulsarla: deslizando, la misma casilla pasa a ser otro día. */
          const dia: Day | null = parseDay(b.dataset["day"] ?? "")
          if (dia === null || b.getAttribute("aria-disabled") === "true") return
          /* Marcar un día también toca la rutina: el mes pasa a enseñar la suya. */
          tocada = r.id
          void useCases.setRoutineDay(r.id, dia, !b.classList.contains("marcado"), hoy)
          pintar()
          onTouched()
        },
        "rutina-dia",
      )
      ponerCelda(b, r, c, hoy)
      return b
    })

  /**
   * Deslizando: las casillas y la cabecera que ya hay pasan a ser otros días. No
   * se cambian por otras, que el dedo está encima de una y soltarla lo cortaría.
   */
  const pintarDias = (): void => {
    const hoy: Day | null = today()
    if (hoy === null) return
    let cabeceraPuesta: boolean = false
    for (const li of lista.querySelectorAll<HTMLLIElement>("li.rutina-fila")) {
      const rutina: Routine | undefined = store.getState().routines[(li.dataset["id"] ?? "") as RoutineId]
      const semana: WeekRow | null = rutina === undefined ? null : shownWeek(rutina, hoy, atras)
      if (rutina === undefined || semana === null) continue
      const botones: ReadonlyArray<HTMLButtonElement> = [...li.querySelectorAll<HTMLButtonElement>(".rutina-dia")]
      semana.cells.forEach((c: WeekCell, i: number): void => {
        const b: HTMLButtonElement | undefined = botones[i]
        if (b !== undefined) ponerCelda(b, rutina, c, hoy)
      })
      /* La cabecera, una vez: los días son los mismos en todas las filas. */
      if (cabeceraPuesta) continue
      cabeceraPuesta = true
      const columnas: ReadonlyArray<HTMLElement> = [...cabeza.querySelectorAll<HTMLElement>(".rutinas-dia")]
      weekHeadings(semana, hoy).forEach((h: WeekHeading, i: number): void => {
        const col: HTMLElement | undefined = columnas[i]
        if (col !== undefined) ponerColumna(col, h)
      })
    }
  }

  const fila = (f: RoutineRow, hoy: Day | null): HTMLLIElement => {
    const li: HTMLLIElement = elemento("li")
    li.className = "grupo rutina-fila"
    li.classList.toggle("archivado", f.archived)
    li.dataset["id"] = f.id
    const nombre: HTMLButtonElement = elemento("button", f.name)
    nombre.type = "button"
    nombre.className = "rutina-nombre"
    nombre.setAttribute("aria-label", textos.rutinas.opcionesDe(f.name))
    li.append(nombre)
    /* Toda la fila, menos las casillas de los días: ahí un doble clic marcaría y desmarcaría. */
    li.addEventListener("click", (e: MouseEvent): void => {
      if (e.target instanceof Element && e.target.closest("button:not(.rutina-nombre)") !== null) return
      pulsarFila(f, e)
    })
    const rutina: Routine | undefined = store.getState().routines[f.id as RoutineId]
    /* Las archivadas llegan sin «hoy»: sólo el nombre. */
    const semana: WeekRow | null = hoy === null || rutina === undefined ? null : shownWeek(rutina, hoy, atras)
    if (rutina !== undefined && hoy !== null && semana !== null) {
      li.append(...celdas(rutina, semana, hoy))
      const cuenta: HTMLElement = elemento("span", weekSummary(f.done, f.goal, f.met))
      cuenta.className = "rutina-cuenta"
      cuenta.classList.toggle("cumplida", f.met)
      li.append(cuenta)
      const tocadaAhora: boolean = tocada === f.id
      li.classList.toggle("tocada", tocadaAhora)
      li.setAttribute("aria-current", tocadaAhora ? "true" : "false")
    }
    return li
  }

  /* El primer toque se recuerda aquí, fuera de la fila: tocar repinta y la fila es otra. */
  const pulsarFila = (f: RoutineRow, e: MouseEvent): void => {
    const toque: Tap = { x: e.clientX, y: e.clientY, time: e.timeStamp, target: f.id }
    /* Con el teclado no hay doble pulsación: Intro cuenta como la segunda. */
    const previo: Tap | null = e.detail === 0 ? toque : toqueFila
    const r: RowTap = rowTap(previo, toque, tocada, f.id, f.archived)
    toqueFila = r.openSheet ? null : toque
    if (r.touched !== tocada) {
      tocada = r.touched
      pintar()
      onTouched()
    }
    if (r.openSheet) abrirMenu(f)
  }

  const pintar = (): void => {
    const todas: RoutineList = filas()
    const hoy: Day | null = today()
    const primera: RoutineRow | undefined = todas.visible[0]
    const rutina: Routine | undefined =
      primera === undefined ? undefined : store.getState().routines[primera.id as RoutineId]
    const semana: WeekRow | null = hoy === null || rutina === undefined ? null : shownWeek(rutina, hoy, atras)
    lista.replaceChildren(...todas.visible.map((f: RoutineRow): HTMLLIElement => fila(f, hoy)))
    cabeza.replaceChildren(...(hoy === null || semana === null ? [] : [cabecera(semana, hoy)]))
    archivadas.replaceChildren(...todas.archived.map((f: RoutineRow): HTMLLIElement => fila(f, null)))
    archivadas.hidden = !verArchivadas || todas.archived.length === 0
    const botones: HTMLButtonElement[] = [boton(textos.rutinas.nueva, abrirNueva, "secundario grupo-nuevo")]
    if (todas.archived.length > 0) {
      const plegar: HTMLButtonElement = boton(
        "",
        (): void => {
          verArchivadas = !verArchivadas
          pintar()
        },
        "secundario grupo-ver-archivados",
      )
      plegar.setAttribute("aria-expanded", verArchivadas ? "true" : "false")
      plegar.append(pergaminoPlegado(verArchivadas), textos.rutinas.archivadas(todas.archived.length))
      botones.push(plegar)
    }
    pie.replaceChildren(...botones)
  }

  /* ── Deslizar los días hacia atrás ── */

  /** El arrastre sobre los días: dónde bajó el dedo, lo que estaba corrida la tabla y el ancho de una columna. */
  let arrastre: {
    readonly puntero: number
    readonly x: number
    readonly y: number
    readonly inicio: number
    readonly columna: number
    deslizando: boolean
  } | null = null
  /** Tras deslizar, el `click` que manda el navegador al soltar no marca nada ni toca la fila. */
  let tragarClick: boolean = false

  /** De una columna a la siguiente, en píxeles; 0 si no hay tabla. */
  const anchoDeColumna = (): number => {
    const [a, b] = [...cabeza.querySelectorAll<HTMLElement>(".rutinas-dia")]
    return a === undefined || b === undefined ? 0 : b.getBoundingClientRect().left - a.getBoundingClientRect().left
  }

  raiz.addEventListener("pointerdown", (e: PointerEvent): void => {
    /* Un segundo dedo no corta ni reinicia lo que desliza el primero. */
    if (arrastre !== null && arrastre.puntero !== e.pointerId) return
    tragarClick = false
    arrastre = null
    if (e.pointerType === "mouse" && e.button !== 0) return
    /* Sólo sobre los días: en la cabecera o en las casillas de una fila visible. */
    const enDias: boolean = e.target instanceof Element && e.target.closest(".rutinas-dia, .rutina-dia") !== null
    if (!enDias) return
    arrastre = {
      puntero: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      inicio: atras,
      columna: anchoDeColumna(),
      deslizando: false,
    }
  })

  /* En la ventana: con el ratón se puede salir de la tabla arrastrando. */
  const alMover = (e: PointerEvent): void => {
    const a: typeof arrastre = arrastre
    const hoy: Day | null = today()
    if (a === null || a.puntero !== e.pointerId || hoy === null) return
    const dx: number = e.clientX - a.x
    if (!a.deslizando && !isDaySwipe(dx, e.clientY - a.y)) return
    a.deslizando = true
    const nuevo: number = draggedBack(a.inicio, dx, a.columna, hoy)
    if (nuevo === atras) return
    atras = nuevo
    pintarDias()
  }
  const alSoltar = (e: PointerEvent): void => {
    if (arrastre === null || arrastre.puntero !== e.pointerId) return
    tragarClick = arrastre.deslizando
    arrastre = null
    /* El `click` llega enseguida o no llega (con el dedo, o soltando fuera): que no se trague uno de después. */
    setTimeout((): void => {
      tragarClick = false
    }, 0)
  }
  window.addEventListener("pointermove", alMover)
  window.addEventListener("pointerup", alSoltar)
  window.addEventListener("pointercancel", alSoltar)
  /* En la captura: antes de que la casilla o la fila lo vean. */
  raiz.addEventListener(
    "click",
    (e: MouseEvent): void => {
      if (!tragarClick) return
      tragarClick = false
      e.stopPropagation()
      e.preventDefault()
    },
    true,
  )

  /** La tabla vuelve a la semana de hoy: lo corrido no se guarda. */
  const volverAHoy = (): void => {
    if (atras === 0) return
    atras = 0
    pintar()
  }
  /* Quien esconde el panel (otra pestaña, otra ventana) lo dice con `rewind`. Esto es la red
     para lo demás que lo tape: escondido no mide nada, y eso es lo que avisa, cuando el
     navegador vuelve a medir. */
  const alEsconderse: ResizeObserver = new ResizeObserver((): void => {
    if (raiz.getClientRects().length === 0) volverAHoy()
  })
  alEsconderse.observe(raiz)

  /* ── Mover una fila ── */

  const soltarArrastre: () => void = attachDragReorder(lista, {
    fichas: "li.grupo",
    ignorar: "button:not(.rutina-nombre)",
    eje: "y",
    onMove: (de: number, a: number): void => {
      const todas: RoutineList = filas()
      const nuevo: ReadonlyArray<string> = movedOrder(
        todas.visible.map((f: RoutineRow): string => f.id),
        todas.archived.map((f: RoutineRow): string => f.id),
        de,
        a,
      )
      const guardado: ReturnType<CalendarOrderPersistence["save"]> = calendarOrder.save({
        ...leerOrden(),
        routines: nuevo,
      })
      if (!guardado.ok) logger.failure("no se guardó el orden de las rutinas", guardado.error)
      pintar()
    },
  })

  /* ── La hoja: nueva rutina y el menú de una ── */

  /** Las metas posibles: «Sin meta» y de 1 a 7 días a la semana. */
  const campoMeta = (actual: number | null, alElegir: (meta: number | null) => void): HTMLElement => {
    const opciones: HTMLElement = elemento("div")
    opciones.className = "rutina-metas"
    const metas: ReadonlyArray<number | null> = [null, 1, 2, 3, 4, 5, 6, 7]
    const botones: ReadonlyArray<HTMLButtonElement> = metas.map((m: number | null): HTMLButtonElement =>
      boton(
        m === null ? textos.rutinas.sinMeta : String(m),
        (): void => {
          alElegir(m)
          marcar(m)
        },
        "rutina-meta",
      ),
    )
    const marcar = (elegida: number | null): void => {
      botones.forEach((b: HTMLButtonElement, i: number): void => {
        b.setAttribute("aria-pressed", metas[i] === elegida ? "true" : "false")
      })
    }
    marcar(actual)
    opciones.append(...botones)
    return opciones
  }

  const abrirNueva = (): void => {
    let meta: number | null = null
    const entrada: HTMLInputElement = elemento("input")
    entrada.placeholder = textos.comun.nombre
    const crear = (): void => {
      const nombre: string = entrada.value.trim()
      if (nombre === "") return
      useCases.createRoutine(nombre, meta)
      hoja.close()
    }
    entrada.addEventListener("keydown", (e: KeyboardEvent): void => {
      if (e.key === "Enter") crear()
    })
    caja.replaceChildren(
      elemento("h2", textos.rutinas.tituloNueva),
      entrada,
      elemento("p", textos.rutinas.diasPorSemana),
      campoMeta(null, (m: number | null): void => {
        meta = m
      }),
      boton(textos.rutinas.crear, crear, "hoja-nuevo"),
    )
    hoja.open("", [caja])
  }

  const abrirMenu = (f: RoutineRow): void => {
    const id: RoutineId = f.id as RoutineId
    const renombrar: HTMLButtonElement = boton(
      textos.rutinas.renombrar,
      (): void => {
        const entrada: HTMLInputElement = elemento("input")
        entrada.placeholder = textos.comun.nombre
        entrada.value = f.name
        const guardar = (): void => {
          const nombre: string = entrada.value.trim()
          if (nombre === "") return
          useCases.renameRoutine(id, nombre)
          hoja.close()
        }
        entrada.addEventListener("keydown", (e: KeyboardEvent): void => {
          if (e.key === "Enter") guardar()
        })
        caja.replaceChildren(elemento("h2", f.name), entrada, boton(textos.comun.guardar, guardar, "hoja-nuevo"))
      },
      "hoja-nuevo",
    )
    const meta: HTMLButtonElement = boton(
      textos.rutinas.cambiarMeta,
      (): void => {
        caja.replaceChildren(
          elemento("h2", f.name),
          elemento("p", textos.rutinas.diasPorSemana),
          campoMeta(f.goal, (m: number | null): void => void useCases.setRoutineGoal(id, m)),
        )
      },
      "hoja-nuevo",
    )
    const archivar: HTMLButtonElement = boton(
      f.archived ? textos.rutinas.desarchivar : textos.rutinas.archivar,
      (): void => {
        const orden: CalendarOrder = leerOrden()
        /* Las que ya no existen se podan al guardar. */
        const archivadas: ReadonlyArray<string> = (
          f.archived ? orden.archived.filter((x: string): boolean => x !== id) : [...orden.archived, id]
        ).filter((x: string): boolean => store.getState().routines[x as RoutineId] !== undefined)
        const guardado: ReturnType<CalendarOrderPersistence["save"]> = calendarOrder.save({
          ...orden,
          archived: archivadas,
        })
        if (!guardado.ok) logger.failure("no se guardó lo archivado", guardado.error)
        hoja.close()
        pintar()
        onTouched()
      },
      "hoja-nuevo",
    )
    const borrar: HTMLButtonElement = boton(
      textos.comun.borrar,
      (): void => {
        const dias: number = store.getState().routines[id]?.days.length ?? 0
        confirm(textos.rutinas.preguntaBorrar(f.name, dias), textos.comun.borrar, (): void => {
          useCases.deleteRoutine(id)
          hoja.close()
        })
      },
      "hoja-peligro",
    )
    const opciones: HTMLElement = elemento("div")
    opciones.className = "hoja-nuevos"
    opciones.append(renombrar, meta, archivar, borrar)
    caja.replaceChildren(elemento("h2", f.name), opciones)
    hoja.open("", [caja])
  }

  pintar()

  return {
    element: raiz,
    touched: (): ReadonlySet<string> => touchedRoutineIds(filas(), tocada),
    update: pintar,
    touch: (id: RoutineId): void => {
      tocada = id
      pintar()
      onTouched()
      raiz.querySelector(`[data-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "nearest" })
    },
    hasTable: (): boolean => today() !== null && filas().visible.length > 0,
    rewind: volverAHoy,
    destroy: (): void => {
      soltarArrastre()
      alEsconderse.disconnect()
      window.removeEventListener("pointermove", alMover)
      window.removeEventListener("pointerup", alSoltar)
      window.removeEventListener("pointercancel", alSoltar)
    },
  }
}
