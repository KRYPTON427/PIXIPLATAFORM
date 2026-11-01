import type { Nivel } from "@/lib/retos/types";

/*
 * Actividades de Python por niveles, de lo más simple (print) a datos, tablas,
 * estadística, matemáticas y gráficos con pandas, statistics, math y matplotlib.
 * Cada una dice qué hacer, trae un código para empezar y cómo se comprueba.
 */

export interface ComprobacionPython {
  /** Textos que deben aparecer en lo que muestra el programa. */
  salidaIncluye?: string[];
  /** Cantidad mínima de líneas que debe mostrar. */
  minLineas?: number;
  /** El programa debe dibujar al menos un gráfico. */
  figura?: boolean;
}

export interface ActividadPython {
  id: string;
  nivel: Nivel;
  titulo: string;
  tema: string;
  /** Librería que se practica, si hay. */
  libreria?: string;
  /** Lo que tienen que lograr, en una o dos frases. */
  objetivo: string;
  /** Idea clave del tema, corta. */
  concepto: string;
  codigoInicial: string;
  comprobar: ComprobacionPython;
  /** Lo que se les dice si todavía no cumplen el objetivo. */
  pista: string;
}

export const ACTIVIDADES_PYTHON: ActividadPython[] = [
  {
    id: "hola-mundo",
    nivel: "simple",
    titulo: "Hola, mundo",
    tema: "Mostrar texto",
    objetivo: "Hagan que el programa muestre «¡Hola, mundo!» y, en otra línea, sus dos nombres.",
    concepto: "print muestra en pantalla lo que va entre paréntesis. El texto va entre comillas.",
    codigoInicial: `print("¡Hola, mundo!")
# Escriban abajo otro print con sus nombres
`,
    comprobar: { salidaIncluye: ["¡Hola, mundo!"], minLineas: 2 },
    pista: "Agreguen una segunda línea: print(\"Ana y Laura\"), con sus nombres.",
  },
  {
    id: "presentacion",
    nivel: "simple",
    titulo: "Nos presentamos",
    tema: "Variables",
    objetivo: "Guarden su edad en la variable edad y muestren «Tenemos 12 años» usando la variable.",
    concepto: "Una variable guarda un dato con un nombre. Se puede usar muchas veces.",
    codigoInicial: `nombre = "Ana"
edad = 12
print("Me llamo", nombre)
# Muestren su edad con la variable edad
`,
    comprobar: { salidaIncluye: ["años"] },
    pista: "Prueben con print(\"Tenemos\", edad, \"años\").",
  },
  {
    id: "minutos",
    nivel: "basico",
    titulo: "¿Cuántos minutos?",
    tema: "Operaciones",
    objetivo: "Calculen cuántos minutos hay en 3 horas y muéstrenlo.",
    concepto: "Python sabe sumar +, restar -, multiplicar * y dividir /.",
    codigoInicial: `horas = 3
minutos = horas * 0
print("En", horas, "horas hay", minutos, "minutos")
`,
    comprobar: { salidaIncluye: ["180"] },
    pista: "Una hora tiene 60 minutos. ¿Por qué número deben multiplicar?",
  },
  {
    id: "tienda",
    nivel: "basico",
    titulo: "La tienda escolar",
    tema: "Operaciones",
    objetivo: "Tres empanadas cuestan 2500 cada una. Calculen el total y muestren «Total: 7500».",
    concepto: "Pueden guardar el resultado de una cuenta en una variable nueva.",
    codigoInicial: `precio = 2500
cantidad = 3
total = 0
print("Total:", total)
`,
    comprobar: { salidaIncluye: ["7500"] },
    pista: "El total es precio por cantidad: total = precio * cantidad.",
  },
  {
    id: "aprobo",
    nivel: "basico-medio",
    titulo: "¿Aprobó?",
    tema: "Decisiones con if",
    objetivo: "Cambien la nota a 2.5 y completen el else para que muestre «Debe recuperar».",
    concepto: "if revisa una condición. Si es falsa, Python hace lo que hay en el else.",
    codigoInicial: `nota = 4.0
if nota >= 3.0:
    print("Aprobó")
else:
    print("...")
`,
    comprobar: { salidaIncluye: ["Debe recuperar"] },
    pista: "Pongan nota = 2.5 y cambien el texto del else.",
  },
  {
    id: "tabla-7",
    nivel: "basico-medio",
    titulo: "La tabla del 7",
    tema: "Repetir con for",
    objetivo: "Muestren la tabla del 7 del 1 al 10. La última línea debe ser «7 x 10 = 70».",
    concepto: "for repite las líneas de adentro. range(1, 11) cuenta del 1 al 10.",
    codigoInicial: `for numero in range(1, 4):
    print(7, "x", numero, "=", 7 * numero)
`,
    comprobar: { salidaIncluye: ["7 x 10 = 70"] },
    pista: "range(1, 4) llega hasta 3. ¿Qué número va en vez del 4 para llegar al 10?",
  },
  {
    id: "notas-lista",
    nivel: "medio",
    titulo: "Notas del curso",
    tema: "Listas",
    objetivo: "Muestren la nota más alta y la más baja de la lista con max y min.",
    concepto: "Una lista guarda varios datos entre corchetes. max y min buscan el mayor y el menor.",
    codigoInicial: `notas = [4.5, 3.0, 5.0, 2.5, 4.0]
print("Hay", len(notas), "notas")
# Muestren la más alta y la más baja
`,
    comprobar: { salidaIncluye: ["5.0", "2.5"] },
    pista: "Prueben print(\"La más alta:\", max(notas)) y hagan lo mismo con min.",
  },
  {
    id: "area",
    nivel: "medio",
    titulo: "Área de un rectángulo",
    tema: "Funciones",
    objetivo: "Completen la función para que devuelva base por altura. area(4, 5) debe dar 20.",
    concepto: "def crea una función. return devuelve el resultado para usarlo después.",
    codigoInicial: `def area(base, altura):
    return 0

print("El área es", area(4, 5))
`,
    comprobar: { salidaIncluye: ["20"] },
    pista: "Cambien el 0 del return por base * altura.",
  },
  {
    id: "circulo",
    nivel: "intermedio",
    titulo: "El área del círculo",
    tema: "Matemáticas",
    libreria: "math",
    objetivo: "Con math.pi, calculen el área de un círculo de radio 3 y muéstrenla redondeada: 28.27.",
    concepto: "La librería math trae pi, raíces (sqrt) y más. Se usa con import math.",
    codigoInicial: `import math

radio = 3
area = 0
print("Área:", round(area, 2))
`,
    comprobar: { salidaIncluye: ["28.27"] },
    pista: "El área es pi por radio al cuadrado: math.pi * radio ** 2.",
  },
  {
    id: "estadistica",
    nivel: "intermedio",
    titulo: "Estadística del curso",
    tema: "Estadística",
    libreria: "statistics",
    objetivo: "Muestren el promedio, la mediana y la moda de las notas.",
    concepto: "statistics.mean es el promedio, median el valor del medio y mode el que más se repite.",
    codigoInicial: `import statistics

notas = [4, 3, 5, 4, 2]
print("Promedio:", statistics.mean(notas))
# Agreguen la mediana y la moda
`,
    comprobar: { salidaIncluye: ["3.6", "Mediana", "Moda"] },
    pista: "Usen print(\"Mediana:\", statistics.median(notas)) y lo mismo con mode.",
  },
  {
    id: "tabla-pandas",
    nivel: "dificil",
    titulo: "Tabla de notas con pandas",
    tema: "Datos y tablas",
    libreria: "pandas",
    objetivo: "Muestren la tabla y el promedio de la columna nota redondeado: 3.83.",
    concepto: "pandas guarda datos en tablas (DataFrame). Cada columna se usa con tabla[\"nombre\"].",
    codigoInicial: `import pandas as pd

tabla = pd.DataFrame({
    "estudiante": ["Ana", "Laura", "Sara", "Danna"],
    "nota": [4.2, 3.5, 2.8, 4.8],
})
print(tabla)
# Muestren el promedio de la columna nota
`,
    comprobar: { salidaIncluye: ["3.83"] },
    pista: "Prueben print(round(tabla[\"nota\"].mean(), 2)).",
  },
  {
    id: "grafico-barras",
    nivel: "dificil",
    titulo: "Gráfico de barras",
    tema: "Gráficos",
    libreria: "matplotlib",
    objetivo: "Dibujen un gráfico de barras con el promedio de cada curso y pónganle título.",
    concepto: "matplotlib dibuja gráficos. plt.bar hace barras y plt.title les pone título.",
    codigoInicial: `import matplotlib.pyplot as plt

cursos = ["701", "702", "703"]
promedios = [4.2, 3.8, 4.5]
# Dibujen las barras y el título
plt.show()
`,
    comprobar: { figura: true },
    pista: "Antes de plt.show() escriban plt.bar(cursos, promedios) y plt.title(\"Promedios\").",
  },
];

