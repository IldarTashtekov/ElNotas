/**
 * El color fijo de una clave: siempre el mismo para la misma, dentro de la paleta,
 * y repartido entre sus colores.
 */

import { test } from "node:test"
import assert from "node:assert/strict"

import { tinteDe } from "#ui/tinte"

test("la misma clave da siempre el mismo tinte", (): void => {
  assert.strictEqual(tinteDe("note:a", 4), tinteDe("note:a", 4))
  /* Y no otro: cambiar la cuenta cambiaría los colores que el usuario ya conoce. */
  assert.strictEqual(tinteDe("note:a", 4), 2)
})

test("el tinte cae en la paleta y se reparte entre sus colores", (): void => {
  const tintes: ReadonlyArray<number> = Array.from({ length: 20 }, (_: unknown, n: number): number =>
    tinteDe(`note:${n}`, 4),
  )
  for (const t of tintes) assert.ok([1, 2, 3, 4].includes(t), `fuera de la paleta: ${t}`)
  assert.ok(new Set<number>(tintes).size >= 3, `sólo ${new Set<number>(tintes).size} tintes distintos`)
})

test("con un solo color, siempre ése", (): void => {
  assert.strictEqual(tinteDe("x", 1), 1)
})
