"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from "@fortawesome/free-solid-svg-icons";
import { useId } from "react";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { cn } from "@/lib/utils";

const OPCIONES = [1, 2, 3, 4, 5];

/** El docente decide cuántas ayudas tiene cada pareja por reto. */
export function ConfiguracionAyudas() {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const id = useId();
  const actual = estado.configDocente.ayudasPorReto;
  const config = useConfigPlataforma();

  return (
    <section
      aria-labelledby={id}
      className="rounded-[16px] bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.05)]"
    >
      <h2 id={id} className="m-0 inline-flex items-center gap-2 font-heading text-[16px] font-semibold text-noche">
        <FontAwesomeIcon icon={faLightbulb} className="size-4 text-[#CF8B17]" />
        Ayudas por reto
      </h2>
      <p className="mt-1 mb-0 text-[13px] text-gris">
        Cada ayuda revela una pista. Cuando se acaban, la pareja responde un examen de dos preguntas
        de su nivel y, si acierta, recupera una.
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Cantidad de ayudas por reto">
        {OPCIONES.map((cantidad) => (
          <button
            key={cantidad}
            type="button"
            role="radio"
            aria-checked={cargado && actual === cantidad}
            onClick={() =>
              actualizar((global) => ({
                ...global,
                configDocente: { ...global.configDocente, ayudasPorReto: cantidad },
              }))
            }
            className={cn(
              "size-9 rounded-full text-[14px] font-bold transition-colors",
              cargado && actual === cantidad
                ? "bg-noche text-white"
                : "bg-perla text-noche hover:bg-lila-c",
            )}
          >
            {cantidad}
          </button>
        ))}
      </div>
      <p className="mt-3 mb-0 text-[13px] text-gris">
        Ahora mismo: <b className="text-noche">{actual}</b> {actual === 1 ? "ayuda" : "ayudas"} por reto. Se
        guarda en este computador hasta que exista la base de datos.
      </p>
      {actual !== config.ayudasPorDefecto && (
        <button
          type="button"
          onClick={() => actualizar((g) => ({ ...g, configDocente: { ...g.configDocente, ayudasPorReto: config.ayudasPorDefecto } }))}
          className="mt-2 text-[13px] font-semibold text-morado-2 underline underline-offset-4"
        >
          Volver al valor de la plataforma ({config.ayudasPorDefecto})
        </button>
      )}
    </section>
  );
}
