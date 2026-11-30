/**
 * El color fijo de algo que se pinta en una paleta corta: uno de `cuantos`, sacado
 * de su clave. La misma clave da siempre el mismo, así que no cambia al moverla,
 * al recargar ni en otra ventana, y no hay que guardarlo. Lo usan las cintas de
 * las ventanas y las viñetas de las filas.
 */

/** Entre 1 y `cuantos`: la suma de los códigos de sus letras, en la rueda. */
export const tinteDe = (clave: string, cuantos: number): number =>
  ([...clave].reduce((total: number, letra: string): number => total + letra.charCodeAt(0), 0) % cuantos) + 1
