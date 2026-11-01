"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import Link from "next/link";
import { ProgresoCircular } from "@/components/docente/Dashboard/ProgresoCircular";
import { ChipEstado } from "@/components/retos/ChipEstado";
import { useClaseActiva } from "@/lib/retos/docente";
import { TOTAL_PASOS } from "@/lib/retos/pasos";
import type { Clase } from "@/lib/retos/types";
import dash from "./Dashboard.module.css";

interface VistaClaseProps {
  clases: Clase[];
  titulos: Record<string, string>;
}

const titulo = (titulos: Record<string, string>, slug: string) => titulos[slug] ?? slug;

/** «Grado séptimo, curso 701. 6 parejas…» de la clase que el docente tiene abierta. */
export function SubtituloClase({ clases: clasesBase }: { clases: Clase[] }) {
  const clases = useClasesDocente(clasesBase);
  const { clase } = useClaseActiva(clases);
  if (!clase) return null;
  return (
    <p>
      {clase.grado}. {clase.computadores.length} parejas trabajando con Pixi.
    </p>
  );
}

/** Parejas de la clase abierta; cada fila lleva al perfil de ese computador. */
export function ParejasDeLaClase({ clases: clasesBase, titulos }: VistaClaseProps) {
  const clases = useClasesDocente(clasesBase);
  const { clase } = useClaseActiva(clases);
  if (!clase) return null;

  return (
    <section id="parejas" aria-labelledby="parejas-titulo">
      <div className={dash.seccionCab}>
        <h2 id="parejas-titulo" className={dash.titulo}>
          Parejas de {clase.nombre}
        </h2>
        <Link href="/docente/estudiantes" className={dash.enlace}>
          Ver perfiles
        </Link>
      </div>
      <ul key={clase.codigo} className={`${dash.parejas} ${dash.notasEntrada}`}>
        {clase.computadores.length === 0 && (
          <li className="rounded-2xl bg-white p-5 text-[14px] text-gris shadow-[0_0_0_1px_rgba(14,10,24,0.05)]">
            Este curso todavía no tiene parejas.{" "}
            <Link href="/docente/parejas" className="font-semibold text-morado-2 underline underline-offset-4">
              Subir el listado o agregarlas
            </Link>
          </li>
        )}
        {clase.computadores.map((computador) => {
          const nombre = computador.estudiantes.join(" y ");
          const pareja = clase.estudiantes.find((e) => e.nombre.toLowerCase() === nombre.toLowerCase());
          const avance = pareja
            ? Math.round(((pareja.estado === "listo" ? TOTAL_PASOS : pareja.pasoActual - 1) / TOTAL_PASOS) * 100)
            : 0;
          return (
            <li key={computador.numero}>
              <Link
                href={`/docente/estudiantes#computador-${computador.numero}`}
                className={dash.pareja}
                aria-label={`Ver el perfil de ${nombre}`}
              >
                <span className={dash.parejaNombre}>
                  <span className={dash.inicial} aria-hidden="true">
                    {nombre.charAt(0)}
                  </span>
                  <span>
                    <b>{nombre}</b>
                    <small>
                      Computador {computador.numero}. {pareja?.ultimoAcceso ?? "Aún no ha entrado"}
                    </small>
                  </span>
                </span>
                <span className={dash.parejaReto}>
                  <span>Reto actual</span>
                  <b>{pareja ? titulo(titulos, pareja.retoActual) : "Sin empezar"}</b>
                </span>
                <ProgresoCircular valor={avance} />
                <ChipEstado estado={pareja?.estado ?? "nuevo"} />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Parejas que terminaron o no han empezado, de la clase abierta. */
export function ParaRevisar({ clases: clasesBase, titulos }: VistaClaseProps) {
  const clases = useClasesDocente(clasesBase);
  const { clase } = useClaseActiva(clases);
  if (!clase) return null;
  const lista = clase.estudiantes.filter((pareja) => pareja.estado !== "en-curso").slice(0, 3);

  return (
    <section aria-labelledby="revisar-titulo">
      <div className={dash.seccionCab}>
        <h2 id="revisar-titulo" className={dash.titulo}>
          Para revisar
        </h2>
      </div>
      {lista.length === 0 ? (
        <p className="m-0 text-[13.5px] text-gris">Todas las parejas de {clase.nombre} van en curso.</p>
      ) : (
        <ul className={dash.alertas}>
          {lista.map((pareja) => (
            <li key={pareja.id} className={dash.alerta}>
              <span className={dash.inicial} aria-hidden="true">
                {pareja.nombre.charAt(0)}
              </span>
              <span>
                <b>{pareja.nombre}</b>
                <small>{titulo(titulos, pareja.retoActual)}</small>
              </span>
              <ChipEstado estado={pareja.estado} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
