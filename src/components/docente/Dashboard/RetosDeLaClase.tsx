"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MASCOTAS } from "@/components/retos/mascotas";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { infoNivel } from "@/lib/retos/niveles";
import { TOTAL_PASOS } from "@/lib/retos/pasos";
import { formatoNota, notaBase } from "@/lib/retos/puntos-extra";
import type { Clase, Nivel, PasoId } from "@/lib/retos/types";
import { useClaseActiva } from "@/lib/retos/docente";
import { cn } from "@/lib/utils";
import dash from "./Dashboard.module.css";

interface RetoResumen {
  slug: string;
  titulo: string;
  nivel: Nivel;
  plataforma: "mblock" | "microbit";
}

const FONDOS_RETO = ["#FFE9DC", "#EAF6C9", "#E6E0FF"];
const MASCOTA_RETO: PasoId[] = ["descomponer", "encontrar-error", "construir"];
/** Computadores que se muestran en el panel; el resto está en «Notas por computador». */
const VISIBLES = 5;
const NOMBRE_PLATAFORMA = { mblock: "mBlock", microbit: "micro:bit" } as const;
const normalizar = (nombre: string) => nombre.trim().toLowerCase();

/**
 * «Retos de la clase»: el docente elige el curso y el reto y ve la nota de cada computador.
 * La nota del reto sale de los pasos terminados: 5 de 5 es 5,0 y 1 de 5 es 1,8.
 */
export function RetosDeLaClase({
  clases: clasesBase,
  retos,
  completo = false,
}: {
  clases: Clase[];
  retos: RetoResumen[];
  /** En la página «Retos» se muestran todos en rejilla y todas las notas. */
  completo?: boolean;
}) {
  const clases = useClasesDocente(clasesBase);
  const [estado] = useEstadoLocal();
  const { clase: claseElegida } = useClaseActiva(clases);
  const [retoSlug, setRetoSlug] = useState(retos[0]?.slug ?? "");

  const clase = claseElegida;
  const reto = retos.find((r) => r.slug === retoSlug) ?? retos[0];
  if (!clase || !reto) return null;

  /** Pasos terminados por una pareja en el reto elegido. Primero lo guardado en este equipo, luego los datos de la clase. */
  function pasosDe(pareja: [string, string]): number {
    const nombres = pareja.map(normalizar).sort().join("|");
    const clave = Object.keys(estado.retos).find((k) => {
      const [id, slug] = k.split("::");
      return slug === reto.slug && id.split("|").slice(1).map(normalizar).sort().join("|") === nombres;
    });
    if (clave) {
      return Object.values(estado.retos[clave].metas).filter((meta) => meta === "cumplida").length;
    }
    const fila = clase.estudiantes.find((e) => normalizar(e.nombre) === normalizar(pareja.join(" y ")));
    if (!fila || fila.retoActual !== reto.slug) return 0;
    return fila.estado === "listo" ? TOTAL_PASOS : Math.max(0, fila.pasoActual - 1);
  }

  const filas = clase.computadores
    .map((computador) => {
      const pasos = pasosDe(computador.estudiantes);
      return { ...computador, pasos, nota: pasos > 0 ? notaBase(pasos, TOTAL_PASOS) : null };
    })
    .sort((a, b) => (b.nota ?? 0) - (a.nota ?? 0) || a.numero - b.numero);
  const conNota = filas.filter((f) => f.nota !== null);
  const promedio = conNota.length > 0 ? conNota.reduce((s, f) => s + (f.nota ?? 0), 0) / conNota.length : null;
  const terminaron = (slug: string) => clase.avancePorReto.find((a) => a.reto === slug)?.listos ?? 0;

  return (
    <section aria-labelledby="retos-titulo" className="space-y-3">
      <div className={dash.seccionCab}>
        <h2 id="retos-titulo" className={dash.titulo}>
          Retos de la clase
        </h2>
        {!completo && retos.length > 3 && (
          <Link href="/docente/retos" className={dash.enlace}>
            Ver todos los retos ({retos.length})
          </Link>
        )}
      </div>

      <div
        className={completo ? "grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3" : dash.retos}
        role="radiogroup"
        aria-label="Elegir reto"
      >
        {(completo ? retos : retos.slice(0, 3)).map((r, i) => (
          <button
            key={r.slug}
            type="button"
            role="radio"
            aria-checked={r.slug === reto.slug}
            onClick={() => setRetoSlug(r.slug)}
            className={cn(dash.reto, dash.retoBoton, r.slug === reto.slug && dash.retoActivo)}
          >
            {r.slug === reto.slug && <span className={dash.retoMarca}>Viendo sus notas</span>}
            <div className={dash.retoCab}>
              <span className={dash.retoIcono} style={{ background: FONDOS_RETO[i % FONDOS_RETO.length] }}>
                <Image src={MASCOTAS[MASCOTA_RETO[i % MASCOTA_RETO.length]]} alt="" />
              </span>
              <span>
                <b>{r.titulo}</b>
                <small>{TOTAL_PASOS} pasos</small>
              </span>
            </div>
            <div className={dash.retoDatos}>
              <div>
                <span>Terminaron</span>
                <b>
                  {terminaron(r.slug)} de {clase.computadores.length}
                </b>
              </div>
              <div>
                <span>Nivel</span>
                <b>
                  {infoNivel(r.nivel).nombre}, {NOMBRE_PLATAFORMA[r.plataforma]}
                </b>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div
        key={`${clase.codigo}-${reto.slug}`}
        className={cn("rounded-[18px] bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.05)]", dash.notasEntrada)}
        aria-live="polite"
      >
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="m-0 text-[15px] font-bold text-noche">
            Notas de «{reto.titulo}», {clase.nombre}
          </h3>
          <span className="text-[13px] text-gris">
            {promedio !== null ? `Promedio ${formatoNota(promedio)}. ` : ""}
            <Link href={`/retos/${reto.slug}`} className="font-semibold text-morado-2 underline underline-offset-4">
              Ver el reto
            </Link>
          </span>
        </div>
        <ul className="m-0 list-none divide-y divide-[rgba(14,10,24,0.06)] p-0">
          {filas.slice(0, completo ? filas.length : VISIBLES).map((fila) => (
            <li key={fila.numero} className="flex items-center gap-3 py-2 text-[13.5px]">
              <span className="w-24 shrink-0 font-semibold text-noche">Computador {fila.numero}</span>
              <span className="min-w-0 flex-1 truncate text-[#3A3746]">{fila.estudiantes.join(" y ")}</span>
              <span className="w-24 shrink-0 text-gris">
                {fila.pasos === 0 ? "Sin empezar" : `${fila.pasos} de ${TOTAL_PASOS} pasos`}
              </span>
              <b className={cn("w-10 shrink-0 text-right text-[15px]", fila.nota === null ? "text-gris" : "text-noche")}>
                {fila.nota !== null ? formatoNota(fila.nota) : "—"}
              </b>
            </li>
          ))}
        </ul>
        {!completo && filas.length > VISIBLES && (
          <Link href="/docente/notas" className="mt-2 inline-block text-[13px] font-semibold text-morado-2 underline underline-offset-4">
            Ver los {filas.length} computadores
          </Link>
        )}
        <p className="m-0 mt-2 text-[12px] text-gris">
          La nota del reto sale de los pasos terminados: los 5 pasos son 5,0. Cada computador es una pareja.
        </p>
      </div>
    </section>
  );
}
