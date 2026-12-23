import type { EstadoPaso, Paso, PasoId, ProgresoReto } from "./types";

/** Los cinco pasos de todo reto de Pixi. */
export const PASOS: Paso[] = [
  {
    id: "descomponer",
    numero: 1,
    titulo: "Descomponer",
    resumen: "Responde las 5 preguntas",
    guia: "Antes de tocar un bloque, cuéntame qué debe pasar. Con cinco preguntas ya tienes un plan.",
  },
  {
    id: "ordenar",
    numero: 2,
    titulo: "Ordenar",
    resumen: "Arma el rompecabezas de bloques",
    guia: "Los bloques están sueltos y sobran algunos. Ponlos en orden debajo del bloque de inicio.",
  },
  {
    id: "encontrar-error",
    numero: 3,
    titulo: "Encontrar el error",
    resumen: "Depura el programa",
    guia: "Hay un bloque que no hace lo que debería. Lee el programa con calma y toca el que falla.",
  },
  {
    id: "construir",
    numero: 4,
    titulo: "Construir",
    resumen: "Pásalo a mBlock o MakeCode",
    guia: "Ya tienes el plan y el orden. Ahora constrúyelo tú misma en el editor y pruébalo.",
  },
  {
    id: "modificar",
    numero: 5,
    titulo: "Modificar",
    resumen: "Cambia y comprueba",
    guia: "Cambia un número, una tecla o un bloque, y comprueba qué pasa. Así se aprende de verdad.",
  },
];

/** Las cinco preguntas de «Descomponer». */
export const PREGUNTAS_DESCOMPONER = [
  "¿Qué debe pasar cuando el programa funcione?",
  "¿Qué lo hace empezar? Una tecla, la bandera verde, un botón…",
  "¿Quién actúa? El objeto, el personaje o la tarjeta micro:bit.",
  "¿Qué pasos van primero y cuáles después?",
  "¿Cómo sabrás que funcionó?",
];

export const TOTAL_PASOS = PASOS.length;

export function obtenerPaso(id: string): Paso | undefined {
  return PASOS.find((paso) => paso.id === id);
}

export function esPasoId(valor: string): valor is PasoId {
  return PASOS.some((paso) => paso.id === valor);
}

/** Un reto que la pareja todavía no ha empezado. */
export function progresoVacio(reto: string): ProgresoReto {
  return { reto, pasoActual: 1, estado: "nuevo", completados: [], actualizado: "Sin empezar" };
}

export function estadoDelPaso(paso: Paso, progreso: ProgresoReto): EstadoPaso {
  if (progreso.completados.includes(paso.id)) return "listo";
  if (progreso.estado !== "listo" && paso.numero === progreso.pasoActual) {
    return "en-curso";
  }
  return "pendiente";
}
