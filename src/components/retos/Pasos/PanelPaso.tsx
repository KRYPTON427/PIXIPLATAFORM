import type { Paso, Reto } from "@/lib/retos/types";
import { PasoConstruir } from "./PasoConstruir";
import { PasoDescomponer } from "./PasoDescomponer";
import { PasoEncontrarError } from "./PasoEncontrarError";
import { PasoModificar } from "./PasoModificar";
import { PasoOrdenar } from "./PasoOrdenar";

interface PanelPasoProps {
  reto: Reto;
  paso: Paso;
}

/** Elige la actividad de cada paso. */
export function PanelPaso({ reto, paso }: PanelPasoProps) {
  switch (paso.id) {
    case "descomponer":
      return <PasoDescomponer reto={reto} />;
    case "ordenar":
      return <PasoOrdenar reto={reto} />;
    case "encontrar-error":
      return <PasoEncontrarError reto={reto} />;
    case "construir":
      return <PasoConstruir reto={reto} />;
    case "modificar":
      return <PasoModificar reto={reto} />;
  }
}
