"use client";

import { useCallback, useMemo } from "react";
import { useEstadoLocal, type ClaseCreada } from "./estado-local";
import { infoGrado } from "./grados";
import type { Clase } from "./types";

/*
 * Cursos del docente. El docente de muestra ve las clases del registro y las que cree;
 * un docente nuevo empieza sin cursos y crea los suyos: nombre, grado, código y parejas.
 * Mientras no haya Supabase, los cursos creados viven en el navegador de este equipo.
 */

/** Letras y números sin los que se confunden (0/O, 1/I/L). */
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const LARGO_CODIGO = 6;

export function generarCodigo(usados: string[]): string {
  const ocupados = new Set(usados.map((c) => c.toUpperCase()));
  for (;;) {
    const bytes = crypto.getRandomValues(new Uint8Array(LARGO_CODIGO));
    const codigo = [...bytes].map((b) => ALFABETO[b % ALFABETO.length]).join("");
    if (!ocupados.has(codigo)) return codigo;
  }
}

export function claseDesdeCreada(c: ClaseCreada): Clase {
  return {
    codigo: c.codigo,
    nombre: `Clase ${c.nombre}`,
    grado: `Grado ${infoGrado(c.grado).nombre}, curso ${c.nombre}`,
    estudiantes: [],
    avancePorReto: [],
    computadores: c.computadores,
    ayudasPorReto: 3,
  };
}

/** Lista de cursos que ve el docente (y con la que se valida el código al entrar). */
export function useClasesDocente<T extends { codigo: string; computadores?: Clase["computadores"] }>(base: T[]): (T | Clase)[] {
  const [estado, , cargado] = useEstadoLocal();
  const creadas = cargado ? estado.configDocente.clasesCreadas : undefined;
  const porClase = cargado ? estado.configDocente.computadoresPorClase : undefined;
  const nueva = cargado && estado.configDocente.cuenta === "nueva";
  return useMemo(() => {
    const propias = (creadas ?? []).map(claseDesdeCreada);
    const lista: (T | Clase)[] = nueva ? propias : [...base, ...propias.filter((p) => !base.some((b) => b.codigo === p.codigo))];
    /* Las parejas que el docente guardó (a mano o con Excel) reemplazan las del registro en todo el panel. */
    return lista.map((c) => (porClase?.[c.codigo] ? { ...c, computadores: porClase[c.codigo] } : c));
  }, [base, creadas, nueva, porClase]);
}

/** Crear y borrar cursos. */
export function useCursos() {
  const [estado, actualizar, cargado] = useEstadoLocal();

  const crear = useCallback(
    (datos: { nombre: string; grado: number }, usados: string[]): ClaseCreada => {
      const nueva: ClaseCreada = {
        codigo: generarCodigo(usados),
        nombre: datos.nombre.trim().slice(0, 20),
        grado: datos.grado,
        computadores: [],
        creada: new Date().toISOString(),
      };
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          clasesCreadas: [...(global.configDocente.clasesCreadas ?? []), nueva],
          claseActiva: nueva.codigo,
        },
      }));
      return nueva;
    },
    [actualizar],
  );

  const borrar = useCallback(
    (codigo: string) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          clasesCreadas: (global.configDocente.clasesCreadas ?? []).filter((c) => c.codigo !== codigo),
          claseActiva: global.configDocente.claseActiva === codigo ? undefined : global.configDocente.claseActiva,
        },
      }));
    },
    [actualizar],
  );

  /** Cambia nombre o grado de un curso creado. */
  const editar = useCallback(
    (codigo: string, cambios: { nombre?: string; grado?: number }) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          clasesCreadas: (global.configDocente.clasesCreadas ?? []).map((c) =>
            c.codigo === codigo ? { ...c, ...cambios, nombre: (cambios.nombre ?? c.nombre).trim().slice(0, 20) || c.nombre } : c,
          ),
        },
      }));
    },
    [actualizar],
  );

  /**
   * Genera un código nuevo (si el anterior se compartió por error). Las parejas, exámenes
   * y la clase abierta se pasan al código nuevo; el anterior deja de servir.
   */
  const nuevoCodigo = useCallback(
    (codigo: string, usados: string[]) => {
      const nuevo = generarCodigo(usados);
      actualizar((global) => {
        const c = global.configDocente;
        const porClase = { ...c.computadoresPorClase };
        if (porClase[codigo]) {
          porClase[nuevo] = porClase[codigo];
          delete porClase[codigo];
        }
        return {
          ...global,
          configDocente: {
            ...c,
            clasesCreadas: (c.clasesCreadas ?? []).map((x) => (x.codigo === codigo ? { ...x, codigo: nuevo } : x)),
            computadoresPorClase: porClase,
            examenes: (c.examenes ?? []).map((e) => (e.clase === codigo ? { ...e, clase: nuevo } : e)),
            claseActiva: c.claseActiva === codigo ? nuevo : c.claseActiva,
          },
        };
      });
      return nuevo;
    },
    [actualizar],
  );

  const esCreada = (codigo: string) => (estado.configDocente.clasesCreadas ?? []).some((c) => c.codigo === codigo);
  return { crear, borrar, editar, nuevoCodigo, esCreada, cuentaNueva: cargado && estado.configDocente.cuenta === "nueva", cargado };
}
