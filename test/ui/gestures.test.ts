/**
 * Qué ha hecho el dedo, sin DOM: si se ha movido de más y si un toque es el
 * segundo de un doble toque.
 */

import { test } from "node:test"
import assert from "node:assert/strict"

import type { Tap } from "#ui/gestures"
import {
  DOUBLE_TAP_DISTANCE_PX,
  DOUBLE_TAP_MS,
  MOVE_TOLERANCE_PX,
  FLICK_PX,
  FLICK_SPEED,
  clampSwipe,
  isDoubleTap,
  movedBeyondTolerance,
  swipeAxis,
  swipeRelease,
} from "#ui/gestures"

const PRIMERO: Tap = { x: 100, y: 100, time: 1000, target: "nodo-a" }

test("dentro de la tolerancia sigue siendo un toque; pasada, en cualquier eje, es arrastrar", (): void => {
  const o: { readonly x: number; readonly y: number } = { x: 0, y: 0 }
  assert.equal(movedBeyondTolerance(o, { x: MOVE_TOLERANCE_PX, y: -MOVE_TOLERANCE_PX }), false)
  assert.equal(movedBeyondTolerance(o, { x: MOVE_TOLERANCE_PX + 1, y: 0 }), true)
  assert.equal(movedBeyondTolerance(o, { x: 0, y: -(MOVE_TOLERANCE_PX + 1) }), true)
})

test("dos toques seguidos en el mismo sitio y sobre lo mismo son un doble toque", (): void => {
  assert.equal(isDoubleTap(PRIMERO, { ...PRIMERO, time: PRIMERO.time + DOUBLE_TAP_MS }), true)
})

test("sin toque anterior no hay doble", (): void => {
  assert.equal(isDoubleTap(null, PRIMERO), false)
})

test("si el segundo llega tarde, no es doble", (): void => {
  assert.equal(isDoubleTap(PRIMERO, { ...PRIMERO, time: PRIMERO.time + DOUBLE_TAP_MS + 1 }), false)
})

test("sobre otra cosa no es doble, aunque caiga cerca", (): void => {
  assert.equal(isDoubleTap(PRIMERO, { ...PRIMERO, time: PRIMERO.time + 50, target: "fondo" }), false)
})

test("el segundo puede caer un poco desplazado, pero no lejos", (): void => {
  const cerca: Tap = { ...PRIMERO, x: PRIMERO.x + DOUBLE_TAP_DISTANCE_PX, time: PRIMERO.time + 50 }
  const lejos: Tap = { ...PRIMERO, x: PRIMERO.x + DOUBLE_TAP_DISTANCE_PX + 1, time: PRIMERO.time + 50 }
  assert.equal(isDoubleTap(PRIMERO, cerca), true)
  assert.equal(isDoubleTap(PRIMERO, lejos), false)
})

test("deslizar el mes: el eje se decide pasada la tolerancia, y en diagonal exacta manda el vertical", (): void => {
  const o: { readonly x: number; readonly y: number } = { x: 200, y: 200 }
  assert.equal(swipeAxis(o, { x: 205, y: 203 }), "pending")
  assert.equal(swipeAxis(o, { x: 160, y: 210 }), "horizontal")
  assert.equal(swipeAxis(o, { x: 190, y: 260 }), "vertical")
  assert.equal(swipeAxis(o, { x: 140, y: 140 }), "vertical")
})

test("deslizar el mes: al soltar, pasa si corrió más de la cuarta parte del ancho", (): void => {
  assert.equal(swipeRelease(-100, 1000, 360), 1)
  assert.equal(swipeRelease(100, 1000, 360), -1)
  assert.equal(swipeRelease(-80, 1000, 360), 0)
  assert.equal(swipeRelease(-90, 1000, 360), 0)
})

test("deslizar el mes: un golpe rápido pasa aunque sea corto, pero no si es muy corto", (): void => {
  assert.equal(swipeRelease(-40, 50, 360), 1)
  assert.equal(swipeRelease(40, 50, 360), -1)
  assert.equal(swipeRelease(-40, 200, 360), 0)
  assert.equal(swipeRelease(-FLICK_PX, 10, 360), 0)
  assert.equal(swipeRelease(-(FLICK_PX + 1), (FLICK_PX + 1) / FLICK_SPEED, 360), 0)
  assert.equal(swipeRelease(-100, 0, 360), 1)
  assert.equal(swipeRelease(-40, 0, 360), 0)
})

test("deslizar el mes: hacia un lado sin mes, el dedo no lo mueve", (): void => {
  assert.equal(clampSwipe(-50, true, true), -50)
  assert.equal(clampSwipe(-50, true, false), 0)
  assert.equal(clampSwipe(50, false, true), 0)
  assert.equal(clampSwipe(50, true, false), 50)
})
