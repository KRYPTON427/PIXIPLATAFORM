import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { ChatPixi } from "@/components/panel/ChatPixi/ChatPixi";
import { AvisoRanking } from "@/components/panel/Ranking/AvisoRanking";
import { GuardiaNivel } from "@/components/panel/GuardiaNivel";
import { Lateral } from "@/components/panel/Lateral/Lateral";
import { PerfilPareja } from "@/components/panel/PerfilPareja/PerfilPareja";
import { Riel } from "@/components/panel/Riel/Riel";
import { infoNivel } from "@/lib/retos/niveles";
import {
  listarCarpetas,
  listarRetos,
  obtenerRetoActual,
} from "@/lib/retos/repositorio";
import { AnuncioPlataforma } from "@/components/admin/Mantenimiento";
import { MarcoPanel } from "@/components/panel/MarcoPanel/MarcoPanel";
import styles from "./retos.module.css";

export const metadata: Metadata = {
  title: "Mis retos",
  robots: { index: false, follow: false },
};

export default async function RetosLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [actual, carpetas, retos] = await Promise.all([
    obtenerRetoActual(),
    listarCarpetas(),
    listarRetos(),
  ]);
  const buscables = [
    ...retos.map(({ reto }) => ({
      etiqueta: reto.titulo,
      detalle: `Reto, nivel ${infoNivel(reto.nivel).nombre}`,
      href: `/retos/${reto.slug}`,
    })),
    {
      etiqueta: "Python",
      detalle: "Actividades y espacio libre",
      href: "/retos/python",
    },
    {
      etiqueta: "Competencia",
      detalle: "Puestos y PixiPoints",
      href: "/retos/competencia",
    },
    { etiqueta: "Mi nivel", detalle: "Prueba de nivel", href: "/retos/nivel" },
    { etiqueta: "Mis retos", detalle: "Inicio del panel", href: "/retos" },
  ];

  return (
    <MarcoPanel className={styles.app}>
      <Riel />
      <Lateral actual={actual} carpetas={carpetas} buscables={buscables} />
      <main id="contenido" className={styles.principal}>
        <AnuncioPlataforma />
        <Suspense fallback={null}>
          <GuardiaNivel />
          <AvisoRanking />
        </Suspense>
        <div className="relative z-30 flex justify-end px-4 pt-4 min-[861px]:absolute min-[861px]:top-5 min-[861px]:right-6 min-[861px]:p-0">
          <PerfilPareja />
        </div>
        {children}
      </main>
      <ChatPixi />
    </MarcoPanel>
  );
}
