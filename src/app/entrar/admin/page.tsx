import type { Metadata } from "next";
import { FormularioAdmin } from "@/components/admin/FormularioAdmin";
import { DisenoAcceso } from "@/components/acceso/DisenoAcceso";
import { VolverTarjeta } from "@/components/acceso/VolverTarjeta";

export const metadata: Metadata = {
  title: "Administración",
};

export default function EntrarAdminPage() {
  return (
    <DisenoAcceso>
      <VolverTarjeta href="/entrar" />
      <h1 className="mt-3 font-heading text-[36px] leading-none font-semibold tracking-tight text-noche">Administración</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-gris">
        Actividad de la plataforma, docentes, colegios vinculados, opciones de desarrollo y mantenimiento.
      </p>
      <FormularioAdmin />
    </DisenoAcceso>
  );
}
