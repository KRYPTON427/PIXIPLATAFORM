/*
 * Banco de preguntas para los exámenes que programa el docente.
 * Cubre los temas del curso: eventos, secuencias, bucles, condicionales, variables y Python.
 */

export interface PreguntaBanco {
  id: string;
  tema: string;
  /** Grados (6 a 11) a los que corresponde por el tema del curso. */
  grados: number[];
  pregunta: string;
  opciones: string[];
  correcta: number;
}

export const BANCO_EXAMEN: PreguntaBanco[] = [
  {
    id: "evento-tecla",
    grados: [6, 7],
    tema: "Eventos",
    pregunta: "Un programa empieza con «al presionar tecla F». ¿Cuándo se ejecuta?",
    opciones: ["Al abrir el proyecto", "Cuando presionas la tecla F", "Cuando termina otro programa"],
    correcta: 1,
  },
  {
    id: "evento-falta",
    grados: [6, 7],
    tema: "Eventos",
    pregunta: "Un programa no tiene bloque amarillo de evento arriba. ¿Qué pasa?",
    opciones: ["Empieza solo", "Nunca empieza", "Empieza dos veces"],
    correcta: 1,
  },
  {
    id: "secuencia-orden",
    grados: [6, 7],
    tema: "Secuencias",
    pregunta: "¿En qué orden se ejecutan los bloques de una pila?",
    opciones: ["De abajo hacia arriba", "Todos al mismo tiempo", "De arriba hacia abajo"],
    correcta: 2,
  },
  {
    id: "bucle-repetir",
    grados: [6, 7],
    tema: "Bucles",
    pregunta: "¿Qué hace «repetir 4 veces» con los bloques que lleva dentro?",
    opciones: ["Los ejecuta una vez", "Los ejecuta cuatro veces seguidas", "Los borra"],
    correcta: 1,
  },
  {
    id: "bucle-siempre",
    grados: [7],
    tema: "Bucles",
    pregunta: "¿Cuándo termina un bloque «por siempre»?",
    opciones: ["Después de 10 vueltas", "Cuando se detiene el programa", "Al llegar al borde"],
    correcta: 1,
  },
  {
    id: "si-condicion",
    grados: [7, 8],
    tema: "Condicionales",
    pregunta: "La edad es 9. En «si edad > 10 entonces decir ¡Grande!», ¿qué pasa?",
    opciones: ["Dice ¡Grande!", "No dice nada", "Dice 9"],
    correcta: 1,
  },
  {
    id: "variable-cambiar",
    grados: [7, 8],
    tema: "Variables",
    pregunta: "Puntos vale 3. Luego «cambiar puntos por 2». ¿Cuánto vale ahora?",
    opciones: ["2", "5", "32"],
    correcta: 1,
  },
  {
    id: "python-print",
    grados: [8, 9],
    tema: "Python",
    pregunta: "¿Qué muestra print(\"Hola\")?",
    opciones: ["Hola", "print", "\"Hola\" con comillas"],
    correcta: 0,
  },
  {
    id: "python-for",
    grados: [8, 9],
    tema: "Python",
    pregunta: "¿Cuántas veces se repite for vez in range(5)?",
    opciones: ["4 veces", "5 veces", "6 veces"],
    correcta: 1,
  },
  {
    id: "python-dos-puntos",
    grados: [8, 9],
    tema: "Python",
    pregunta: "¿Con qué signo termina la línea de un for o de un if?",
    opciones: ["Punto y coma ;", "Dos puntos :", "Coma ,"],
    correcta: 1,
  },
  {
    id: "depurar-primero",
    grados: [6, 7],
    tema: "Depuración",
    pregunta: "El gato debería moverse y no se mueve. ¿Qué revisas primero?",
    opciones: ["Que el programa tenga un bloque de inicio", "El color del escenario", "El nombre del proyecto"],
    correcta: 0,
  },
  {
    id: "lista-posicion",
    tema: "Listas",
    grados: [9, 10],
    pregunta: "En colores = [\"rojo\", \"azul\", \"verde\"], ¿qué es colores[0]?",
    opciones: ["azul", "rojo", "verde"],
    correcta: 1,
  },
  {
    id: "while-fin",
    tema: "Ciclos",
    grados: [9, 10],
    pregunta: "¿Cuándo se detiene un while?",
    opciones: ["Después de 10 vueltas", "Cuando su condición deja de cumplirse", "Nunca"],
    correcta: 1,
  },
  {
    id: "if-else",
    tema: "Condicionales",
    grados: [9, 10],
    pregunta: "En un if con else, ¿cuándo se ejecuta lo que va en el else?",
    opciones: ["Siempre", "Cuando la condición del if es falsa", "Cuando la condición del if es verdadera"],
    correcta: 1,
  },
  {
    id: "funcion-return",
    tema: "Funciones",
    grados: [10, 11],
    pregunta: "¿Para qué sirve return dentro de una función?",
    opciones: ["Para repetir la función", "Para devolver un resultado", "Para borrar la función"],
    correcta: 1,
  },
  {
    id: "math-pi",
    tema: "Matemáticas",
    grados: [10, 11],
    pregunta: "¿Qué librería trae math.pi y math.sqrt?",
    opciones: ["statistics", "math", "random"],
    correcta: 1,
  },
  {
    id: "estadistica-media",
    tema: "Estadística",
    grados: [10, 11],
    pregunta: "¿Cuál es el promedio de 2, 4 y 6?",
    opciones: ["4", "6", "12"],
    correcta: 0,
  },
  {
    id: "estadistica-mediana",
    tema: "Estadística",
    grados: [10, 11],
    pregunta: "¿Cuál es la mediana de 9, 1 y 4?",
    opciones: ["1", "4", "9"],
    correcta: 1,
  },
  {
    id: "pandas-tabla",
    tema: "Datos y tablas",
    grados: [11],
    pregunta: "En pandas, ¿cómo se llama la tabla de filas y columnas?",
    opciones: ["DataFrame", "Lista", "Gráfico"],
    correcta: 0,
  },
  {
    id: "pandas-columna",
    tema: "Datos y tablas",
    grados: [11],
    pregunta: "Si tabla tiene una columna nota, ¿qué devuelve tabla[\"nota\"].mean()?",
    opciones: ["La nota más alta", "El promedio de las notas", "Cuántas notas hay"],
    correcta: 1,
  },
  {
    id: "grafico-tipo",
    tema: "Gráficos",
    grados: [11],
    pregunta: "Con matplotlib, ¿qué función dibuja un gráfico de barras?",
    opciones: ["plt.bar", "plt.pie", "plt.table"],
    correcta: 0,
  },
];

export function preguntaDelBanco(id: string): PreguntaBanco | undefined {
  return BANCO_EXAMEN.find((pregunta) => pregunta.id === id);
}
