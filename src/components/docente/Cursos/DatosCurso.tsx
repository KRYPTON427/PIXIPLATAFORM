"use client";

import { useState } from "react";
import { Selector } from "@/components/ui/Selector/Selector";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { useClasesDocente, useCursos } from "@/lib/retos/clases-docente";
import { CLASES } from "@/lib/retos/datos-ejemplo";
import { useClaseActiva } from "@/lib/retos/docente";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { GRADOS } from "@/lib/retos/grados";
import type { Clase } from "@/lib/retos/types";

/** Datos del curso abierto: nombre, grado y código. Solo se editan los cursos que el docente creó. */
export function DatosCurso({ clases: base }: { clases: Clase[] }) {
  const clases = useClasesDocente(base);
  const { clase } = useClaseActiva(clases);
  const { esCreada, editar, nuevoCodigo } = useCursos();
  const [estado, actualizar] = useEstadoLocal();
  const config = useConfigPlataforma();
  const [confirmar, setConfirmar] = useState(false);
  const [aviso, setAviso] = useState("");
  if (!clase) return null;

  const creada = (estado.configDocente.clasesCreadas ?? []).find((c) => c.codigo === clase.codigo);
  const campo =
    "h-11 w-full rounded-xl bg-white px-3 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]";

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]" aria-labelledby="curso-titulo">
      <h2 id="curso-titulo" className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">
        Datos del curso
      </h2>
      {!esCreada(clase.codigo) || !creada ? (
        <p className="m-0 text-[14px] text-gris">
          {clase.nombre} viene del registro del colegio. Su nombre y su código los cambia el administrador.
        </p>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-[13.5px] font-semibold text-noche">Nombre</span>
              <input className={campo} defaultValue={creada.nombre} maxLength={20} onBlur={(e) => editar(clase.codigo, { nombre: e.target.value })} />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[13.5px] font-semibold text-noche">Grado</span>
              <Selector
                etiqueta="Grado del curso"
                valor={String(creada.grado)}
                alCambiar={(v) => editar(clase.codigo, { grado: Number(v) })}
                opciones={GRADOS.filter((g) => config.gradosHabilitados.includes(g.numero) || g.numero === creada.grado).map((g) => ({
                  valor: String(g.numero),
                  etiqueta: `${g.numero}°, ${g.nombre}`,
                }))}
              />
            </label>
          </div>
          <div className="rounded-2xl bg-perla p-4">
            <p className="m-0 text-[14px] text-noche">
              Código actual: <b className="font-mono tracking-[0.15em]">{clase.codigo}</b>
            </p>
            <p className="m-0 mt-1 text-[13px] text-gris">Si el código se compartió por error, generen uno nuevo. El anterior deja de servir.</p>
            {confirmar ? (
              <div className="mt-2 flex gap-3 text-[13.5px] font-semibold">
                <button
                  type="button"
                  className="rounded-full bg-noche px-4 py-1.5 text-white"
                  onClick={() => {
                    const usados = [...CLASES.map((c) => c.codigo), ...clases.map((c) => c.codigo)];
                    const nuevo = nuevoCodigo(clase.codigo, usados);
                    setAviso(`Nuevo código: ${nuevo}. Compártanlo con sus estudiantes.`);
                    setConfirmar(false);
                    actualizar((g) => g);
                  }}
                >
                  Sí, generar código nuevo
                </button>
                <button type="button" className="text-gris underline underline-offset-4" onClick={() => setConfirmar(false)}>
                  Cancelar
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmar(true)} className="mt-2 text-[13.5px] font-semibold text-morado-2 underline underline-offset-4">
                Generar código nuevo
              </button>
            )}
            {aviso && (
              <p role="status" className="m-0 mt-2 text-[13.5px] font-semibold text-[#3F6B00]">
                {aviso}
              </p>
            )}
          </div>
        </>
      )}
    </section>
  );
}
