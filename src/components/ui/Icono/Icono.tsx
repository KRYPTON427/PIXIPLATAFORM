"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { animarIcono } from "./animar-icono";
import type { IconoPixi } from "./iconos";

interface IconoProps {
  icono: IconoPixi;
  className?: string;
  /** Grosor del trazo en la retícula de 24. */
  trazo?: number;
}

/**
 * Ícono de Pixi. Se mueve al pasar el cursor o enfocar el botón o enlace que lo contiene;
 * con movimiento reducido se queda quieto. Es decorativo: el nombre va en el botón.
 */
export function Icono({ icono, className, trazo = 2.25 }: IconoProps) {
  const ref = useRef<SVGSVGElement>(null);
  const { t, pasos, lleno, caja } = icono;

  useEffect(() => {
    const svg = ref.current;
    const zona = svg?.closest<HTMLElement>("a, button, label");
    if (!svg || !zona) return;
    const mover = () => animarIcono(svg, pasos);
    const alEnfocar = (e: Event) => {
      if ((e.target as Element).matches(":focus-visible")) mover();
    };
    zona.addEventListener("pointerenter", mover);
    zona.addEventListener("focusin", alEnfocar);
    return () => {
      zona.removeEventListener("pointerenter", mover);
      zona.removeEventListener("focusin", alEnfocar);
    };
  }, [pasos]);

  return (
    <svg
      ref={ref}
      viewBox={caja ?? "0 0 24 24"}
      aria-hidden="true"
      className={cn("icono-pixi", className)}
      fill={lleno ? "currentColor" : "none"}
      stroke={lleno && caja ? "none" : "currentColor"}
      strokeWidth={trazo}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g data-todo="">
        {t.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
    </svg>
  );
}
