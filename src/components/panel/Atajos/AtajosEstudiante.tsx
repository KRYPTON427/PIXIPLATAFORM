"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPython } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight, faTrophy } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useFunciones } from "@/lib/admin/admin";
import { ACTIVIDADES_PYTHON } from "@/lib/python/actividades";
import { usePerfil } from "@/lib/retos/estado-local";
import { ordinal, useRanking } from "@/lib/retos/ranking";

/** En el inicio del panel: cómo van en Python y en la competencia, con acceso directo. */
export function AtajosEstudiante() {
  const { perfil, sesion } = usePerfil();
  const { mio, ranking } = useRanking();
  const funciones = useFunciones();
  if (!sesion) return null;

  const hechas = perfil.pythonCompletadas ?? [];
  const siguiente = ACTIVIDADES_PYTHON.find((a) => !hechas.includes(a.id));

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {funciones.python && (
        <Link
          href={siguiente ? `/retos/python/${siguiente.id}` : "/retos/python/libre"}
          className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)] transition-transform hover:-translate-y-0.5"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-noche text-lima">
            <FontAwesomeIcon icon={faPython} className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <b className="block text-[15px] text-noche">
              Python: {hechas.length} de {ACTIVIDADES_PYTHON.length}
            </b>
            <small className="block truncate text-[13px] text-gris">
              {siguiente ? `Sigue: ${siguiente.titulo}` : "¡Terminaron todas! Practiquen en el espacio libre."}
            </small>
          </span>
          <FontAwesomeIcon icon={faArrowRight} className="size-3.5 text-morado-2 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
      {funciones.competencia && mio && (
        <Link
          href="/retos/competencia"
          className="group flex items-center gap-3 rounded-2xl bg-noche p-4 text-white transition-transform hover:-translate-y-0.5"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lima text-noche">
            <FontAwesomeIcon icon={faTrophy} className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <b className="block text-[15px]">
              Van de {ordinal(mio.puesto)} de {ranking.length}
            </b>
            <small className="block text-[13px] text-lima">{mio.pixiPoints} PixiPoints</small>
          </span>
          <FontAwesomeIcon icon={faArrowRight} className="size-3.5 text-lima transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
