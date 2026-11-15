/**
 * Lo pegado, leído como líneas: las casillas por su marca, anidadas por su
 * sangría, y el resto como textos sueltos, tal cual.
 */

import { test } from "node:test"
import assert from "node:assert/strict"

import type { ContentDraft } from "#core/index"
import { isInlinePaste, pastedLines, strayPaste } from "#ui/pastedLines"

const t = (texto: string): ContentDraft => ({ type: "text", text: texto })
const c = (texto: string, hijas: ReadonlyArray<ContentDraft> = [], checked: boolean = false): ContentDraft => ({
  type: "checkbox",
  text: texto,
  checked,
  children: hijas.flatMap((h: ContentDraft): ReadonlyArray<ContentDraft & { type: "checkbox" }> =>
    h.type === "checkbox" ? [h] : [],
  ),
})

test("un renglón sin marca es un texto, tal cual, con su sangría y su Markdown", (): void => {
  assert.deepEqual(pastedLines("  **hola** [x](#n)"), [t("  **hola** [x](#n)")])
})

test("las casillas, por su marca: con guion o asterisco, y la x en minúscula o mayúscula", (): void => {
  assert.deepEqual(pastedLines("- [ ] a\n- [x] b\n* [X] c\n- [ ]"), [c("a"), c("b", [], true), c("c", [], true), c("")])
})

test("lo que se parece pero no es casilla, es texto", (): void => {
  assert.deepEqual(pastedLines("-[ ] a\n- [y] b\n- [ ]a"), [t("-[ ] a"), t("- [y] b"), t("- [ ]a")])
})

test("una casilla más sangrada que la de encima es su hija, a cualquier profundidad", (): void => {
  assert.deepEqual(pastedLines("- [ ] a\n  - [x] a1\n    - [ ] a11\n  - [ ] a2\n- [ ] b"), [
    c("a", [c("a1", [c("a11")], true), c("a2")]),
    c("b"),
  ])
})

test("la sangría se compara, no se cuenta: con cuatro espacios o con tabuladores, igual", (): void => {
  const esperado: ReadonlyArray<ContentDraft> = [c("a", [c("a1")]), c("b")]
  assert.deepEqual(pastedLines("- [ ] a\n    - [ ] a1\n- [ ] b"), esperado)
  assert.deepEqual(pastedLines("- [ ] a\n\t- [ ] a1\n- [ ] b"), esperado)
})

test("una casilla sangrada sin casilla encima va a la raíz", (): void => {
  assert.deepEqual(pastedLines("    - [ ] a\n- [ ] b"), [c("a"), c("b")])
})

test("un texto corta el anidado: la casilla sangrada de debajo va a la raíz", (): void => {
  assert.deepEqual(pastedLines("- [ ] a\nmedio\n  - [ ] b"), [c("a"), t("medio"), c("b")])
})

test("los renglones vacíos del final no cuentan; los de en medio, y el retorno de Windows, sí", (): void => {
  assert.deepEqual(pastedLines("a\r\n\r\nb\r\n\n"), [t("a"), t(""), t("b")])
})

/* Las letras que no se ven, por su número: escritas tal cual no se distinguirían al leer la prueba. */
const DURO: string = String.fromCodePoint(0xa0)
const IZQUIERDA_A_DERECHA: string = String.fromCodePoint(0x200e)
const ORDEN_DE_BYTES: string = String.fromCodePoint(0xfeff)
const UNION: string = String.fromCodePoint(0x200d)
const SEPARADOR_DE_LINEA: string = String.fromCodePoint(0x2028)
const SEPARADOR_DE_PARRAFO: string = String.fromCodePoint(0x2029)

test("con espacios duros en la marca o en la sangría sigue siendo una casilla, y su hija, su hija", (): void => {
  assert.deepEqual(pastedLines(`-${DURO}[${DURO}]${DURO}a\n${DURO}${DURO}-${DURO}[x]${DURO}a1\n- [ ]${DURO}b`), [
    c("a", [c("a1", [], true)]),
    c("b"),
  ])
})

test("una marca invisible delante o dentro de la marca no la estropea; en el texto, se queda", (): void => {
  assert.deepEqual(pastedLines(`${ORDEN_DE_BYTES}- [ ] a\n${IZQUIERDA_A_DERECHA}- [${IZQUIERDA_A_DERECHA}x] b`), [
    c("a"),
    c("b", [], true),
  ])
  assert.deepEqual(pastedLines(`- [ ] a${UNION}b`), [c(`a${UNION}b`)])
})

test("una marca invisible delante de la sangría no saca a la hija de su casilla", (): void => {
  assert.deepEqual(pastedLines(`- [ ] a\n${ORDEN_DE_BYTES}  - [ ] a1`), [c("a", [c("a1")])])
})

test("marcas invisibles entre las piezas de la marca: sigue siendo casilla", (): void => {
  const m: string = IZQUIERDA_A_DERECHA
  assert.deepEqual(pastedLines(`-${m} ${m}[ ]${m} a`), [c("a")])
})

test("los renglones se parten con el salto de cualquier sistema", (): void => {
  assert.deepEqual(pastedLines(`- [ ] a\r- [x] b${SEPARADOR_DE_LINEA}c\r\n`), [c("a"), c("b", [], true), t("c")])
  assert.deepEqual(pastedLines(`a${SEPARADOR_DE_PARRAFO}b\r${SEPARADOR_DE_LINEA}${SEPARADOR_DE_PARRAFO}`), [
    t("a"),
    t("b"),
  ])
})

