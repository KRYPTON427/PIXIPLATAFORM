"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { EscenaMantenimiento } from "./EscenaMantenimiento";

/**
 * Si el administrador puso la plataforma en mantenimiento, docentes y estudiantes
 * ven esta pantalla completa en lugar del panel. El administrador sigue entrando a su panel.
 */
export function PuertaMantenimiento({ children }: { children?: ReactNode }) {
  const [estado, , cargado] = useEstadoLocal();
  const m = cargado ? estado.admin?.mantenimiento : undefined;
  if (!m?.activo) return <>{children}</>;
  return (
    <>
      {children}
      <PantallaMantenimiento />
    </>
  );
}

/** Pantalla completa de mantenimiento para toda la plataforma, menos el panel de administración. */
export function MantenimientoGlobal() {
  return (
    <Suspense fallback={null}>
      <MantenimientoSegunRuta />
    </Suspense>
  );
}

function MantenimientoSegunRuta() {
  const ruta = usePathname();
  const [estado, , cargado] = useEstadoLocal();
  if (!cargado || !estado.admin?.mantenimiento?.activo) return null;
  if (ruta.startsWith("/admin") || ruta.startsWith("/entrar/admin")) return null;
  return <PantallaMantenimiento />;
}

function PantallaMantenimiento() {
  const [estado] = useEstadoLocal();
  const m = estado.admin?.mantenimiento ?? { activo: true, mensaje: "" };
  const soporte = estado.admin?.config?.correoSoporte;

  return (
    <div className="fixed inset-0 z-[300] overflow-auto bg-white" role="alert" aria-live="assertive">
      <div className="mx-auto grid min-h-full max-w-[1200px] items-center gap-6 px-[clamp(20px,5vw,64px)] py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <PixiCodeLogo />
          <h1 className="m-0 mt-8 inline-block bg-lima px-4 py-3 font-heading text-[clamp(34px,4.6vw,60px)] leading-[0.95] font-semibold tracking-tight text-noche shadow-[8px_8px_0_#0E0A18]">
            Mantenimiento
            <br />
            de Pixi Code
          </h1>
          <p className="m-0 mt-7 max-w-[460px] text-[17px] leading-relaxed text-noche">
            {m.mensaje || "Estamos actualizando la plataforma. Su progreso está guardado."}
          </p>
          {m.hasta && (
            <p className="m-0 mt-3 inline-block rounded-full bg-noche px-4 py-1.5 text-[15px] font-semibold text-lima">
              Volvemos aproximadamente a las {m.hasta}
            </p>
          )}
          {soporte && <p className="m-0 mt-4 text-[14px] text-noche/80">¿Dudas? Escriban a {soporte}.</p>}
          <br />
          <Link href="/" className="mt-6 inline-block text-[15px] font-semibold text-noche underline underline-offset-4">
            Volver al inicio
          </Link>
        </div>
        <EscenaMantenimiento />
      </div>
    </div>
  );
}

/** Franja en la Home cuando hay mantenimiento. */
export function AvisoMantenimiento() {
  const [estado, , cargado] = useEstadoLocal();
  const m = cargado ? estado.admin?.mantenimiento : undefined;
  if (!m?.activo) return null;
  return (
    <p role="status" className="m-0 bg-noche px-4 py-2 text-center text-[14px] font-semibold text-lima">
      Pixi Code está en mantenimiento{m.hasta ? ` hasta las ${m.hasta}` : ""}. {m.mensaje}
    </p>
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
