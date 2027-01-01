/**
 * Los 57 símbolos del grimorio que se escriben desde la paleta: los de los
 * planetas, alquímicos, zodiacales y mágicos, y las imágenes del usuario, en
 * color, cada uno con su grupo, su punto de código y el texto que se escribe
 * en la línea. Los dibuja la familia propia «ElNotas Simbolos»; aquí sólo está
 * qué son y cómo se escriben.
 */

export type GrupoSimbolos = "planetas" | "alquimia" | "zodiaco" | "magicos" | "imagenes"

export type ClaveSimbolo =
  | "sol"
  | "creciente"
  | "menguante"
  | "mercurio"
  | "venus"
  | "tierra"
  | "marte"
  | "jupiter"
  | "saturno"
  | "urano"
  | "neptuno"
  | "pluton"
  | "aire"
  | "fuego"
  | "tierraElemento"
  | "agua"
  | "azufre"
  | "azufreNegro"
  | "sal"
  | "alambique"
  | "oro"
  | "plata"
  | "vitriolo"
  | "tierraFilosofos"
  | "aries"
  | "tauro"
  | "geminis"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "escorpio"
  | "sagitario"
  | "capricornio"
  | "acuario"
  | "piscis"
  | "pentaculo"
  | "pentagono"
  | "estrellaDavid"
  | "anj"
  | "cruzJerusalen"
  | "lilith"
  | "uroboros"
  | "ojo"
  | "esculapio"
  | "infinito"
  | "arbolVida"
  | "calavera"
  | "granada"
  | "florRosa"
  | "florNaranja"
  | "fresas"
  | "pez"
  | "angel"
  | "seta"
  | "nabo"
  | "mandragora"

export interface Simbolo {
  readonly clave: ClaveSimbolo
  readonly grupo: GrupoSimbolos
  /** El punto de código: 0x263f, 0xe000… */
  readonly codigo: number
  /** Lo que se escribe: el carácter y, si Android lo pintaría como emoji, el selector de texto detrás. */
  readonly texto: string
}

/** El selector de texto: invisible, pide que el carácter de delante se dibuje como letra y no como emoji. */
const SELECTOR_DE_TEXTO: string = "\uFE0E"

/** Los que Unicode marca como emoji: sin el selector, Android los pintaría de colores. */
const COMO_EMOJI: ReadonlySet<number> = new Set<number>([
  0x2640, 0x2642, 0x2648, 0x2649, 0x264a, 0x264b, 0x264c, 0x264d, 0x264e, 0x264f, 0x2650, 0x2651, 0x2652, 0x2653,
  0x2695, 0x2697, 0x2721, 0x1f441,
])

const simbolo = (clave: ClaveSimbolo, grupo: GrupoSimbolos, codigo: number): Simbolo => ({
  clave,
  grupo,
  codigo,
  texto: String.fromCodePoint(codigo) + (COMO_EMOJI.has(codigo) ? SELECTOR_DE_TEXTO : ""),
})

/** Los 57, en el orden en que salen en la paleta. */
export const SIMBOLOS: ReadonlyArray<Simbolo> = [
  simbolo("sol", "planetas", 0x2609),
  simbolo("creciente", "planetas", 0x263d),
  simbolo("menguante", "planetas", 0x263e),
  simbolo("mercurio", "planetas", 0x263f),
  simbolo("venus", "planetas", 0x2640),
  simbolo("tierra", "planetas", 0x2641),
  simbolo("marte", "planetas", 0x2642),
  simbolo("jupiter", "planetas", 0x2643),
  simbolo("saturno", "planetas", 0x2644),
  simbolo("urano", "planetas", 0x2645),
  simbolo("neptuno", "planetas", 0x2646),
  simbolo("pluton", "planetas", 0x2647),
  simbolo("aire", "alquimia", 0x1f701),
  simbolo("fuego", "alquimia", 0x1f702),
  simbolo("tierraElemento", "alquimia", 0x1f703),
  simbolo("agua", "alquimia", 0x1f704),
  simbolo("azufre", "alquimia", 0x1f70d),
  simbolo("azufreNegro", "alquimia", 0x1f70f),
  simbolo("sal", "alquimia", 0x1f714),
  simbolo("alambique", "alquimia", 0x2697),
  simbolo("oro", "alquimia", 0x1f71a),
  simbolo("plata", "alquimia", 0x1f71b),
  simbolo("vitriolo", "alquimia", 0x1f71e),
  simbolo("tierraFilosofos", "alquimia", 0x1f74a),
  simbolo("aries", "zodiaco", 0x2648),
  simbolo("tauro", "zodiaco", 0x2649),
  simbolo("geminis", "zodiaco", 0x264a),
  simbolo("cancer", "zodiaco", 0x264b),
  simbolo("leo", "zodiaco", 0x264c),
  simbolo("virgo", "zodiaco", 0x264d),
  simbolo("libra", "zodiaco", 0x264e),
  simbolo("escorpio", "zodiaco", 0x264f),
  simbolo("sagitario", "zodiaco", 0x2650),
  simbolo("capricornio", "zodiaco", 0x2651),
  simbolo("acuario", "zodiaco", 0x2652),
  simbolo("piscis", "zodiaco", 0x2653),
  simbolo("pentaculo", "magicos", 0x26e4),
  simbolo("pentagono", "magicos", 0x2b20),
  simbolo("estrellaDavid", "magicos", 0x2721),
  simbolo("anj", "magicos", 0x2625),
  simbolo("cruzJerusalen", "magicos", 0x2629),
  simbolo("lilith", "magicos", 0x26b8),
  // Sin código en Unicode: va en la zona de uso privado, y fuera de la app sale un cuadradito.
  simbolo("uroboros", "magicos", 0xe000),
  simbolo("ojo", "magicos", 0x1f441),
  simbolo("esculapio", "magicos", 0x2695),
  simbolo("infinito", "magicos", 0x221e),
  // Tampoco tiene código: detrás de las imágenes, en la letra de los trazos.
  simbolo("arbolVida", "magicos", 0xe00b),
  // Las imágenes, al final: sin código en Unicode, en la zona de uso privado, detrás del uroboros, y en color.
  simbolo("calavera", "imagenes", 0xe001),
  simbolo("granada", "imagenes", 0xe002),
  simbolo("florRosa", "imagenes", 0xe003),
  simbolo("florNaranja", "imagenes", 0xe004),
  simbolo("fresas", "imagenes", 0xe005),
  simbolo("pez", "imagenes", 0xe006),
  simbolo("angel", "imagenes", 0xe007),
  simbolo("seta", "imagenes", 0xe008),
  simbolo("nabo", "imagenes", 0xe009),
  simbolo("mandragora", "imagenes", 0xe00a),
]

/** Los de la paleta de los nombres (de una nota, un diagrama o un contexto): todos menos las imágenes. */
export const SIMBOLOS_DE_NOMBRES: ReadonlyArray<Simbolo> = SIMBOLOS.filter(
  (s: Simbolo): boolean => s.grupo !== "imagenes",
)

/**
 * La línea con el símbolo escrito en el cursor, o en lugar de lo seleccionado
 * (de `from` a `to`), y dónde queda el cursor: justo detrás, selector incluido.
 */
export const insertarSimbolo = (
  raw: string,
  from: number,
  to: number,
  texto: string,
): { readonly texto: string; readonly cursor: number } => ({
  texto: raw.slice(0, from) + texto + raw.slice(to),
  cursor: from + texto.length,
})
