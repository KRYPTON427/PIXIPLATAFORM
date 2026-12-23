"use client";

import { Icono, iCorazon, iExamen, iGrafica, iTrofeo } from "@/components/ui/Icono";
import Image from "next/image";
import Link from "next/link";
import chicaAlegre from "@/assets/images/chica-alegre.png";
import chicaDulce from "@/assets/images/chica-dulce.png";
import { useAhora } from "@/lib/hooks/useAhora";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { useClasesDocente } from "@/lib/retos/clases-docente";
import { useClaseActiva } from "@/lib/retos/docente";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { estadoDelExamen, fechaDelExamen, useExamenes } from "@/lib/retos/examenes";
import { datosDePareja } from "@/lib/retos/parejas";
import { avanceDePareja } from "@/lib/retos/progreso";
import { formatoNota } from "@/lib/retos/puntos-extra";
import { calcularRanking, nombresCortos } from "@/lib/retos/ranking";
import type { Clase } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

function Tarjeta({
  icono,
  titulo,
  valor,
  detalle,
  href,
  tono = "claro",
  pareja,
}: {
  /** Las dos chicas en lugar del ícono, para la pareja que va ganando. */
  pareja?: boolean;
  icono: typeof iTrofeo;
  titulo: string;
  valor: string;
  detalle: string;
  href: string;
  tono?: "claro" | "alerta" | "oscuro";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-2xl p-3.5 transition-transform hover:-translate-y-0.5",
        tono === "oscuro" && "bg-noche text-white",
        tono === "alerta" && "bg-[#FFF1EC] text-noche shadow-[0_0_0_1px_rgba(229,72,77,0.18)]",
        tono === "claro" && "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.06)]",
      )}
    >
      {pareja ? (
        <span className="relative h-14 w-[86px] shrink-0" aria-hidden="true">
          <Image src={chicaAlegre} alt="" className="absolute bottom-0 left-0 h-14 w-auto drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]" />
          <Image src={chicaDulce} alt="" className="absolute right-0 bottom-0 h-[52px] w-auto drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]" />
          <span className="absolute -top-1 left-[34px] grid size-6 place-items-center rounded-full bg-lima text-noche">
            <Icono icono={iTrofeo} className="size-3" />
          </span>
        </span>
      ) : (
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl",
          tono === "oscuro" ? "bg-lima text-noche" : tono === "alerta" ? "bg-[#FFD9D2] text-[#B5321F]" : "bg-lila-c text-morado-2",
        )}
      >
        <Icono icono={icono} className="size-4" />
      </span>
      )}
      <span className="min-w-0">
        <small className={cn("block text-[13px] font-semibold", tono === "oscuro" ? "text-[#CFC9DE]" : "text-gris")}>{titulo}</small>
        <b className="block truncate text-[17px] leading-tight">{valor}</b>
        <small className={cn("block truncate text-[13px]", tono === "oscuro" ? "text-lima" : "text-gris")}>{detalle}</small>
      </span>
    </Link>
  );
}

