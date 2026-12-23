import type { Clase, Docente } from "@/lib/retos/types";
import { ClasesDocente, CodigoClaseActiva } from "./ClasesDocente";
import { BotonPlegar } from "@/components/panel/MarcoPanel/MarcoPanel";
import { BuscadorDocente } from "@/components/docente/BuscadorDocente";
import { NombreDocente } from "@/components/docente/Perfil/PerfilDocente";
import styles from "./Lateral.module.css";

interface LateralDocenteProps {
  docente: Docente;
  clases: Clase[];
  claseActual: Clase;
}

/** Barra lateral oscura del docente, con la misma forma que la de «Mis retos». */
export function LateralDocente({ docente, clases }: LateralDocenteProps) {
  return (
    <aside className={styles.lateral} aria-label="Panel docente">
      <div className={styles.latTop}>
        <BotonPlegar className={styles.circulo} />
        <p className={styles.nombre}>Panel docente</p>
      </div>

      <NombreDocente docente={docente} className={styles.sesion} />

      <BuscadorDocente clases={clases} placeholder="Buscar pareja" tono="oscuro" className={styles.buscador} />

      <ClasesDocente clases={clases} />

      <div className={styles.espacio} aria-hidden="true" />

      <CodigoClaseActiva clases={clases} />
    </aside>
  );
}
