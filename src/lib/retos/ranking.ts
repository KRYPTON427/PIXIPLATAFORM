"use client";

import { CLASES } from "./datos-ejemplo";
import { useEstadoLocal, type Perfil } from "./estado-local";
import { claveDeNombres, nombresDeId } from "./parejas";
import type { Clase, Computador } from "./types";

/*
 * Competencia de PixiPoints entre los computadores de una clase.
 * PixiPoints = puntos ganados y perdidos con Pixi (historial) + actividades de Python resueltas
 * + 2 por cada paso de reto terminado. No bajan al presentar un examen: miden todo el esfuerzo.
 */

export interface PuestoRanking {
  puesto: number;
  computador: number;
  pareja: [string, string];
  pixiPoints: number;
  /** Es la pareja que tiene la sesión abierta en este computador. */
  propia: boolean;
}

const PUNTOS_POR_PASO = 2;

/** PixiPoints de ejemplo para que la competencia se vea con datos mientras no hay base de datos. */
const BASE_EJEMPLO: Record<string, number> = {
  "PIXI7A-1": 18, "PIXI7A-2": 26, "PIXI7A-3": 31, "PIXI7A-4": 42, "PIXI7A-5": 9, "PIXI7A-6": 14, "PIXI7A-7": 22,
  "PIXI7B-1": 16, "PIXI7B-2": 24, "PIXI7B-3": 11,
};

function puntosDePerfil(perfil: Perfil | undefined): number {
  if (!perfil) return 0;
  const pixi = (perfil.historialPixi ?? []).reduce((s, h) => s + h.cambio, 0);
  return pixi + (perfil.pythonCompletadas?.length ?? 0);
}

function claseDePareja(
  codigo: string | undefined,
  pareja: readonly string[],
  extra: Pick<Clase, "codigo" | "nombre" | "computadores">[] = [],
): Pick<Clase, "codigo" | "nombre" | "computadores"> | undefined {
  const clave = claveDeNombres(pareja);
  const todas = [...extra, ...CLASES];
  return (
    todas.find((c) => codigo && c.codigo.toUpperCase() === codigo.toUpperCase() && c.computadores.some((pc) => claveDeNombres(pc.estudiantes) === clave)) ??
    CLASES.find((c) => c.computadores.some((pc) => claveDeNombres(pc.estudiantes) === clave)) ??
    CLASES.find((c) => codigo && c.codigo.toUpperCase() === codigo.toUpperCase())
  );
}

export function calcularRanking(
  clase: Pick<Clase, "codigo" | "computadores">,
  perfiles: Record<string, Perfil>,
  pasosLocales: (pareja: Computador["estudiantes"]) => number,
  propia?: readonly string[],
): PuestoRanking[] {
  const clavePropia = propia ? claveDeNombres(propia) : null;
  const filas = clase.computadores.map((pc) => {
    const clave = claveDeNombres(pc.estudiantes);
    const perfil = Object.entries(perfiles).find(([id]) => nombresDeId(id) === clave)?.[1];
    const total =
      (BASE_EJEMPLO[`${clase.codigo}-${pc.numero}`] ?? 0) + puntosDePerfil(perfil) + pasosLocales(pc.estudiantes) * PUNTOS_POR_PASO;
    return { computador: pc.numero, pareja: pc.estudiantes, pixiPoints: total, propia: clave === clavePropia };
  });
  filas.sort((a, b) => b.pixiPoints - a.pixiPoints || a.computador - b.computador);
  return filas.map((f, i) => ({ ...f, puesto: i + 1 }));
}

/** Ranking de la clase de la pareja que tiene la sesión abierta. */
export function useRanking() {
  const [estado, , cargado] = useEstadoLocal();
  const sesion = cargado ? estado.sesion : undefined;
  if (!sesion) return { cargado, clase: undefined, ranking: [] as PuestoRanking[], mio: undefined };
  const porClase = estado.configDocente.computadoresPorClase ?? {};
  const creadas = (estado.configDocente.clasesCreadas ?? []).map((c) => ({
    codigo: c.codigo,
    nombre: `Clase ${c.nombre}`,
    computadores: porClase[c.codigo] ?? c.computadores,
  }));
  const base = claseDePareja(sesion.clase, sesion.pareja, creadas);
  const clase = base ? { ...base, computadores: porClase[base.codigo] ?? base.computadores } : undefined;
  if (!clase) return { cargado, clase: undefined, ranking: [] as PuestoRanking[], mio: undefined };

  const pasosLocales = (pareja: readonly string[]) => {
    const clave = claveDeNombres(pareja);
    return Object.entries(estado.retos)
      .filter(([llave]) => nombresDeId(llave.split("::")[0]) === clave)
      .reduce((s, [, reto]) => s + Object.values(reto.metas).filter((m) => m === "cumplida").length, 0);
  };
  const ranking = calcularRanking(clase, estado.perfiles ?? {}, pasosLocales, sesion.pareja);
  return { cargado, clase, ranking, mio: ranking.find((r) => r.propia) };
}

export function ordinal(puesto: number): string {
  return `${puesto}.º`;
}

export const nombresCortos = (pareja: readonly string[]) => pareja.map((n) => n.split(" ")[0]).join(" y ");
