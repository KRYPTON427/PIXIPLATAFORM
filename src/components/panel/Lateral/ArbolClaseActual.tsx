"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faChevronUp, faHouse } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/animate-ui/primitives/radix/collapsible";
import type { Clase } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import styles from "./Lateral.module.css";

/** «Clase actual»: botón morado que despliega la clase y sus vistas. */
export function ArbolClaseActual({ clase }: { clase: Clase }) {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className={styles.navOn}>
        <FontAwesomeIcon icon={faHouse} />
        Clase actual
        <FontAwesomeIcon icon={faChevronUp} className={styles.chevNav} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className={styles.arbol}>
          <Link href="/docente" className={cn(styles.rama, styles.ramaOn)} aria-current="page">
            {clase.nombre}
            <span className={styles.num}>{clase.computadores.length}</span>
          </Link>
          <Link href="/docente/notas" className={styles.rama}>
            Notas por computador
            <FontAwesomeIcon icon={faChevronRight} />
          </Link>
          <Link href="/docente/parejas" className={styles.rama}>
            Parejas por computador
            <FontAwesomeIcon icon={faChevronRight} />
          </Link>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
