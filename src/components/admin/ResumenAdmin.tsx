"use client";

import { iCodigo, iColegio, Icono, iDocente, iPareja } from "@/components/ui/Icono";
import Link from "next/link";
import { useAdmin } from "@/lib/admin/admin";
import { ACTIVIDAD_PLATAFORMA, DOCENTES_ADMIN, EVENTOS_RECIENTES } from "@/lib/admin/datos";
import { useMantenimiento } from "@/lib/admin/useMantenimiento";
import { cn } from "@/lib/utils";

const COLOR_EVENTO = { docente: "bg-lila-c text-morado-2", estudiantes: "bg-lima text-noche", sistema: "bg-perla text-gris" };
const NOMBRE_EVENTO = { docente: "Docente", estudiantes: "Estudiantes", sistema: "Sistema" };

/** Actividad de la plataforma: cifras, pasos por día y lo último que pasó. */
export function ResumenAdmin() {
  const { colegios, inactivos, funciones } = useAdmin();
  const mantenimiento = useMantenimiento();
  const activos = DOCENTES_ADMIN.filter((d) => d.activo && !inactivos.includes(d.id));
  const estudiantes = colegios.reduce((s, c) => s + c.estudiantes, 0);
  const max = Math.max(...ACTIVIDAD_PLATAFORMA.map((d) => d.pasos));
  const total = ACTIVIDAD_PLATAFORMA.reduce((s, d) => s + d.pasos, 0);
  const apagadas = Object.values(funciones).filter((v) => !v).length;

  const cifras = [
    { icono: iColegio, titulo: "Colegios vinculados", valor: colegios.length, detalle: `${colegios.filter((c) => c.estado === "activo").length} activos`, href: "/admin/colegios" },
    { icono: iDocente, titulo: "Docentes activos", valor: activos.length, detalle: `de ${DOCENTES_ADMIN.length} registrados`, href: "/admin/docentes" },
    { icono: iPareja, titulo: "Estudiantes", valor: estudiantes, detalle: "en todos los colegios", href: "/admin/colegios" },
    { icono: iCodigo, titulo: "Funciones apagadas", valor: apagadas, detalle: apagadas ? "Revisar en desarrollo" : "Todo encendido", href: "/admin/desarrollo" },
  ];

  return (
    <div className="space-y-5">
      <p className="rounded-2xl bg-lila-c px-4 py-3 text-[14px] text-noche">
        <b>Datos de ejemplo.</b> Estas cifras muestran cómo se verá el panel. Serán reales cuando se conecte la base de datos.
      </p>
      {mantenimiento.activo && (
        <Link href="/admin/mantenimiento" className="block rounded-2xl bg-[#FFF1EC] px-4 py-3 text-[14px] font-semibold text-[#B5321F] shadow-[0_0_0_1px_rgba(229,72,77,0.2)]">
          La plataforma está en mantenimiento. Docentes y estudiantes no pueden entrar. Cambiarlo
        </Link>
      )}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cifras.map((c) => (
          <Link key={c.titulo} href={c.href} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)] transition-transform hover:-translate-y-0.5">
            <span className="grid size-11 place-items-center rounded-xl bg-lila-c text-morado-2">
              <Icono icono={c.icono} className="size-4" />
            </span>
            <span>
              <small className="block text-[13px] font-semibold text-gris">{c.titulo}</small>
              <b className="block font-heading text-[26px] leading-none text-noche">{c.valor}</b>
              <small className="text-[13px] text-gris">{c.detalle}</small>
            </span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section className="rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]" aria-labelledby="act-titulo">
          <h2 id="act-titulo" className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">Pasos completados por día</h2>
          <p className="m-0 mt-0.5 text-[13px] text-gris">{total} pasos de reto en las últimas dos semanas, en toda la plataforma.</p>
          <div className="mt-4 flex h-[190px] items-end gap-2 overflow-x-auto" role="img" aria-label={`Pasos por día, máximo ${max}`}>
            {ACTIVIDAD_PLATAFORMA.map((d, i) => (
              <div key={d.dia} className="flex min-w-11 flex-1 flex-col items-center gap-1.5">
                <small className="text-[13px] font-semibold text-noche">{d.pasos}</small>
                <span
                  className={cn("w-full max-w-[34px] rounded-t-lg", i === ACTIVIDAD_PLATAFORMA.length - 1 ? "bg-lima-o" : "bg-noche")}
                  style={{ height: `${(d.pasos / max) * 130}px` }}
                />
                <small className="text-[13px] whitespace-nowrap text-gris">{d.dia}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]" aria-labelledby="ev-titulo">
          <h2 id="ev-titulo" className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">Lo último</h2>
          <ul className="m-0 mt-3 grid list-none gap-3 p-0">
            {EVENTOS_RECIENTES.map((e) => (
              <li key={e.texto} className="flex gap-3 text-[13.5px]">
                <span className={cn("h-fit shrink-0 rounded-full px-2 py-0.5 text-[13px] font-semibold", COLOR_EVENTO[e.tipo])}>{NOMBRE_EVENTO[e.tipo]}</span>
                <span className="min-w-0">
                  <span className="text-noche">{e.texto}</span>
                  <small className="block text-gris">{e.hora}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
