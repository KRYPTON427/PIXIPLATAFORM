import type { Nivel, PreguntaExamen } from "./types";

export interface InfoNivel {
  id: Nivel;
  numero: number;
  nombre: string;
  descripcion: string;
}

/** Los seis niveles de complejidad, de menor a mayor. */
export const NIVELES: InfoNivel[] = [
  { id: "simple", numero: 1, nombre: "Simple", descripcion: "Secuencias cortas: un evento y dos o tres bloques." },
  { id: "basico", numero: 2, nombre: "Básico", descripcion: "Secuencias con valores: tiempos, posiciones y textos." },
  { id: "basico-medio", numero: 3, nombre: "Básico medio", descripcion: "Variables sencillas y eventos distintos." },
  { id: "medio", numero: 4, nombre: "Medio", descripcion: "Varios pasos encadenados con pausas y repeticiones." },
  { id: "intermedio", numero: 5, nombre: "Intermedio", descripcion: "Bucles con sonido, disfraces y tiempos." },
  { id: "dificil", numero: 6, nombre: "Difícil", descripcion: "Bucles infinitos y bloques que dependen de otros." },
];

export function infoNivel(id: Nivel): InfoNivel {
  return NIVELES.find((nivel) => nivel.id === id) ?? NIVELES[0];
}

export type Percepcion = "bajo" | "medio" | "alto";

export const PERCEPCIONES: { id: Percepcion; titulo: string; detalle: string }[] = [
  { id: "bajo", titulo: "Estoy empezando", detalle: "Casi no he usado bloques." },
  { id: "medio", titulo: "Algo sé", detalle: "He armado programas sencillos." },
  { id: "alto", titulo: "Me siento segura", detalle: "Uso bucles y variables sin problema." },
];

/** Prueba corta de entrada: tres preguntas sobre bloques. */
export const PRUEBA_INICIAL: PreguntaExamen[] = [
  {
    pregunta: "Un programa empieza con «al presionar tecla F». ¿Cuándo se ejecuta?",
    opciones: ["Al abrir el proyecto", "Cuando presionas la tecla F", "Cuando termina otro programa"],
    correcta: 1,
  },
  {
    pregunta: "¿Qué hace el bloque «repetir 4 veces» con los bloques que lleva dentro?",
    opciones: ["Los ejecuta una sola vez", "Los ejecuta cuatro veces seguidas", "Los borra después de cuatro segundos"],
    correcta: 1,
  },
  {
    pregunta: "El gato debería moverse y no se mueve. ¿Qué revisas primero?",
    opciones: ["Que el programa tenga un bloque de inicio", "El color del escenario", "El nombre del proyecto"],
    correcta: 0,
  },
];

/**
 * Nivel recomendado según los aciertos de la prueba y cómo se sentía la estudiante.
 * El resultado de la prueba manda; la percepción solo matiza el mensaje.
 */
export function recomendarNivel(aciertos: number, percepcion: Percepcion): { nivel: Nivel; mensaje: string } {
  const esperado: Record<Percepcion, Nivel> = { bajo: "simple", medio: "basico-medio", alto: "intermedio" };
  const porAciertos: Nivel[] = ["simple", "basico", "basico-medio", "medio"];
  const nivel = porAciertos[Math.min(aciertos, porAciertos.length - 1)];
  const info = infoNivel(nivel);
  const bajaExpectativa = infoNivel(esperado[percepcion]).numero > info.numero;

  if (bajaExpectativa) {
    return {
      nivel,
      mensaje: `Lo siento, creo que debemos mejorar un poco más. Te recomiendo el nivel ${info.nombre} para continuar: ahí vas a afianzar lo que necesitas.`,
    };
  }
  if (aciertos === PRUEBA_INICIAL.length) {
    return {
      nivel,
      mensaje: `¡Muy bien! Respondiste todo. Empieza en el nivel ${info.nombre} y sube cuando cumplas las metas.`,
    };
  }
  return {
    nivel,
    mensaje: `Buen comienzo. Te recomiendo el nivel ${info.nombre}: es justo donde puedes crecer sin frustrarte.`,
  };
}
