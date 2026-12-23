import type { Metadata } from "next";
import { ResumenAdmin } from "@/components/admin/ResumenAdmin";

export const metadata: Metadata = {
  title: "Actividad de la plataforma",
};

export default function Pagina() {
  return (
    <>
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Actividad de la plataforma</h1>
      <p className="m-0 mt-1 mb-6 max-w-[680px] text-[15px] text-[#3A3746]">Lo que pasa en Pixi Code: colegios, docentes, estudiantes y lo último que ocurrió.</p>
      <ResumenAdmin />
    </>
  );
}
