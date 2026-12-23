import type { Metadata } from "next";
import Link from "next/link";
import { DisenoAcceso } from "@/components/acceso/DisenoAcceso";
import { ContinuarSesion } from "@/components/acceso/ContinuarSesion";
import { BotonPixi } from "@/components/retos/BotonPixi";

export const metadata: Metadata = {
  title: "Entrar",
  description:
    "Elige cómo vas a usar Pixi Code: como docente, como estudiante con el código de tu clase o por tu cuenta.",
};

export default function EntrarPage() {
  return (
    <DisenoAcceso>
      <h1 className="font-heading text-[40px] leading-none font-semibold tracking-tight text-noche max-sm:text-[32px]">
        ¡Hola otra vez!
      </h1>
      <p className="mt-3 text-[16px] leading-relaxed text-gris">
        Elige cómo entras a <b className="text-noche">Pixi Code</b>. Las estudiantes no necesitan
        correo ni contraseña.
      </p>

      <ContinuarSesion />

      <div className="mt-8 space-y-3">
        <p className="text-[15px] font-semibold text-noche">En el colegio</p>
        <BotonPixi href="/entrar/docente" tono="morado" className="w-full">
          Docentes
        </BotonPixi>
        <BotonPixi href="/unirse" tono="lima" className="w-full">
          Estudiantes con código de clase
        </BotonPixi>
      </div>

      <div className="mt-6 space-y-3">
        <p className="text-[15px] font-semibold text-noche">Por tu cuenta</p>
        <BotonPixi href="/entrar/docente" tono="blanco" className="w-full">
          Cuenta personal
        </BotonPixi>
      </div>

      <p className="mt-10 text-center text-[14px] text-gris">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/entrar/docente/registro" className="font-semibold text-morado-2 underline underline-offset-4">
          Regístrate
        </Link>
      </p>
      <p className="mt-2 text-center text-[13px] text-gris">
        <Link href="/entrar/admin" className="underline underline-offset-4">
          Administración
        </Link>
      </p>
    </DisenoAcceso>
  );
}
