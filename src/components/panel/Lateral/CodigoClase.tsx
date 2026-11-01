"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";

interface CodigoClaseProps {
  codigo: string;
}

/** Código de la clase en grande y un botón para copiarlo al portapapeles. */
export function CodigoClase({ codigo }: CodigoClaseProps) {
  const [copiado, setCopiado] = useState(false);
  const [enlace, setEnlace] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const id = window.setTimeout(() => setCopiado(false), 2500);
    return () => window.clearTimeout(id);
  }, [copiado]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="space-y-2.5">
      <p
        className="m-0 rounded-2xl bg-white/[0.06] px-3 py-2 text-center font-mono text-[22px] font-semibold tracking-[0.2em] text-lima shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset]"
        aria-label={`Código de la clase: ${codigo.split("").join(" ")}`}
      >
        {codigo}
      </p>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(`${window.location.origin}/unirse?codigo=${codigo}`);
            setEnlace(true);
            window.setTimeout(() => setEnlace(false), 2500);
          } catch {
            setEnlace(false);
          }
        }}
        className="w-full text-center text-[12.5px] font-semibold text-lima underline underline-offset-4"
      >
        {enlace ? "¡Enlace copiado!" : "Copiar enlace de invitación"}
      </button>
      <BotonPixi type="button" tono="lima" className="h-10 w-full text-[13px]" onClick={copiar}>
        <FontAwesomeIcon icon={copiado ? faCheck : faCopy} className="size-4" />
        {copiado ? "¡Copiado!" : "Copiar código"}
      </BotonPixi>
    </div>
  );
}
