"use client";

import Link from "next/link";
import { useEstadoLocal } from "@/lib/retos/estado-local";

/** En «Entrar»: si ya hay una sesión abierta en este equipo, ofrece seguir donde estaban. */
export function ContinuarSesion() {
  const [estado, , cargado] = useEstadoLocal();
  if (!cargado) return null;
  const pareja = estado.sesion?.pareja;
  const docente = Boolean(estado.docenteActivo);
  if (!pareja && !docente) return null;

  return (
    <div className="mt-6 grid gap-2">
      {pareja && (
        <Link href="/retos" className="rounded-2xl bg-lila-c px-4 py-3 text-[14.5px] text-noche transition-colors hover:bg-[#D9D0FF]">
          <b className="block">Seguir como {pareja.map((n) => n.split(" ")[0]).join(" y ")}</b>
          <small className="text-gris">Su sesión sigue abierta en este computador.</small>
        </Link>
      )}
      {docente && (
        <Link href="/docente" className="rounded-2xl bg-perla px-4 py-3 text-[14.5px] text-noche transition-colors hover:bg-lila-c">
          <b className="block">Ir a mi panel docente</b>
          <small className="text-gris">Ya entraron como docente en este equipo.</small>
        </Link>
      )}
    </div>
  );
}
