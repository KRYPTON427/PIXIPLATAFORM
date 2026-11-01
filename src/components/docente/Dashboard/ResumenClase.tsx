"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faFileCircleCheck,
  faHandHoldingHeart,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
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
import { claveDeNombres, datosDePareja, nombresDeId } from "@/lib/retos/parejas";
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
  icono: typeof faTrophy;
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
            <FontAwesomeIcon icon={faTrophy} className="size-3" />
          </span>
        </span>
      ) : (
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl",
          tono === "oscuro" ? "bg-lima text-noche" : tono === "alerta" ? "bg-[#FFD9D2] text-[#B5321F]" : "bg-lila-c text-morado-2",
        )}
      >
        <FontAwesomeIcon icon={icono} className="size-4" />
      </span>
      )}
      <span className="min-w-0">
        <small className={cn("block text-[12px] font-semibold", tono === "oscuro" ? "text-[#CFC9DE]" : "text-gris")}>{titulo}</small>
        <b className="block truncate text-[17px] leading-tight">{valor}</b>
        <small className={cn("block truncate text-[12px]", tono === "oscuro" ? "text-lima" : "text-gris")}>{detalle}</small>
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

  const sinEmpezar = clase.computadores.filter((pc) => {
    const fila = "estudiantes" in clase ? clase.estudiantes.find((e) => e.nombre.toLowerCase() === pc.estudiantes.join(" y ").toLowerCase()) : undefined;
    return !fila || fila.estado === "nuevo";
  }).length;
  const bajas = clase.computadores.filter((pc) =>
    datosDePareja(pc.estudiantes, perfiles, resultados).examenes.some((r) => r.nota < config.notaAprobacion),
  ).length;
  const ayuda = sinEmpezar + bajas;

  const proximo =
    ahora === null
      ? undefined
      : deLaClase(clase.codigo)
          .filter((e) => estadoDelExamen(e, ahora) !== "cerrado")
          .sort((a, b) => a.inicio.localeCompare(b.inicio))[0];

  const ranking = calcularRanking(clase, perfiles, (pareja) => {
    const clave = claveDeNombres(pareja);
    return Object.entries(estado.retos)
      .filter(([llave]) => nombresDeId(llave.split("::")[0]) === clave)
      .reduce((s, [, reto]) => s + Object.values(reto.metas).filter((m) => m === "cumplida").length, 0);
  });
  const lider = ranking[0];

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      <Tarjeta
        icono={faHandHoldingHeart}
        titulo="Necesitan ayuda"
        valor={ayuda === 1 ? "1 pareja" : `${ayuda} parejas`}
        detalle={`${sinEmpezar} sin empezar, ${bajas} con nota baja`}
        href="/docente/notas"
        tono={ayuda > 0 ? "alerta" : "claro"}
      />
      <Tarjeta
        icono={faChartLine}
        titulo="Promedio de exámenes"
        valor={promedio !== null ? formatoNota(promedio) : "Sin notas"}
        detalle={promedio !== null ? `${notas.length} exámenes entregados` : "Aún no hay exámenes entregados"}
        href="/docente/notas"
      />
      <Tarjeta
        icono={faFileCircleCheck}
        titulo={proximo && ahora !== null && estadoDelExamen(proximo, ahora) === "abierto" ? "Examen abierto" : "Próximo examen"}
        valor={proximo ? proximo.titulo : "Ninguno"}
        detalle={proximo ? fechaDelExamen(proximo.inicio) : "Programar un examen"}
        href="/docente/examenes"
      />
      <Tarjeta
        icono={faTrophy}
        titulo="Va de primeras"
        valor={lider ? `Computador ${lider.computador}` : "Sin parejas"}
        detalle={lider ? `${nombresCortos(lider.pareja)}, ${lider.pixiPoints} PP` : "Agreguen parejas"}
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
  const ranking = calcularRanking(clase, estado.perfiles ?? {}, () => 0).slice(0, 3);

  return (
    <section aria-labelledby="competencia-mini" className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
      <div className="mb-2 flex items-baseline justify-between">
        <h2 id="competencia-mini" className="m-0 font-heading text-[17px] font-semibold tracking-tight text-noche">
          Competencia
        </h2>
        <Link href="/docente/notas" className="text-[12.5px] font-semibold text-morado-2 underline underline-offset-4">
          Ver todo
        </Link>
      </div>
      {ranking.length === 0 ? (
        <p className="m-0 text-[13px] text-gris">Todavía no hay parejas en este curso.</p>
      ) : (
        <ol className="m-0 grid list-none gap-1.5 p-0">
          {ranking.map((fila) => (
            <li key={fila.computador} className="flex items-center gap-2.5 text-[13px]">
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold",
                  fila.puesto === 1 ? "bg-[#F5C542] text-noche" : "bg-perla text-gris",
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
