"use client";

import { Icono, iCorona, iTrofeo } from "@/components/ui/Icono";
import Link from "next/link";
import { nombresCortos, ordinal, useRanking, type PuestoRanking } from "@/lib/retos/ranking";
import { cn } from "@/lib/utils";

const PODIO = [
  { puesto: 2, alto: "h-28", fondo: "bg-[#DCEBFF]", medalla: "bg-[#C9D4E3] text-noche" },
  { puesto: 1, alto: "h-36", fondo: "bg-lima", medalla: "bg-[#F5C542] text-noche" },
  { puesto: 3, alto: "h-20", fondo: "bg-[#FFE2D2]", medalla: "bg-[#E2A877] text-noche" },
];

function Escalon({ fila, alto, fondo, medalla }: { fila?: PuestoRanking; alto: string; fondo: string; medalla: string }) {
  if (!fila) return <div />;
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      {fila.puesto === 1 && <Icono icono={iCorona} className="size-6 text-[#F5C542]" />}
      <b className={cn("text-[14px] leading-tight text-noche", fila.propia && "text-morado-2")}>
        {nombresCortos(fila.pareja)}
        {fila.propia && <span className="block text-[13px]">Ustedes</span>}
      </b>
      <span className="text-[13px] text-gris">Computador {fila.computador}</span>
      <div className={cn("flex w-full flex-col items-center justify-start gap-1 rounded-t-2xl pt-3", alto, fondo)}>
        <span className={cn("grid size-9 place-items-center rounded-full text-[15px] font-bold", medalla)}>{fila.puesto}</span>
        <b className="text-[15px] text-noche">{fila.pixiPoints} PP</b>
      </div>
    </div>
  );
}

/** Competencia de la clase: podio, tabla de puestos y cuánto les falta para subir. */
export function Competencia() {
  const { cargado, clase, ranking, mio } = useRanking();
  if (!cargado) return null;
  if (!clase || !mio) {
    return (
      <p className="m-0 rounded-3xl bg-white p-6 text-[15px] text-[#3A3746] shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
        Para ver la competencia, entren con el código de su clase.{" "}
        <Link href="/unirse" className="font-semibold text-morado-2 underline underline-offset-4">
          Entrar con el código
        </Link>
      </p>
    );
  }

  const arriba = ranking[mio.puesto - 2];
  const faltan = arriba ? arriba.pixiPoints - mio.pixiPoints + 1 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-noche p-5 text-white">
        <span className="grid size-14 place-items-center rounded-2xl bg-lima text-noche">
          <Icono icono={iTrofeo} className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="m-0 text-[14px] text-[#CFC9DE]">{clase.nombre}</p>
          <p className="m-0 font-heading text-[26px] leading-tight font-semibold">
            {mio.pixiPoints === 0 ? "Todavía no tienen PixiPoints" : `Van de ${ordinal(mio.puesto)} con ${mio.pixiPoints} PixiPoints`}
          </p>
          <p className="m-0 mt-1 text-[14px] text-lima">
            {arriba
              ? `Les faltan ${faltan} PixiPoints para pasar al computador ${arriba.computador} (${nombresCortos(arriba.pareja)}).`
              : mio.pixiPoints === 0
                ? "La competencia apenas empieza. Terminen un paso de un reto y ganen sus primeros PixiPoints."
                : "¡Van de primeras! Sigan así para no perder el puesto."}
          </p>
          {arriba && (
            <div className="mt-2 h-2 max-w-[360px] overflow-hidden rounded-full bg-white/15" aria-hidden="true">
              <i className="block h-full rounded-full bg-lima" style={{ width: `${Math.min(100, (mio.pixiPoints / Math.max(1, arriba.pixiPoints)) * 100)}%` }} />
            </div>
          )}
        </div>
      </div>

      {ranking[0].pixiPoints > 0 && <div className="grid grid-cols-3 items-end gap-3 rounded-3xl bg-white px-5 pt-6 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
        {PODIO.map((p) => (
          <Escalon key={p.puesto} fila={ranking[p.puesto - 1]} alto={p.alto} fondo={p.fondo} medalla={p.medalla} />
        ))}
      </div>}

      <ol className="m-0 grid list-none gap-2 p-0">
        {ranking.map((fila) => (
          <li
            key={fila.computador}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]",
              fila.propia ? "bg-lila-c shadow-[0_0_0_2px_var(--morado)]" : "bg-white",
            )}
          >
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full text-[14px] font-bold",
                fila.puesto <= 3 && fila.pixiPoints > 0 ? "bg-noche text-lima" : "bg-perla text-gris",
              )}
            >
              {fila.pixiPoints > 0 ? fila.puesto : "–"}
            </span>
            <span className="min-w-0 flex-1">
              <b className="block text-[15px] text-noche">
                Computador {fila.computador}
                {fila.propia && " (ustedes)"}
              </b>
              <span className="text-[13px] text-gris">{fila.pareja.join(" y ")}</span>
            </span>
            <b className="text-[16px] text-noche">{fila.pixiPoints} PP</b>
          </li>
        ))}
      </ol>
      <p className="m-0 text-[13px] text-gris">
        Ganan PixiPoints con las actividades de Pixi (también pueden perder si arriesgan), con cada actividad de Python
        resuelta y con cada paso de un reto terminado.
      </p>
    </div>
  );
}
