export type Plataforma = "mblock" | "microbit";

export type EstadoReto = "nuevo" | "en-curso" | "listo";

export type EstadoPaso = "listo" | "en-curso" | "pendiente";

export type PasoId =
  | "descomponer"
  | "ordenar"
  | "encontrar-error"
  | "construir"
  | "modificar";

export interface Paso {
  id: PasoId;
  numero: number;
  titulo: string;
  /** Qué hace la estudiante en este paso (una línea). */
  resumen: string;
  /** Lo que Pixi le dice al entrar al paso. */
  guia: string;
}

export type CategoriaBloque =
  | "eventos"
  | "apariencia"
  | "movimiento"
  | "control"
  | "sonido"
  | "sensores"
  | "variables";

/** Pieza dentro de un bloque: texto fijo, campo blanco editable, menú desplegable o bandera verde. */
export type ParteBloque =
  | { tipo: "etiqueta"; texto: string }
  | { tipo: "entrada"; texto: string }
  | { tipo: "menu"; texto: string }
  | { tipo: "bandera" }
  | { tipo: "condicion"; texto: string };

/** Bloque de un programa, con la forma y las piezas de mBlock. */
export interface Bloque {
  categoria: CategoriaBloque;
  partes: ParteBloque[];
  /** «sombrero» para los eventos que inician el programa; «c» para repetir y si…entonces. */
  forma?: "sombrero" | "pila" | "c";
  /** Bloques dentro de un bloque en C. */
  cuerpo?: Bloque[];
}

/** Niveles de complejidad, de menor a mayor. */
export type Nivel = "simple" | "basico" | "basico-medio" | "medio" | "intermedio" | "dificil";

/** Pregunta de opción múltiple (examen de recuperación y autoevaluación). */
export interface PreguntaExamen {
  pregunta: string;
  opciones: string[];
  correcta: number;
}

/** Meta de un paso: en cuántos intentos debería lograrse. */
export interface MetaPaso {
  intentosObjetivo: number;
  descripcion: string;
}

export interface Reto {
  slug: string;
  titulo: string;
  plataforma: Plataforma;
  nivel: Nivel;
  descripcion: string;
  /** Programa correcto, en orden. */
  programa: Bloque[];
  /** Para «Encontrar el error»: qué bloque se cambia y por cuál. */
  error: { indice: number; bloque: Bloque };
  /** Lista de tareas de «Construir». */
  tareasConstruir: string[];
  /** Consigna de «Modificar». */
  consignaModificar: string;
  /** «Recuerda que…»: lo que conviene tener presente antes de cada paso. */
  recuerda: Partial<Record<PasoId, string>>;
  /** Ayudas que puede pedir la pareja en cada paso, en orden. */
  pistas: Partial<Record<PasoId, string[]>>;
  /** Metas por paso (intentos). */
  metas: Partial<Record<PasoId, MetaPaso>>;
  /** Dos preguntas del nivel del reto para recuperar una ayuda. */
  examen: PreguntaExamen[];
}

export interface ProgresoReto {
  reto: string;
  pasoActual: number;
  estado: EstadoReto;
  completados: PasoId[];
  actualizado: string;
}

export interface RetoConProgreso {
  reto: Reto;
  progreso: ProgresoReto;
}

export interface Carpeta {
  slug: string;
  titulo: string;
  detalle: string;
  tono: "oscura" | "clara" | "lima";
  /** Mascotas de los pasos que se muestran como avatares. */
  mascotas: PasoId[];
  cantidad: number;
}

export interface ResumenProgreso {
  completados: number;
  total: number;
  insignias: number;
}

export interface Estudiante {
  nombre: string;
  clase: string;
}

/* Espacio del docente */

export interface EstudianteClase {
  id: string;
  nombre: string;
  retoActual: string;
  pasoActual: number;
  estado: EstadoReto;
  retosCompletados: number;
  ultimoAcceso: string;
}

export interface AvanceReto {
  reto: string;
  listos: number;
  enCurso: number;
}

/** Computador de la sala con la pareja que el docente le asignó. */
export interface Computador {
  numero: number;
  estudiantes: [string, string];
}

export interface Clase {
  codigo: string;
  nombre: string;
  grado: string;
  estudiantes: EstudianteClase[];
  avancePorReto: AvanceReto[];
  /** Lista de computadores con sus parejas, para que las estudiantes se reconozcan al entrar. */
  computadores: Computador[];
  /** Ayudas que el docente da por reto; al agotarse, un examen de dos preguntas devuelve una. */
  ayudasPorReto: number;
}

export interface Docente {
  nombre: string;
  institucion: string;
}
