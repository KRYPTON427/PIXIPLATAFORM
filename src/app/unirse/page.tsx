import type { Metadata } from "next";
import Link from "next/link";
import { DisenoAcceso } from "@/components/acceso/DisenoAcceso";
import { FormularioClase } from "@/components/acceso/FormularioClase";
import { VolverTarjeta } from "@/components/acceso/VolverTarjeta";
import { listarClases } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Unirse a una clase",
};

export default async function UnirsePage() {
  const clases = await listarClases();

  return (
    <DisenoAcceso ancho={460}>
      <VolverTarjeta href="/entrar" />
      <h1 className="mt-4 font-heading text-[36px] leading-none font-semibold tracking-tight text-noche max-sm:text-[30px]">
        Únete a tu clase
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-gris">
        Escribe el código, busca tu computador y confirma con quién trabajas.
      </p>
      <FormularioClase
        clases={clases.map((c) => ({
          codigo: c.codigo,
          nombre: c.nombre,
          computadores: c.computadores,
        }))}
      />
      <p className="mt-4 text-center text-[13px] text-gris">
        ¿No vas a unirte a una clase?{" "}
        <Link
          href="/entrar/docente"
          className="font-semibold text-morado-2 underline underline-offset-4"
        >
          Iniciar sesión
        </Link>
      </p>
    </DisenoAcceso>
  );
}
