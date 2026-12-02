/**
 * Los 46 símbolos de la paleta: que estén todos, con su código y su selector
 * de texto, que la letra y su `unicode-range` lleven esos mismos y ninguno más,
 * que tengan nombre en los dos idiomas, y cómo se escriben en la línea.
 */

import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

import { SIMBOLOS, insertarSimbolo, type GrupoSimbolos, type Simbolo } from "#ui/simbolos"
import { es } from "#ui/textos/es"
import { en } from "#ui/textos/en"

const SELECTOR: string = "\uFE0E"

/** Los que llevan el selector de texto detrás: los que Unicode marca como emoji. */
const CON_SELECTOR: ReadonlyArray<number> = [
  0x2640, 0x2642, 0x2648, 0x2649, 0x264a, 0x264b, 0x264c, 0x264d, 0x264e, 0x264f, 0x2650, 0x2651, 0x2652, 0x2653,
  0x2695, 0x2697, 0x2721, 0x1f441,
]

/** Los códigos que tiene que llevar la letra: los 46 y el selector, ordenados. */
const codigosDeLaLetra = (): ReadonlyArray<number> =>
  [...SIMBOLOS.map((s: Simbolo): number => s.codigo), 0xfe0e].sort((a: number, b: number): number => a - b)

/** Los códigos que cubre el `unicode-range` del `@font-face` de la letra de los símbolos, ordenados. */
const codigosDelRango = (css: string): ReadonlyArray<number> => {
  // Cada bloque, cortado en su llave de cierre: si no, el último se llevaría el resto del fichero.
  const bloque: string | undefined = css
    .split("@font-face")
    .slice(1)
    .map((b: string): string => b.slice(0, b.indexOf("}")))
    .find((b: string): boolean => /font-family:\s*"ElNotas Simbolos";/.test(b))
  assert.ok(bloque !== undefined, "no hay @font-face de ElNotas Simbolos")
  const rango: RegExpMatchArray | null = /unicode-range:([^;]*);/.exec(bloque)
  assert.ok(rango !== null, "el @font-face de ElNotas Simbolos no lleva unicode-range")
  return rango[1]!
    .split(",")
    .flatMap((trozo: string): ReadonlyArray<number> => {
      const [desde, hasta]: ReadonlyArray<string> = trozo.trim().replace(/^U\+/i, "").split("-")
      const inicio: number = parseInt(desde!, 16)
      const fin: number = hasta === undefined ? inicio : parseInt(hasta, 16)
      return Array.from({ length: fin - inicio + 1 }, (_: unknown, i: number): number => inicio + i)
    })
    .sort((a: number, b: number): number => a - b)
}

/* ── El catálogo ── */

test("son 46, sin claves ni códigos repetidos", (): void => {
  assert.equal(SIMBOLOS.length, 46)
  assert.equal(new Set(SIMBOLOS.map((s: Simbolo): string => s.clave)).size, 46)
  assert.equal(new Set(SIMBOLOS.map((s: Simbolo): number => s.codigo)).size, 46)
})

test("van por grupos, 12, 12, 12 y 10, en ese orden", (): void => {
  const grupos: ReadonlyArray<GrupoSimbolos> = SIMBOLOS.map((s: Simbolo): GrupoSimbolos => s.grupo)
  const esperados: ReadonlyArray<GrupoSimbolos> = [
    ...Array<GrupoSimbolos>(12).fill("planetas"),
    ...Array<GrupoSimbolos>(12).fill("alquimia"),
    ...Array<GrupoSimbolos>(12).fill("zodiaco"),
    ...Array<GrupoSimbolos>(10).fill("magicos"),
  ]
  assert.deepEqual(grupos, esperados)
})

test("el uroboros, sin código en Unicode, va en la zona de uso privado", (): void => {
  const uroboros: Simbolo | undefined = SIMBOLOS.find((s: Simbolo): boolean => s.clave === "uroboros")
  assert.equal(uroboros?.codigo, 0xe000)
})

test("los que Android pintaría como emoji llevan el selector de texto detrás; los demás, no", (): void => {
  for (const s of SIMBOLOS) {
    const caracter: string = String.fromCodePoint(s.codigo)
    const esperado: string = CON_SELECTOR.includes(s.codigo) ? caracter + SELECTOR : caracter
    assert.equal(s.texto, esperado, s.clave)
  }
  assert.equal(SIMBOLOS.filter((s: Simbolo): boolean => s.texto.endsWith(SELECTOR)).length, CON_SELECTOR.length)
})

/* ── La letra ── */

test("la letra montada lleva exactamente los 46 y el selector", (): void => {
  const json: string = readFileSync("tools/letra-simbolos/codigos.json", "utf-8")
  const enLaLetra: ReadonlyArray<number> = JSON.parse(json) as ReadonlyArray<number>
  assert.deepEqual(enLaLetra, codigosDeLaLetra())
})

test("el unicode-range de la letra cubre esos mismos códigos y ninguno más", (): void => {
  const css: string = readFileSync("src/ui/styles/base.css", "utf-8")
  assert.deepEqual(codigosDelRango(css), codigosDeLaLetra())
})

test("la letra de los símbolos va la primera en las dos pilas de letras", (): void => {
  const css: string = readFileSync("src/ui/styles/base.css", "utf-8")
  for (const pila of ["--letra-libro", "--letra-titulos"]) {
    assert.match(css, new RegExp(`${pila}: "ElNotas Simbolos", `), pila)
  }
})

/* ── Los nombres ── */

test("cada símbolo tiene nombre en es y en en", (): void => {
  for (const s of SIMBOLOS) {
    assert.ok(es.simbolos.nombres[s.clave].trim() !== "", `es: ${s.clave}`)
    assert.ok(en.simbolos.nombres[s.clave].trim() !== "", `en: ${s.clave}`)
  }
})

/* ── Escribirlo ── */

test("se escribe en el cursor y el cursor queda detrás", (): void => {
  assert.deepEqual(insertarSimbolo("ab", 1, 1, "☿"), { texto: "a☿b", cursor: 2 })
})

test("con texto seleccionado, lo sustituye", (): void => {
  assert.deepEqual(insertarSimbolo("abcd", 1, 3, "☿"), { texto: "a☿d", cursor: 2 })
})

test("con el selector de texto, el cursor queda detrás del selector", (): void => {
  assert.deepEqual(insertarSimbolo("ab", 1, 1, "♈" + SELECTOR), { texto: "a♈" + SELECTOR + "b", cursor: 3 })
})

test("uno fuera del plano básico cuenta como dos unidades", (): void => {
  assert.deepEqual(insertarSimbolo("", 0, 0, "🜍"), { texto: "🜍", cursor: 2 })
})
