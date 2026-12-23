import type { Metadata } from "next";
import { ProgramadorExamenes } from "@/components/docente/Examenes/ProgramadorExamenes";
import { listarClases } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Exámenes",
};

export default async function ExamenesDocentePage() {
  const clases = await listarClases();

  return (
    <div className="px-[clamp(16px,3vw,40px)] py-7">
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Exámenes</h1>
      <p className="m-0 mt-1 mb-6 max-w-[620px] text-[15px] text-[#3A3746]">
        Programen un examen y aparecerá en el panel de las estudiantes a la hora indicada. La nota va de 1,0 a 5,0 y
        suma los puntos extra que cada pareja ganó con Pixi.
      </p>
      <ProgramadorExamenes clases={clases.map((c) => ({ codigo: c.codigo, nombre: c.nombre }))} />
    </div>
  );
}
