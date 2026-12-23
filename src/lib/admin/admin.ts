"use client";

import { useCallback } from "react";
import { COLEGIOS, type Colegio } from "./datos";
import {
  CONFIG_POR_DEFECTO,
  FUNCIONES_POR_DEFECTO,
  useEstadoLocal,
  type ConfigPlataforma,
  type EstadoAdmin,
  type FuncionesPlataforma,
} from "@/lib/retos/estado-local";

/** Estado del administrador: sesión, mantenimiento, funciones, colegios y docentes. */
export function useAdmin() {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const admin = estado.admin ?? {};

  /** Aplica un cambio y lo deja anotado en la bitácora. */
  const cambiar = useCallback(
    (fn: (a: EstadoAdmin) => EstadoAdmin, accion?: string) =>
      actualizar((g) => {
        const nuevo = fn(g.admin ?? {});
        if (!accion) return { ...g, admin: nuevo };
        const bitacora = [...(nuevo.bitacora ?? []), { fecha: new Date().toISOString(), accion }].slice(-60);
        return { ...g, admin: { ...nuevo, bitacora } };
      }),
    [actualizar],
  );

  return {
    cargado,
    sesion: cargado ? Boolean(admin.activo) : null,
    entrar: () => cambiar((a) => ({ ...a, activo: { iniciada: new Date().toISOString() } }), "Entró al panel de administración"),
    bitacora: admin.bitacora ?? [],
    iniciada: admin.activo?.iniciada,
    salir: () => {
      void fetch("/api/admin", { method: "DELETE", keepalive: true }).catch(() => {});
      cambiar(({ activo: _fuera, ...resto }) => (void _fuera, resto));
    },
    mantenimiento: admin.mantenimiento ?? { activo: false, mensaje: "" },
    ponerMantenimiento: (m: { activo: boolean; mensaje: string; hasta?: string }) =>
      cambiar(
        (a) => ({ ...a, mantenimiento: m }),
        (admin.mantenimiento?.activo ?? false) === m.activo ? "Cambió el mensaje de mantenimiento" : m.activo ? "Encendió el mantenimiento" : "Apagó el mantenimiento",
      ),
    funciones: { ...FUNCIONES_POR_DEFECTO, ...admin.funciones } as FuncionesPlataforma,
    cambiarFuncion: (clave: keyof FuncionesPlataforma, valor: boolean) =>
      cambiar((a) => ({ ...a, funciones: { ...a.funciones, [clave]: valor } }), `${valor ? "Encendió" : "Apagó"} la función «${clave}»`),
    config: { ...CONFIG_POR_DEFECTO, ...admin.config } as ConfigPlataforma,
    guardarConfig: (c: Partial<ConfigPlataforma>) =>
      cambiar((a) => ({ ...a, config: { ...a.config, ...c } }), `Cambió la configuración: ${Object.keys(c).join(", ")}`),
    restablecerConfig: () => cambiar((a) => ({ ...a, config: {} }), "Restableció la configuración"),
    colegios: (admin.colegios ?? COLEGIOS) as Colegio[],
    guardarColegios: (lista: Colegio[], accion = "Actualizó los colegios") => cambiar((a) => ({ ...a, colegios: lista }), accion),
    inactivos: admin.docentesInactivos ?? [],
    alternarDocente: (id: string) =>
      cambiar((a) => {
        const lista = a.docentesInactivos ?? [];
        return { ...a, docentesInactivos: lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id] };
      }, `Cambió el acceso del docente ${id}`),
  };
}

/** Funciones activas de la plataforma, para que los paneles apaguen lo que el administrador desactivó. */
export function useFunciones(): FuncionesPlataforma {
  const [estado] = useEstadoLocal();
  return { ...FUNCIONES_POR_DEFECTO, ...estado.admin?.funciones };
}

/** Configuración general vigente (lo que el administrador cambió más los valores por defecto). */
export function useConfigPlataforma(): ConfigPlataforma {
  const [estado] = useEstadoLocal();
  return { ...CONFIG_POR_DEFECTO, ...estado.admin?.config };
}

/** Lectura directa, para código que no es un componente (por ejemplo el motor de Python). */
export function leerConfigPlataforma(): ConfigPlataforma {
  try {
    const guardado = JSON.parse(window.localStorage.getItem("pixi-code:estado") ?? "{}");
    return { ...CONFIG_POR_DEFECTO, ...guardado?.admin?.config };
  } catch {
    return CONFIG_POR_DEFECTO;
  }
}
