"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { Select } from "radix-ui";
import { cn } from "@/lib/utils";

export interface OpcionSelector {
  valor: string;
  etiqueta: string;
  detalle?: string;
}

interface SelectorProps {
  valor: string;
  opciones: OpcionSelector[];
  alCambiar: (valor: string) => void;
  /** Nombre para lectores de pantalla cuando no hay etiqueta visible. */
  etiqueta: string;
  /** «pildora» para filtros en encabezados; «campo» para formularios. */
  forma?: "pildora" | "campo";
  className?: string;
}

/** Lista desplegable con el diseño de Pixi Code, accesible con teclado (Radix Select). */
export function Selector({ valor, opciones, alCambiar, etiqueta, forma = "campo", className }: SelectorProps) {
  return (
    <Select.Root value={valor} onValueChange={alCambiar}>
      <Select.Trigger
        aria-label={etiqueta}
        className={cn(
          "group inline-flex items-center justify-between gap-2 bg-white text-noche outline-none transition-shadow",
          "shadow-[0_0_0_1px_rgba(14,10,24,0.12)] hover:shadow-[0_0_0_1px_rgba(134,82,253,0.5)]",
          "focus-visible:shadow-[0_0_0_2px_var(--morado)] data-[state=open]:shadow-[0_0_0_2px_var(--morado)]",
          forma === "pildora" ? "h-9 rounded-full pr-3 pl-4 text-[13px] font-semibold" : "h-11 w-full rounded-xl px-3 text-[14px]",
          className,
        )}
      >
        <span className="truncate">
          <Select.Value />
        </span>
        <Select.Icon asChild>
          <FontAwesomeIcon
            icon={faChevronDown}
            className="size-3 shrink-0 text-gris transition-transform group-data-[state=open]:rotate-180"
          />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          className={cn(
            "z-[80] max-h-[320px] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl bg-white p-1.5",
            "shadow-[0_24px_48px_-16px_rgba(14,10,24,0.35),0_0_0_1px_rgba(14,10,24,0.06)]",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          )}
        >
          <Select.Viewport>
            {opciones.map((opcion) => (
              <Select.Item
                key={opcion.valor}
                value={opcion.valor}
                className={cn(
                  "relative flex cursor-pointer items-center gap-2 rounded-xl py-2 pr-8 pl-3 text-[14px] text-noche outline-none select-none",
                  "data-[highlighted]:bg-lila-c data-[state=checked]:font-semibold",
                )}
              >
                <span>
                  <Select.ItemText>{opcion.etiqueta}</Select.ItemText>
                  {opcion.detalle && <small className="block text-[12px] font-normal text-gris">{opcion.detalle}</small>}
                </span>
                <Select.ItemIndicator className="absolute right-3">
                  <FontAwesomeIcon icon={faCheck} className="size-3 text-morado" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
