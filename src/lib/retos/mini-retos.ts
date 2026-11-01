import { bandera, bloque, bloqueC, condicion, entrada, menu, sombrero } from "./bloques";
import type { Bloque } from "./types";

/*
 * Actividades extra del chat de Pixi: un bug pequeño para encontrar en bloques o en Python.
 * Las normales dan 1 punto extra y se pueden intentar otra vez.
 * Las de «arriesgar nota» son más difíciles, tienen un solo intento y dan +2 o −2.
 * Cada punto extra vale una décima en la nota del próximo examen (ver puntos-extra.ts).
 */

export type VisualMiniReto =
  | { tipo: "bloques"; programa: Bloque[] }
  | { tipo: "python"; codigo: string };

export interface MiniReto {
  id: string;
  pregunta: string;
  visual: VisualMiniReto;
  opciones: string[];
  correcta: number;
  /** Lo que Pixi dice si la respuesta no es correcta. */
  pista: string;
  /** Lo que Pixi explica cuando aciertan. */
  explicacion: string;
  /** Reto difícil de un solo intento: +2 si aciertan, −2 si fallan. */
  riesgo?: boolean;
  /** Grados (6 a 11) a los que les corresponde por el tema del curso. */
  grados: number[];
}

export const MINI_RETOS: MiniReto[] = [
  {
    id: "saludo-largo",
    grados: [6, 7],
    pregunta: "Pixi quería saludar 2 segundos, pero se queda hablando muchísimo. ¿Qué número está mal?",
    visual: {
      tipo: "bloques",
      programa: [
        sombrero("eventos", "al presionar", bandera),
        bloque("apariencia", "decir", entrada("¡Hola!"), "por", entrada("200"), "segundos"),
      ],
    },
    opciones: ["El 200", "No hay ningún número mal", "Falta otro bloque decir"],
    correcta: 0,
    pista: "Lee otra vez cuántos segundos dice el bloque morado.",
    explicacion: "200 segundos son más de tres minutos. Con 2 segundos el saludo dura lo justo.",
  },
  {
    id: "sin-inicio",
    grados: [6, 7],
    pregunta: "Este programa nunca empieza, aunque presionen la bandera. ¿Qué le falta?",
    visual: {
      tipo: "bloques",
      programa: [
        bloque("movimiento", "mover", entrada("10"), "pasos"),
        bloque("apariencia", "decir", entrada("¡Listo!")),
      ],
    },
    opciones: ["Más pasos", "Un bloque amarillo de evento arriba", "Otro bloque decir"],
    correcta: 1,
    pista: "Piensa en qué bloque le dice al programa cuándo empezar.",
    explicacion: "Sin un bloque de evento, como «al presionar bandera», nadie le dice al programa que arranque.",
  },
  {
    id: "cuadrado-recto",
    grados: [6, 7, 8],
    pregunta: "Debía dibujar un cuadrado y solo avanza en línea recta. ¿Qué falta dentro del repetir?",
    visual: {
      tipo: "bloques",
      programa: [
        sombrero("eventos", "al presionar", bandera),
        bloqueC("control", ["repetir", entrada("4"), "veces"], [
          bloque("movimiento", "mover", entrada("50"), "pasos"),
        ]),
      ],
    },
    opciones: ["Un bloque girar 90 grados", "Un bloque esperar", "Un bloque decir"],
    correcta: 0,
    pista: "Un cuadrado tiene esquinas. ¿Qué hace falta en cada esquina?",
    explicacion: "En cada esquina hay que girar 90 grados. Mover y girar, cuatro veces, dibuja el cuadrado.",
  },
  {
    id: "python-dos-puntos",
    grados: [8, 9],
    pregunta: "Este Python da error. ¿Qué le falta al final de la primera línea?",
    visual: {
      tipo: "python",
      codigo: `for vez in range(3)
    print("¡Salto!")`,
    },
    opciones: ["Dos puntos :", "Un paréntesis )", "Una coma ,"],
    correcta: 0,
    pista: "En Python, las líneas que abren un grupo, como for e if, terminan con un signo especial.",
    explicacion: "Las líneas con for o if terminan en dos puntos. Así Python sabe que lo de abajo va dentro.",
  },
  {
    id: "python-comillas",
    grados: [8, 9],
    pregunta: "Debía mostrar el número 1, pero muestra la palabra puntos. ¿Qué hay que cambiar?",
    visual: {
      tipo: "python",
      codigo: `puntos = 0
puntos = puntos + 1
print("puntos")`,
    },
    opciones: ["Cambiar 0 por 1", "Quitar las comillas de puntos", "Borrar la segunda línea"],
    correcta: 1,
    pista: "Mira la última línea. ¿Qué pasa con las palabras que van entre comillas?",
    explicacion: "Entre comillas es un texto. Sin comillas, Python usa la variable y muestra su valor: 1.",
  },
  {
    id: "orden-esconder",
    grados: [6, 7],
    pregunta: "El animal debía aparecer y luego saludar, pero saluda escondido. ¿Qué bloque está fuera de orden?",
    visual: {
      tipo: "bloques",
      programa: [
        sombrero("eventos", "al presionar", bandera),
        bloque("apariencia", "decir", entrada("¡Hola!"), "por", entrada("2"), "segundos"),
        bloque("apariencia", "mostrar"),
      ],
    },
    opciones: ["El bloque mostrar debe ir antes de decir", "Falta otro bloque decir", "El bloque decir sobra"],
    correcta: 0,
    pista: "Ordena lo que pasa primero y lo que pasa después.",
    explicacion: "Primero se muestra y después saluda. El orden de los bloques es el orden en que pasan las cosas.",
  },
  {
    id: "riesgo-bucle",
    grados: [8, 9],
    riesgo: true,
    pregunta: "¿Cuántas veces sale «¡Hola!» en la pantalla?",
    visual: {
      tipo: "python",
      codigo: `for vez in range(3):
    print("¡Hola!")
print("¡Hola!")`,
    },
    opciones: ["3 veces", "4 veces", "1 vez"],
    correcta: 1,
    pista: "La última línea no tiene espacios al inicio: está fuera del for.",
    explicacion: "El for lo dice 3 veces y la última línea, que está afuera, lo dice una vez más: 4 en total.",
  },
  {
    id: "riesgo-variable",
    grados: [8, 9, 10],
    riesgo: true,
    pregunta: "¿Qué número muestra este programa al final?",
    visual: {
      tipo: "python",
      codigo: `puntos = 5
puntos = puntos - 2
puntos = puntos + 4
print(puntos)`,
    },
    opciones: ["7", "11", "3"],
    correcta: 0,
    pista: "Ve línea por línea: empieza en 5, luego resta 2 y luego suma 4.",
    explicacion: "5 menos 2 es 3, y 3 más 4 es 7.",
  },
  {
    id: "riesgo-si",
    grados: [6, 7],
    riesgo: true,
    pregunta: "La edad es 9. ¿Qué dice el gato?",
    visual: {
      tipo: "bloques",
      programa: [
        sombrero("eventos", "al presionar", bandera),
        bloque("variables", "fijar", menu("edad"), "a", entrada("9")),
        bloqueC("control", ["si", condicion("edad > 10"), "entonces"], [
          bloque("apariencia", "decir", entrada("¡Grande!")),
        ]),
      ],
    },
    opciones: ["¡Grande!", "No dice nada", "9"],
    correcta: 1,
    pista: "9 no es mayor que 10, así que lo de adentro del si no pasa.",
    explicacion: "Como 9 no es mayor que 10, el bloque si no deja pasar al decir. El gato se queda callado.",
  },
  {
    id: "riesgo-repetir",
    grados: [6, 7],
    riesgo: true,
    pregunta: "¿Cuántos pasos camina el gato en total?",
    visual: {
      tipo: "bloques",
      programa: [
        sombrero("eventos", "al presionar", bandera),
        bloqueC("control", ["repetir", entrada("3"), "veces"], [
          bloque("movimiento", "mover", entrada("10"), "pasos"),
        ]),
        bloque("movimiento", "mover", entrada("5"), "pasos"),
      ],
    },
    opciones: ["15 pasos", "35 pasos", "30 pasos"],
    correcta: 1,
    pista: "Dentro del repetir camina 10 tres veces. Luego, afuera, camina 5 más.",
    explicacion: "10 por 3 son 30, y luego 5 más: 35 pasos.",
  },
  {
    id: "lista-indice",
    grados: [9, 10],
    pregunta: "¿Qué color muestra el programa? Recuerden que Python cuenta desde 0.",
    visual: {
      tipo: "python",
      codigo: `colores = ["rojo", "azul", "verde"]
print(colores[1])`,
    },
    opciones: ["rojo", "azul", "verde"],
    correcta: 1,
    pista: "La posición 0 es rojo. ¿Cuál es la posición 1?",
    explicacion: "Las listas empiezan en 0: rojo es 0, azul es 1 y verde es 2.",
  },
  {
    id: "lista-len",
    grados: [9, 10],
    pregunta: "¿Qué número muestra len(notas)?",
    visual: {
      tipo: "python",
      codigo: `notas = [4, 5, 3, 5]
print(len(notas))`,
    },
    opciones: ["5", "4", "17"],
    correcta: 1,
    pista: "len no suma los números: cuenta cuántos hay en la lista.",
    explicacion: "len cuenta los elementos de la lista. Hay 4 notas.",
  },
  {
    id: "funcion-doble",
    grados: [10, 11],
    pregunta: "¿Qué muestra este programa?",
    visual: {
      tipo: "python",
      codigo: `def doble(n):
    return n * 2

print(doble(4))`,
    },
    opciones: ["4", "8", "n * 2"],
    correcta: 1,
    pista: "La función recibe 4 y devuelve el número multiplicado por 2.",
    explicacion: "doble(4) devuelve 4 por 2, que es 8.",
  },
  {
    id: "math-raiz",
    grados: [10, 11],
    pregunta: "La librería math tiene sqrt, la raíz cuadrada. ¿Qué muestra?",
    visual: {
      tipo: "python",
      codigo: `import math
print(math.sqrt(25))`,
    },
    opciones: ["5.0", "12.5", "625"],
    correcta: 0,
    pista: "¿Qué número multiplicado por sí mismo da 25?",
    explicacion: "La raíz cuadrada de 25 es 5. Python la muestra como 5.0 porque es un número decimal.",
  },
  {
    id: "estadistica-promedio",
    grados: [10, 11],
    pregunta: "statistics.mean calcula el promedio. ¿Cuánto da?",
    visual: {
      tipo: "python",
      codigo: `import statistics
print(statistics.mean([3, 4, 5]))`,
    },
    opciones: ["12", "4", "5"],
    correcta: 1,
    pista: "Sumen los tres números y divídanlos entre 3.",
    explicacion: "3 más 4 más 5 es 12, y 12 entre 3 es 4.",
  },
  {
    id: "pandas-maximo",
    grados: [11],
    pregunta: "Con pandas armamos una tabla de notas. ¿Qué muestra la última línea?",
    visual: {
      tipo: "python",
      codigo: `import pandas as pd
tabla = pd.DataFrame({"nota": [3, 5, 4]})
print(tabla["nota"].max())`,
    },
    opciones: ["3", "5", "12"],
    correcta: 1,
    pista: "max busca el valor más grande de la columna nota.",
    explicacion: "max devuelve la nota más alta de la columna: 5.",
  },
  {
    id: "grafico-barras",
    grados: [11],
    pregunta: "¿Qué tipo de gráfico dibuja este programa?",
    visual: {
      tipo: "python",
      codigo: `import matplotlib.pyplot as plt
plt.bar(["701", "702"], [4.2, 3.8])
plt.show()`,
    },
    opciones: ["Un gráfico de barras", "Un gráfico de torta", "Una tabla"],
    correcta: 0,
    pista: "bar en inglés significa barra.",
    explicacion: "plt.bar dibuja barras: una por curso, tan altas como su promedio.",
  },
  {
    id: "riesgo-while",
    grados: [9, 10, 11],
    riesgo: true,
    pregunta: "¿Qué número muestra al final?",
    visual: {
      tipo: "python",
      codigo: `n = 1
while n < 10:
    n = n * 2
print(n)`,
    },
    opciones: ["8", "16", "10"],
    correcta: 1,
    pista: "n va 1, 2, 4, 8... y el while se detiene cuando n ya no es menor que 10.",
    explicacion: "n pasa por 1, 2, 4, 8 y 16. Con 16 ya no es menor que 10, así que muestra 16.",
  },
  {
    id: "riesgo-funcion",
    grados: [10, 11],
    riesgo: true,
    pregunta: "¿Qué muestra este programa?",
    visual: {
      tipo: "python",
      codigo: `def sumar(a, b):
    return a + b

print(sumar(2, 3) * 2)`,
    },
    opciones: ["10", "8", "7"],
    correcta: 0,
    pista: "Primero se resuelve sumar(2, 3) y luego ese resultado se multiplica por 2.",
    explicacion: "sumar(2, 3) da 5, y 5 por 2 es 10.",
  },
  {
    id: "riesgo-mediana",
    grados: [10, 11],
    riesgo: true,
    pregunta: "La mediana es el valor del medio al ordenar. ¿Cuánto da?",
    visual: {
      tipo: "python",
      codigo: `import statistics
print(statistics.median([9, 1, 4]))`,
    },
    opciones: ["1", "4", "9"],
    correcta: 1,
    pista: "Ordénenlos de menor a mayor y miren el del medio.",
    explicacion: "Ordenados quedan 1, 4 y 9. El del medio es 4.",
  },
  {
    id: "riesgo-pandas",
    grados: [11],
    riesgo: true,
    pregunta: "¿Cuántas filas tienen nota de 4 o más?",
    visual: {
      tipo: "python",
      codigo: `import pandas as pd
tabla = pd.DataFrame({"nota": [3, 5, 4, 2]})
print(len(tabla[tabla["nota"] >= 4]))`,
    },
    opciones: ["1", "2", "3"],
    correcta: 1,
    pista: "Busquen en la lista las notas que son 4 o más.",
    explicacion: "Solo 5 y 4 son 4 o más: 2 filas.",
  },
];
