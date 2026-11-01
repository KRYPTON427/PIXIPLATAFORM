import {
  ACTIVIDAD_SEMANA,
  CARPETAS,
  CLASES,
  DOCENTE,
  ESTUDIANTE,
  FECHA_HOY,
  PROGRESO,
  RESUMEN,
  RETOS,
} from "./datos-ejemplo";
import type {
  Carpeta,
  Clase,
  Docente,
  Estudiante,
  ProgresoReto,
  ResumenProgreso,
  Reto,
  RetoConProgreso,
} from "./types";

/*
 * Punto único de acceso a los datos de retos, progreso y clases.
 * Hoy devuelve los datos de ejemplo; mañana consultará Supabase
 * sin que las pantallas tengan que cambiar.
 */

function progresoDe(slug: string): ProgresoReto {
  return (
    PROGRESO.find((progreso) => progreso.reto === slug) ?? {
      reto: slug,
      pasoActual: 1,
      estado: "nuevo",
      completados: [],
      actualizado: "Sin empezar",
    }
  );
}

export async function listarRetos(): Promise<RetoConProgreso[]> {
  return RETOS.map((reto) => ({ reto, progreso: progresoDe(reto.slug) }));
}

export async function obtenerReto(slug: string): Promise<RetoConProgreso | undefined> {
  const reto = RETOS.find((candidato) => candidato.slug === slug);
  return reto ? { reto, progreso: progresoDe(reto.slug) } : undefined;
}

/** El reto en curso más reciente; si no hay ninguno, el primero. */
export async function obtenerRetoActual(): Promise<RetoConProgreso> {
  const retos = await listarRetos();
  return retos.find(({ progreso }) => progreso.estado === "en-curso") ?? retos[0];
}

export async function listarCarpetas(): Promise<Carpeta[]> {
  return CARPETAS;
}

export async function obtenerResumen(): Promise<ResumenProgreso> {
  return RESUMEN;
}

export async function obtenerEstudiante(): Promise<Estudiante> {
  return ESTUDIANTE;
}

/** Slugs conocidos, para generar las rutas estáticas. */
export function listarSlugs(): string[] {
  return RETOS.map((reto) => reto.slug);
}

/** Título de un reto a partir de su slug (para listados del docente). */
export function tituloDeReto(slug: string): string {
  return RETOS.find((reto) => reto.slug === slug)?.titulo ?? slug;
}

export function retoPorSlug(slug: string): Reto | undefined {
  return RETOS.find((reto) => reto.slug === slug);
}

/* Espacio del docente */

export async function obtenerDocente(): Promise<Docente> {
  return DOCENTE;
}

export async function listarClases(): Promise<Clase[]> {
  return CLASES;
}

export async function obtenerClaseActual(): Promise<Clase> {
  return CLASES[0];
}

export async function obtenerActividadSemana() {
  return ACTIVIDAD_SEMANA;
}

export function fechaHoy(): string {
  return FECHA_HOY;
}
