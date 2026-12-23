"use client";

import { useState } from "react";
import { Buscador } from "@/components/ui/Buscador/Buscador";
import { useAdmin } from "@/lib/admin/admin";
import { DOCENTES_ADMIN } from "@/lib/admin/datos";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { descargarCsv } from "@/lib/csv";
import { useValorCliente } from "@/lib/hooks/useValorCliente";
import { cn } from "@/lib/utils";

/** Docentes de la plataforma: colegio, cursos, parejas, último acceso y si pueden entrar. */
export function DocentesAdmin() {
  const { colegios, inactivos, alternarDocente } = useAdmin();
  const [estado] = useEstadoLocal();
  const delEnlace = useValorCliente(() => new URLSearchParams(window.location.search).get("colegio"), null);
  const [elegido, setFiltro] = useState<string | null>(null);
  const filtro = elegido ?? delEnlace ?? "todos";

  /* El docente registrado en este equipo también aparece. */
  const perfil = estado.configDocente.perfil;
  const registrado =
    estado.configDocente.cuenta === "nueva" && perfil?.nombre
      ? [{
          id: "local",
          nombre: perfil.nombre,
          correo: "Registrado en este equipo",
          colegio: "",
          area: perfil.area ?? "",
          cursos: estado.configDocente.clasesCreadas?.length ?? 0,
          parejas: Object.values(estado.configDocente.computadoresPorClase ?? {}).reduce((s, l) => s + l.length, 0),
          ultimoAcceso: "Hoy",
          activo: true,
        }]
      : [];
  const docentes = [...DOCENTES_ADMIN, ...registrado];
  const nombreColegio = (id: string) => colegios.find((c) => c.id === id)?.nombre ?? (perfil?.institucion || "Sin colegio");
  const visibles = docentes.filter((d) => filtro === "todos" || d.colegio === filtro);

  return (
    <div className="space-y-4">
        <p className="rounded-2xl bg-lila-c px-4 py-3 text-[14px] text-noche">
          <b>Datos de ejemplo.</b> Esta lista será real cuando se conecte la base de datos.
        </p>
      <div className="flex flex-wrap items-center gap-2">
        {[{ id: "todos", nombre: "Todos" }, ...colegios].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFiltro(c.id)}
            aria-pressed={filtro === c.id}
            className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold", filtro === c.id ? "bg-noche text-white" : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.1)]")}
          >
            {c.nombre}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            descargarCsv("docentes-pixi-code", [
              ["Docente", "Correo", "Colegio", "Área", "Cursos", "Parejas", "Último acceso", "Acceso"],
              ...docentes.map((d) => [d.nombre, d.correo, nombreColegio(d.colegio), d.area, d.cursos, d.parejas, d.ultimoAcceso, d.activo && !inactivos.includes(d.id) ? "Activo" : "Sin acceso"]),
            ])
          }
          className="ml-auto rounded-full bg-lila-c px-4 py-2 text-[13.5px] font-semibold text-morado-2"
        >
          Descargar en Excel
        </button>
        <Buscador
          className="w-[min(280px,100%)]"
          placeholder="Buscar docente"
          opciones={docentes.map((d) => ({ etiqueta: d.nombre, detalle: nombreColegio(d.colegio), href: "/admin/docentes" }))}
        />
      </div>

      <div className="overflow-x-auto rounded-3xl bg-white shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
        <table className="w-full min-w-[860px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="text-[13px] text-gris">
              <th className="px-5 py-3 font-semibold">Docente</th>
              <th className="px-3 py-3 font-semibold">Colegio</th>
              <th className="px-3 py-3 text-center font-semibold">Cursos</th>
              <th className="px-3 py-3 text-center font-semibold">Parejas</th>
              <th className="px-3 py-3 font-semibold">Último acceso</th>
              <th className="px-5 py-3 text-right font-semibold">Acceso</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((d) => {
              const puede = d.activo && !inactivos.includes(d.id);
              return (
                <tr key={d.id} className="border-t border-[rgba(14,10,24,0.06)]">
                  <td className="px-5 py-3">
                    <b className="block text-noche">{d.nombre}</b>
                    <small className="text-gris">{d.correo}. {d.area}</small>
                  </td>
                  <td className="px-3 py-3 text-[13.5px] text-[#3A3746]">{nombreColegio(d.colegio)}</td>
                  <td className="px-3 py-3 text-center font-semibold text-noche">{d.cursos}</td>
                  <td className="px-3 py-3 text-center font-semibold text-noche">{d.parejas}</td>
                  <td className="px-3 py-3 text-[13.5px] text-gris">{d.ultimoAcceso}</td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={puede}
                      aria-label={`${puede ? "Quitar" : "Dar"} acceso a ${d.nombre}`}
                      onClick={() => alternarDocente(d.id)}
                      disabled={d.id === "local"}
                      className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold disabled:opacity-60", puede ? "bg-lima text-noche" : "bg-perla text-gris")}
                    >
                      <i className={cn("size-2 rounded-full", puede ? "bg-[#3F6B00]" : "bg-gris")} />
                      {puede ? "Activo" : "Sin acceso"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