/** Lo que el docente necesita saber de un vistazo: quién necesita ayuda, promedio, próximo examen y líder. */
export function TarjetasResumen({ clases: base }: { clases: Clase[] }) {
  const clases = useClasesDocente(base);
  const { clase } = useClaseActiva(clases);
  const [estado] = useEstadoLocal();
  const { deLaClase } = useExamenes();
  const ahora = useAhora();
  const config = useConfigPlataforma();
  if (!clase) return null;

  const perfiles = estado.perfiles ?? {};
  const resultados = estado.resultados ?? {};
  const notas = clase.computadores
    .flatMap((pc) => datosDePareja(pc.estudiantes, perfiles, resultados).examenes.map((r) => r.nota));
  const promedio = notas.length > 0 ? notas.reduce((s, n) => s + n, 0) / notas.length : null;

  const avances = clase.computadores.map((pc) => ({
    ...avanceDePareja(estado.retos, pc.estudiantes),
    baja: datosDePareja(pc.estudiantes, perfiles, resultados).examenes.some((r) => r.nota < config.notaAprobacion),
  }));
  const sinEmpezar = avances.filter((a) => !a.actual).length;
  /* Piden atención quienes sacaron nota baja o gastaron todas las ayudas de un reto; no haber empezado no es un problema. */
  const ayuda = avances.filter((a) => a.baja || a.sinAyudas).length;

  const proximo =
    ahora === null
      ? undefined
      : deLaClase(clase.codigo)
          .filter((e) => estadoDelExamen(e, ahora) !== "cerrado")
          .sort((a, b) => a.inicio.localeCompare(b.inicio))[0];

  const ranking = calcularRanking(clase, perfiles, estado.retos);
  const lider = ranking[0]?.pixiPoints > 0 ? ranking[0] : undefined;

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Tarjeta
        icono={iCorazon}
        titulo="Necesitan ayuda"
        valor={ayuda === 0 ? "Ninguna pareja" : ayuda === 1 ? "1 pareja" : `${ayuda} parejas`}
        detalle={ayuda > 0 ? "Nota baja o sin ayudas" : sinEmpezar > 0 ? `${sinEmpezar} sin empezar` : "Todas ya empezaron"}
        href="/docente/notas"
        tono={ayuda > 0 ? "alerta" : "claro"}
      />
      <Tarjeta
        icono={iGrafica}
        titulo="Promedio de exámenes"
        valor={promedio !== null ? formatoNota(promedio) : "Sin notas"}
        detalle={promedio !== null ? `${notas.length} exámenes entregados` : "Aún no hay exámenes entregados"}
        href="/docente/notas"
      />
      <Tarjeta
        icono={iExamen}
        titulo={proximo && ahora !== null && estadoDelExamen(proximo, ahora) === "abierto" ? "Examen abierto" : "Próximo examen"}
        valor={proximo ? proximo.titulo : "Ninguno"}
        detalle={proximo ? fechaDelExamen(proximo.inicio) : "Programar un examen"}
        href="/docente/examenes"
      />
      <Tarjeta
        icono={iTrofeo}
        titulo="Va de primeras"
        valor={lider ? `Computador ${lider.computador}` : "Nadie todavía"}
        detalle={lider ? `${nombresCortos(lider.pareja)}, ${lider.pixiPoints} PP` : "Aún no hay PixiPoints"}
        href="/docente/notas"
        tono="oscuro"
        pareja={Boolean(lider)}
      />
    </div>
  );
}

/** Los tres primeros puestos de la competencia de la clase abierta. */
export function CompetenciaMini({ clases: base }: { clases: Clase[] }) {
  const clases = useClasesDocente(base);
  const { clase } = useClaseActiva(clases);
  const [estado] = useEstadoLocal();
  if (!clase) return null;
  const ranking = calcularRanking(clase, estado.perfiles ?? {}, estado.retos).slice(0, 3);

  return (
    <section aria-labelledby="competencia-mini" className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
      <div className="mb-2 flex items-baseline justify-between">
        <h2 id="competencia-mini" className="m-0 font-heading text-[17px] font-semibold tracking-tight text-noche">
          Competencia
        </h2>
        <Link href="/docente/notas" className="text-[13px] font-semibold text-morado-2 underline underline-offset-4">
          Ver todo
        </Link>
      </div>
      {ranking.length === 0 || ranking[0].pixiPoints === 0 ? (
        <p className="m-0 text-[13px] text-gris">{ranking.length === 0 ? "Todavía no hay parejas en este curso." : "Empieza cuando una pareja termine su primer paso."}</p>
      ) : (
        <ol className="m-0 grid list-none gap-1.5 p-0">
          {ranking.map((fila) => (
            <li key={fila.computador} className="flex items-center gap-2.5 text-[13px]">
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-bold",
                  fila.puesto === 1 && fila.pixiPoints > 0 ? "bg-[#F5C542] text-noche" : "bg-perla text-gris",
                )}
              >
                {fila.puesto}
              </span>
              <span className="min-w-0 flex-1 truncate text-noche">
                <b>PC {fila.computador}</b> {nombresCortos(fila.pareja)}
              </span>
              <b className="text-noche">{fila.pixiPoints} PP</b>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
