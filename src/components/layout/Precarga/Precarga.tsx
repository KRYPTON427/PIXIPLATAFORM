"use client";

import { useEffect, useState } from "react";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";
import styles from "./Precarga.module.css";

/* Escribe dos líneas, pulsa Compilar y deja ver la página. */
const PULSAR = 1000;
const DURACION = 1450;

const LINEAS = [
  { sangria: 0, partes: [["funcion", "print"], ["normal", "("], ["texto", "\"Planear\""], ["normal", ")"]] },
  { sangria: 0, partes: [["funcion", "print"], ["normal", "("], ["texto", "\"Programar\""], ["normal", ")"]] },
] as const;

/** Pantalla de carga de la Home: dos líneas de código y el botón Compilar. Sale en cada visita. */
export function Precarga() {
  const [estado, setEstado] = useState<"visible" | "corriendo" | "saliendo" | "fuera">("visible");

  useEffect(() => {
    /* Con movimiento reducido no se muestra la animación de carga. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setEstado("fuera"), 0);
      return () => window.clearTimeout(id);
    }
    const correr = window.setTimeout(() => setEstado("corriendo"), PULSAR);
    const salir = window.setTimeout(() => setEstado("saliendo"), DURACION);
    const quitar = window.setTimeout(() => {
      setEstado("fuera");
    }, DURACION + 400);
    return () => {
      window.clearTimeout(correr);
      window.clearTimeout(salir);
      window.clearTimeout(quitar);
      /* Next guarda el estado de la página; al volver a la Home la precarga sale otra vez. */
      setEstado("visible");
    };
  }, []);

  if (estado === "fuera") return null;

  return (
    <div
      className={styles.precarga}
      data-saliendo={estado === "saliendo" || undefined}
      role="status"
      onClick={() => setEstado("fuera")}
      title="Toca para saltar"
      aria-label="Cargando Pixi Code"
    >
      <PixiCodeLogo className={styles.logo} />
      <pre className={styles.codigo} aria-hidden="true">
        {LINEAS.map((linea, i) => (
          <span
            key={i}
            className={styles.linea}
            style={{ animationDelay: `${0.1 + i * 0.25}s` }}
          >
            <span className={styles.num}>{i + 1}</span>
            <span style={{ paddingLeft: `${linea.sangria * 4}ch` }}>
              {linea.partes.map(([tipo, texto], j) => (
                <span key={j} className={styles[tipo]}>
                  {texto}
                </span>
              ))}
            </span>
          </span>
        ))}
        <span className={styles.cursor} />
      </pre>
      <div className={styles.run} data-pulsado={estado !== "visible" || undefined} aria-hidden="true">
        <span className={styles.boton}>
          <svg viewBox="0 0 10 12" width="10" height="12">
            <path d="M0 0 L10 6 L0 12 Z" fill="currentColor" />
          </svg>
          Compilar
        </span>
      </div>
    </div>
  );
}

