"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import Image from "next/image";
import { AVATARES, FONDOS, iniciales } from "@/components/panel/PerfilPareja/avatares";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { gradoDePareja, infoGrado } from "@/lib/retos/grados";
import { infoNivel } from "@/lib/retos/niveles";
import { datosDePareja } from "@/lib/retos/parejas";
import { TOTAL_PASOS } from "@/lib/retos/pasos";
import { avanceDePareja } from "@/lib/retos/progreso";
import { formatoBono, formatoNota } from "@/lib/retos/puntos-extra";
import type { Computador } from "@/lib/retos/types";
import { useClaseActiva } from "@/lib/retos/docente";
import { descargarCsv, nombreArchivo } from "@/lib/csv";
import { cn } from "@/lib/utils";

interface ClasePerfiles {
  codigo: string;
  nombre: string;
  computadores: Computador[];
}

/**
 * Perfiles de las estudiantes para el docente: una tarjeta por computador con el avatar
 * y el nombre de equipo que eligieron, su nivel, grado, puntos de Pixi y notas.
 */
export function PerfilesEstudiantes({ clases: clasesBase, titulos }: { clases: ClasePerfiles[]; titulos: Record<string, string> }) {
  const clases = useClasesDocente(clasesBase);
  const [estado, , cargado] = useEstadoLocal();
  const { clase, elegir: setClaseCodigo } = useClaseActiva(clases);
  if (!clase) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Clases">
        {clases.map((c) => (
          <button
            key={c.codigo}
            type="button"
            role="tab"
            aria-selected={c.codigo === clase.codigo}
            onClick={() => setClaseCodigo(c.codigo)}
            className={cn(
              "rounded-full px-4 py-2 text-[14px] font-semibold",
              c.codigo === clase.codigo
                ? "bg-noche text-white"
                : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.08)]",
            )}
          >
            {c.nombre}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2" data-no-imprimir>
        <button
          type="button"
          onClick={() =>
            descargarCsv(`perfiles-${nombreArchivo(clase.nombre)}`, [
              ["Computador", "Estudiante 1", "Estudiante 2", "Equipo", "Nivel", "Grado", "Actividades de Pixi", "Puntos sin usar"],
              ...clase.computadores.map((pc) => {
                const { perfil } = datosDePareja(pc.estudiantes, estado.perfiles ?? {}, estado.resultados ?? {});
                return [
                  pc.numero,
                  pc.estudiantes[0],
                  pc.estudiantes[1],
                  perfil.apodo ?? "",
                  perfil.nivel ? infoNivel(perfil.nivel).nombre : "",
                  perfil.grado ?? "",
                  perfil.historialPixi?.length ?? 0,
                  perfil.puntos ?? 0,
                ];
              }),
            ])
          }
          className="inline-flex items-center gap-2 rounded-full bg-lila-c px-4 py-2 text-[13.5px] font-semibold text-morado-2"
        >
          Descargar en Excel
        </button>
        <button type="button" onClick={() => window.print()} className="rounded-full bg-white px-4 py-2 text-[13.5px] font-semibold text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)]">
          Imprimir
        </button>
      </div>

      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 2xl:grid-cols-3">
        {clase.computadores.map((computador) => {
          const { perfil, examenes } = datosDePareja(
            computador.estudiantes,
            estado.perfiles ?? {},
            estado.resultados ?? {},
          );
          const avatar = AVATARES.find((a) => a.id === perfil.avatar);
          const fondo = FONDOS.find((f) => f.id === perfil.avatarFondo) ?? FONDOS[0];
          const { actual } = avanceDePareja(estado.retos, computador.estudiantes);
          const historial = perfil.historialPixi ?? [];
          const grado = perfil.grado ?? gradoDePareja(clase.codigo, computador.estudiantes);
          return (
            <li
              key={computador.numero}
              id={`computador-${computador.numero}`}
              className="scroll-mt-6 rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)] target:shadow-[0_0_0_2px_var(--morado)]"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid size-16 shrink-0 place-items-center rounded-2xl"
                  style={{ background: fondo.color }}
                  aria-hidden="true"
                >
                  {avatar ? (
                    <Image src={avatar.imagen} alt="" className="h-10 w-auto" />
                  ) : (
                    <b className={cn("font-heading text-[20px]", fondo.id === "noche" ? "text-lima" : "text-morado-2")}>
                      {iniciales(computador.estudiantes)}
                    </b>
                  )}
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-[13px] font-semibold text-gris">Computador {computador.numero}</p>
                  {perfil.apodo && (
                    <p className="m-0 truncate font-heading text-[18px] font-semibold text-noche">{perfil.apodo}</p>
                  )}
                  <p className="m-0 text-[14px] font-semibold text-noche">{computador.estudiantes.join(" y ")}</p>
                </div>
              </div>

              <dl className="m-0 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
                <div>
                  <dt className="text-gris">Nivel</dt>
                  <dd className="m-0 font-semibold text-noche">
                    {perfil.nivel ? infoNivel(perfil.nivel).nombre : "Sin prueba"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gris">Grado</dt>
                  <dd className="m-0 font-semibold text-noche">
                    {grado ? `${grado}°, ${infoGrado(grado).nombre}` : "Sin elegir"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gris">Reto actual</dt>
                  <dd className="m-0 font-semibold text-noche">
                    {actual
                      ? `${titulos[actual.reto] ?? actual.reto}, ${actual.estado === "listo" ? "terminado" : `paso ${actual.pasoActual} de ${TOTAL_PASOS}`}`
                      : "Sin empezar"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gris">Actividades de Pixi</dt>
                  <dd className="m-0 font-semibold text-noche">
                    {cargado ? historial.length : "…"}, puntos sin usar {formatoBono(perfil.puntos ?? 0)}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-gris">Exámenes</dt>
                  <dd className="m-0 font-semibold text-noche">
                    {examenes.length === 0 ? "Sin exámenes" : examenes.map((r) => formatoNota(r.nota)).join(", ")}
                  </dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
