/*
 * Lo que dice Pixi según lo que pasa. El tono es el de una compañera:
 * reconoce el esfuerzo, nombra lo que falta y propone el siguiente paso.
 */

export const MENSAJES = {
  exito: [
    "¡Lo lograste! Pensaste antes de programar y se notó.",
    "¡Eso es! Tu plan y tus bloques dijeron lo mismo.",
  ],
  casi: [
    "Casi. Vuelve a tu plan: ¿qué paso va antes y cuál después?",
    "Estás cerca. Lee el programa en voz baja, bloque por bloque.",
  ],
  fallo: [
    "No pasa nada: equivocarse también enseña. Pausa, respira y vuelve a mirar.",
    "Todavía no. ¿Qué debería pasar primero? Empieza por ahí.",
  ],
  sinAyudas: "Se acabaron las ayudas. Responde dos preguntas de tu nivel y recuperas una.",
  ayudaRecuperada: "¡Recuperaste una ayuda! Úsala cuando de verdad la necesites.",
  examenFallido: "Esta vez no. Repasa el programa y vuelve a intentar el examen cuando quieras.",
  pausa: "Pausa para pensar: antes de tocar un bloque, di en voz baja qué debería pasar y en qué orden.",
  sinPlan: "Todavía no escribiste tu plan. Vuelve al paso 1: pensar primero hace que los bloques salgan solos.",
} as const;

export function mensajeDe(lista: readonly string[], semilla: number): string {
  return lista[Math.abs(semilla) % lista.length];
}

/** Mensaje de meta: cuánto sacaste frente a cuánto era el objetivo. */
export function mensajeMeta(intentos: number, objetivo: number, cumplida: boolean): string {
  if (cumplida) {
    return intentos === 1
      ? `¡Meta cumplida a la primera! Objetivo: ${objetivo} ${objetivo === 1 ? "intento" : "intentos"}.`
      : `¡Meta cumplida! Lo lograste en ${intentos} intentos; el objetivo era ${objetivo}.`;
  }
  return `Lo lograste en ${intentos} intentos; la meta era ${objetivo}. Inténtalo otra vez: cada intento te enseña algo.`;
}
