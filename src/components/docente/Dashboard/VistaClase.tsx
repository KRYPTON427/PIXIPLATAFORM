"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import Link from "next/link";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { useClaseActiva } from "@/lib/retos/docente";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { datosDePareja } from "@/lib/retos/parejas";
import { avanceDePareja } from "@/lib/retos/progreso";
import { formatoNota } from "@/lib/retos/puntos-extra";
import { nombresCortos } from "@/lib/retos/ranking";
import type { Clase } from "@/lib/retos/types";
import dash from "./Dashboard.module.css";

interface VistaClaseProps {
  clases: Clase[];
  titulos: Record<string, string>;
}

/** «Grado séptimo, curso 701. 6 parejas…» de la clase que el docente tiene abierta. */
export function SubtituloClase({ clases: clasesBase }: { clases: Clase[] }) {
  const clases = useClasesDocente(clasesBase);
  const { clase } = useClaseActiva(clases);
  if (!clase) return null;
  return (
    <p>
      {clase.grado}. {clase.computadores.length === 1 ? "1 pareja" : `${clase.computadores.length} parejas`} con Pixi.
    </p>
  );
}

/** Lo que conviene mirar primero: notas bajas, parejas sin ayudas y retos recién terminados. */
export function ParaRevisar({ clases: clasesBase, titulos }: VistaClaseProps) {
  const clases = useClasesDocente(clasesBase);
  const { clase } = useClaseActiva(clases);
  const [estado] = useEstadoLocal();
  const { notaAprobacion } = useConfigPlataforma();
  if (!clase) return null;
  const lista = clase.computadores
    .flatMap((pc) => {
      const avance = avanceDePareja(estado.retos, pc.estudiantes);
      const baja = datosDePareja(pc.estudiantes, estado.perfiles ?? {}, estado.resultados ?? {}).examenes.find(
        (r) => r.nota < notaAprobacion,
      );
      const reto = avance.actual ? (titulos[avance.actual.reto] ?? avance.actual.reto) : "";
      const motivo = baja
        ? `Sacaron ${formatoNota(baja.nota)} en un examen`
        : avance.sinAyudas
          ? `Se quedaron sin ayudas en «${reto}»`
          : avance.actual?.estado === "listo"
            ? `Terminaron «${reto}»`
            : null;
      return motivo ? [{ ...pc, motivo, orden: baja ? 0 : avance.sinAyudas ? 1 : 2 }] : [];
    })
    .sort((a, b) => a.orden - b.orden || a.numero - b.numero)
    .slice(0, 3);

  return (
    <section aria-labelledby="revisar-titulo">
      <div className={dash.seccionCab}>
        <h2 id="revisar-titulo" className={dash.titulo}>
          Para revisar
        </h2>
      </div>
      {lista.length === 0 ? (
        <p className="m-0 text-[14px] text-gris">Nada pendiente por ahora en {clase.nombre}.</p>
      ) : (
        <ul className={dash.alertas}>
          {lista.map((pareja) => (
            <li key={pareja.numero}>
              <Link href={`/docente/estudiantes#computador-${pareja.numero}`} className={dash.alerta}>
                <span className={dash.inicial} aria-hidden="true">
                  {pareja.numero}
                </span>
                <span>
                  <b>{nombresCortos(pareja.estudiantes)}</b>
                  <small>{pareja.motivo}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
