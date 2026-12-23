"use client";

import { useId, useState } from "react";
import { BloquesSVG } from "@/components/retos/Bloques/BloquesSVG";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useEstadoReto } from "@/lib/retos/estado-local";
import { conPasoHecho } from "@/lib/retos/progreso";
import { sonar } from "@/lib/sonidos";
import type { Reto } from "@/lib/retos/types";

interface PasoModificarProps {
  reto: Reto;
}

/** Paso 5: cambiar algo del programa y contar qué pasó. */
export function PasoModificar({ reto }: PasoModificarProps) {
  const { reto: estado, actualizarReto, cargado } = useEstadoReto(reto.slug);
  return (
    <FormularioModificar
      key={cargado ? "guardado" : "inicial"}
      reto={reto}
      inicial={estado.bitacora ?? ""}
      onGuardar={(bitacora) => {
        sonar("premio");
        actualizarReto((actual) => ({ ...conPasoHecho(actual, "modificar"), bitacora }));
      }}
    />
  );
}

function FormularioModificar({
  reto,
  inicial,
  onGuardar,
}: PasoModificarProps & { inicial: string; onGuardar: (bitacora: string) => void }) {
  const bitacoraId = useId();
  const [bitacora, setBitacora] = useState(inicial);
  const [hecho, setHecho] = useState(false);

  return (
    <div className="grid grid-cols-[1fr_1fr] gap-8 max-md:grid-cols-1">
      <section>
        <h3 className="m-0 text-[15px] font-semibold text-gris">Tu consigna</h3>
        <p className="mt-2 mb-0 rounded-2xl bg-lila-c px-5 py-4 text-[17px] leading-snug font-semibold text-noche">
          {reto.consignaModificar}
        </p>
        <h3 className="mt-6 mb-3 text-[15px] font-semibold text-gris">
          El programa que vas a modificar
        </h3>
        <div className="overflow-x-auto rounded-2xl bg-perla p-4">
          <BloquesSVG programa={reto.programa} etiqueta="Programa original" />
        </div>
      </section>

      <form
        onSubmit={(evento) => {
          evento.preventDefault();
          onGuardar(bitacora.trim());
          setHecho(true);
        }}
        className="flex flex-col gap-4"
      >
        <label htmlFor={bitacoraId} className="text-[16px] font-semibold text-noche">
          ¿Qué cambiaste y qué pasó al comprobar?
        </label>
        <textarea
          id={bitacoraId}
          rows={6}
          value={bitacora}
          onChange={(evento) => {
            setBitacora(evento.target.value);
            setHecho(false);
          }}
          placeholder="Ejemplo: cambié la tecla F por la A y el animal apareció al presionar A."
          className="block w-full resize-y rounded-xl border border-border bg-perla px-4 py-3 text-[15px] text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/70 focus:border-morado focus:ring-[3px] focus:ring-morado/25"
        />
        <div className="flex flex-wrap items-center gap-4">
          <BotonPixi type="submit" tono="lima" disabled={bitacora.trim().length === 0}>
            Marcar como hecho
          </BotonPixi>
          {hecho && (
            <p role="status" className="m-0 text-[15px] font-semibold text-morado-2">
              Guardado. Su docente puede ver que terminaron este paso.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
