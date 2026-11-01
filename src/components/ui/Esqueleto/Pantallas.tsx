import { Esqueleto, PantallaCargando } from "./Esqueleto";
import styles from "./Pantallas.module.css";

function Tarjeta({ lineas = 3, alto }: { lineas?: number; alto?: number }) {
  return (
    <div className={styles.tarjeta} style={{ minHeight: alto }}>
      <Esqueleto ancho="45%" alto={18} />
      {Array.from({ length: lineas }, (_, i) => (
        <Esqueleto key={i} ancho={`${90 - i * 12}%`} />
      ))}
    </div>
  );
}

function Fila() {
  return (
    <div className={styles.fila}>
      <Esqueleto ancho={40} alto={40} redondo />
      <div className={styles.columna}>
        <Esqueleto ancho="55%" />
        <Esqueleto ancho="30%" alto={10} />
      </div>
      <Esqueleto ancho={70} alto={22} />
    </div>
  );
}

/** Inicio del espacio de estudiantes mientras carga. */
export function EsqueletoRetos() {
  return (
    <PantallaCargando className={styles.pantalla}>
      <Esqueleto ancho={220} alto={30} />
      <Esqueleto ancho={340} />
      <div className={styles.rejilla3}>
        <Tarjeta lineas={2} alto={120} />
        <Tarjeta lineas={2} alto={120} />
        <Tarjeta lineas={2} alto={120} />
      </div>
      <div className={styles.banner}>
        <Esqueleto ancho="40%" alto={22} />
        <Esqueleto ancho="70%" />
        <Esqueleto ancho={160} alto={42} />
      </div>
      <div className={styles.lista}>
        <Fila />
        <Fila />
        <Fila />
      </div>
    </PantallaCargando>
  );
}

/** Un reto o un paso mientras carga: plan a un lado y bloques al otro. */
export function EsqueletoPaso() {
  return (
    <PantallaCargando className={styles.pantalla}>
      <div className={styles.cabecera}>
        <Esqueleto ancho={120} alto={26} />
        <Esqueleto ancho={180} alto={26} />
      </div>
      <Esqueleto ancho="50%" alto={30} />
      <div className={styles.pasos}>
        {Array.from({ length: 5 }, (_, i) => (
          <Esqueleto key={i} alto={10} />
        ))}
      </div>
      <div className={styles.rejilla2}>
        <Tarjeta lineas={5} alto={320} />
        <div className={styles.tarjeta} style={{ minHeight: 320 }}>
          <Esqueleto ancho="55%" alto={34} />
          <Esqueleto ancho="40%" alto={34} />
          <Esqueleto ancho="65%" alto={34} />
          <Esqueleto ancho="35%" alto={34} />
        </div>
      </div>
    </PantallaCargando>
  );
}

/** Panel del docente mientras carga. */
export function EsqueletoDocente() {
  return (
    <PantallaCargando className={styles.pantalla}>
      <div className={styles.cabecera}>
        <Esqueleto ancho={240} alto={30} />
        <Esqueleto ancho={44} alto={44} redondo />
      </div>
      <div className={styles.docente}>
        <div className={styles.columna}>
          <div className={styles.rejilla3}>
            <Tarjeta lineas={2} alto={130} />
            <Tarjeta lineas={2} alto={130} />
            <Tarjeta lineas={2} alto={130} />
          </div>
          <div className={styles.lista}>
            <Fila />
            <Fila />
            <Fila />
            <Fila />
          </div>
        </div>
        <div className={styles.columna}>
          <div className={styles.banner} style={{ minHeight: 160 }}>
            <Esqueleto ancho="60%" alto={22} />
            <Esqueleto ancho="80%" />
          </div>
          <Tarjeta lineas={4} alto={200} />
        </div>
      </div>
    </PantallaCargando>
  );
}

/** Formulario de acceso mientras carga. */
export function EsqueletoAcceso() {
  return (
    <PantallaCargando className={styles.acceso}>
      <div className={styles.formulario}>
        <Esqueleto ancho={140} alto={28} />
        <Esqueleto ancho="70%" alto={34} />
        <Esqueleto ancho="90%" />
        <Esqueleto alto={48} />
        <Esqueleto alto={48} />
        <Esqueleto alto={50} />
      </div>
      <Esqueleto className={styles.ilustracion} />
    </PantallaCargando>
  );
}
