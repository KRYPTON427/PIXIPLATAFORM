import type { Metadata } from "next";
import { PerfilesEstudiantes } from "@/components/docente/Estudiantes/PerfilesEstudiantes";
import { listarClases, listarRetos } from "@/lib/retos/repositorio";

export const metadata: Metadata = {
  title: "Estudiantes",
};

export default async function EstudiantesDocentePage() {
  const [clases, retos] = await Promise.all([listarClases(), listarRetos()]);
  const titulos = Object.fromEntries(retos.map(({ reto }) => [reto.slug, reto.titulo]));

  return (
    <div className="px-[clamp(16px,3vw,40px)] py-7">
      <h1 className="m-0 font-heading text-[30px] font-semibold tracking-tight text-noche">Perfiles de las estudiantes</h1>
      <p className="m-0 mt-1 mb-6 max-w-[640px] text-[15px] text-[#3A3746]">
        Cada tarjeta es un computador con su pareja: el avatar y el nombre de equipo que eligieron, su nivel y cómo van.
      </p>
      <PerfilesEstudiantes
        clases={clases.map((c) => ({
          codigo: c.codigo,
          nombre: c.nombre,
          computadores: c.computadores,
          estudiantes: c.estudiantes,
        }))}
        titulos={titulos}
      />
    </div>
  );
}
