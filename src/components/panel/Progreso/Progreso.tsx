"use client";

import { Progress } from "@/components/animate-ui/components/radix/progress";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import type { ResumenProgreso } from "@/lib/retos/types";
import styles from "./Progreso.module.css";

interface ProgresoProps {
  resumen: ResumenProgreso;
}

/** Cabecera del panel: nube, retos completados y barra de avance (guía «Panel de retos»). */
export function Progreso({ resumen }: ProgresoProps) {
  const porcentaje = Math.round((resumen.completados / resumen.total) * 100);

  return (
    <header className={styles.cab}>
      <span className={styles.nube} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z" fill="#4DA5FE" />
        </svg>
      </span>
      <div className={styles.prog}>
        <b>Tu progreso</b>
        <span className={styles.conteo}>
          <AnimatedCounter
            value={resumen.completados}
            className="font-semibold text-noche"
            aria-label={`${resumen.completados} retos completados`}
          />{" "}
          / {resumen.total} retos
        </span>
        <Progress
          value={porcentaje}
          className={styles.barra}
          aria-label={`Avance: ${porcentaje} por ciento`}
        />
      </div>
    </header>
  );
}
