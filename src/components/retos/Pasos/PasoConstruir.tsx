"use client";

import { Icono, iExterno } from "@/components/ui/Icono";
import { useState } from "react";
import { Reflexion } from "@/components/retos/Reflexion/Reflexion";
import { TaskList, type Task } from "@/components/ui/task-list";
import { textoDeBloque } from "@/lib/retos/bloques";
import { useEstadoReto } from "@/lib/retos/estado-local";
import { conPasoHecho, conTrabajo } from "@/lib/retos/progreso";
import { sonar } from "@/lib/sonidos";
import type { Reto } from "@/lib/retos/types";

interface PasoConstruirProps {
  reto: Reto;
}

const EDITORES = {
  mblock: { nombre: "mBlock", url: "https://ide.mblock.cc/" },
  microbit: { nombre: "MakeCode para micro:bit", url: "https://makecode.microbit.org/" },
} as const;

/** Paso 4: lista de tareas para construir el programa en el editor real, y reflexión al probarlo. */
export function PasoConstruir({ reto }: PasoConstruirProps) {
  const { reto: estado, actualizarReto, cargado } = useEstadoReto(reto.slug);
  return (
    <ListaConstruir
      key={cargado ? "guardado" : "inicial"}
      reto={reto}
      marcadas={estado.tareas ?? []}
      onCambiar={(tareas) =>
        actualizarReto((actual) => {
          const nuevo = { ...conTrabajo(actual), tareas };
          return tareas.every(Boolean) ? conPasoHecho(nuevo, "construir") : nuevo;
        })
      }
    />
  );
}

function ListaConstruir({
  reto,
  marcadas,
  onCambiar,
}: PasoConstruirProps & { marcadas: boolean[]; onCambiar: (tareas: boolean[]) => void }) {
  const editor = EDITORES[reto.plataforma];
  const [tareas, setTareas] = useState<Task[]>(() =>
    reto.tareasConstruir.map((label, indice) => ({ id: `tarea-${indice}`, label, done: marcadas[indice] ?? false })),
  );
  const hechas = tareas.filter((tarea) => tarea.done).length;
  const todasHechas = hechas === tareas.length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-[1.2fr_1fr] gap-8 max-md:grid-cols-1">
        <section aria-labelledby="tareas-titulo">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 id="tareas-titulo" className="m-0 text-[15px] font-semibold text-gris">
              Marca cada tarea cuando la termines
            </h3>
            <span className="rounded-full bg-perla px-3 py-1 text-[13px] font-semibold text-gris">
              {hechas} de {tareas.length}
            </span>
          </div>
          <TaskList
            tasks={tareas}
            onTasksChange={(nuevas) => {
              setTareas(nuevas);
              onCambiar(nuevas.map((tarea) => Boolean(tarea.done)));
              if (nuevas.every((tarea) => tarea.done)) sonar("premio");
            }}
            size="lg"
            accent="var(--morado)"
            className="mt-4"
          />
          {todasHechas && (
            <p role="status" className="mt-4 mb-0 text-[15px] font-semibold text-[#3F6B00]">
              ¡Construido! Ahora cuenta qué pasó al probarlo.
            </p>
          )}
        </section>

        <aside className="rounded-2xl bg-perla p-5">
          <h3 className="m-0 font-heading text-[19px] font-semibold text-noche">
            Ábrelo en {editor.nombre}
          </h3>
          <p className="mt-2 mb-0 text-[14px] leading-relaxed text-[#3A3746]">
            Arma el programa con los mismos bloques que ordenaste en el paso 2, en el mismo
            orden. Después pruébalo y guarda el proyecto con el nombre del reto.
          </p>
          <a
            href={editor.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-noche px-5 text-[15px] font-semibold text-white shadow-[0_10px_20px_-12px_rgba(14,10,24,0.7)] transition-transform hover:-translate-y-px"
          >
            Abrir {editor.nombre}
            <Icono icono={iExterno} className="size-3.5" />
          </a>
        </aside>
      </div>

      {todasHechas && (
        <Reflexion
          retoSlug={reto.slug}
          pasoId="construir"
          bloques={reto.programa.map(textoDeBloque)}
          titulo={`Reflexiona: ¿funcionó en ${editor.nombre}?`}
        />
      )}
    </div>
  );
}
