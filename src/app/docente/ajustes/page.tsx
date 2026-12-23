import type { Metadata } from "next";
import { ConfiguracionAyudas } from "@/components/docente/ConfiguracionAyudas";
import { DatosCurso } from "@/components/docente/Cursos/DatosCurso";
import { listarClases } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Ajustes",
};

export default async function AjustesDocentePage() {
  const clases = await listarClases();
  return (
    <div className="px-[clamp(16px,3vw,40px)] py-7">
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Ajustes de la clase</h1>
      <p className="m-0 mt-1 mb-6 max-w-[640px] text-[15px] text-[#3A3746]">
        Datos del curso abierto y cuántas ayudas tiene cada pareja por reto. Cuando se acaban, un examen corto de dos
        preguntas les devuelve una.
      </p>
      <div className="grid max-w-[1100px] gap-5 lg:grid-cols-2">
        <DatosCurso clases={clases} />
        <ConfiguracionAyudas />
      </div>
    </div>
  );
}
