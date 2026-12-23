import type { Metadata } from "next";
import Link from "next/link";
import { DisenoAcceso } from "@/components/acceso/DisenoAcceso";
import { RegistroDocente } from "@/components/acceso/RegistroDocente";
import { VolverTarjeta } from "@/components/acceso/VolverTarjeta";

export const metadata: Metadata = {
  title: "Registro de docentes",
};

export default function RegistroDocentePage() {
  return (
    <DisenoAcceso>
      <VolverTarjeta href="/entrar/docente" />
      <h1 className="mt-3 font-heading text-[34px] leading-none font-semibold tracking-tight text-noche max-sm:text-[30px]">
        Crea tu cuenta de docente
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-gris">
        Después crearás tus cursos, cada uno con su código, y subirás el listado de estudiantes por computador.
      </p>
      <RegistroDocente />
      <p className="mt-4 text-center text-[14px] text-gris">
        ¿Ya tienes cuenta?{" "}
        <Link href="/entrar/docente" className="font-semibold text-morado-2 underline underline-offset-4">
          Entra aquí
        </Link>
      </p>
    </DisenoAcceso>
  );
}
