import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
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
      className="inline-flex items-center gap-2 text-[15px] font-semibold text-morado transition-colors hover:text-morado-2"
    >
      <FontAwesomeIcon icon={faChevronLeft} className="size-3" />
      {label}
    </Link>
  );
}
