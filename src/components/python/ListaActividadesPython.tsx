"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCode } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { ACTIVIDADES_PYTHON } from "@/lib/python/actividades";
import { usePerfil } from "@/lib/retos/estado-local";
import { NIVELES } from "@/lib/retos/niveles";
import { cn } from "@/lib/utils";

/** Niveles de Python con sus actividades y cuáles ya resolvió la pareja. */
export function ListaActividadesPython() {
  const { perfil } = usePerfil();
  const hechas = perfil.pythonCompletadas ?? [];
  const total = ACTIVIDADES_PYTHON.length;
  const resueltas = ACTIVIDADES_PYTHON.filter((a) => hechas.includes(a.id)).length;
  const siguiente = ACTIVIDADES_PYTHON.find((a) => !hechas.includes(a.id));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Link
          href="/retos/python/libre"
          className="group flex items-center gap-4 rounded-3xl bg-noche p-5 text-white transition-transform hover:-translate-y-0.5"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lima text-noche">
            <FontAwesomeIcon icon={faCode} className="size-5" />
          </span>
          <span>
            <b className="block font-heading text-[19px] font-semibold">Espacio libre</b>
            <span className="text-[13.5px] text-[#CFC9DE]">
              Escriban cualquier programa. Con math, statistics, numpy, pandas y matplotlib.
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[14px] font-semibold text-noche">
              Resolvieron {resueltas} de {total} actividades
            </p>
            <div className="mt-2 grid grid-cols-12 gap-1" aria-hidden="true">
              {ACTIVIDADES_PYTHON.map((a) => (
                <i key={a.id} className={cn("h-2 rounded-full", hechas.includes(a.id) ? "bg-lima-o" : "bg-lila-c")} />
              ))}
            </div>
            <p className="m-0 mt-2 text-[12.5px] text-gris">
              Cada actividad resuelta por primera vez da 1 punto extra para el examen.
            </p>
            {siguiente && (
              <Link href={`/retos/python/${siguiente.id}`} className="mt-2 inline-block text-[13.5px] font-semibold text-morado-2 underline underline-offset-4">
                Seguir con «{siguiente.titulo}»
              </Link>
            )}
          </div>
        </div>
      </div>

      {NIVELES.map((nivel) => {
        const actividades = ACTIVIDADES_PYTHON.filter((a) => a.nivel === nivel.id);
        if (actividades.length === 0) return null;
        return (
          <section key={nivel.id} aria-labelledby={`nivel-${nivel.id}`}>
            <h2 id={`nivel-${nivel.id}`} className="m-0 mb-3 font-heading text-[20px] font-semibold tracking-tight text-noche">
              Nivel {nivel.numero}: {nivel.nombre}
            </h2>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
              {actividades.map((actividad) => {
                const hecha = hechas.includes(actividad.id);
                return (
                  <li key={actividad.id}>
                    <Link
                      href={`/retos/python/${actividad.id}`}
                      className="flex h-full items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_0_0_1.5px_rgba(134,82,253,0.45)]"
                    >
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-xl text-[13px] font-bold",
                          hecha ? "bg-lima text-noche" : "bg-lila-c text-morado-2",
                        )}
                        aria-label={hecha ? "Resuelta" : undefined}
                      >
                        {hecha ? <FontAwesomeIcon icon={faCheck} className="size-3.5" /> : "py"}
                      </span>
                      <span className="min-w-0">
                        <b className="block text-[15px] text-noche">{actividad.titulo}</b>
                        <span className="text-[13px] text-gris">
                          {actividad.tema}
                          {actividad.libreria && (
                            <code className="ml-2 rounded-full bg-noche px-2 py-0.5 font-mono text-[11px] text-lima">
                              {actividad.libreria}
                            </code>
                          )}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
