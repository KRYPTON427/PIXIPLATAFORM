import { bandera, bloque, bloqueC, entrada, menu, sombrero } from "./bloques";
import type { Bloque } from "./types";

/*
 * Ejercicios de «ordenar bloques» para los exámenes. El bloque de evento va fijo arriba;
 * la pareja ordena el resto. El orden de «bloques» es el correcto.
 */

export interface EjercicioBloques {
  id: string;
  grados: number[];
  instruccion: string;
  evento: Bloque;
  bloques: Bloque[];
}

export const BANCO_BLOQUES: EjercicioBloques[] = [
  {
    id: "saludo-orden",
    grados: [6, 7],
    instruccion: "Ordenen los bloques para que el animal aparezca, salude y se esconda.",
    evento: sombrero("eventos", "al presionar tecla", menu("F")),
    bloques: [
      bloque("apariencia", "mostrar"),
      bloque("apariencia", "decir", entrada("¡Hola!"), "por", entrada("2"), "segundos"),
      bloque("apariencia", "esconder"),
    ],
  },
  {
    id: "cuadrado-orden",
    grados: [6, 7, 8],
    instruccion: "Ordenen los bloques para que el gato camine, gire y avise que llegó.",
    evento: sombrero("eventos", "al presionar", bandera),
    bloques: [
      bloque("movimiento", "mover", entrada("50"), "pasos"),
      bloque("movimiento", "girar", entrada("90"), "grados"),
      bloque("apariencia", "decir", entrada("¡Llegué!")),
    ],
  },
  {
    id: "puntos-orden",
    grados: [7, 8, 9],
    instruccion: "Ordenen los bloques: los puntos empiezan en 0, suben 1 y luego el gato los dice.",
    evento: sombrero("eventos", "al presionar", bandera),
    bloques: [
      bloque("variables", "fijar", menu("puntos"), "a", entrada("0")),
      bloque("variables", "cambiar", menu("puntos"), "por", entrada("1")),
      bloque("apariencia", "decir", entrada("puntos")),
    ],
  },
  {
    id: "baile-orden",
    grados: [7, 8],
    instruccion: "Ordenen los bloques para que suene la música, baile y al final diga «¡Listo!».",
    evento: sombrero("eventos", "al presionar tecla", menu("espacio")),
    bloques: [
      bloque("sonido", "reproducir sonido", menu("Hurra")),
      bloqueC("control", ["repetir", entrada("3"), "veces"], [bloque("apariencia", "siguiente disfraz")]),
      bloque("apariencia", "decir", entrada("¡Listo!")),
    ],
  },
];

export function ejercicioBloques(id: string): EjercicioBloques | undefined {
  return BANCO_BLOQUES.find((e) => e.id === id);
}

/** Orden mezclado pero fijo para cada ejercicio (el mismo para todas las parejas). */
export function ordenMezclado(ejercicio: EjercicioBloques): number[] {
  const indices = ejercicio.bloques.map((_, i) => i);
  const semilla = [...ejercicio.id].reduce((s, c) => s + c.charCodeAt(0), 0);
  const mezcla = [...indices].sort((a, b) => ((a * 7 + semilla) % 5) - ((b * 7 + semilla) % 5));
  return mezcla.every((v, i) => v === i) ? [...indices].reverse() : mezcla;
}
