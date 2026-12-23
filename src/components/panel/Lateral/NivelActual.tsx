"use client";

import { iChevronDerecha, Icono, iNivel } from "@/components/ui/Icono";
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
      <Icono icono={iNivel} />
      {nivel ? `Tu nivel: ${nivel.nombre}` : "Descubre tu nivel"}
      {nivel && <span className={styles.num}>N{nivel.numero}</span>}
      <Icono icono={iChevronDerecha} className={styles.chev} />
    </Link>
  );
}
