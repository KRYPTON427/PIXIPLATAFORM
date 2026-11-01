/*
 * Geometría de los bloques, tomada de tools/laberinto/bloques.js del diagnóstico:
 * las medidas salen de las imágenes de referencia de mBlock / Scratch 3.
 * 1 unidad = 1 px CSS.
 */
import type { CategoriaBloque } from "@/lib/retos/types";

export const GEOM = {
  tam: 17, // tamaño de letra
  linea: 6, // línea base: centro de la fila + esto
  trazo: 1, // grosor del borde
  margen: 3, // margen alrededor del dibujo
  alto: 48, // alto de un bloque de pila
  anchoMin: 96, // ancho mínimo de un bloque de pila
  anchoMinSombrero: 120,
  cupula: 20, // alto de la cúpula de un sombrero
  padIzq: 14.3, // del borde izquierdo al primer texto
  padDer: 14.3, // del último texto al borde derecho
  padDerCampo: 14, // del último óvalo o desplegable al borde derecho
  sep: 8.7, // entre elementos de una fila
  padFila: 8, // aire arriba y abajo de un campo dentro de la fila
  radio: 4, // radio de las esquinas
  ovalo: { alto: 32, anchoMin: 44, pad: 12 },
  campo: { alto: 32, padIzq: 14.05, padDer: 10.85, gapFlecha: 9.5 },
  flecha: { a: 4.95, sw: 2.1 },
  bandera: 26,
  pestana: 8, // lo que sobresale la lengüeta por debajo
  brazo: 16, // ancho del brazo izquierdo de un bloque C
  brazoInf: 32, // alto del brazo inferior de un bloque C
  bocaMin: 24, // alto de la boca vacía de un bloque C
  hexagono: { alto: 40, pad: 17 },
} as const;

export interface ColorBloque {
  fill: string;
  campo: string;
  stroke: string;
}

/** Colores de mBlock: relleno, campo desplegable y borde. */
export const COLORES: Record<CategoriaBloque, ColorBloque> = {
  eventos: { fill: "#FFBF00", campo: "#E6AC00", stroke: "#CC9900" },
  apariencia: { fill: "#9966FF", campo: "#855CD6", stroke: "#774DCB" },
  movimiento: { fill: "#4C97FF", campo: "#4280D7", stroke: "#3373CC" },
  control: { fill: "#FFAB19", campo: "#EC9C13", stroke: "#CF8B17" },
  sonido: { fill: "#CF63CF", campo: "#C94FC9", stroke: "#BD42BD" },
  sensores: { fill: "#5CB1D6", campo: "#47A6CE", stroke: "#2E8EB8" },
  variables: { fill: "#FF8C1A", campo: "#FF8000", stroke: "#DB6E00" },
};

export const COLOR_NUMERO = "#575E75";

function n(v: number): string {
  return (Math.round(v * 1000) / 1000).toString();
}

/** Borde superior con la ranura (muesca hacia abajo), de izquierda a derecha. */
const RANURA = " c 2,0 3,1 4,2 l 4,4 c 1,1 2,2 4,2 h 12 c 2,0 3,-1 4,-2 l 4,-4 c 1,-1 2,-2 4,-2";

/** Pestaña que sobresale hacia abajo, recorrida de derecha a izquierda. */
const PESTANA = " c -2,0 -3,1 -4,2 l -4,4 c -1,1 -2,2 -4,2 h -12 c -2,0 -3,-1 -4,-2 l -4,-4 c -1,-1 -2,-2 -4,-2";

export function bordeSuperior(x: number, y: number, w: number): string {
  const r = GEOM.radio;
  return (
    `M ${n(x)} ${n(y + r)} A ${r} ${r} 0 0 1 ${n(x + r)} ${n(y)}` +
    ` H ${n(x + 12)}${RANURA}` +
    ` H ${n(x + w - r)} A ${r} ${r} 0 0 1 ${n(x + w)} ${n(y + r)}`
  );
}

/** Borde superior de un sombrero: cúpula de 96 de ancho, como en Scratch. */
export function bordeSombrero(x: number, y: number, w: number): string {
  const r = GEOM.radio;
  const yCuerpo = y + GEOM.cupula;
  return (
    `M ${n(x)} ${n(yCuerpo)} c 25,-22 71,-22 96,0` +
    ` H ${n(x + w - r)} A ${r} ${r} 0 0 1 ${n(x + w)} ${n(yCuerpo + r)}`
  );
}

/** Lado derecho hasta yb y borde inferior con pestaña hasta cerrar. */
export function bordeInferior(x: number, yb: number, w: number): string {
  const r = GEOM.radio;
  return (
    ` V ${n(yb - r)} A ${r} ${r} 0 0 1 ${n(x + w - r)} ${n(yb)}` +
    ` H ${n(x + 48)}${PESTANA}` +
    ` H ${n(x + r)} A ${r} ${r} 0 0 1 ${n(x)} ${n(yb - r)} Z`
  );
}

/**
 * Bloque en C: cabecera (de alto `altoCab`), boca para los bloques de dentro
 * (de alto `hBoca`) y brazo inferior. Igual que bloqueC de tools/laberinto/bloques.js.
 */
export function bordeC(
  x: number,
  y: number,
  wCab: number,
  altoCab: number,
  hBoca: number,
): string {
  const r = GEOM.radio;
  const xa = x + GEOM.brazo;
  const yCab = y + altoCab;
  const yBoca = yCab + hBoca;
  return (
    bordeSuperior(x, y, wCab) +
    ` V ${n(yCab - r)} A ${r} ${r} 0 0 1 ${n(x + wCab - r)} ${n(yCab)}` +
    ` H ${n(xa + 48)}${PESTANA} H ${n(xa + r)}` +
    ` A ${r} ${r} 0 0 0 ${n(xa)} ${n(yCab + r)} V ${n(yBoca - r)} A ${r} ${r} 0 0 0 ${n(xa + r)} ${n(yBoca)}` +
    ` H ${n(xa + 12)}${RANURA} H ${n(x + wCab - r)} A ${r} ${r} 0 0 1 ${n(x + wCab)} ${n(yBoca + r)}` +
    bordeInferior(x, yBoca + GEOM.brazoInf, wCab)
  );
}

/** Hexágono de una condición, de ancho w y centrado verticalmente en yc. */
export function hexagono(x: number, yc: number, w: number): string {
  const p = GEOM.hexagono.alto / 2;
  return `M ${n(x + p)} ${n(yc - p)} H ${n(x + w - p)} L ${n(x + w)} ${n(yc)} L ${n(x + w - p)} ${n(yc + p)} H ${n(x + p)} L ${n(x)} ${n(yc)} Z`;
}

/** Flecha del desplegable (⌄) centrada en (cx, cy). */
export function flechaDesplegable(cx: number, cy: number): string {
  const a = GEOM.flecha.a;
  return `M ${n(cx - a)} ${n(cy - 3.1)} L ${n(cx)} ${n(cy + 3.1)} L ${n(cx + a)} ${n(cy - 3.1)}`;
}

/** Ancho estimado de un texto cuando todavía no se puede medir (servidor). */
export function anchoEstimado(texto: string): number {
  let w = 0;
  for (const c of texto) {
    if (/[ilj.,:;'¡!|]/.test(c)) w += 0.3;
    else if (/[mwMW¿?]/.test(c)) w += 0.85;
    else if (/[A-Z0-9]/.test(c)) w += 0.68;
    else if (c === " ") w += 0.28;
    else w += 0.56;
  }
  return w * GEOM.tam;
}
