"use client";

import { Icono, iFlecha } from "@/components/ui/Icono";
import Image from "next/image";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { MASCOTAS } from "@/components/retos/mascotas";
import { estadoDelPaso, PASOS, TOTAL_PASOS } from "@/lib/retos/pasos";
import { useRetosConProgreso } from "@/lib/retos/progreso";
import type { RetoConProgreso } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import styles from "./Continuar.module.css";

interface ContinuarProps {
  retos: RetoConProgreso[];
}

/** «Sigue donde quedaste»: el reto en curso, sus cinco pasos y un solo botón para retomarlo. */
export function Continuar({ retos }: ContinuarProps) {
  const { actual, completados } = useRetosConProgreso(retos);
  const { reto, progreso } = actual;
  const paso = PASOS[Math.min(progreso.pasoActual, TOTAL_PASOS) - 1];

  return (
    <section className={styles.tarjeta} aria-labelledby="continuar-titulo">
      <span className={styles.mascota}>
        <Image src={MASCOTAS[paso.id]} alt="" />
      </span>
      <div className={styles.texto}>
        <p className={styles.antes}>
          {progreso.estado === "nuevo" ? (completados > 0 ? "Su siguiente reto" : "Empiecen por aquí") : progreso.estado === "listo" ? "¡Terminaron todos los retos!" : "Sigan donde quedaron"}
        </p>
        <h2 id="continuar-titulo" className={styles.titulo}>
          {reto.titulo}
        </h2>
        <p className={styles.paso}>
          Paso {paso.numero} de {TOTAL_PASOS}: {paso.titulo}. {paso.resumen}.
        </p>
        <ol className={styles.pasos} aria-label="Avance del reto">
          {PASOS.map((p) => {
            const estado = estadoDelPaso(p, progreso);
            return (
              <li
                key={p.id}
                className={cn(
                  styles.marca,
                  estado === "listo" && styles.listo,
                  estado === "en-curso" && styles.enCurso,
                )}
                aria-label={`${p.titulo}: ${estado === "listo" ? "listo" : estado === "en-curso" ? "en curso" : "pendiente"}`}
              />
            );
          })}
        </ol>
      </div>
      <BotonPixi href={`/retos/${reto.slug}/${paso.id}`} tono="lima" className={styles.boton}>
        {progreso.estado === "nuevo" ? "Empezar" : progreso.estado === "listo" ? "Repasar" : "Continuar"}
        <Icono icono={iFlecha} className="size-3.5" />
      </BotonPixi>
    </section>
  );
}
