"use client";

import { Progress } from "@/components/animate-ui/components/radix/progress";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { TOTAL_PASOS } from "@/lib/retos/pasos";
import { useRetosConProgreso } from "@/lib/retos/progreso";
import type { RetoConProgreso } from "@/lib/retos/types";
import styles from "./Progreso.module.css";

/** Cabecera del panel: retos terminados y barra que avanza con cada paso (guía «Panel de retos»). */
export function Progreso({ retos }: { retos: RetoConProgreso[] }) {
  const { lista, completados } = useRetosConProgreso(retos);
  const pasos = lista.reduce((suma, { progreso }) => suma + progreso.completados.length, 0);
  const porcentaje = Math.round((pasos / Math.max(1, lista.length * TOTAL_PASOS)) * 100);

  return (
    <header className={styles.cab}>
      <span className={styles.nube} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z" fill="#4DA5FE" />
        </svg>
      </span>
      <div className={styles.prog}>
        <h1 className={styles.nombre}>Tu progreso</h1>
        <span className={styles.conteo}>
          <AnimatedCounter
            value={completados}
            className="font-semibold text-noche"
            aria-label={`${completados} retos completados`}
          />{" "}
          de {lista.length} retos
        </span>
        <Progress value={porcentaje} className={styles.barra} aria-label={`Avance: ${porcentaje} por ciento`} />
      </div>
    </header>
  );
}
