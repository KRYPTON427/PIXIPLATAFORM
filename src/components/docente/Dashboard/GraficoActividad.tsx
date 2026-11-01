"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./Dashboard.module.css";

interface GraficoActividadProps {
  datos: { dia: string; pasos: number }[];
  /** Índice del día de hoy. */
  hoy: number;
}

const MARCAS = [0, 5, 10, 15, 20];

/** Barras de pasos completados por día; la de hoy en lima y con su cifra al pasar el cursor. */
export function GraficoActividad({ datos, hoy }: GraficoActividadProps) {
  const [activo, setActivo] = useState(hoy);
  const maximo = MARCAS[MARCAS.length - 1];
  const total = datos.reduce((suma, d) => suma + d.pasos, 0);

  return (
    <section className={styles.tarjeta} aria-labelledby="actividad-titulo">
      <div className={styles.seccionCab}>
        <h2 id="actividad-titulo" className={styles.titulo}>
          Actividad de la semana
        </h2>
      </div>
      <p className={styles.grafNota}>{total} pasos completados por la clase esta semana.</p>
      <div className={styles.grafico}>
        <div className={styles.grafEje} aria-hidden="true">
          {[...MARCAS].reverse().map((marca) => (
            <span key={marca}>{marca}</span>
          ))}
        </div>
        <ul className={styles.grafBarras}>
          {datos.map((d, i) => (
            <li key={d.dia} className={styles.grafCol}>
              <button
                type="button"
                onMouseEnter={() => setActivo(i)}
                onFocus={() => setActivo(i)}
                className={styles.grafPista}
                aria-label={`${d.dia}: ${d.pasos} pasos`}
              >
                {activo === i && (
                  <span className={styles.grafGlobo}>
                    {d.pasos} pasos
                  </span>
                )}
                <span
                  className={cn(styles.grafBarra, i === hoy && styles.grafBarraHoy)}
                  style={{ height: `${Math.max(2, (d.pasos / maximo) * 100)}%` }}
                />
              </button>
              <span className={styles.grafDia}>{d.dia}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
