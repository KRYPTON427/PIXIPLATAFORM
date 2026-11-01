import type { Bloque, CategoriaBloque, ParteBloque } from "./types";

/*
 * Ayudas para escribir programas de ejemplo de forma breve:
 *   bloque("apariencia", "decir", entrada("¡Hola!"), "por", entrada("2"), "segundos")
 */

export function entrada(texto: string): ParteBloque {
  return { tipo: "entrada", texto };
}

export function menu(texto: string): ParteBloque {
  return { tipo: "menu", texto };
}

export const bandera: ParteBloque = { tipo: "bandera" };

export function condicion(texto: string): ParteBloque {
  return { tipo: "condicion", texto };
}

function normalizar(parte: string | ParteBloque): ParteBloque {
  return typeof parte === "string" ? { tipo: "etiqueta", texto: parte } : parte;
}

export function bloque(categoria: CategoriaBloque, ...partes: (string | ParteBloque)[]): Bloque {
  return { categoria, partes: partes.map(normalizar) };
}

export function sombrero(categoria: CategoriaBloque, ...partes: (string | ParteBloque)[]): Bloque {
  return { ...bloque(categoria, ...partes), forma: "sombrero" };
}

/** Bloque en C (repetir, por siempre, si…entonces) con los bloques que lleva dentro. */
export function bloqueC(
  categoria: CategoriaBloque,
  partes: (string | ParteBloque)[],
  cuerpo: Bloque[],
): Bloque {
  return { ...bloque(categoria, ...partes), forma: "c", cuerpo };
}

/** Texto plano de un bloque, para compararlo o leerlo en voz alta. */
export function textoDeBloque(bloque: Bloque): string {
  const cabecera = bloque.partes
    .map((parte) => (parte.tipo === "bandera" ? "bandera verde" : parte.texto))
    .join(" ");
  if (!bloque.cuerpo?.length) return cabecera;
  return `${cabecera} (${bloque.cuerpo.map(textoDeBloque).join(", ")})`;
}
