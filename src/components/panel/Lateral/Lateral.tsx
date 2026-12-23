"use client";

import { iBloque, iComputador, iChevronDerecha, Icono, iPython } from "@/components/ui/Icono";
import Link from "next/link";
import { Buscador, type ResultadoBusqueda } from "@/components/ui/Buscador/Buscador";
import { BotonPlegar } from "@/components/panel/MarcoPanel/MarcoPanel";
import { PASOS } from "@/lib/retos/pasos";
import { useRetosConProgreso } from "@/lib/retos/progreso";
import type { Carpeta, RetoConProgreso } from "@/lib/retos/types";
import { ArbolRetoActual } from "./ArbolRetoActual";
import { NivelActual } from "./NivelActual";
import { PixiExtra } from "./PixiExtra";
import { SesionPareja } from "./SesionPareja";
import styles from "./Lateral.module.css";

interface LateralProps {
  retos: RetoConProgreso[];
  carpetas: Carpeta[];
  /** Retos y secciones que se pueden encontrar con el buscador. */
  buscables: ResultadoBusqueda[];
}

/** Barra lateral oscura del panel de retos, según la guía «Panel de retos». */
export function Lateral({ retos, carpetas, buscables }: LateralProps) {
  const { actual } = useRetosConProgreso(retos);
  const paso = PASOS[Math.min(actual.progreso.pasoActual, PASOS.length) - 1];
  const cursos = carpetas.filter((carpeta) => carpeta.slug !== "encuentra-el-error");

  return (
    <aside className={styles.lateral} aria-label="Mis retos">
      <div className={styles.latTop}>
        <BotonPlegar className={styles.circulo} />
        <p className={styles.nombre}>Mis retos</p>
      </div>

      <SesionPareja />

      <Buscador opciones={buscables} placeholder="Buscar reto" tono="oscuro" className={styles.buscador} />

      <ArbolRetoActual actual={actual} paso={paso} />

      <div className={styles.brillo} />

      <NivelActual />

      <div className={styles.tituloSec}>Retos del curso</div>
      {cursos.map((carpeta) => (
        <Link key={carpeta.slug} href={`/retos#${carpeta.slug}`} className={styles.carp}>
          <Icono icono={carpeta.slug === "mblock" ? iBloque : iComputador} />
          {carpeta.titulo.replace("Retos ", "")}
          <Icono icono={iChevronDerecha} className={styles.chev} />
        </Link>
      ))}

      <Link href="/retos/python" className={styles.carp}>
        <Icono icono={iPython} />
        Python
        <Icono icono={iChevronDerecha} className={styles.chev} />
      </Link>

      <div className={styles.espacio} aria-hidden="true" />

      <PixiExtra />
    </aside>
  );
}
