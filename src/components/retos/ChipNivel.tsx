import { infoNivel } from "@/lib/retos/niveles";
import type { Nivel } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

const TONOS: Record<Nivel, string> = {
  simple: "bg-[#E6F4FF] text-[#1D5FA8]",
  basico: "bg-lima/60 text-[#3F6B00]",
  "basico-medio": "bg-[#E3F7D9] text-[#2B6E1E]",
  medio: "bg-[#FFF1D6] text-[#8A5A00]",
  intermedio: "bg-lila-c text-morado-2",
  dificil: "bg-[#FFE1E6] text-[#B3243A]",
};

export function ChipNivel({ nivel, className }: { nivel: Nivel; className?: string }) {
  const info = infoNivel(nivel);
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-bold whitespace-nowrap",
        TONOS[nivel],
        className,
      )}
      title={info.descripcion}
    >
      <span aria-hidden="true">Nivel {info.numero}:</span>
      {info.nombre}
    </span>
  );
}
