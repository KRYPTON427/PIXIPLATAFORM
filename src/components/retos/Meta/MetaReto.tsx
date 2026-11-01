"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faRotateRight } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import { useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { PIXI_CARA } from "@/components/retos/mascotas";
import { MENSAJES, mensajeDe, mensajeMeta } from "@/lib/retos/mensajes";
import type { MetaPaso } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

interface MetaRetoProps {
  meta: MetaPaso;
  intentos: number;
  resultado: "exito" | "fallo" | null;
  /** Pregunta para la pausa: qué conviene pensar antes del siguiente intento. */
  preguntaPausa: string;
  onReintentar?: () => void;
}

/** Meta del paso, intentos usados y lo que dice Pixi; con «inténtalo otra vez» y pausa para pensar. */
export function MetaReto({ meta, intentos, resultado, preguntaPausa, onReintentar }: MetaRetoProps) {
  const [pausa, setPausa] = useState(false);
  const cumplida = resultado === "exito" && intentos <= meta.intentosObjetivo;

  let mensaje: string;
  if (resultado === "exito") mensaje = mensajeMeta(intentos, meta.intentosObjetivo, cumplida);
  else if (resultado === "fallo")
    mensaje = intentos >= meta.intentosObjetivo ? mensajeDe(MENSAJES.fallo, intentos) : mensajeDe(MENSAJES.casi, intentos);
  else mensaje = "Cuando termines, aquí verás cómo te fue frente a la meta.";

  return (
    <section
      aria-label="Meta del paso"
      className={cn(
        "rounded-2xl p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]",
        resultado === "exito" && cumplida && "bg-lima/40",
        resultado === "exito" && !cumplida && "bg-lila-c",
        resultado === "fallo" && "bg-[#FFF1F3]",
        resultado === null && "bg-perla",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 inline-flex items-center gap-2 text-[15px] font-bold text-noche">
          <FontAwesomeIcon icon={faBullseye} className="size-4 text-morado" />
          Meta: {meta.descripcion}
        </p>
        <span className="text-[13px] font-semibold text-gris" aria-live="polite">
          Intentos: {intentos} de {meta.intentosObjetivo}
        </span>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <Image src={PIXI_CARA} alt="" className="mt-0.5 h-8 w-auto shrink-0" />
        <p className="m-0 text-[15px] leading-snug text-noche" role="status">
          <b className="text-morado-2">Pixi:</b> {mensaje}
        </p>
      </div>

      {resultado === "fallo" && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {onReintentar && (
            <BotonPixi type="button" tono="lima" className="h-10 text-[14px]" onClick={onReintentar}>
              <FontAwesomeIcon icon={faRotateRight} className="size-3.5" />
              Inténtalo otra vez
            </BotonPixi>
          )}
          <button
            type="button"
            onClick={() => setPausa((valor) => !valor)}
            aria-expanded={pausa}
            className="text-[14px] font-semibold text-morado-2 underline underline-offset-4"
          >
            {pausa ? "Listo, ya pensé" : "Pausa para pensar"}
          </button>
        </div>
      )}

      {pausa && resultado === "fallo" && (
        <div className="mt-3 rounded-xl bg-white p-4 text-[14px] leading-relaxed text-[#3A3746]">
          <p className="m-0">{MENSAJES.pausa}</p>
          <p className="mt-2 mb-0 font-semibold text-noche">{preguntaPausa}</p>
        </div>
      )}
    </section>
  );
}
