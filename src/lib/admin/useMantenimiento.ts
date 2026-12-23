"use client";

import { useSyncExternalStore } from "react";
import { SIN_MANTENIMIENTO, type Mantenimiento } from "./mantenimiento";

/** Cada cuánto pregunta cada página si el administrador cerró o abrió la plataforma. */
const CADA_MS = 20_000;

interface Estado extends Mantenimiento {
  cargado: boolean;
  /** Quien mira es el administrador: puede seguir entrando. */
  admin: boolean;
}

const INICIAL: Estado = { ...SIN_MANTENIMIENTO, cargado: false, admin: false };
let estado = INICIAL;
let reloj = 0;
const oyentes = new Set<() => void>();

function publicar(datos: Mantenimiento & { admin: boolean }) {
  const nuevo: Estado = { activo: datos.activo, mensaje: datos.mensaje, hasta: datos.hasta, admin: datos.admin, cargado: true };
  if (JSON.stringify(nuevo) === JSON.stringify(estado)) return;
  estado = nuevo;
  oyentes.forEach((avisar) => avisar());
}

export async function consultarMantenimiento(): Promise<void> {
  try {
    const r = await fetch("/api/mantenimiento", { cache: "no-store" });
    if (r.ok) publicar(await r.json());
  } catch {
    /* sin conexión: se queda con lo último que supo */
  }
}

const siVisible = () => {
  if (document.visibilityState === "visible") void consultarMantenimiento();
};

function suscribir(avisar: () => void) {
  if (oyentes.size === 0) {
    void consultarMantenimiento();
    reloj = window.setInterval(siVisible, CADA_MS);
    document.addEventListener("visibilitychange", siVisible);
  }
  oyentes.add(avisar);
  return () => {
    oyentes.delete(avisar);
    if (oyentes.size > 0) return;
    window.clearInterval(reloj);
    document.removeEventListener("visibilitychange", siVisible);
  };
}

export function useMantenimiento(): Estado {
  return useSyncExternalStore(
    suscribir,
    () => estado,
    () => INICIAL,
  );
}

/** Cierra o abre la plataforma para todos. Devuelve el mensaje de error, o null si quedó guardado. */
export async function cambiarMantenimiento(nuevo: Mantenimiento): Promise<string | null> {
  try {
    const r = await fetch("/api/mantenimiento", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo),
    });
    const datos = await r.json();
    if (!r.ok) return datos.error ?? "No se pudo guardar el cambio.";
    publicar(datos);
    return null;
  } catch {
    return "No hay conexión con el servidor. La plataforma sigue como estaba.";
  }
}
