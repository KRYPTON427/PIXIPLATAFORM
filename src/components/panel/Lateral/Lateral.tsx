import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faFolder } from "@fortawesome/free-solid-svg-icons";
import { faPython } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import { Buscador, type ResultadoBusqueda } from "@/components/ui/Buscador/Buscador";
import { BotonPlegar } from "@/components/panel/MarcoPanel/MarcoPanel";
import { PASOS } from "@/lib/retos/pasos";
import type { Carpeta, RetoConProgreso } from "@/lib/retos/types";
import { ArbolRetoActual } from "./ArbolRetoActual";
import { NivelActual } from "./NivelActual";
import { PixiExtra } from "./PixiExtra";
import { SesionPareja } from "./SesionPareja";
import styles from "./Lateral.module.css";

interface LateralProps {
  actual: RetoConProgreso;
  carpetas: Carpeta[];
  /** Retos y secciones que se pueden encontrar con el buscador. */
  buscables: ResultadoBusqueda[];
}

/** Barra lateral oscura del panel de retos, según la guía «Panel de retos». */
export function Lateral({ actual, carpetas, buscables }: LateralProps) {
  const paso = PASOS[Math.min(actual.progreso.pasoActual, PASOS.length) - 1];
  const cursos = carpetas.filter((carpeta) => carpeta.slug !== "encuentra-el-error");

  return (
    <aside className={styles.lateral} aria-label="Mis retos">
      <div className={styles.latTop}>
        <BotonPlegar className={styles.circulo} />
        <h1>Mis retos</h1>
      </div>

      <SesionPareja />

      <Buscador opciones={buscables} placeholder="Buscar reto" tono="oscuro" className={styles.buscador} />

      <ArbolRetoActual actual={actual} paso={paso} />

      <div className={styles.brillo} />

      <NivelActual />

      <div className={styles.tituloSec}>Retos del curso</div>
      {cursos.map((carpeta) => (
        <Link key={carpeta.slug} href="/retos" className={styles.carp}>
          <FontAwesomeIcon icon={faFolder} />
          {carpeta.titulo.replace("Retos ", "")}
          <FontAwesomeIcon icon={faChevronRight} className={styles.chev} />
        </Link>
      ))}

      <Link href="/retos/python" className={styles.carp}>
        <FontAwesomeIcon icon={faPython} />
        Python
        <FontAwesomeIcon icon={faChevronRight} className={styles.chev} />
      </Link>

      <div className={styles.espacio} aria-hidden="true" />

      <PixiExtra />
    </aside>
  );
}
