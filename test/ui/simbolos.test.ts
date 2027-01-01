/**
 * Los 57 símbolos de la paleta: que estén todos, con su código y su selector
 * de texto, que las dos letras y sus `unicode-range` lleven esos mismos y ninguno más,
 * que tengan nombre en los dos idiomas, que en los nombres no salgan las imágenes, y cómo se
 * escriben en la línea.
 */

import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

import { SIMBOLOS, SIMBOLOS_DE_NOMBRES, insertarSimbolo, type GrupoSimbolos, type Simbolo } from "#ui/simbolos"
import { es } from "#ui/textos/es"
import { en } from "#ui/textos/en"

const SELECTOR: string = "\uFE0E"

/** Los que llevan el selector de texto detrás: los que Unicode marca como emoji. */
const CON_SELECTOR: ReadonlyArray<number> = [
  0x2640, 0x2642, 0x2648, 0x2649, 0x264a, 0x264b, 0x264c, 0x264d, 0x264e, 0x264f, 0x2650, 0x2651, 0x2652, 0x2653,
  0x2695, 0x2697, 0x2721, 0x1f441,
]

/** Los códigos que tienen que llevar las dos letras: los 57 y el selector, ordenados. */
const codigosDeLaLetra = (): ReadonlyArray<number> =>
  [...SIMBOLOS.map((s: Simbolo): number => s.codigo), 0xfe0e].sort((a: number, b: number): number => a - b)

/** Los códigos que cubren los `unicode-range` de los `@font-face` de la familia de los símbolos, ordenados. */
const codigosDelRango = (css: string): ReadonlyArray<number> => {
  // Cada bloque, cortado en su llave de cierre: si no, el último se llevaría el resto del fichero.
  const bloques: ReadonlyArray<string> = css
    .split("@font-face")
    .slice(1)
    .map((b: string): string => b.slice(0, b.indexOf("}")))
    .filter((b: string): boolean => /font-family:\s*"ElNotas Simbolos";/.test(b))
  assert.equal(bloques.length, 2, "la familia ElNotas Simbolos, en dos @font-face: los trazos y las imágenes")
  return bloques
    .map((bloque: string): string => {
      const rango: RegExpMatchArray | null = /unicode-range:([^;]*);/.exec(bloque)
      assert.ok(rango !== null, "un @font-face de ElNotas Simbolos no lleva unicode-range")
      return rango[1]!
    })
    .join(",")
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

test("son 57, sin claves ni códigos repetidos", (): void => {
  assert.equal(SIMBOLOS.length, 57)
  assert.equal(new Set(SIMBOLOS.map((s: Simbolo): string => s.clave)).size, 57)
  assert.equal(new Set(SIMBOLOS.map((s: Simbolo): number => s.codigo)).size, 57)
})

test("van por grupos, 12, 12, 12, 11 y 10, con las imágenes al final", (): void => {
  const grupos: ReadonlyArray<GrupoSimbolos> = SIMBOLOS.map((s: Simbolo): GrupoSimbolos => s.grupo)
  const esperados: ReadonlyArray<GrupoSimbolos> = [
    ...Array<GrupoSimbolos>(12).fill("planetas"),
    ...Array<GrupoSimbolos>(12).fill("alquimia"),
    ...Array<GrupoSimbolos>(12).fill("zodiaco"),
    ...Array<GrupoSimbolos>(11).fill("magicos"),
    ...Array<GrupoSimbolos>(10).fill("imagenes"),
  ]
  assert.deepEqual(grupos, esperados)
})

test("la paleta de los nombres lleva los 47 que no son imágenes, en el mismo orden", (): void => {
  // Las imágenes son las diez últimas (lo fija la prueba de los grupos): los nombres llevan el resto.
  assert.ok(SIMBOLOS_DE_NOMBRES.every((s: Simbolo): boolean => s.grupo !== "imagenes"))
  assert.deepEqual(
    SIMBOLOS_DE_NOMBRES.map((s: Simbolo): string => s.clave),
    SIMBOLOS.slice(0, -10).map((s: Simbolo): string => s.clave),
  )
})

test("el uroboros y el árbol de la vida, sin código en Unicode, van en la zona de uso privado", (): void => {
  const uroboros: Simbolo | undefined = SIMBOLOS.find((s: Simbolo): boolean => s.clave === "uroboros")
  assert.equal(uroboros?.codigo, 0xe000)
  const arbol: Simbolo | undefined = SIMBOLOS.find((s: Simbolo): boolean => s.clave === "arbolVida")
  assert.equal(arbol?.codigo, 0xe00b)
  assert.equal(arbol?.grupo, "magicos")
})

test("las imágenes van en la zona de uso privado, de E001 a E00A, sin selector", (): void => {
  const imagenes: ReadonlyArray<Simbolo> = SIMBOLOS.filter((s: Simbolo): boolean => s.grupo === "imagenes")
  assert.deepEqual(
    imagenes.map((s: Simbolo): number => s.codigo),
    Array.from({ length: 10 }, (_: unknown, i: number): number => 0xe001 + i),
  )
  for (const s of imagenes) {
    assert.equal(s.texto, String.fromCodePoint(s.codigo), s.clave)
  }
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

test("las letras montadas llevan exactamente los 57 y el selector", (): void => {
  const json: string = readFileSync("tools/letra-simbolos/codigos.json", "utf-8")
  const enLaLetra: ReadonlyArray<number> = JSON.parse(json) as ReadonlyArray<number>
  assert.deepEqual(enLaLetra, codigosDeLaLetra())
})

test("la letra de las imágenes lleva cada una en su código: desde E001, en el orden de claves de la paleta", (): void => {
  const montar: string = readFileSync("tools/letra-simbolos/montar.py", "utf-8")
  const lista: RegExpExecArray | null = /^CLAVES_IMAGENES = \[([^\]]*)\]/m.exec(montar)
  assert.ok(lista !== null, "montar.py no lleva CLAVES_IMAGENES")
  const enLaLetra: ReadonlyArray<string> = [...lista[1]!.matchAll(/"([^"]+)"/g)].map(
    (m: RegExpExecArray): string => m[1]!,
  )
  const enLaPaleta: ReadonlyArray<string> = SIMBOLOS.filter((s: Simbolo): boolean => s.grupo === "imagenes").map(
    (s: Simbolo): string => s.clave,
  )
  assert.deepEqual(enLaLetra, enLaPaleta)
  assert.match(montar, /^PRIMERA_IMAGEN = 0xE001$/m)
})

test("los unicode-range de las letras cubren esos mismos códigos y ninguno más", (): void => {
  const css: string = readFileSync("src/ui/styles/base.css", "utf-8")
  assert.deepEqual(codigosDelRango(css), codigosDeLaLetra())
})

test("la letra de las imágenes cubre sólo las imágenes; el árbol de la vida va en la de los trazos", (): void => {
  const css: string = readFileSync("src/ui/styles/base.css", "utf-8")
  const imagenes: string = css.slice(css.indexOf("ElNotasImagenes.woff2"))
  assert.match(imagenes, /^\s*unicode-range: U\+E001-E00A;/m)
  const glifos: string = readFileSync("tools/letra-simbolos/glifos.py", "utf-8")
  assert.match(glifos, /^\s*\(0xE00B, /m)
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
