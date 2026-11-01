"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useEstadoReto } from "@/lib/retos/estado-local";
import { MENSAJES } from "@/lib/retos/mensajes";
import type { PasoId, PreguntaExamen } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

interface CajaAyudasProps {
  retoSlug: string;
  pasoId: PasoId;
  pistas: string[];
  examen: PreguntaExamen[];
}

/**
 * Caja de ayudas: el docente define cuántas hay por reto. Cada ayuda revela
 * una pista. Al agotarse, un examen de dos preguntas del nivel devuelve una.
 */
export function CajaAyudas({
  retoSlug,
  pasoId,
  pistas,
  examen,
}: CajaAyudasProps) {
  const { reto, actualizarReto, global } = useEstadoReto(retoSlug);
  const vistas = reto.ayudasVistas[pasoId] ?? 0;
  const quedan = reto.ayudas;
  const total = global.configDocente.ayudasPorReto;
  const hayMasPistas = vistas < pistas.length;

  const [examenAbierto, setExamenAbierto] = useState(false);
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() =>
    examen.map(() => null),
  );
  const [resultadoExamen, setResultadoExamen] = useState<
    "aprobado" | "fallido" | null
  >(null);

  function pedirAyuda() {
    if (quedan <= 0 || !hayMasPistas) return;
    actualizarReto((actual) => ({
      ...actual,
      ayudas: Math.max(0, (actual.ayudas ?? total) - 1),
      ayudasVistas: { ...actual.ayudasVistas, [pasoId]: vistas + 1 },
    }));
  }

  function comprobarExamen() {
    const aprobado = examen.every(
      (pregunta, i) => respuestas[i] === pregunta.correcta,
    );
    setResultadoExamen(aprobado ? "aprobado" : "fallido");
    if (aprobado) {
      actualizarReto((actual) => ({
        ...actual,
        ayudas: (actual.ayudas ?? 0) + 1,
      }));
      setExamenAbierto(false);
      setRespuestas(examen.map(() => null));
    }
  }

  return (
    <section
      aria-labelledby={`ayudas-${pasoId}`}
      className="rounded-2xl bg-[#FFF8DB] p-4 shadow-[0_0_0_1px_rgba(207,139,23,0.25)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3
          id={`ayudas-${pasoId}`}
          className="m-0 inline-flex items-center gap-2 text-[15px] font-bold text-noche"
        >
          <FontAwesomeIcon
            icon={faLightbulb}
            className="size-4 text-[#CF8B17]"
          />
          Caja de ayudas
        </h3>
        <span
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#7A5A0D]"
          aria-live="polite"
        >
          {Array.from({ length: Math.max(total, quedan) }, (_, i) => (
            <i
              key={i}
              aria-hidden="true"
              className={cn(
                "size-2.5 rounded-full",
                i < quedan ? "bg-[#CF8B17]" : "bg-[#CF8B17]/25",
              )}
            />
          ))}
          {quedan === 1 ? "Te queda 1 ayuda" : `Te quedan ${quedan} ayudas`}
        </span>
      </div>

      {vistas > 0 && (
        <ol className="mt-3 space-y-2">
          {pistas.slice(0, vistas).map((pista, i) => (
            <li
              key={pista}
              className="rounded-xl bg-white px-3 py-2 text-[14px] text-noche"
            >
              <b className="mr-1 text-[#CF8B17]">Ayuda {i + 1}:</b>
              {pista}
            </li>
          ))}
        </ol>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {hayMasPistas ? (
          quedan > 0 ? (
            <BotonPixi
              type="button"
              tono="blanco"
              className="h-10 text-[14px]"
              onClick={pedirAyuda}
            >
              Pedir una ayuda
            </BotonPixi>
          ) : (
            <>
              <p className="m-0 text-[14px] text-[#7A5A0D]">
                {MENSAJES.sinAyudas}
              </p>
              {!examenAbierto && (
                <BotonPixi
                  type="button"
                  tono="noche"
                  className="h-10 text-[14px]"
                  onClick={() => {
                    setExamenAbierto(true);
                    setResultadoExamen(null);
                  }}
                >
                  Hacer el examen
                </BotonPixi>
              )}
            </>
          )
        ) : (
          <p className="m-0 text-[14px] text-[#7A5A0D]">
            Ya viste todas las pistas de este paso. Ahora te toca a ti.
          </p>
        )}
        {resultadoExamen === "aprobado" && (
          <p
            role="status"
            className="m-0 text-[14px] font-semibold text-[#3F6B00]"
          >
            {MENSAJES.ayudaRecuperada}
          </p>
        )}
      </div>

      {examenAbierto && (
        <form
          onSubmit={(evento) => {
            evento.preventDefault();
            comprobarExamen();
          }}
          className="mt-4 space-y-4 rounded-xl bg-white p-4"
        >
          <p className="m-0 text-[14px] font-semibold text-noche">
            Examen de recuperación: 2 preguntas de tu nivel
          </p>
          {examen.map((pregunta, i) => (
            <fieldset key={pregunta.pregunta} className="space-y-1.5">
              <legend className="text-[14px] font-semibold text-noche">
                {i + 1}. {pregunta.pregunta}
              </legend>
              {pregunta.opciones.map((opcion, j) => (
                <label
                  key={opcion}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[14px] text-[#3A3746] hover:bg-perla"
                >
                  <input
                    type="radio"
                    name={`examen-${pasoId}-${i}`}
                    checked={respuestas[i] === j}
                    onChange={() =>
                      setRespuestas((actual) =>
                        actual.map((valor, k) => (k === i ? j : valor)),
                      )
                    }
                    className="accent-morado"
                  />
                  {opcion}
                </label>
              ))}
            </fieldset>
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <BotonPixi
              type="submit"
              tono="lima"
              className="h-10 text-[14px]"
              disabled={respuestas.some((valor) => valor === null)}
            >
              Comprobar
            </BotonPixi>
            <button
              type="button"
              onClick={() => setExamenAbierto(false)}
              className="text-[13px] font-semibold text-gris underline underline-offset-4"
            >
              Ahora no
            </button>
            {resultadoExamen === "fallido" && (
              <p
                role="alert"
                className="m-0 text-[14px] font-semibold text-coral"
              >
                {MENSAJES.examenFallido}
              </p>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
