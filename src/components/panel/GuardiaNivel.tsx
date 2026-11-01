"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePerfil } from "@/lib/retos/estado-local";

const RUTA_NIVEL = "/retos/nivel";

/** Si la pareja entró y aún no tiene nivel, la lleva primero a la prueba de nivel. */
export function GuardiaNivel() {
  const { perfil, sesion, cargado } = usePerfil();
  const ruta = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!cargado || !sesion || perfil.nivel) return;
    if (ruta !== RUTA_NIVEL) router.replace(RUTA_NIVEL);
  }, [cargado, sesion, perfil.nivel, ruta, router]);

  return null;
}
