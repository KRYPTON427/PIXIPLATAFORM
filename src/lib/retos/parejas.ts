import type { Perfil, ResultadoExamen } from "./estado-local";

const normalizar = (nombre: string) => nombre.trim().toLowerCase();

/** Clave de una pareja solo por sus nombres, sin importar el orden ni el código de clase que escribieron. */
export function claveDeNombres(pareja: readonly string[]): string {
  return pareja.map(normalizar).sort().join("|");
}

/** Nombres de una pareja a partir de su id «clase|nombre|nombre». */
export function nombresDeId(parejaId: string): string {
  return claveDeNombres(parejaId.split("|").slice(1));
}

/** Perfil y exámenes de una pareja buscados por sus nombres. */
export function datosDePareja(
  pareja: readonly string[],
  perfiles: Record<string, Perfil>,
  resultados: Record<string, ResultadoExamen>,
): { perfil: Perfil; examenes: ResultadoExamen[] } {
  const clave = claveDeNombres(pareja);
  const id = Object.keys(perfiles).find((k) => nombresDeId(k) === clave);
  const examenes = Object.values(resultados).filter((r) => nombresDeId(r.parejaId) === clave);
  return { perfil: id ? perfiles[id] : {}, examenes };
}
