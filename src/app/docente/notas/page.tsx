import type { Metadata } from "next";
import { NotasPorComputador } from "@/components/docente/Notas/NotasPorComputador";
import { listarClases } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Notas",
};

export default async function NotasDocentePage() {
  const clases = await listarClases();

  return (
    <div className="px-[clamp(16px,3vw,40px)] py-7">
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Notas por computador</h1>
      <p className="m-0 mt-1 mb-6 max-w-[640px] text-[15px] text-[#3A3746]">
        Cada computador es una pareja y su nota es la de las dos estudiantes. Están ordenados de la nota más alta a la
        más baja.
      </p>
      <NotasPorComputador
        clases={clases.map((c) => ({ codigo: c.codigo, nombre: c.nombre, computadores: c.computadores }))}
      />
    </div>
  );
}
