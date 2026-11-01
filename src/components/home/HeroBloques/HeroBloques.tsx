"use client";

import { useEffect, useState } from "react";
import { BloquesSVG } from "@/components/retos/Bloques/BloquesSVG";
import { CodigoPython } from "@/components/retos/Codigo/CodigoPython";
import type { ProgramaHero } from "./programas";
import styles from "./HeroBloques.module.css";

interface HeroBloquesProps {
  programas: ProgramaHero[];
  /** Un lado muestra bloques y el otro un programa distinto en Python. */
  modo: "bloques" | "python";
  /** Desde qué programa empieza, para que los dos lados no muestren el mismo. */
  inicio?: number;
  className?: string;
}

const DURACION = 7000;

/**
 * Programas que avanzan de nivel cada siete segundos. Los dos lados usan el mismo
 * reloj y cambian juntos, pero cada uno muestra un programa distinto.
 * Cada programa entra con su animación y se queda visible hasta que llega el siguiente.
 */
export function HeroBloques({ programas, modo, inicio = 0, className }: HeroBloquesProps) {
  const [indice, setIndice] = useState(inicio % programas.length);

  useEffect(() => {
    const id = window.setInterval(() => setIndice((actual) => (actual + 1) % programas.length), DURACION);
    return () => window.clearInterval(id);
  }, [programas.length]);

  const programa = programas[indice];

  return (
    <div className={className} aria-hidden="true">
      {modo === "python" ? (
        <CodigoPython
          key={indice}
          codigo={programa.python}
          ventana
          escribir
          className={styles.python}
        />
      ) : (
        <BloquesSVG
          key={indice}
          programa={programa.bloques}
          className={styles.programa}
          animarEntrada
          escala={0.82}
          etiqueta="Programa de ejemplo"
        />
      )}
    </div>
  );
}
