"use client";

import Image from "next/image";
import Link from "next/link";
import { MASCOTAS } from "@/components/retos/mascotas";
import { infoNivel } from "@/lib/retos/niveles";
import { estadoDelPaso, PASOS, TOTAL_PASOS } from "@/lib/retos/pasos";
import { useRetosConProgreso } from "@/lib/retos/progreso";
import type { RetoConProgreso } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import styles from "./Recientes.module.css";

/** Tonos de carpeta de la guía «Carpetas-Pixi»: oscura, clara y lima, en ese orden. */
const TONOS = ["oscura", "clara", "lima"] as const;

interface RecientesProps {
  retos: RetoConProgreso[];
}

function avanceTexto(item: RetoConProgreso): string {
  const { progreso } = item;
  if (progreso.estado === "listo") return "Completo";
  if (progreso.estado === "nuevo") return "Sin empezar";
  return `Paso ${progreso.pasoActual} de ${TOTAL_PASOS}`;
}

/** Retos como carpetas: mascota del paso actual, título, nivel y el avance real de los cinco pasos. */
export function Recientes({ retos }: RecientesProps) {
  const { lista } = useRetosConProgreso(retos);
  return (
    <div className={styles.rejilla}>
      {lista.map((item, indice) => {
        const { reto, progreso } = item;
        const paso = PASOS[Math.min(progreso.pasoActual, TOTAL_PASOS) - 1];
        const tono = TONOS[indice % TONOS.length];
        return (
          <Link
            key={reto.slug}
            href={`/retos/${reto.slug}`}
            className={cn(styles.carpeta, styles[tono])}
            aria-label={`${reto.titulo}, ${avanceTexto(item)}. Ver el reto`}
          >
            <span className={styles.hojas} aria-hidden="true">
              <span />
              <span />
            </span>
            <svg className={styles.cuerpo} viewBox="0 0 400 290" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 44 Q0 12 32 12 H150 Q168 12 180 28 L192 46 H368 Q400 46 400 78 V258 Q400 290 368 290 H32 Q0 290 0 258 Z" />
            </svg>
            <span className={styles.contenido}>
              <span className={styles.icoFila}>
                <Image src={MASCOTAS[paso.id]} alt="" className={styles.ico} />
                {progreso.estado === "nuevo" && <span className={styles.nuevo}>Nuevo</span>}
                {progreso.estado === "listo" && <span className={styles.nuevo}>¡Listo!</span>}
              </span>
              <b className={styles.titulo}>{reto.titulo}</b>
              <span className={styles.detalle}>
                Nivel {infoNivel(reto.nivel).numero}: {infoNivel(reto.nivel).nombre}
              </span>
              <span className={styles.pie}>
                <span className={styles.avance}>{avanceTexto(item)}</span>
                <span className={styles.pasos} aria-hidden="true">
                  {PASOS.map((p) => {
                    const estado = estadoDelPaso(p, progreso);
                    return (
                      <i
                        key={p.id}
                        className={cn(estado === "listo" && styles.listo, progreso.estado !== "nuevo" && estado === "en-curso" && styles.enCurso)}
                      />
                    );
                  })}
                </span>
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
