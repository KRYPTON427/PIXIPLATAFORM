import { cn } from "@/lib/utils";
import type { EstadoReto } from "@/lib/retos/types";

const ESTILOS: Record<EstadoReto, { etiqueta: string; clase: string }> = {
  nuevo: {
    etiqueta: "Nuevo",
    clase: "border border-lila bg-white text-morado-2",
  },
  "en-curso": {
    etiqueta: "En curso",
    clase: "bg-lila-c text-morado-2",
  },
  listo: {
    etiqueta: "Listo",
    clase: "bg-lima text-[#3F6B00]",
  },
};

export function ChipEstado({
  estado,
  className,
}: {
  estado: EstadoReto;
  className?: string;
}) {
  const { etiqueta, clase } = ESTILOS[estado];
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold whitespace-nowrap",
        clase,
        className,
      )}
    >
      {etiqueta}
    </span>
  );
}
