"use client";

import { useMemo } from "react";
import { retoVacio, useEstadoLocal, type EstadoLocal, type EstadoReto } from "./estado-local";
import { infoNivel } from "./niveles";
import { claveDeNombres, nombresDeId } from "./parejas";
import { PASOS, PREGUNTAS_DESCOMPONER, progresoVacio, TOTAL_PASOS } from "./pasos";
import type { PasoId, ProgresoReto, RetoConProgreso } from "./types";

/*
 * Progreso real de las parejas: sale de los pasos que terminaron, nunca de datos de ejemplo.
 * Lo usan el panel de las estudiantes, el del docente y la competencia, para que todos digan lo mismo.
 */

/** El plan está completo con la predicción, las cinco respuestas y al menos dos instrucciones. */
export function planCompleto(plan: EstadoReto["plan"]): boolean {
  return (
    plan.prediccion.trim() !== "" &&
    plan.respuestas.filter((r) => r.trim() !== "").length === PREGUNTAS_DESCOMPONER.length &&
    plan.instrucciones.length >= 2
  );
}

/**
 * Pasos terminados. Lo guardado antes de que existiera «hechos» se deduce del plan, las metas y las reflexiones.
 * Con «ultimo» el reto ya es del formato nuevo: ahí el plan solo cuenta cuando pulsan «Guardar mi plan».
 */
export function pasosHechos(reto: EstadoReto | undefined): PasoId[] {
  if (!reto) return [];
  return PASOS.map((paso) => paso.id).filter(
    (id) =>
      Boolean(reto.hechos?.[id]) ||
      (id === "descomponer" && !reto.ultimo && planCompleto(reto.plan)) ||
      Boolean(reto.metas[id]) ||
      (id === "construir" && Boolean(reto.reflexiones.construir)),
  );
}

/** Anota que trabajaron ahora, sin perder los pasos que ya tenían terminados. */
export function conTrabajo(reto: EstadoReto): EstadoReto {
  const ahora = new Date().toISOString();
  const previos = Object.fromEntries(pasosHechos(reto).map((id) => [id, ahora]));
  return { ...reto, hechos: { ...previos, ...reto.hechos }, ultimo: ahora };
}

/** Anota un paso como terminado y conserva la fecha de la primera vez. */
export function conPasoHecho(reto: EstadoReto, paso: PasoId): EstadoReto {
  const actual = conTrabajo(reto);
  return { ...actual, hechos: { ...actual.hechos, [paso]: actual.hechos?.[paso] ?? actual.ultimo } };
}

const fechaCorta = (iso: string) =>
  new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(iso));

export function progresoDe(slug: string, reto: EstadoReto | undefined): ProgresoReto {
  const completados = pasosHechos(reto);
  const empezado = completados.length > 0 || Boolean(reto?.ultimo);
  if (!empezado) return progresoVacio(slug);
  const siguiente = PASOS.find((paso) => !completados.includes(paso.id));
  return {
    reto: slug,
    pasoActual: siguiente?.numero ?? TOTAL_PASOS,
    estado: siguiente ? "en-curso" : "listo",
    completados,
    actualizado: reto?.ultimo ? `Última vez: ${fechaCorta(reto.ultimo)}` : "En curso",
  };
}

/** Lo que guardó una pareja en cada reto. Si entró con dos códigos de clase, vale su mejor avance. */
export function retosDePareja(retos: EstadoLocal["retos"], pareja: readonly string[]): Record<string, EstadoReto> {
  const clave = claveDeNombres(pareja);
  const suyos: Record<string, EstadoReto> = {};
  for (const [llave, reto] of Object.entries(retos)) {
    const [id, slug] = llave.split("::");
    if (nombresDeId(id) !== clave) continue;
    if (!suyos[slug] || pasosHechos(reto).length > pasosHechos(suyos[slug]).length) suyos[slug] = reto;
  }
  return suyos;
}

/** Pasos que terminó una pareja en todos sus retos. */
export function totalPasosDe(retos: EstadoLocal["retos"], pareja: readonly string[]): number {
  return Object.values(retosDePareja(retos, pareja)).reduce((suma, reto) => suma + pasosHechos(reto).length, 0);
}

export interface AvancePareja {
  /** El reto en el que trabajaron por última vez; no existe si no han empezado. */
  actual?: ProgresoReto;
  terminados: number;
  sinAyudas: boolean;
}

/** Resumen de una pareja para el docente. */
export function avanceDePareja(retos: EstadoLocal["retos"], pareja: readonly string[]): AvancePareja {
  const suyos = Object.entries(retosDePareja(retos, pareja))
    .map(([slug, reto]) => ({ progreso: progresoDe(slug, reto), reto }))
    .filter(({ progreso }) => progreso.estado !== "nuevo")
    .sort((a, b) => (b.reto.ultimo ?? "").localeCompare(a.reto.ultimo ?? ""));
  return {
    actual: suyos[0]?.progreso,
    terminados: suyos.filter(({ progreso }) => progreso.estado === "listo").length,
    sinAyudas: suyos.some(({ progreso, reto }) => progreso.estado === "en-curso" && reto.ayudas === 0),
  };
}

/** Los retos con el avance de la pareja que tiene la sesión abierta en este computador. */
export function useRetosConProgreso(retos: RetoConProgreso[]) {
  const [estado, , cargado] = useEstadoLocal();
  return useMemo(() => {
    const id = estado.sesion?.parejaId ?? "sin-sesion";
    const guardado = (slug: string) => estado.retos[`${id}::${slug}`] ?? retoVacio();
    const lista = retos.map(({ reto }) => ({ reto, progreso: progresoDe(reto.slug, guardado(reto.slug)) }));
    const enCurso = lista
      .filter(({ progreso }) => progreso.estado === "en-curso")
      .sort((a, b) => (guardado(b.reto.slug).ultimo ?? "").localeCompare(guardado(a.reto.slug).ultimo ?? ""));
    /* Sin nada en curso, se propone el reto nuevo más cercano al nivel de la pareja; si empatan, el más fácil. */
    const suNivel = infoNivel(estado.perfiles?.[id]?.nivel ?? "simple").numero;
    const distancia = (item: RetoConProgreso) => Math.abs(infoNivel(item.reto.nivel).numero - suNivel);
    const nuevos = lista
      .filter(({ progreso }) => progreso.estado === "nuevo")
      .sort((a, b) => distancia(a) - distancia(b) || infoNivel(a.reto.nivel).numero - infoNivel(b.reto.nivel).numero);
    const actual = enCurso[0] ?? nuevos[0] ?? lista[0];
    return { lista, actual, completados: lista.filter(({ progreso }) => progreso.estado === "listo").length, cargado };
  }, [estado, retos, cargado]);
}

/** Avance de un solo reto para la pareja que tiene la sesión abierta. */
export function useProgresoReto(slug: string): ProgresoReto {
  const [estado] = useEstadoLocal();
  return progresoDe(slug, estado.retos[`${estado.sesion?.parejaId ?? "sin-sesion"}::${slug}`]);
}
