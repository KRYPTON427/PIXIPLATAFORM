/*
 * Datos de muestra del administrador: colegios vinculados, docentes y actividad.
 * Con Supabase vendrán de las tablas de instituciones, cuentas y eventos.
 */

export type EstadoVinculo = "activo" | "prueba" | "pausado";

export interface Colegio {
  id: string;
  nombre: string;
  ciudad: string;
  estado: EstadoVinculo;
  desde: string;
  docentes: number;
  estudiantes: number;
}

export interface DocenteAdmin {
  id: string;
  nombre: string;
  correo: string;
  colegio: string;
  area: string;
  cursos: number;
  parejas: number;
  ultimoAcceso: string;
  activo: boolean;
}

export const COLEGIOS: Colegio[] = [
  { id: "lfmn", nombre: "Liceo Femenino Mercedes Nariño", ciudad: "Bogotá", estado: "activo", desde: "2026-02-03", docentes: 2, estudiantes: 212 },
  { id: "cdlp", nombre: "Colegio Distrital La Paz", ciudad: "Bogotá", estado: "prueba", desde: "2026-09-15", docentes: 1, estudiantes: 64 },
  { id: "isan", nombre: "Institución Educativa San Andrés", ciudad: "Medellín", estado: "activo", desde: "2026-05-20", docentes: 1, estudiantes: 140 },
  { id: "cgab", nombre: "Colegio Gabriela Mistral", ciudad: "Cali", estado: "pausado", desde: "2026-03-11", docentes: 1, estudiantes: 38 },
];

export const DOCENTES_ADMIN: DocenteAdmin[] = [
  { id: "d1", nombre: "Albeiro Ramos Saldaña", correo: "aramos@liceofemenino.edu.co", colegio: "lfmn", area: "Tecnología e informática", cursos: 2, parejas: 10, ultimoAcceso: "Hoy, 9:12 a. m.", activo: true },
  { id: "d2", nombre: "Claudia Patricia Gómez", correo: "cgomez@liceofemenino.edu.co", colegio: "lfmn", area: "Tecnología e informática", cursos: 3, parejas: 21, ultimoAcceso: "Ayer", activo: true },
  { id: "d3", nombre: "Jorge Iván Restrepo", correo: "jrestrepo@sanandres.edu.co", colegio: "isan", area: "Matemáticas", cursos: 2, parejas: 16, ultimoAcceso: "Hace 3 días", activo: true },
  { id: "d4", nombre: "Marta Lucía Rojas", correo: "mrojas@lapaz.edu.co", colegio: "cdlp", area: "Tecnología e informática", cursos: 1, parejas: 8, ultimoAcceso: "Hoy, 7:40 a. m.", activo: true },
  { id: "d5", nombre: "Sandra Milena Ortiz", correo: "sortiz@gabrielamistral.edu.co", colegio: "cgab", area: "Ciencias", cursos: 1, parejas: 0, ultimoAcceso: "Hace 2 semanas", activo: false },
];

/** Pasos de reto completados por día en toda la plataforma, últimas dos semanas. */
export const ACTIVIDAD_PLATAFORMA = [
  { dia: "1 oct", pasos: 120 },
  { dia: "2 oct", pasos: 148 },
  { dia: "3 oct", pasos: 96 },
  { dia: "6 oct", pasos: 172 },
  { dia: "7 oct", pasos: 190 },
  { dia: "8 oct", pasos: 165 },
  { dia: "9 oct", pasos: 204 },
  { dia: "10 oct", pasos: 88 },
  { dia: "13 oct", pasos: 231 },
  { dia: "14 oct", pasos: 246 },
];

export interface EventoAdmin {
  hora: string;
  texto: string;
  tipo: "docente" | "estudiantes" | "sistema";
}

export const EVENTOS_RECIENTES: EventoAdmin[] = [
  { hora: "9:12 a. m.", texto: "Albeiro Ramos programó el examen «Bucles y condicionales» para la clase 701.", tipo: "docente" },
  { hora: "8:55 a. m.", texto: "14 parejas del Liceo Femenino terminaron el paso «Encontrar el error».", tipo: "estudiantes" },
  { hora: "8:20 a. m.", texto: "Marta Lucía Rojas creó el curso 901 y subió su listado en Excel.", tipo: "docente" },
  { hora: "7:40 a. m.", texto: "Se publicaron 4 actividades nuevas de Python para grado once.", tipo: "sistema" },
  { hora: "Ayer", texto: "La Institución San Andrés presentó 9 exámenes con promedio 3,9.", tipo: "estudiantes" },
];

export const NOMBRE_ESTADO: Record<EstadoVinculo, { texto: string; clase: string }> = {
  activo: { texto: "Activo", clase: "bg-lima text-noche" },
  prueba: { texto: "En prueba", clase: "bg-lila-c text-morado-2" },
  pausado: { texto: "Pausado", clase: "bg-perla text-gris" },
};
