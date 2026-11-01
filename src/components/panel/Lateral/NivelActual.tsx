"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faGaugeHigh } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { usePerfil } from "@/lib/retos/estado-local";
import { infoNivel } from "@/lib/retos/niveles";
import styles from "./Lateral.module.css";

/** Fila «Tu nivel» de la barra lateral: muestra el nivel recomendado o invita a la prueba. */
export function NivelActual() {
  const { perfil } = usePerfil();
  const nivel = perfil.nivel ? infoNivel(perfil.nivel) : null;

  return (
    <Link href="/retos/nivel" className={styles.carp}>
      <FontAwesomeIcon icon={faGaugeHigh} />
      {nivel ? `Tu nivel: ${nivel.nombre}` : "Descubre tu nivel"}
      {nivel && <span className={styles.num}>N{nivel.numero}</span>}
      <FontAwesomeIcon icon={faChevronRight} className={styles.chev} />
    </Link>
  );
}
