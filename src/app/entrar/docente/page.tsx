import type { Metadata } from "next";
import Link from "next/link";
import { DisenoAcceso } from "@/components/acceso/DisenoAcceso";
import { FormularioDocente } from "@/components/acceso/FormularioDocente";
import { VolverTarjeta } from "@/components/acceso/VolverTarjeta";

export const metadata: Metadata = {
  title: "Acceso de docentes",
};

export default function EntrarDocentePage() {
  return (
    <DisenoAcceso>
      <VolverTarjeta href="/entrar" />
      <h1 className="mt-3 font-heading text-[36px] leading-none font-semibold tracking-tight text-noche max-sm:text-[32px]">
        ¡Hola, profe!
      </h1>
      <p className="mt-3 text-[16px] leading-relaxed text-gris">
        Entra para ver tus clases, compartir el código y seguir el avance de cada pareja con{" "}
        <b className="text-noche">Pixi Code</b>.
      </p>
      <FormularioDocente />
      <p className="mt-4 text-center text-[14px] text-gris">
        ¿No tienes cuenta?{" "}
        <Link href="/entrar/docente/registro" className="font-semibold text-morado underline underline-offset-4">
          Regístrate
        </Link>
      </p>
    </DisenoAcceso>
  );
}
