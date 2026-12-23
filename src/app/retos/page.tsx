import { AtajosEstudiante } from "@/components/panel/Atajos/AtajosEstudiante";
import { AvisoSinSesion } from "@/components/panel/AvisoSinSesion";
import { ExamenesClase } from "@/components/panel/Examenes/ExamenesClase";
import { Continuar } from "@/components/panel/Continuar/Continuar";
import { Progreso } from "@/components/panel/Progreso/Progreso";
import { Recientes } from "@/components/panel/Recientes/Recientes";
import { listarRetos } from "@/lib/retos/repositorio";
import styles from "./page.module.css";

const GRUPOS = [
  { id: "mblock", titulo: "Retos de mBlock" },
  { id: "microbit", titulo: "Retos de micro:bit" },
] as const;

export default async function PanelRetosPage() {
  const retos = await listarRetos();

  return (
    <>
      <Progreso retos={retos} />
      <div className={styles.contenido}>
        <AvisoSinSesion />
        <ExamenesClase />
        <Continuar retos={retos} />
        <AtajosEstudiante />

        {GRUPOS.map((grupo) => (
          <section key={grupo.id} id={grupo.id} aria-labelledby={`${grupo.id}-titulo`} className="scroll-mt-20">
            <h2 id={`${grupo.id}-titulo`} className={styles.titulo}>
              {grupo.titulo}
            </h2>
            <Recientes retos={retos.filter(({ reto }) => reto.plataforma === grupo.id)} />
          </section>
        ))}
      </div>
    </>
  );
}
