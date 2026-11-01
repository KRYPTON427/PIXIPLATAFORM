"use client";

import { useCallback, useMemo } from "react";
import { useEstadoLocal } from "./estado-local";
import type { Computador } from "./types";

export interface ClaseComputadores {
  codigo: string;
  nombre: string;
  computadores: Computador[];
}

const mismo = (a: string, b: string) => a.trim().toUpperCase() === b.trim().toUpperCase();

/**
 * Computadores y parejas de cada clase: lo que el docente guardó (a mano o con un Excel)
 * o, si no ha guardado nada, la lista del registro.
 */
export function useComputadores(clases: ClaseComputadores[]) {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const porClase = estado.configDocente.computadoresPorClase;
  const guardadas = useMemo(() => (cargado ? (porClase ?? {}) : {}), [cargado, porClase]);

  const deClase = useCallback(
    (codigo: string): Computador[] | null => {
      const clase = clases.find((c) => mismo(c.codigo, codigo));
      if (!clase) return null;
      return guardadas[clase.codigo] ?? clase.computadores;
    },
    [clases, guardadas],
  );

  const guardar = useCallback(
    (codigo: string, lista: Computador[]) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          computadoresPorClase: { ...global.configDocente.computadoresPorClase, [codigo]: lista },
        },
      }));
    },
    [actualizar],
  );

  const restablecer = useCallback(
    (codigo: string) => {
      actualizar((global) => {
        const { [codigo]: _fuera, ...resto } = global.configDocente.computadoresPorClase ?? {};
        void _fuera;
        return { ...global, configDocente: { ...global.configDocente, computadoresPorClase: resto } };
      });
    },
    [actualizar],
  );

  return { deClase, guardar, restablecer, editada: (codigo: string) => Boolean(guardadas[codigo]), cargado };
}