export function actividadPython(id: string): ActividadPython | undefined {
  return ACTIVIDADES_PYTHON.find((actividad) => actividad.id === id);
}

/** Revisa si lo que mostró el programa cumple el objetivo. Devuelve lo que falta, o null si está bien. */
export function revisarActividad(
  actividad: ActividadPython,
  salida: string,
  figuras: number,
): string | null {
  const { salidaIncluye = [], minLineas, figura } = actividad.comprobar;
  if (figura && figuras === 0) return "Todavía no aparece ningún gráfico.";
  const falta = salidaIncluye.find((texto) => !salida.includes(texto));
  if (falta) return `El programa todavía no muestra «${falta}».`;
  const lineas = salida.split("\n").filter((l) => l.trim() !== "").length;
  if (minLineas && lineas < minLineas) return `El programa debe mostrar al menos ${minLineas} líneas.`;
  return null;
}

/** Ejemplos para el espacio libre: uno por librería. */
export const EJEMPLOS_LIBRERIAS = [
  {
    libreria: "math",
    descripcion: "Matemáticas: pi, raíces y potencias",
    codigo: `import math

print("Pi:", round(math.pi, 4))
print("Raíz de 81:", math.sqrt(81))
print("2 a la 10:", 2 ** 10)
`,
  },
  {
    libreria: "random",
    descripcion: "Números al azar, como un dado",
    codigo: `import random

for tiro in range(5):
    print("Dado:", random.randint(1, 6))
`,
  },
  {
    libreria: "statistics",
    descripcion: "Promedio, mediana y moda",
    codigo: `import statistics

datos = [3, 5, 4, 4, 2, 5, 4]
print("Promedio:", round(statistics.mean(datos), 2))
print("Mediana:", statistics.median(datos))
print("Moda:", statistics.mode(datos))
`,
  },
  {
    libreria: "numpy",
    descripcion: "Cuentas con muchos números a la vez",
    codigo: `import numpy as np

notas = np.array([4.2, 3.5, 2.8, 4.8])
print("Más 0.2:", notas + 0.2)
print("Promedio:", notas.mean().round(2))
`,
  },
  {
    libreria: "pandas",
    descripcion: "Tablas de datos",
    codigo: `import pandas as pd

tabla = pd.DataFrame({
    "curso": ["701", "702", "703"],
    "estudiantes": [28, 30, 27],
})
print(tabla)
print("Total:", tabla["estudiantes"].sum())
`,
  },
  {
    libreria: "matplotlib",
    descripcion: "Gráficos de barras, líneas y tortas",
    codigo: `import matplotlib.pyplot as plt

dias = ["Lu", "Ma", "Mi", "Ju", "Vi"]
pasos = [8, 12, 18, 6, 10]
plt.plot(dias, pasos, marker="o", color="#8652FD")
plt.title("Pasos de la semana")
plt.show()
`,
  },
];
