import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import { MASCOTAS } from "@/components/retos/mascotas";
import type { EstadoPaso, Paso } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import styles from "./TarjetasPasos.module.css";

interface TarjetaPasoProps {
  paso: Paso;
  estado: EstadoPaso;
  href: string;
}

const ETIQUETA: Record<EstadoPaso, string> = {
  listo: "Listo",
  "en-curso": "En curso",
  pendiente: "Pendiente",
};

export function TarjetaPaso({ paso, estado, href }: TarjetaPasoProps) {
  return (
    <Link
      href={href}
      className={cn(
        styles.tarjeta,
        estado === "en-curso" && styles.actual,
        estado === "listo" && styles.listo,
      )}
      aria-current={estado === "en-curso" ? "step" : undefined}
      aria-label={`Paso ${paso.numero}: ${paso.titulo}, ${ETIQUETA[estado].toLowerCase()}`}
    >
      <span className={styles.numero} aria-hidden="true">
        {paso.numero}
      </span>
      <span className={styles.vista}>
        <Image src={MASCOTAS[paso.id]} alt="" />
      </span>
      <b>{paso.titulo}</b>
      <small>
        {estado === "listo" && <FontAwesomeIcon icon={faCheck} />}
        {ETIQUETA[estado]}
      </small>
    </Link>
  );
}
