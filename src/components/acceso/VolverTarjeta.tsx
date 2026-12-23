import { iChevronIzquierda, Icono } from "@/components/ui/Icono";
import Link from "next/link";

interface VolverTarjetaProps {
  href: string;
  label?: string;
}

/** Enlace «Volver» en la esquina de una tarjeta de acceso. */
export function VolverTarjeta({ href, label = "Volver" }: VolverTarjetaProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-[15px] font-semibold text-morado-2 transition-colors hover:text-noche"
    >
      <Icono icono={iChevronIzquierda} className="size-3" />
      {label}
    </Link>
  );
}
