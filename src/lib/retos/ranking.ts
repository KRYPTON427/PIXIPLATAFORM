"use client";

import { CLASES } from "./datos-ejemplo";
import { useEstadoLocal, type EstadoLocal, type Perfil } from "./estado-local";
import { claveDeNombres, nombresDeId } from "./parejas";
import { totalPasosDe } from "./progreso";
import type { Clase } from "./types";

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
  retos: EstadoLocal["retos"],
  propia?: readonly string[],
): PuestoRanking[] {
  const clavePropia = propia ? claveDeNombres(propia) : null;
  const filas = clase.computadores.map((pc) => {
    const clave = claveDeNombres(pc.estudiantes);
    const perfil = Object.entries(perfiles).find(([id]) => nombresDeId(id) === clave)?.[1];
    const total = puntosDePerfil(perfil) + totalPasosDe(retos, pc.estudiantes) * PUNTOS_POR_PASO;
    return { computador: pc.numero, pareja: pc.estudiantes, pixiPoints: total, propia: clave === clavePropia };
  });
  filas.sort((a, b) => b.pixiPoints - a.pixiPoints || a.computador - b.computador);
  /* Con los mismos puntos comparten el puesto. */
  return filas.map((f) => ({ ...f, puesto: filas.findIndex((otra) => otra.pixiPoints === f.pixiPoints) + 1 }));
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

  const ranking = calcularRanking(clase, estado.perfiles ?? {}, estado.retos, sesion.pareja);
  return { cargado, clase, ranking, mio: ranking.find((r) => r.propia) };
}

export function ordinal(puesto: number): string {
  return `${puesto}.º`;
}

export const nombresCortos = (pareja: readonly string[]) => pareja.map((n) => n.split(" ")[0]).join(" y ");
