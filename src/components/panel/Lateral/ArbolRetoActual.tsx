"use client";

import { iReto, iChevronArriba, iChevronDerecha, Icono } from "@/components/ui/Icono";
import Link from "next/link";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/animate-ui/primitives/radix/collapsible";
import { TOTAL_PASOS } from "@/lib/retos/pasos";
import type { Paso, RetoConProgreso } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import styles from "./Lateral.module.css";

interface ArbolRetoActualProps {
  actual: RetoConProgreso;
  paso: Paso;
}

/** «Reto actual»: botón morado que despliega el reto y el paso en curso. */
export function ArbolRetoActual({ actual, paso }: ArbolRetoActualProps) {
  const { reto, progreso } = actual;

  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className={styles.navOn}>
        <Icono icono={iReto} />
        Reto actual
        <Icono icono={iChevronArriba} className={styles.chevNav} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className={styles.arbol}>
          <Link href={`/retos/${reto.slug}`} className={styles.rama}>
            {reto.titulo}
            <Icono icono={iChevronDerecha} />
          </Link>
          <Link
            href={`/retos/${reto.slug}/${paso.id}`}
            className={cn(styles.rama, styles.ramaOn)}
            aria-current="page"
          >
            Paso {paso.numero}: {paso.titulo}
            <span className={styles.num}>
              {progreso.pasoActual}/{TOTAL_PASOS}
            </span>
          </Link>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
