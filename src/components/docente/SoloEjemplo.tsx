"use client";

import type { ReactNode } from "react";
import { useEstadoLocal } from "@/lib/retos/estado-local";

/** Muestra datos de ejemplo solo al docente de muestra; un docente nuevo no ve datos inventados. */
export function SoloEjemplo({ children }: { children: ReactNode }) {
  const [estado, , cargado] = useEstadoLocal();
  if (!cargado || estado.configDocente.cuenta === "nueva") return null;
  return <>{children}</>;
}
