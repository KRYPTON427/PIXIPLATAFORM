import { CARPETAS, CLASES, DOCENTE, RETOS } from "./datos-ejemplo";
import { progresoVacio } from "./pasos";
import type { Carpeta, Clase, Docente, RetoConProgreso } from "./types";

/*
 * Punto único de acceso a los retos y las clases. Hoy salen de este repositorio;
 * mañana consultará Supabase sin que las pantallas tengan que cambiar.
 * El servidor no sabe quién está en el computador: el avance real lo pone «progreso.ts».
 */

export async function listarRetos(): Promise<RetoConProgreso[]> {
  return RETOS.map((reto) => ({ reto, progreso: progresoVacio(reto.slug) }));
}

export async function obtenerReto(slug: string): Promise<RetoConProgreso | undefined> {
  const reto = RETOS.find((candidato) => candidato.slug === slug);
  return reto ? { reto, progreso: progresoVacio(slug) } : undefined;
}

export async function listarCarpetas(): Promise<Carpeta[]> {
  return CARPETAS;
}

/** Slugs conocidos, para generar las rutas estáticas. */
export function listarSlugs(): string[] {
  return RETOS.map((reto) => reto.slug);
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
