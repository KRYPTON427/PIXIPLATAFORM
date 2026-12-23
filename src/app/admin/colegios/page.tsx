import type { Metadata } from "next";
import { ColegiosAdmin } from "@/components/admin/ColegiosAdmin";

export const metadata: Metadata = {
  title: "Colegios vinculados",
};

export default function Pagina() {
  return (
    <>
      <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Colegios vinculados</h1>
      <p className="m-0 mt-1 mb-6 max-w-[680px] text-[15px] text-[#3A3746]">Instituciones con convenio, su estado y cuántos docentes y estudiantes tienen.</p>
      <ColegiosAdmin />
    </>
  );
}
