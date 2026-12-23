import type { Metadata } from "next";
import { ConfiguracionAdmin } from "@/components/admin/ConfiguracionAdmin";

export const metadata: Metadata = {
  title: "Configuración",
};

export default function Pagina() {
  return (
    <>
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Configuración</h1>
      <p className="m-0 mt-1 mb-6 max-w-[680px] text-[15px] text-[#3A3746]">Reglas académicas, comunicación y la voz de Pixi para toda la plataforma.</p>
      <ConfiguracionAdmin />
    </>
  );
}
