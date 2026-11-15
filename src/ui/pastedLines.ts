/**
 * Lo pegado en una nota, leído como líneas: cada renglón, una. El que empieza por
 * `- [ ]` o `- [x]` (también con `*` o `X`) es una casilla, y cuelga de la casilla
 * de encima que vaya menos sangrada; cualquier otro, un texto en la raíz, tal
 * cual. Lo que copia el editor de una línea a otra se lee así de vuelta, y una
 * lista de Markdown de fuera, también; con los espacios y los saltos que traiga
 * el portapapeles de cada sistema. Puro.
 */

import type { CheckBoxDraft, ContentDraft } from "#core/index"

/** Un renglón leído: su sangría, y si es casilla, su marca. */
interface Renglon {
  readonly sangria: number
  readonly casilla: boolean
  readonly checked: boolean
  readonly texto: string
}

/* Un portapapeles no siempre devuelve lo que se copió letra por letra: un espacio
   puede volver como espacio duro (`\p{Zs}` los cubre todos) y pueden colarse
   marcas que no se ven, de dirección del texto o de orden de bytes (`\p{Cf}`).
   Ninguna de las dos cosas hace que un renglón deje de ser una casilla. */
const CASILLA: RegExp =
  /^\p{Cf}*([\p{Zs}\t]*)\p{Cf}*[-*]\p{Cf}*\p{Zs}\p{Cf}*\[\p{Cf}*([\p{Zs}xX])\p{Cf}*\]\p{Cf}*(?:\p{Zs}(.*))?$/u

/** Donde se parte en renglones: el salto de cualquier sistema, y los separadores de línea y de párrafo. */
const SALTO: RegExp = /\r\n|[\n\r\p{Zl}\p{Zp}]/u
const SALTOS_FINALES: RegExp = /(?:\r\n|[\n\r\p{Zl}\p{Zp}])+$/u

/** Un tabulador sangra como dos espacios, lo que pone el editor por nivel. */
const sangria = (blancos: string): number =>
  [...blancos].reduce((n: number, c: string): number => n + (c === "\t" ? 2 : 1), 0)

const leer = (renglon: string): Renglon => {
  const m: RegExpExecArray | null = CASILLA.exec(renglon)
  if (m === null) return { sangria: 0, casilla: false, checked: false, texto: renglon }
  return { sangria: sangria(m[1] ?? ""), casilla: true, checked: m[2] === "x" || m[2] === "X", texto: m[3] ?? "" }
}

/**
 * Dónde acaba el árbol de la casilla `i`: en el primer renglón que no va más
 * sangrado que ella, o que es un texto.
 */
const finDe = (renglones: ReadonlyArray<Renglon>, i: number): number => {
  const sangriaPropia: number = renglones[i]?.sangria ?? 0
  let j: number = i + 1
  while (renglones[j]?.casilla === true && (renglones[j]?.sangria ?? 0) > sangriaPropia) j += 1
  return j
}

/**
 * Las líneas de los renglones `[desde, hasta)`, del mismo nivel: cada texto
 * suelto, y cada casilla con las que cuelgan de ella. Las hermanas se recorren en
 * bucle y sólo se baja un nivel por anidado, para que una lista de miles de
 * renglones no agote la pila (miles de niveles de anidado, sí lo harían).
 */
function* nivel(renglones: ReadonlyArray<Renglon>, desde: number, hasta: number): Generator<ContentDraft> {
  let k: number = desde
  while (k < hasta) {
    const r: Renglon | undefined = renglones[k]
    if (r === undefined) return
    if (!r.casilla) {
      yield { type: "text", text: r.texto }
      k += 1
      continue
    }
    const fin: number = finDe(renglones, k)
    const hijas: ReadonlyArray<CheckBoxDraft> = [...nivel(renglones, k + 1, fin)].filter(
      (h: ContentDraft): h is CheckBoxDraft => h.type === "checkbox",
    )
    yield { type: "checkbox", text: r.texto, checked: r.checked, children: hijas }
    k = fin
  }
}

/** Las líneas de lo pegado. Los renglones vacíos del final no cuentan; los de en medio, sí. */
export const pastedLines = (pegado: string): ReadonlyArray<ContentDraft> => {
  const renglones: ReadonlyArray<string> = pegado.replace(SALTOS_FINALES, "").split(SALTO)
  const leidos: ReadonlyArray<Renglon> = renglones.map(leer)
  return [...nivel(leidos, 0, leidos.length)]
}

/** ¿Es lo pegado un solo texto, que entra dentro de la línea como hasta ahora? */
export const isInlinePaste = (lineas: ReadonlyArray<ContentDraft>): boolean =>
  lineas.length === 1 && lineas[0]?.type === "text"

/** ¿Lleva algún salto de renglón, del sistema que sea? */
export const hasLineBreak = (texto: string): boolean => SALTO.test(texto)

/** Lo que se coló dentro de una línea y eran líneas: qué trozo de la de antes sustituye, y cuáles son. */
export interface StrayPaste {
  /** Dónde empieza, en el texto de antes. */
  readonly at: number
  /** Hasta dónde llegaba lo que sustituyó, en el texto de antes; sin sustituir nada, igual que `at`. */
  readonly until: number
  readonly lines: ReadonlyArray<ContentDraft>
}

/**
 * La red de lo pegado sin pasar por el editor: hay navegadores que no le dan el
 * texto del portapapeles y lo meten ellos en la línea, con sus saltos dentro.
 * Compara la línea de antes con la de después y, si lo que entró son líneas
 * (lleva un salto, o el navegador dice que fue un pegado y no es un texto solo),
 * las devuelve con el sitio donde entraron. `cursor` es dónde quedó el cursor en
 * la de después, justo tras lo que entró; sin él se deduce de lo que no cambió.
 * `null` si fue escribir, sin más.
 */
export const strayPaste = (
  antes: string,
  despues: string,
  cursor: number | null,
  porPegado: boolean,
): StrayPaste | null => {
  const comunDetras = (tope: number): number => {
    let n: number = 0
    while (n < tope && antes[antes.length - 1 - n] === despues[despues.length - 1 - n]) n += 1
    return n
  }
  const corto: number = Math.min(antes.length, despues.length)
  /* Con el cursor, lo de detrás de él es lo que no cambió: sin eso, una letra repetida a los lados engaña. */
  const trasCursor: number | null =
    cursor !== null && cursor >= 0 && cursor <= despues.length && despues.length - cursor <= corto
      ? despues.length - cursor
      : null
  const detras: number = trasCursor !== null && comunDetras(trasCursor) === trasCursor ? trasCursor : comunDetras(corto)
  let delante: number = 0
  while (delante < corto - detras && antes[delante] === despues[delante]) delante += 1

  const entrado: string = despues.slice(delante, despues.length - detras)
  if (!porPegado && !hasLineBreak(entrado)) return null
  const lines: ReadonlyArray<ContentDraft> = pastedLines(entrado)
  if (isInlinePaste(lines)) return null
  return { at: delante, until: antes.length - detras, lines }
}
