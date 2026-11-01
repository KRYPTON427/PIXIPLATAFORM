"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan, faUser } from "@fortawesome/free-solid-svg-icons";
import { motion, useReducedMotion } from "motion/react";
import { Tilt, TiltContent } from "@/components/animate-ui/primitives/effects/tilt";
import type { Computador } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

/** Pantallas del computador: alternan los colores de Pixi. */
const PANTALLAS = [
  { fondo: "#271B43", texto: "#D6F77A" },
  { fondo: "#8652FD", texto: "#FFFFFF" },
  { fondo: "#D6F77A", texto: "#0E0A18" },
];

interface TarjetaComputadorProps {
  computador: Computador;
  indice: number;
  repetidos: Set<string>;
  alCambiar: (posicion: 0 | 1, nombre: string) => void;
  alQuitar: () => void;
}

/** Dibujo de un computador con el número en la pantalla. */
function Monitor({ numero, indice }: { numero: number; indice: number }) {
  const color = PANTALLAS[indice % PANTALLAS.length];
  return (
    <svg viewBox="0 0 160 120" className="h-auto w-[132px] drop-shadow-[0_14px_16px_rgba(14,10,24,0.22)]" aria-hidden="true">
      <rect x="6" y="4" width="148" height="92" rx="14" fill="#E9E6F0" />
      <rect x="14" y="12" width="132" height="72" rx="8" fill={color.fondo} />
      <rect x="22" y="20" width="34" height="5" rx="2.5" fill={color.texto} opacity="0.35" />
      <text x="80" y="63" textAnchor="middle" fontFamily="var(--font-pixi-display), sans-serif" fontWeight="700" fontSize="34" fill={color.texto}>
        {numero}
      </text>
      <circle cx="80" cy="90" r="2.4" fill="#C7C2D3" />
      <path d="M66 96 L62 112 H98 L94 96 Z" fill="#D8D4E1" />
      <rect x="48" y="110" width="64" height="7" rx="3.5" fill="#C7C2D3" />
    </svg>
  );
}

/** Tarjeta de un computador: el monitor arriba y los nombres de la pareja abajo, editables. */
export function TarjetaComputador({ computador, indice, repetidos, alCambiar, alQuitar }: TarjetaComputadorProps) {
  const sinMovimiento = useReducedMotion();
  return (
    <motion.li
      layout={!sinMovimiento}
      initial={sinMovimiento ? false : { opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: sinMovimiento ? 0 : Math.min(indice, 12) * 0.04 }}
      className="list-none"
    >
      <Tilt maxTilt={5} className="h-full">
        <TiltContent className="relative flex h-full flex-col items-center gap-3 rounded-3xl bg-white p-4 pt-5 shadow-[0_18px_36px_-28px_rgba(14,10,24,0.55),0_0_0_1px_rgba(14,10,24,0.06)] transition-shadow hover:shadow-[0_24px_44px_-26px_rgba(134,82,253,0.55),0_0_0_1.5px_rgba(134,82,253,0.3)]">
          <button
            type="button"
            onClick={alQuitar}
            className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-gris hover:bg-perla hover:text-coral"
            aria-label={`Quitar el computador ${computador.numero}`}
          >
            <FontAwesomeIcon icon={faTrashCan} className="size-3.5" />
          </button>
          <Monitor numero={computador.numero} indice={indice} />
          <b className="font-heading text-[17px] font-semibold text-noche">Computador {computador.numero}</b>
          <div className="grid w-full gap-2">
            {([0, 1] as const).map((posicion) => {
              const nombre = computador.estudiantes[posicion];
              const repetido = Boolean(nombre) && repetidos.has(nombre);
              return (
                <label
                  key={posicion}
                  className={cn(
                    "flex items-center gap-2 rounded-xl bg-perla px-3 transition-shadow focus-within:shadow-[0_0_0_2px_var(--morado)]",
                    repetido && "shadow-[0_0_0_2px_var(--coral)]",
                  )}
                >
                  <FontAwesomeIcon icon={faUser} className="size-3 shrink-0 text-lila" />
                  <span className="sr-only">
                    Estudiante {posicion + 1} del computador {computador.numero}
                  </span>
                  <input
                    value={nombre}
                    maxLength={60}
                    onChange={(e) => alCambiar(posicion, e.target.value)}
                    placeholder={`Estudiante ${posicion + 1}`}
                    aria-invalid={repetido || undefined}
                    className="h-10 min-w-0 flex-1 bg-transparent text-[14px] text-noche outline-none placeholder:text-gris"
                  />
                </label>
              );
            })}
          </div>
        </TiltContent>
      </Tilt>
    </motion.li>
  );
}
