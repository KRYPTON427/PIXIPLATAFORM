import type { Metadata } from "next";
import { RetosDeLaClase } from "@/components/docente/Dashboard/RetosDeLaClase";
import { listarClases, listarRetos } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Retos",
};

export default async function RetosDocentePage() {
  const [clases, retos] = await Promise.all([listarClases(), listarRetos()]);

  return (
    <div className="px-[clamp(16px,3vw,40px)] py-7">
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Todos los retos</h1>
      <p className="m-0 mt-1 mb-5 max-w-[640px] text-[15px] text-[#3A3746]">
        Elijan un reto para ver la nota de cada computador del curso abierto.
      </p>
      <RetosDeLaClase
        completo
        clases={clases}
        retos={retos.map(({ reto }) => ({ slug: reto.slug, titulo: reto.titulo, nivel: reto.nivel, plataforma: reto.plataforma }))}
      />
    </div>
  );
}
