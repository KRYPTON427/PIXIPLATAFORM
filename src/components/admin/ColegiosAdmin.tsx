"use client";

import { iColegio, Icono, iMas } from "@/components/ui/Icono";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { descargarCsv } from "@/lib/csv";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { Selector } from "@/components/ui/Selector/Selector";
import { useAdmin } from "@/lib/admin/admin";
import { NOMBRE_ESTADO, type EstadoVinculo } from "@/lib/admin/datos";
import { cn } from "@/lib/utils";

const campo =
  "h-11 w-full rounded-xl bg-white px-3 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]";

const fecha = (iso: string) => new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

/** Colegios vinculados a Pixi Code: estado del convenio, docentes y estudiantes. Se pueden agregar y pausar. */
export function ColegiosAdmin() {
  const { colegios, guardarColegios } = useAdmin();
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [aviso, setAviso] = useState("");
  const [buscar, setBuscar] = useState("");
  const [quitar, setQuitar] = useState<string | null>(null);
  const visibles = colegios.filter((c) => `${c.nombre} ${c.ciudad}`.toLowerCase().includes(buscar.trim().toLowerCase()));

  function agregar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!nombre.trim() || !ciudad.trim()) return;
    guardarColegios(
      [
      ...colegios,
      {
        id: `c-${Date.now().toString(36)}`,
        nombre: nombre.trim().slice(0, 80),
        ciudad: ciudad.trim().slice(0, 40),
        estado: "prueba",
        desde: new Date().toISOString(),
        docentes: 0,
        estudiantes: 0,
      },
    ],
      `Vinculó «${nombre.trim()}»`,
    );
    setAviso(`${nombre.trim()} quedó vinculado en período de prueba.`);
    setNombre("");
    setCiudad("");
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-3">
        <p className="rounded-2xl bg-lila-c px-4 py-3 text-[14px] text-noche">
          <b>Datos de ejemplo.</b> Esta lista será real cuando se conecte la base de datos.
        </p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          placeholder="Buscar colegio o ciudad"
          aria-label="Buscar colegio o ciudad"
          className="h-10 w-[min(280px,100%)] rounded-full bg-white px-4 text-[14px] shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]"
        />
        <button
          type="button"
          onClick={() =>
            descargarCsv("colegios-pixi-code", [
              ["Colegio", "Ciudad", "Estado", "Vinculado desde", "Docentes", "Estudiantes"],
              ...colegios.map((c) => [c.nombre, c.ciudad, NOMBRE_ESTADO[c.estado].texto, fecha(c.desde), c.docentes, c.estudiantes]),
            ])
          }
          className="ml-auto rounded-full bg-lila-c px-4 py-2 text-[13.5px] font-semibold text-morado-2"
        >
          Descargar en Excel
        </button>
      </div>
      {visibles.length === 0 && <p className="m-0 text-[14px] text-gris">Ningún colegio coincide con «{buscar}».</p>}
      <ul className="m-0 grid list-none content-start gap-3 p-0 sm:grid-cols-2">
        {visibles.map((c) => (
          <li key={c.id} className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lila-c text-morado-2">
                <Icono icono={iColegio} className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <b className="block text-[15px] leading-tight text-noche">{c.nombre}</b>
                <small className="text-[13px] text-gris">
                  {c.ciudad}. Vinculado desde el {fecha(c.desde)}.
                </small>
              </span>
              <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-[13px] font-semibold", NOMBRE_ESTADO[c.estado].clase)}>
                {NOMBRE_ESTADO[c.estado].texto}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-4 text-[13px] text-[#3A3746]">
              <span>
                <b className="text-noche">{c.docentes}</b> docentes
              </span>
              <span>
                <b className="text-noche">{c.estudiantes}</b> estudiantes
              </span>
              <Selector
                forma="pildora"
                etiqueta={`Estado de ${c.nombre}`}
                className="ml-auto"
                valor={c.estado}
                alCambiar={(v) => guardarColegios(colegios.map((x) => (x.id === c.id ? { ...x, estado: v as EstadoVinculo } : x)))}
                opciones={Object.entries(NOMBRE_ESTADO).map(([valor, { texto }]) => ({ valor, etiqueta: texto }))}
              />
            </div>
            <div className="mt-3 flex items-center gap-3 text-[13px] font-semibold">
              <Link href={`/admin/docentes?colegio=${c.id}`} className="text-morado-2 underline underline-offset-4">
                Ver sus docentes
              </Link>
              {quitar === c.id ? (
                <span className="ml-auto flex gap-2">
                  <button type="button" className="text-[#B5321F]" onClick={() => guardarColegios(colegios.filter((x) => x.id !== c.id), `Desvinculó «${c.nombre}»`)}>
                    Sí, desvincular
                  </button>
                  <button type="button" className="text-gris" onClick={() => setQuitar(null)}>
                    Cancelar
                  </button>
                </span>
              ) : (
                <button type="button" className="ml-auto text-gris hover:text-[#B5321F]" onClick={() => setQuitar(c.id)}>
                  Desvincular
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
      </div>

      <form onSubmit={agregar} className="h-fit space-y-3 rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
        <h2 className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">Vincular un colegio</h2>
        <label className="block space-y-1.5">
          <span className="text-[13.5px] font-semibold text-noche">Nombre</span>
          <input className={campo} value={nombre} maxLength={80} onChange={(e) => setNombre(e.target.value)} placeholder="Institución Educativa…" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[13.5px] font-semibold text-noche">Ciudad</span>
          <input className={campo} value={ciudad} maxLength={40} onChange={(e) => setCiudad(e.target.value)} placeholder="Bogotá" />
        </label>
        <BotonPixi type="submit" tono="lima" className="h-11 w-full text-[14px]" disabled={!nombre.trim() || !ciudad.trim()}>
          <Icono icono={iMas} className="size-3.5" />
          Vincular colegio
        </BotonPixi>
        {aviso && (
          <p role="status" className="m-0 text-[13.5px] font-semibold text-[#3F6B00]">
            {aviso}
          </p>
        )}
        <p className="m-0 text-[13px] text-gris">Los colegios nuevos empiezan en prueba. Pausar un colegio no borra sus datos.</p>
      </form>
    </div>
  );
}
