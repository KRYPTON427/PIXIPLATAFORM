/*
 * Puntos extra y notas de examen en la escala colombiana de 1,0 a 5,0.
 * Cada punto extra suma una décima a la nota del examen (también puede restar,
 * si arriesgaron y fallaron). El bono va de −1,0 a +1,0 y la nota final queda entre 1,0 y 5,0.
 */

export const NOTA_MINIMA = 1;
export const NOTA_MAXIMA = 5;
/** Lo que vale un punto extra en la nota del examen. */
export const VALOR_PUNTO = 0.1;
export const BONO_MAXIMO = 1;

/** Puntos que da cada tipo de actividad extra. */
export const PUNTOS_NORMAL = 1;
export const PUNTOS_RIESGO = 2;
/** Reto más difícil que Pixi ofrece cuando van ganando: el reto es mayor y también puede restar. */
export const PUNTOS_DESAFIO = 3;

const redondear = (n: number) => Math.round(n * 10) / 10;
const limitar = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Décimas que suman (o restan) los puntos extra a la nota. */
export function bonoDeNota(puntos: number): number {
  if (!Number.isFinite(puntos)) return 0;
  return redondear(limitar(puntos * VALOR_PUNTO, -BONO_MAXIMO, BONO_MAXIMO));
}

/** Nota del examen sin bono: 1,0 si no aciertan nada y 5,0 si aciertan todo. */
export function notaBase(aciertos: number, total: number): number {
  if (total === 0) return NOTA_MINIMA;
  return redondear(NOTA_MINIMA + (NOTA_MAXIMA - NOTA_MINIMA) * (aciertos / total));
}

export function notaFinal(base: number, puntos: number): number {
  return redondear(limitar(base + bonoDeNota(puntos), NOTA_MINIMA, NOTA_MAXIMA));
}

/** 4.2 → «4,2». */
export function formatoNota(nota: number): string {
  return nota.toFixed(1).replace(".", ",");
}

/** Puntos → «+0,3» o «−0,2», lo que suman a la nota. */
export function formatoBono(puntos: number): string {
  const bono = bonoDeNota(puntos);
  const signo = bono > 0 ? "+" : bono < 0 ? "−" : "";
  return `${signo}${formatoNota(Math.abs(bono))}`;
}

const EVENTO_ABRIR_CHAT = "pixi:abrir-chat";

/** Abre el chat de Pixi desde cualquier parte del panel, por ejemplo la tarjeta de la barra lateral. */
export function abrirChatPixi() {
  window.dispatchEvent(new Event(EVENTO_ABRIR_CHAT));
}

export function alPedirChat(oyente: () => void): () => void {
  window.addEventListener(EVENTO_ABRIR_CHAT, oyente);
  return () => window.removeEventListener(EVENTO_ABRIR_CHAT, oyente);
}
