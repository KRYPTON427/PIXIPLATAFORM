import type { Metadata } from "next";
import { DesarrolloAdmin } from "@/components/admin/DesarrolloAdmin";

export const metadata: Metadata = {
  title: "Opciones de desarrollo",
};

export default function Pagina() {
  return (
    <>
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Opciones de desarrollo</h1>
      <p className="m-0 mt-1 mb-6 max-w-[680px] text-[15px] text-[#3A3746]">Enciendan o apaguen funciones y manejen los datos de prueba.</p>
      <DesarrolloAdmin />
    </>
  );
}
