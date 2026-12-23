"use client";

import { iCheck, Icono } from "@/components/ui/Icono";
import Link from "next/link";
import { estadoDelPaso, PASOS } from "@/lib/retos/pasos";
import { useProgresoReto } from "@/lib/retos/progreso";
import type { PasoId } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import styles from "@/app/retos/[reto]/reto.module.css";

interface StepperPasosProps {
  retoSlug: string;
  actual: PasoId;
}

/** Fila compacta con los cinco pasos; el actual va en oscuro. */
export function StepperPasos({ retoSlug, actual }: StepperPasosProps) {
  const progreso = useProgresoReto(retoSlug);
  return (
    <nav aria-label="Pasos del reto">
      <ol className={styles.stepper}>
        {PASOS.map((paso) => {
          const estado = estadoDelPaso(paso, progreso);
          const esActual = paso.id === actual;
          return (
            <li key={paso.id}>
              <Link
                href={`/retos/${retoSlug}/${paso.id}`}
                className={cn(
                  styles.stepperItem,
                  estado === "listo" && styles.stepperListo,
                  esActual && styles.stepperActual,
                )}
                aria-current={esActual ? "step" : undefined}
              >
                <span className={styles.stepperNumero} aria-hidden="true">
                  {estado === "listo" && !esActual ? (
                    <Icono icono={iCheck} />
                  ) : (
                    paso.numero
                  )}
                </span>
                {paso.titulo}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
