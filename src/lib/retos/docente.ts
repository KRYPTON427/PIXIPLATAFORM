"use client";

import { useCallback } from "react";
import { useEstadoLocal } from "./estado-local";
import type { Clase, Docente } from "./types";

export const COLORES_DOCENTE = [
  { id: "lila", fondo: "#E6E0FF", tinta: "#6A3FD4" },
  { id: "lima", fondo: "#E4F6B5", tinta: "#3F6B00" },
  { id: "cielo", fondo: "#DCEBFF", tinta: "#1D5C99" },
  { id: "durazno", fondo: "#FFE2D2", tinta: "#A2461C" },
  { id: "noche", fondo: "#0E0A18", tinta: "#D6F77A" },
] as const;

export interface PerfilDocente extends Docente {
  area: string;
  color: (typeof COLORES_DOCENTE)[number];
}

/** Perfil del docente: lo del registro más lo que haya editado en este equipo. */
export function usePerfilDocente(base: Docente) {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const editado = cargado ? (estado.configDocente.perfil ?? {}) : {};
  const perfil: PerfilDocente = {
    nombre: editado.nombre?.trim() || base.nombre,
    institucion: editado.institucion?.trim() || base.institucion,
    area: editado.area?.trim() || "Tecnología e informática",
    color: COLORES_DOCENTE.find((c) => c.id === editado.color) ?? COLORES_DOCENTE[0],
  };

  const editar = useCallback(
    (cambios: { nombre?: string; institucion?: string; area?: string; color?: string }) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          perfil: { ...global.configDocente.perfil, ...cambios },
        },
      }));
    },
    [actualizar],
  );

  return { perfil, editar, editado };
}

/** Clase que el docente está viendo. Se comparte entre la barra lateral y todas las páginas del panel. */
export function useClaseActiva<T extends Pick<Clase, "codigo">>(clases: T[]) {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const codigo = estado.configDocente.claseActiva;
  const clase = clases.find((c) => c.codigo === codigo) ?? clases[0];
  const elegir = useCallback(
    (nuevo: string) => {
      actualizar((global) => ({ ...global, configDocente: { ...global.configDocente, claseActiva: nuevo } }));
    },
    [actualizar],
  );
  /** Si el docente ya eligió un curso en esta sesión; si no, se le pregunta cuál quiere ver. */
  const elegida = cargado ? Boolean(codigo && clases.some((c) => c.codigo === codigo)) : null;
  return { clase, elegir, elegida };
}
