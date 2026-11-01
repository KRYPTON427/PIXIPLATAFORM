"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faFileCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useAhora } from "@/lib/hooks/useAhora";
import { estadoDelExamen, fechaDelExamen, useExamenes } from "@/lib/retos/examenes";
import { formatoBono, formatoNota } from "@/lib/retos/puntos-extra";

/**
 * Exámenes que programó el docente para la clase de la pareja.
 * Muestra si están por empezar, abiertos o ya presentados con su nota.
 */
export function ExamenesClase() {
  const { sesion, deLaClase, resultadoDePareja, puntos, cargado } = useExamenes();
  const ahora = useAhora();
  if (!cargado || !sesion || ahora === null) return null;

  const examenes = deLaClase(sesion.clase)
    .filter((examen) => estadoDelExamen(examen, ahora) !== "cerrado" || resultadoDePareja(examen.id))
    .sort((a, b) => a.inicio.localeCompare(b.inicio));
  if (examenes.length === 0) return null;

  return (
    <section aria-labelledby="examenes-titulo" className="space-y-3">
      <h3 id="examenes-titulo" className="m-0 font-heading text-[20px] font-semibold tracking-tight text-noche">
        Exámenes de la clase
      </h3>
      {examenes.map((examen) => {
        const estado = estadoDelExamen(examen, ahora);
        const resultado = resultadoDePareja(examen.id);
        return (
          <article
            key={examen.id}
            className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lila-c text-morado-2">
              <FontAwesomeIcon icon={faFileCircleCheck} className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="m-0 text-[16px] font-bold text-noche">{examen.titulo}</h4>
              <p className="m-0 mt-0.5 text-[13.5px] text-gris">
                {resultado
                  ? `Presentado. Acertaron ${resultado.aciertos} de ${resultado.total}.`
                  : estado === "abierto"
                    ? `Abierto ahora. Tienen ${examen.duracionMin} minutos y ${(examen.items ?? examen.preguntas).length} preguntas.`
                    : `Empieza el ${fechaDelExamen(examen.inicio)}. Dura ${examen.duracionMin} minutos.`}
              </p>
              {!resultado && puntos !== 0 && (
                <p className="m-0 mt-1 text-[13px] font-semibold text-morado-2">
                  Sus puntos extra de Pixi suman {formatoBono(puntos)} a la nota.
                </p>
              )}
            </div>
            {resultado ? (
              <span className="rounded-2xl bg-lima px-4 py-2 text-center">
                <small className="block text-[11.5px] font-semibold text-noche/70">Nota</small>
                <b className="text-[22px] text-noche">{formatoNota(resultado.nota)}</b>
              </span>
            ) : estado === "abierto" ? (
              <BotonPixi href={`/retos/examen/${examen.id}`} tono="lima" className="h-11 text-[15px]">
                Presentar examen
              </BotonPixi>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-perla px-3 py-1.5 text-[13px] font-semibold text-gris">
                <FontAwesomeIcon icon={faClock} className="size-3.5" />
                Programado
              </span>
            )}
          </article>
        );
      })}
    </section>
  );
}
