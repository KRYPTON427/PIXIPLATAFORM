import { CLASES } from "./datos-ejemplo";

/*
 * Grados de bachillerato que atiende Pixi Code, de sexto a once,
 * con los temas de programación que se trabajan en cada uno.
 */

export interface InfoGrado {
  numero: number;
  nombre: string;
  temas: string;
}

export const GRADOS: InfoGrado[] = [
  { numero: 6, nombre: "sexto", temas: "eventos y secuencias con bloques" },
  { numero: 7, nombre: "séptimo", temas: "bucles, condicionales y depuración con bloques" },
  { numero: 8, nombre: "octavo", temas: "variables y primeros pasos en Python" },
  { numero: 9, nombre: "noveno", temas: "condicionales, ciclos y listas en Python" },
  { numero: 10, nombre: "décimo", temas: "funciones, matemáticas y estadística en Python" },
  { numero: 11, nombre: "once", temas: "datos, tablas y gráficos con Python" },
];

const PALABRAS: Record<string, number> = {
  sexto: 6,
  séptimo: 7,
  septimo: 7,
  octavo: 8,
  noveno: 9,
  décimo: 10,
  decimo: 10,
  undécimo: 11,
  undecimo: 11,
  once: 11,
};

export function infoGrado(numero: number): InfoGrado {
  return GRADOS.find((g) => g.numero === numero) ?? GRADOS[1];
}

function gradoDeTexto(grado: string): number | null {
  const texto = grado.toLowerCase();
  const palabra = Object.keys(PALABRAS).find((p) => texto.includes(p));
  return palabra ? PALABRAS[palabra] : null;
}

/** Grado de una clase a partir de su código, si el docente la tiene registrada. */
export function gradoDeClase(codigo: string, extra: ClaseConGrado[] = []): number | null {
  const propia = extra.find((c) => c.codigo.toLowerCase() === codigo.trim().toLowerCase());
  if (propia) return propia.gradoNumero;
  const clase = CLASES.find((c) => c.codigo.toLowerCase() === codigo.trim().toLowerCase());
  return clase ? gradoDeTexto(clase.grado) : null;
}

/** Curso creado por el docente, con su grado como número. */
export interface ClaseConGrado {
  codigo: string;
  gradoNumero: number;
  computadores: { estudiantes: readonly string[] }[];
}

/**
 * Grado de la pareja que entró: por el código de la clase o, si el código no coincide,
 * por la clase del docente en la que está asignada a un computador.
 */
export function gradoDePareja(codigo: string, pareja: readonly string[], extra: ClaseConGrado[] = []): number | null {
  const porCodigo = gradoDeClase(codigo, extra);
  if (porCodigo) return porCodigo;
  const nombres = pareja.map((n) => n.trim().toLowerCase()).sort().join("|");
  const propia = extra.find((c) =>
    c.computadores.some((pc) => pc.estudiantes.map((n) => n.trim().toLowerCase()).sort().join("|") === nombres),
  );
  if (propia) return propia.gradoNumero;
  const clase = CLASES.find((c) =>
    c.computadores.some((pc) => pc.estudiantes.map((n) => n.trim().toLowerCase()).sort().join("|") === nombres),
  );
  return clase ? gradoDeTexto(clase.grado) : null;
}
