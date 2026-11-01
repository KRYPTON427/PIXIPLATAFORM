"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { BloquesSVG } from "@/components/retos/Bloques/BloquesSVG";
import { preguntaDelBanco } from "@/lib/retos/banco-examen";
import { ejercicioBloques, ordenMezclado } from "@/lib/retos/banco-bloques";
import type { ItemExamen, RespuestaExamen } from "@/lib/retos/estado-local";

interface PreguntaExamenProps {
  item: ItemExamen;
  numero: number;
  respuesta: RespuestaExamen;
  alResponder: (respuesta: RespuestaExamen) => void;
}

/** Texto y opciones de una pregunta de opción (del banco o escrita por el docente). */
export function datosDeOpcion(item: ItemExamen): { pregunta: string; opciones: string[] } | null {
  if (item.tipo === "propia") return { pregunta: item.pregunta, opciones: item.opciones };
  if (item.tipo === "banco") {
    const p = preguntaDelBanco(item.id);
    return p ? { pregunta: p.pregunta, opciones: p.opciones } : null;
  }
  return null;
}

/** Una pregunta del examen: elegir una opción u ordenar bloques de mBlock. */
export function PreguntaExamen({ item, numero, respuesta, alResponder }: PreguntaExamenProps) {
  if (item.tipo === "bloques") {
    const ejercicio = ejercicioBloques(item.id);
    if (!ejercicio) return null;
    const orden = Array.isArray(respuesta) ? respuesta : ordenMezclado(ejercicio);
    const mover = (desde: number, hacia: number) => {
      if (hacia < 0 || hacia >= orden.length) return;
      const nuevo = [...orden];
      [nuevo[desde], nuevo[hacia]] = [nuevo[hacia], nuevo[desde]];
      alResponder(nuevo);
    };
    return (
      <section className="rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]" aria-label={`Pregunta ${numero}`}>
        <p className="m-0 text-[16px] leading-snug font-semibold text-noche">
          {numero}. {ejercicio.instruccion}
        </p>
        <p className="m-0 mt-1 text-[13px] text-gris">Usen las flechas para subir o bajar cada bloque. El bloque amarillo va fijo arriba.</p>
        <div className="mt-3 overflow-x-auto rounded-2xl bg-perla p-3">
          <BloquesSVG programa={[ejercicio.evento]} escala={0.7} etiqueta="Bloque de inicio" />
          <ol className="m-0 mt-1 grid list-none gap-1.5 p-0">
            {orden.map((indice, posicion) => (
              <li key={indice} className="flex items-center gap-2">
                <span className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => mover(posicion, posicion - 1)}
                    disabled={posicion === 0}
                    className="grid size-7 place-items-center rounded-lg bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.1)] disabled:opacity-30"
                    aria-label={`Subir el bloque ${posicion + 1}`}
                  >
                    <FontAwesomeIcon icon={faArrowUp} className="size-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => mover(posicion, posicion + 1)}
                    disabled={posicion === orden.length - 1}
                    className="grid size-7 place-items-center rounded-lg bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.1)] disabled:opacity-30"
                    aria-label={`Bajar el bloque ${posicion + 1}`}
                  >
                    <FontAwesomeIcon icon={faArrowDown} className="size-3" />
                  </button>
                </span>
                <BloquesSVG programa={[ejercicio.bloques[indice]]} escala={0.7} etiqueta={`Bloque ${posicion + 1}`} />
              </li>
            ))}
          </ol>
        </div>
        {!Array.isArray(respuesta) && (
          <button type="button" onClick={() => alResponder(orden)} className="mt-2 text-[13px] font-semibold text-morado-2 underline underline-offset-4">
            Este orden está bien así
          </button>
        )}
      </section>
    );
  }

  const datos = datosDeOpcion(item);
  if (!datos) return null;
  return (
    <fieldset className="rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
      <legend className="float-left mb-2 w-full p-0 text-[16px] leading-snug font-semibold text-noche">
        {numero}. {datos.pregunta}
      </legend>
      <div className="clear-both space-y-1">
        {datos.opciones.map((opcion, j) => (
          <label
            key={`${j}-${opcion}`}
            className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-[15px] text-[#3A3746] hover:bg-perla has-[:checked]:bg-lila-c has-[:checked]:text-noche"
          >
            <input
              type="radio"
              name={`pregunta-${numero}`}
              checked={respuesta === j}
              onChange={() => alResponder(j)}
              className="accent-morado"
            />
            {opcion}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
