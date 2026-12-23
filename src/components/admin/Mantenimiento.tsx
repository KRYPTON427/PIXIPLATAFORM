"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { consultarMantenimiento, useMantenimiento } from "@/lib/admin/useMantenimiento";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { EscenaMantenimiento } from "./EscenaMantenimiento";

/**
 * Vigila el mantenimiento en las páginas que ya estaban abiertas: si el administrador cierra la
 * plataforma, el aviso las cubre sin borrar lo que estaban haciendo, y se quita solo al abrirla.
 */
export function MantenimientoGlobal() {
  return (
    <Suspense fallback={null}>
      <MantenimientoSegunRuta />
    </Suspense>
  );
}

function MantenimientoSegunRuta() {
  const ruta = usePathname();
  const { activo, admin } = useMantenimiento();
  if (!activo || ruta.startsWith("/admin") || ruta.startsWith("/entrar/admin")) return null;
  if (!admin) return <PantallaMantenimiento />;
  return (
    <Link
      href="/admin/mantenimiento"
      className="fixed bottom-4 left-1/2 z-[300] -translate-x-1/2 rounded-full bg-noche px-5 py-2.5 text-center text-[14px] font-semibold text-lima shadow-lg"
    >
      En mantenimiento: solo tú puedes entrar. Cambiarlo
    </Link>
  );
}

/**
 * Contenido de la página de mantenimiento. Cuando ya se sabe que está cerrada, el aviso lo pone
 * MantenimientoGlobal; al abrirla, se recarga y llegan a la dirección que habían pedido.
 */
export function PaginaMantenimiento() {
  const { activo, cargado } = useMantenimiento();
  useEffect(() => {
    if (cargado && !activo) window.location.reload();
  }, [cargado, activo]);
  return cargado && activo ? null : <PantallaMantenimiento />;
}

/** Pantalla completa de mantenimiento. */
function PantallaMantenimiento() {
  const { mensaje, hasta } = useMantenimiento();
  const [estado] = useEstadoLocal();
  const [revisando, setRevisando] = useState(false);
  const soporte = estado.admin?.config?.correoSoporte;

  async function revisar() {
    setRevisando(true);
    await consultarMantenimiento();
    setRevisando(false);
  }

  return (
    <div className="fixed inset-0 z-[300] overflow-auto bg-white" role="alert" aria-live="assertive">
      <div className="mx-auto grid min-h-full max-w-[1200px] items-center gap-6 px-[clamp(20px,5vw,64px)] py-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <PixiCodeLogo />
          <h1 className="m-0 mt-8 inline-block bg-lima px-4 py-3 font-heading text-[clamp(34px,4.6vw,60px)] leading-[0.95] font-semibold tracking-tight text-noche shadow-[8px_8px_0_#0E0A18]">
            Mantenimiento
            <br />
            de Pixi Code
          </h1>
          <p className="m-0 mt-7 max-w-[460px] text-[17px] leading-relaxed text-noche">
            {mensaje || "Estamos actualizando la plataforma. Su progreso está guardado."}
          </p>
          {hasta && (
            <p className="m-0 mt-3 inline-block rounded-full bg-noche px-4 py-1.5 text-[15px] font-semibold text-lima">
              Volvemos aproximadamente a las {hasta}
            </p>
          )}
          {soporte && <p className="m-0 mt-4 text-[14px] text-noche/80">¿Dudas? Escriban a {soporte}.</p>}
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <BotonPixi type="button" tono="lima" onClick={revisar} disabled={revisando}>
              {revisando ? "Revisando…" : "Volver a intentar"}
            </BotonPixi>
            <Link href="/entrar/admin" className="text-[14px] font-semibold text-gris underline underline-offset-4">
              Soy el administrador
            </Link>
          </div>
          <p className="m-0 mt-4 text-[14px] text-gris">Esta página se abre sola cuando volvamos.</p>
        </div>
        <EscenaMantenimiento />
      </div>
    </div>
  );
}

/** Anuncio del administrador arriba de los paneles de docentes y estudiantes. */
export function AnuncioPlataforma() {
  const [estado, , cargado] = useEstadoLocal();
  const texto = cargado ? estado.admin?.config?.anuncio?.trim() : "";
  if (!texto) return null;
  return (
    <p role="status" className="m-0 bg-lila-c px-5 py-2 text-center text-[13.5px] font-semibold text-morado-2">
      {texto}
    </p>
  );
}
