import { AtajosEstudiante } from "@/components/panel/Atajos/AtajosEstudiante";
import { AvisoSinSesion } from "@/components/panel/AvisoSinSesion";
import { ExamenesClase } from "@/components/panel/Examenes/ExamenesClase";
import { Continuar } from "@/components/panel/Continuar/Continuar";
import { Migas } from "@/components/panel/Migas/Migas";
import { Progreso } from "@/components/panel/Progreso/Progreso";
import { Recientes } from "@/components/panel/Recientes/Recientes";
import { listarRetos, obtenerResumen, obtenerRetoActual } from "@/lib/retos/repositorio";
import styles from "./page.module.css";

const NOMBRE_PLATAFORMA = { mblock: "mBlock", microbit: "micro:bit" } as const;
const RECIENTES = 3;

export default async function PanelRetosPage() {
  const [resumen, retos, actual] = await Promise.all([
    obtenerResumen(),
    listarRetos(),
    obtenerRetoActual(),
  ]);

  const recientes = retos.slice(0, RECIENTES);
  const demas = retos.slice(RECIENTES);

  return (
    <>
      <Progreso resumen={resumen} />
      <Migas
        items={[
          { label: "Mis retos", href: "/retos" },
          { label: NOMBRE_PLATAFORMA[actual.reto.plataforma], href: "/retos", menu: true },
          { label: "Actividad reciente", chip: retos.length * 2 },
        ]}
      />
      <div className={styles.contenido}>
        <AvisoSinSesion />
        <ExamenesClase />
        <AtajosEstudiante />
        <Continuar actual={actual} />

        <section aria-labelledby="recientes-titulo">
          <h3 id="recientes-titulo" className={styles.titulo}>
            Trabajado recientemente
          </h3>
          <Recientes retos={recientes} />
        </section>

        {demas.length > 0 && (
          <section aria-labelledby="demas-titulo">
            <h3 id="demas-titulo" className={styles.titulo}>
              Más retos del curso
            </h3>
            <Recientes retos={demas} />
          </section>
        )}
      </div>
    </>
  );
}
