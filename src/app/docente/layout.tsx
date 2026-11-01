import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LateralDocente } from "@/components/panel/Lateral/LateralDocente";
import { Riel, SECCIONES_DOCENTE } from "@/components/panel/Riel/Riel";
import {
  listarClases,
  obtenerClaseActual,
  obtenerDocente,
} from "@/lib/retos/repositorio";
import { ElegirCurso } from "@/components/docente/Dashboard/ElegirCurso";
import { GuardiaDocente } from "@/components/docente/GuardiaDocente";
import { PerfilDocente } from "@/components/docente/Perfil/PerfilDocente";
import { AnuncioPlataforma } from "@/components/admin/Mantenimiento";
import { MarcoPanel } from "@/components/panel/MarcoPanel/MarcoPanel";
import styles from "../retos/retos.module.css";

export const metadata: Metadata = {
  title: "Panel docente",
  robots: { index: false, follow: false },
};

export default async function DocenteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [docente, clases, claseActual] = await Promise.all([
    obtenerDocente(),
    listarClases(),
    obtenerClaseActual(),
  ]);

  return (
    <MarcoPanel className={styles.app}>
      <Riel
        secciones={SECCIONES_DOCENTE}
        rol="docente"
        ajustesHref="/docente/ajustes"
      />
      <LateralDocente
        docente={docente}
        clases={clases}
        claseActual={claseActual}
      />
      <main id="contenido" className={styles.principal}>
        <AnuncioPlataforma />
        <GuardiaDocente />
        <div className="relative z-30 flex justify-end px-4 pt-4 min-[861px]:absolute min-[861px]:top-5 min-[861px]:right-6 min-[861px]:p-0">
          <PerfilDocente docente={docente} />
        </div>
        <ElegirCurso clases={clases}>{children}</ElegirCurso>
      </main>
    </MarcoPanel>
  );
}
