"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSesionDocente } from "@/lib/retos/estado-local";

/**
 * Si nadie entró como docente en este equipo, lleva al acceso del docente.
 * Protege la interfaz; la protección real de los datos llegará con las cuentas de Supabase.
 */
export function GuardiaDocente() {
  const { activa } = useSesionDocente();
  const router = useRouter();

  useEffect(() => {
    if (activa === false) router.replace("/entrar/docente");
  }, [activa, router]);

  return null;
}
