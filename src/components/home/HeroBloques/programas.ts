import { bandera, bloque, bloqueC, condicion, entrada, menu, sombrero } from "@/lib/retos/bloques";
import type { Bloque } from "@/lib/retos/types";

/**
 * Programas cortos de la Home: el mismo programa en bloques de mBlock y en Python real.
 * El Python funciona al copiarlo y es fácil de leer para niñas pequeñas:
 * solo print, variables, for e if, sin importar módulos.
 */
export interface ProgramaHero {
  bloques: Bloque[];
  python: string;
}

export const PROGRAMAS_HERO: ProgramaHero[] = [
  {
    bloques: [
      sombrero("eventos", "al presionar", bandera),
      bloque("apariencia", "decir", entrada("¡Hola!")),
      bloque("apariencia", "decir", entrada("¡Soy Pixi!")),
    ],
    python: `print("¡Hola!")
print("¡Soy Pixi!")`,
  },
  {
    bloques: [
      sombrero("eventos", "al presionar", bandera),
      bloque("variables", "fijar", menu("nombre"), "a", entrada("Ana")),
      bloque("apariencia", "decir", entrada("Hola Ana")),
    ],
    python: `nombre = "Ana"
print("Hola", nombre)`,
  },
  {
    bloques: [
      sombrero("eventos", "al presionar", bandera),
      bloqueC("control", ["repetir", entrada("3"), "veces"], [
        bloque("apariencia", "decir", entrada("¡Salto!")),
      ]),
    ],
    python: `for vez in range(3):
    print("¡Salto!")`,
  },
  {
    bloques: [
      sombrero("eventos", "al presionar", bandera),
      bloque("variables", "fijar", menu("puntos"), "a", entrada("0")),
      bloque("variables", "cambiar", menu("puntos"), "por", entrada("1")),
      bloque("apariencia", "decir", entrada("puntos")),
    ],
    python: `puntos = 0
puntos = puntos + 1
print(puntos)`,
  },
  {
    bloques: [
      sombrero("eventos", "al presionar", bandera),
      bloqueC("control", ["repetir", entrada("2"), "veces"], [
        bloque("apariencia", "decir", entrada("¡Hola!")),
      ]),
      bloque("apariencia", "decir", entrada("¡Listo!")),
    ],
    python: `for vez in range(2):
    print("¡Hola!")
print("¡Listo!")`,
  },
  {
    bloques: [
      sombrero("eventos", "al presionar", bandera),
      bloque("variables", "fijar", menu("edad"), "a", entrada("12")),
      bloqueC("control", ["si", condicion("edad > 10"), "entonces"], [
        bloque("apariencia", "decir", entrada("¡Sé programar!")),
      ]),
    ],
    python: `edad = 12
if edad > 10:
    print("¡Sé programar!")`,
  },
];
