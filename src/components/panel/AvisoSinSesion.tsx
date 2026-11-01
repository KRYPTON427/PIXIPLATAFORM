"use client";

import Link from "next/link";
import { useSesion } from "@/lib/retos/estado-local";

/** Si nadie entró con el código, avisa que el progreso no se guarda a nombre de nadie. */
export function AvisoSinSesion() {
  const { sesion, cargado } = useSesion();
  if (!cargado || sesion) return null;
  return (
    <p role="status" className="m-0 flex flex-wrap items-center gap-3 rounded-2xl bg-[#FFF1C9] px-4 py-3 text-[14px] text-[#7A5A0D]">
      Están viendo los retos sin entrar a una clase: su progreso no quedará guardado a su nombre.
      <Link href="/unirse" className="font-semibold text-noche underline underline-offset-4">
        Entrar con el código
      </Link>
    </p>
  );
}