/* ── strayPaste: lo que el navegador metió dentro de una línea ── */

const PEGADO: string = "- [x] uno\n  - [ ] hija\n- [ ] dos"
const LEIDO: ReadonlyArray<ContentDraft> = [c("uno", [c("hija")], true), c("dos")]

test("strayPaste: líneas coladas en medio de una línea, con el sitio donde entraron", (): void => {
  assert.deepEqual(strayPaste("hola mundo", `hola ${PEGADO}mundo`, 5 + PEGADO.length, false), {
    at: 5,
    until: 5,
    lines: LEIDO,
  })
  /* En una línea vacía, y al final de una con texto. */
  assert.deepEqual(strayPaste("", PEGADO, PEGADO.length, false), { at: 0, until: 0, lines: LEIDO })
  assert.deepEqual(strayPaste("fin", `fin${PEGADO}`, 3 + PEGADO.length, false), { at: 3, until: 3, lines: LEIDO })
})

test("strayPaste: si sustituyó una selección, dice hasta dónde llegaba", (): void => {
  assert.deepEqual(strayPaste("hola mundo", `ho${PEGADO}ndo`, 2 + PEGADO.length, false), {
    at: 2,
    until: 7,
    lines: LEIDO,
  })
})

test("strayPaste: con letras repetidas a los lados, el cursor dice dónde entró", (): void => {
  /* Al final de «os», y lo pegado acaba en «dos»: sin el cursor, ese «os» se tomaría por el de la línea. */
  const despues: string = `os${PEGADO}`
  assert.deepEqual(strayPaste("os", despues, despues.length, false), { at: 2, until: 2, lines: LEIDO })
  /* Sin cursor, o con uno imposible, se deduce de lo que no cambió: no falla. */
  assert.notStrictEqual(strayPaste("os", despues, null, false), null)
  assert.notStrictEqual(strayPaste("os", despues, 999, false), null)
  /* Y donde no hay letras repetidas, da lo mismo que con el cursor. */
  const esperado: ReturnType<typeof strayPaste> = { at: 5, until: 5, lines: LEIDO }
  assert.deepEqual(strayPaste("hola mundo", `hola ${PEGADO}mundo`, null, false), esperado)
  assert.deepEqual(strayPaste("hola mundo", `hola ${PEGADO}mundo`, 999, false), esperado)
  assert.deepEqual(strayPaste("hola mundo", `hola ${PEGADO}mundo`, -1, false), esperado)
})

test("strayPaste: un salto suelto que se escapa no parte la línea; un salto y texto detrás, sí", (): void => {
  assert.strictEqual(strayPaste("ab", "a\nb", 2, false), null)
  assert.deepEqual(strayPaste("ab", "a\nfoob", 5, false), { at: 1, until: 1, lines: [t(""), t("foo")] })
})

test("strayPaste: lo que no cambia nada, o sólo borra, no es un pegado aunque el navegador lo diga", (): void => {
  assert.strictEqual(strayPaste("hola", "hola", 4, true), null)
  assert.strictEqual(strayPaste("hola", "ha", 1, true), null)
  assert.strictEqual(strayPaste("", "", 0, true), null)
})

test("strayPaste: escribir no es pegar, ni un texto de un renglón aunque el navegador diga que lo es", (): void => {
  assert.strictEqual(strayPaste("hola", "hola!", 5, false), null)
  assert.strictEqual(strayPaste("hola", "hola - [ ] no", 13, false), null)
  assert.strictEqual(strayPaste("hola", "hola mundo", 10, true), null)
  assert.strictEqual(strayPaste("hola", "hol", 3, false), null)
})

test("strayPaste: una sola casilla sin salto cuenta si el navegador dice que fue un pegado", (): void => {
  assert.deepEqual(strayPaste("a", "a- [x] uno", 10, true), { at: 1, until: 1, lines: [c("uno", [], true)] })
})

test("strayPaste: una línea que ya llevaba saltos no salta por escribir en ella", (): void => {
  assert.strictEqual(strayPaste("- [ ] a\n- [ ] b", "- [ ] a\n- [ ] bc", 16, false), null)
})

test("un solo texto entra dentro de la línea; una casilla o varias líneas, no", (): void => {
  assert.equal(isInlinePaste(pastedLines("hola")), true)
  assert.equal(isInlinePaste(pastedLines("hola\n")), true)
  assert.equal(isInlinePaste(pastedLines("- [ ] hola")), false)
  assert.equal(isInlinePaste(pastedLines("a\nb")), false)
})

test("un pegado de miles de renglones se lee sin agotar la pila", (): void => {
  const muchos: string = Array.from({ length: 20000 }, (_: unknown, i: number): string =>
    i % 2 === 0 ? `- [ ] ${i}` : `linea ${i}`,
  ).join("\n")
  assert.equal(pastedLines(muchos).length, 20000)
  const hermanas: string = Array.from({ length: 20000 }, (_: unknown, i: number): string => `  - [ ] ${i}`).join("\n")
  const [madre] = pastedLines(`- [ ] madre\n${hermanas}`)
  assert.equal(madre?.type === "checkbox" && madre.children.length, 20000)
})
