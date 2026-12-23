import type { Metadata } from "next";
import { DocentesAdmin } from "@/components/admin/DocentesAdmin";

export const metadata: Metadata = {
  title: "Docentes",
};

export default function Pagina() {
  return (
    <>
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Docentes</h1>
      <p className="m-0 mt-1 mb-6 max-w-[680px] text-[15px] text-[#3A3746]">Todos los docentes de la plataforma. Pueden quitarles o darles acceso.</p>
      <DocentesAdmin />
    </>
  );
}
