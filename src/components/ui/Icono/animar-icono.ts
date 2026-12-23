/*
 * Mueve los íconos con la Web Animations API, sin dependencias.
 * Ninguna animación deja estilos puestos: el ícono siempre vuelve a su dibujo original.
 */

export type Paso = {
  /** Qué se mueve: el icono completo o trazos sueltos, por índice. */
  en: "todo" | readonly number[];
  x?: readonly number[];
  y?: readonly number[];
  rotar?: readonly number[];
  escala?: readonly number[];
  escalaY?: readonly number[];
  /** Vuelve a dibujar la línea sobre su propio camino. */
  trazo?: true;
  /** Origen del giro o la escala, en coordenadas de la retícula de 24. */
  o?: readonly number[];
  /** Duración y retraso en ms. */
  d: number;
  r?: number;
  /** Curva, solo para movimientos de dos cuadros. */
  e?: string;
};

const CURVA = "cubic-bezier(.65,0,.35,1)";

function cuadros(p: Paso): Keyframe[] {
  if (p.trazo) {
    // El extremo redondo dejaría un punto visible con longitud 0: por eso arranca transparente.
    return [
      { strokeDasharray: "0 1", opacity: 0, offset: 0 },
      { strokeDasharray: "0.08 1", opacity: 1, offset: 0.08 },
      { strokeDasharray: "1 1", opacity: 1, offset: 1 },
    ];
  }
  const n = Math.max(...[p.x, p.y, p.rotar, p.escala, p.escalaY].map((v) => v?.length ?? 0));
  return Array.from({ length: n }, (_, i) => {
    const s = p.escala?.[i] ?? 1;
    return {
      transform: `translate(${p.x?.[i] ?? 0}px, ${p.y?.[i] ?? 0}px) rotate(${p.rotar?.[i] ?? 0}deg) scale(${s}, ${s * (p.escalaY?.[i] ?? 1)})`,
    };
  });
}

function correr(el: SVGElement, p: Paso) {
  el.style.transformBox = "view-box";
  el.style.transformOrigin = p.o ? `${p.o[0]}px ${p.o[1]}px` : "12px 12px";
  // Con dos cuadros manda la curva del paso; con más, cada tramo frena en su extremo, como un péndulo.
  const c = cuadros(p);
  const simple = p.trazo || c.length === 2;
  el.animate(simple ? c : c.map((k) => ({ ...k, easing: "ease-in-out" })), {
    duration: p.d,
    delay: p.r ?? 0,
    easing: simple ? (p.e ?? CURVA) : "linear",
    fill: "backwards",
  });
}

/** Reproduce el gesto del icono. Si ya se está moviendo, lo deja terminar. Devuelve la duración en ms. */
export function animarIcono(svg: SVGSVGElement, pasos: readonly Paso[]): number {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  if (svg.getAnimations({ subtree: true }).length > 0) return 0;
  const grupo = svg.querySelector<SVGGElement>("[data-todo]");
  const trazos = [...svg.querySelectorAll<SVGPathElement>("path")];
  for (const p of pasos) {
    const piezas = p.en === "todo" ? [grupo] : p.en.map((i) => trazos[i]);
    for (const el of piezas) if (el) correr(el, p);
  }
  return Math.max(...pasos.map((p) => p.d + (p.r ?? 0)));
}

