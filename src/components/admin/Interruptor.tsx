"use client";

import { cn } from "@/lib/utils";

/** Interruptor encendido o apagado con su título y explicación. */
export function Interruptor({
  titulo,
  detalle,
  activo,
  alCambiar,
}: {
  titulo: string;
  detalle: string;
  activo: boolean;
  alCambiar: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
      <span className="min-w-0 flex-1">
        <b className="block text-[15px] text-noche">{titulo}</b>
        <small className="text-[13px] text-gris">{detalle}</small>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={activo}
        aria-label={titulo}
        onClick={() => alCambiar(!activo)}
        className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", activo ? "bg-morado" : "bg-[#D9D6E2]")}
      >
        <span className={cn("absolute top-1 size-5 rounded-full bg-white shadow transition-[left]", activo ? "left-6" : "left-1")} />
      </button>
    </div>
  );
}
