import type { ReactNode } from "react";
import { CabeceraAcceso } from "./CabeceraAcceso";
import { PanelIlustracion } from "./PanelIlustracion";

interface DisenoAccesoProps {
  children: ReactNode;
  /** Ancho máximo de la columna del formulario. */
  ancho?: number;
}

/** Pantallas de acceso a una sola pantalla: formulario a la izquierda e ilustración a la derecha. */
export function DisenoAcceso({ children, ancho = 420 }: DisenoAccesoProps) {
  return (
    <div className="flex min-h-svh flex-col bg-white lg:h-svh lg:overflow-hidden">
      <CabeceraAcceso />
      <main id="contenido" className="mx-auto grid min-h-0 w-full max-w-[1240px] flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-12 px-8 pb-6 max-lg:grid-cols-1 max-sm:px-4">
        <section className="mx-auto w-full" style={{ maxWidth: ancho }}>
          {children}
        </section>
        <PanelIlustracion />
      </main>
    </div>
  );
}
