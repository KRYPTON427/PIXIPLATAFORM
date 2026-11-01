"use client";

import { Buscador, type ResultadoBusqueda } from "@/components/ui/Buscador/Buscador";
import { buscablesDocente } from "@/lib/retos/buscables";
import { useClasesDocente } from "@/lib/retos/clases-docente";
import type { Clase } from "@/lib/retos/types";

/** Buscador del docente: parejas de todos sus cursos (también los que creó) y sus páginas. */
export function BuscadorDocente({
  clases,
  extra = [],
  placeholder,
  tono,
  className,
}: {
  clases: Clase[];
  extra?: ResultadoBusqueda[];
  placeholder: string;
  tono?: "claro" | "oscuro";
  className?: string;
}) {
  const lista = useClasesDocente(clases) as Clase[];
  return <Buscador opciones={[...buscablesDocente(lista), ...extra]} placeholder={placeholder} tono={tono} className={className} />;
}
