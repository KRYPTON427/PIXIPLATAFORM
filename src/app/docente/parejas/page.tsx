import type { Metadata } from "next";
import { AsignacionComputadores } from "@/components/docente/AsignacionComputadores";
import { listarClases } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Parejas",
};

export default async function ParejasDocentePage() {
  const clases = await listarClases();

  return (
    <div className="px-[clamp(16px,3vw,40px)] py-7">
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Parejas por computador</h1>
      <p className="m-0 mt-1 mb-6 max-w-[640px] text-[15px] text-[#3A3746]">
        Suban el listado en Excel o ajústenlo a mano. Solo el docente cambia las parejas; al entrar con el código, cada
        pareja ve su computador con los nombres actualizados.
      </p>
      <div className="max-w-[1100px]">
        <AsignacionComputadores
          clases={clases.map((c) => ({ codigo: c.codigo, nombre: c.nombre, computadores: c.computadores }))}
        />
      </div>
    </div>
  );
}
