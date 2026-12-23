import type { Metadata } from "next";
import { MantenimientoAdmin } from "@/components/admin/MantenimientoAdmin";

export const metadata: Metadata = {
  title: "Mantenimiento",
};

export default function Pagina() {
  return (
    <>
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Mantenimiento</h1>
      <p className="m-0 mt-1 mb-6 max-w-[680px] text-[15px] text-[#3A3746]">Cierren la plataforma un rato para docentes y estudiantes, con un mensaje.</p>
      <MantenimientoAdmin />
    </>
  );
}
