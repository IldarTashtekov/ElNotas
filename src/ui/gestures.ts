/**
 * Qué ha hecho el dedo (o el ratón): en el lienzo, un toque, un doble toque o una
 * pulsación larga; sobre el mes del calendario, deslizar de lado para pasar de mes.
 * Puro, sin DOM: quien escucha le pasa dónde y cuándo.
 *
 * Los umbrales de la pulsación larga son los mismos que los del arrastre de las
 * pestañas de ventanas, para que los dos gestos se sientan igual.
 */

import type { Point } from "./viewport.js"

/** Lo que dura una pulsación larga. */
export const LONG_PRESS_MS: number = 500
/** Lo que se puede mover el dedo sin que deje de ser un toque o una pulsación. */
export const MOVE_TOLERANCE_PX: number = 10
/** Lo que se espera al segundo toque; es también lo que tarda en abrirse un nodo-enlace. */
export const DOUBLE_TAP_MS: number = 250
/** Lo lejos que puede caer el segundo toque del primero: un dedo no repite el sitio exacto. */
export const DOUBLE_TAP_DISTANCE_PX: number = 25

/** Si el dedo se ha alejado tanto de donde empezó que ya está arrastrando. */
export const movedBeyondTolerance = (from: Point, to: Point): boolean =>
  Math.abs(to.x - from.x) > MOVE_TOLERANCE_PX || Math.abs(to.y - from.y) > MOVE_TOLERANCE_PX

/** Hacia dónde va un arrastre sobre el mes: aún sin saber, de lado (pasar de mes) o en vertical (la página). */
export type SwipeAxis = "pending" | "horizontal" | "vertical"

/** Un golpe rápido pasa de mes aunque sea corto: más de estos píxeles… */
export const FLICK_PX: number = 30
/** …y a más de estos píxeles por milisegundo. */
export const FLICK_SPEED: number = 0.5

/**
 * El eje de un arrastre sobre el mes. Mientras el dedo no pase de la tolerancia, aún no
 * se sabe; luego, de lado sólo si lo horizontal manda: en diagonal exacta es la página.
 */
export const swipeAxis = (from: Point, to: Point): SwipeAxis => {
  if (!movedBeyondTolerance(from, to)) return "pending"
  return Math.abs(to.x - from.x) > Math.abs(to.y - from.y) ? "horizontal" : "vertical"
}

/**
 * Al soltar un arrastre de lado: `1` (el mes siguiente) si fue a la izquierda, `-1` (el
 * anterior) si a la derecha, y `0` (vuelve a su sitio) si no basta. Basta con correr más
 * de la cuarta parte del ancho, o con un golpe rápido. `ms` es lo que duró el arrastre.
 */
export const swipeRelease = (dx: number, ms: number, width: number): -1 | 0 | 1 => {
  const lejos: boolean = Math.abs(dx) > width / 4
  const golpe: boolean = ms > 0 && Math.abs(dx) > FLICK_PX && Math.abs(dx) / ms > FLICK_SPEED
  if (!lejos && !golpe) return 0
  return dx < 0 ? 1 : -1
}

/** Lo que se deja mover el mes: nada hacia un lado sin mes (fuera del rango del calendario). */
export const clampSwipe = (dx: number, hasPrevious: boolean, hasNext: boolean): number =>
  (dx < 0 && !hasNext) || (dx > 0 && !hasPrevious) ? 0 : dx

/**
 * Un toque terminado. `target` dice sobre qué cayó —un nodo, una relación, el
 * fondo—, para que dos toques en sitios distintos no cuenten como doble.
 */
export interface Tap {
  readonly x: number
  readonly y: number
  readonly time: number
  readonly target: string
}

/** Si `current` es el segundo toque de un doble toque que empezó en `previous`. */
export const isDoubleTap = (previous: Tap | null, current: Tap): boolean =>
  previous !== null &&
  previous.target === current.target &&
  current.time - previous.time <= DOUBLE_TAP_MS &&
  Math.hypot(current.x - previous.x, current.y - previous.y) <= DOUBLE_TAP_DISTANCE_PX
