"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Computador, Nivel, PasoId } from "./types";
import type { Percepcion } from "./niveles";
import type { CuentaDocente } from "./cuenta-docente";
import { claveDeNombres, nombresDeId } from "./parejas";

/*
 * Estado de la pareja en este computador, guardado en el navegador.
 * Es el borrador de lo que mañana vivirá en Supabase: plan, intentos,
 * ayudas, metas, reflexiones por reto y la configuración del docente.
 */

export interface Reflexion {
  funciono: boolean | null;
  porque: string;
  /** Qué instrucciones del plan estaban en los bloques. */
  coincidencias: boolean[];
}

export interface EstadoReto {
  /** Ayudas que quedan; null = todavía no se tomó la cantidad del docente. */
  ayudas: number | null;
  ayudasVistas: Partial<Record<PasoId, number>>;
  plan: {
    prediccion: string;
    instrucciones: string[];
    respuestas: string[];
  };
  intentos: Partial<Record<PasoId, number>>;
  metas: Partial<Record<PasoId, "cumplida" | "pendiente">>;
  reflexiones: Partial<Record<PasoId, Reflexion>>;
  /** Pasos terminados, con la fecha en que los terminaron por primera vez. */
  hechos?: Partial<Record<PasoId, string>>;
  /** Tareas marcadas en «Construir». */
  tareas?: boolean[];
  /** Lo que escribieron en «Modificar». */
  bitacora?: string;
  /** Última vez que trabajaron en el reto. */
  ultimo?: string;
}

/** Pareja que está usando este computador ahora mismo. Se borra al salir. */
export interface Sesion {
  clase: string;
  computador: number;
  pareja: [string, string];
  /** Identifica a la pareja para guardar su progreso aparte del de otras. */
  parejaId: string;
  iniciada: string;
}

/** Una actividad de Pixi terminada. «acierto» es si la resolvieron al primer intento. */
export interface RegistroPixi {
  retoId: string;
  modo: "normal" | "riesgo" | "desafio";
  acierto: boolean;
  cambio: number;
  fecha: string;
}

/** Perfil de una pareja: su nivel y su avatar. Se guarda aunque salgan, para la próxima vez. */
export interface Perfil {
  nivel?: Nivel;
  percepcion?: Percepcion;
  aciertosPrueba?: number;
  /** Mascota elegida como avatar. */
  avatar?: string;
  /** Color de fondo del avatar. */
  avatarFondo?: string;
  /** Nombre que la pareja le pone a su equipo. */
  apodo?: string;
  /** Puntos extra de las actividades de Pixi. Cada uno vale una décima en el próximo examen. */
  puntos?: number;
  /**
   * Historial de las actividades de Pixi: cada una con lo que ganaron o perdieron.
   * No se borra al presentar un examen; el docente lo usa como nota real de la pareja.
   */
  historialPixi?: RegistroPixi[];
  /** Resultado de la última actividad de Pixi, para mostrarlo en la barra lateral. */
  ultimaActividad?: { modo: "normal" | "riesgo" | "desafio"; cambio: number; fecha: string };
  /** Actividades de Python resueltas. La primera vez que resuelven cada una ganan un punto extra. */
  pythonCompletadas?: string[];
  /** Grado de la pareja (6 a 11). Decide qué temas le pone Pixi. */
  grado?: number;
  /** Actividades extra ya resueltas, para no repetirlas. */
  miniRetosResueltos?: string[];
}

/** Curso creado por el docente desde el panel. */
export interface ClaseCreada {
  codigo: string;
  /** Nombre corto del curso, por ejemplo «701». */
  nombre: string;
  /** Grado de 6 a 11. */
  grado: number;
  computadores: Computador[];
  creada: string;
}

/** Pregunta de un examen: del banco, de ordenar bloques o escrita por el docente. */
export type ItemExamen =
  | { tipo: "banco"; id: string }
  | { tipo: "bloques"; id: string }
  | { tipo: "propia"; id: string; pregunta: string; opciones: string[]; correcta: number };

/** Respuesta de una pregunta: la opción elegida o el orden de los bloques. */
export type RespuestaExamen = number | number[] | null;

/** Examen que programa el docente. Aparece en el panel de las estudiantes de esa clase. */
export interface ExamenProgramado {
  id: string;
  titulo: string;
  /** Código de la clase, o «todas» para todas las clases del docente. */
  clase: string;
  /** Fecha y hora de inicio, en ISO. */
  inicio: string;
  duracionMin: number;
  /** Preguntas del banco (ids). Exámenes viejos; los nuevos usan «items». */
  preguntas: string[];
  /** Preguntas en el orden que el docente eligió. */
  items?: ItemExamen[];
}

/** Resultado de una pareja en un examen. La nota va de 1,0 a 5,0. */
export interface ResultadoExamen {
  examenId: string;
  parejaId: string;
  pareja: [string, string];
  aciertos: number;
  total: number;
  notaBase: number;
  /** Puntos extra que se usaron en este examen (pueden ser negativos). */
  puntosUsados: number;
  nota: number;
  entregado: string;
  /** Si acertaron cada pregunta, en orden. */
  detalle?: boolean[];
}

/** Funciones de la plataforma que el administrador puede apagar. */
export interface FuncionesPlataforma {
  chatPixi: boolean;
  python: boolean;
  competencia: boolean;
  vozEleven: boolean;
  registroDocentes: boolean;
}

export const FUNCIONES_POR_DEFECTO: FuncionesPlataforma = {
  chatPixi: true,
  python: true,
  competencia: true,
  vozEleven: true,
  registroDocentes: true,
};

/** Configuración general de la plataforma que define el administrador. */
export interface ConfigPlataforma {
  /** Ayudas por reto con que empieza cada curso nuevo. */
  ayudasPorDefecto: number;
  /** Nota mínima para aprobar (escala 1,0 a 5,0). Por debajo se marca «nota baja». */
  notaAprobacion: number;
  /** Segundos que puede correr un programa de Python antes de detenerlo. */
  limitePython: number;
  /** Duración máxima de un examen en minutos. */
  duracionMaximaExamen: number;
  /** Grados en los que se pueden crear cursos. */
  gradosHabilitados: number[];
  /** Aviso que ven todos los docentes y estudiantes en su panel. Vacío: no se muestra. */
  anuncio: string;
  /** Correo de soporte que aparece en el aviso de mantenimiento y en los errores. */
  correoSoporte: string;
  /** Voz de ElevenLabs con la que habla Pixi. */
  vozPixi: string;
}

export const CONFIG_POR_DEFECTO: ConfigPlataforma = {
  ayudasPorDefecto: 3,
  notaAprobacion: 3,
  limitePython: 10,
  duracionMaximaExamen: 60,
  gradosHabilitados: [6, 7, 8, 9, 10, 11],
  anuncio: "",
  correoSoporte: "soporte@pixicode.co",
  vozPixi: "U9tZtg3uJtVgXPkvosWR",
};

export interface EstadoAdmin {
  config?: Partial<ConfigPlataforma>;
  /** Lo que hizo el administrador, con fecha (las últimas 60 acciones). */
  bitacora?: { fecha: string; accion: string }[];
  /** Hay un administrador con sesión en este equipo. */
  activo?: { iniciada: string };
  mantenimiento?: { activo: boolean; mensaje: string; hasta?: string };
  funciones?: Partial<FuncionesPlataforma>;
  /** Colegios agregados o cambiados por el administrador. */
  colegios?: import("@/lib/admin/datos").Colegio[];
  /** Docentes desactivados por el administrador (ids). */
  docentesInactivos?: string[];
}

export interface EstadoLocal {
  sesion?: Sesion;
  /** Avisos que ya se marcaron como vistos en este equipo. */
  avisosVistos?: string[];
  admin?: EstadoAdmin;
  /**
   * Cuenta del docente en este equipo: correo y contraseña cifrada (nunca la contraseña).
   * Evita que una estudiante abra el panel del docente. Las cuentas que sirven en cualquier
   * computador llegarán con Supabase Auth.
   */
  cuentaDocente?: CuentaDocente;
  /** El docente entró en este equipo. */
  docenteActivo?: { iniciada: string };
  perfiles?: Record<string, Perfil>;
  retos: Record<string, EstadoReto>;
  /** Resultados de examen por «examenId::parejaId». */
  resultados?: Record<string, ResultadoExamen>;
  configDocente: {
    /**
     * «ejemplo»: el docente de muestra, con las clases del registro.
     * «nueva»: un docente que se registró; solo ve los cursos que él mismo crea.
     */
    cuenta?: "ejemplo" | "nueva";
    /** Cursos que creó el docente. */
    clasesCreadas?: ClaseCreada[];
    /** Parejas por computador de cada clase (código → lista), guardadas a mano o desde un Excel. */
    computadoresPorClase?: Record<string, Computador[]>;
    /** Código de la clase que el docente está viendo en el panel. */
    claseActiva?: string;
    /** Datos del perfil que el docente editó. Lo que falte se toma del registro. */
    perfil?: { nombre?: string; institucion?: string; area?: string; color?: string };
    /** Exámenes programados por el docente. */
    examenes?: ExamenProgramado[];
    ayudasPorReto: number;
    /** Parejas por computador tal como las dejó el docente (solo el docente las cambia). */
    computadores?: Computador[];
  };
}

const CLAVE = "pixi-code:estado";
const AYUDAS_POR_DEFECTO = 3;

export const ESTADO_INICIAL: EstadoLocal = {
  retos: {},
  configDocente: { ayudasPorReto: AYUDAS_POR_DEFECTO },
};

export function retoVacio(): EstadoReto {
  return {
    ayudas: null,
    ayudasVistas: {},
    plan: { prediccion: "", instrucciones: [], respuestas: [] },
    intentos: {},
    metas: {},
    reflexiones: {},
  };
}

function interpretar(crudo: string | null): EstadoLocal {
  try {
    if (!crudo) return ESTADO_INICIAL;
    const guardado = JSON.parse(crudo) as Partial<EstadoLocal>;
    return {
      ...ESTADO_INICIAL,
      ...guardado,
      retos: guardado.retos ?? {},
      configDocente: { ...ESTADO_INICIAL.configDocente, ...guardado.configDocente },
    };
  } catch {
    return ESTADO_INICIAL;
  }
}

const oyentes = new Set<() => void>();
let cache: EstadoLocal | null = null;
/** Texto de localStorage del que salió «cache», para saber si otra pestaña lo cambió. */
let crudoLeido: string | null = null;

/** Vuelve a leer si otra pestaña guardó algo. Sin almacenamiento, el estado sigue en memoria. */
function alDia(): EstadoLocal {
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    if (cache === null || crudo !== crudoLeido) {
      cache = interpretar(crudo);
      crudoLeido = crudo;
    }
  } catch {
    cache ??= ESTADO_INICIAL;
  }
  return cache;
}

function obtenerSnapshot(): EstadoLocal {
  return cache ?? alDia();
}

/** Otra pestaña guardó cambios: esta los toma y se vuelve a pintar. */
function alCambiarOtraPestana(evento: StorageEvent) {
  if (evento.key !== null && evento.key !== CLAVE) return;
  alDia();
  oyentes.forEach((oyente) => oyente());
}

function obtenerSnapshotServidor(): EstadoLocal {
  return ESTADO_INICIAL;
}

function suscribir(oyente: () => void): () => void {
  if (oyentes.size === 0) window.addEventListener("storage", alCambiarOtraPestana);
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
    if (oyentes.size === 0) window.removeEventListener("storage", alCambiarOtraPestana);
  };
}

function publicar(nuevo: EstadoLocal) {
  cache = nuevo;
  try {
    const crudo = JSON.stringify(nuevo);
    window.localStorage.setItem(CLAVE, crudo);
    crudoLeido = crudo;
  } catch {
    /* sin almacenamiento: el estado vive solo en memoria */
  }
  oyentes.forEach((oyente) => oyente());
}

export type Actualizador = (actual: EstadoLocal) => EstadoLocal;

export function idDePareja(clase: string, pareja: [string, string]): string {
  return [clase, ...pareja.map((nombre) => nombre.trim().toLowerCase())].join("|");
}

/** Clave con la que se guarda el progreso de un reto: por pareja, para no mezclar parejas. */
function claveReto(global: EstadoLocal, slug: string): string {
  return `${global.sesion?.parejaId ?? "sin-sesion"}::${slug}`;
}

/**
 * Estado local compartido entre componentes. En el servidor y en la primera
 * pintura se usa el inicial; en cuanto hay navegador, el guardado.
 */
export function useEstadoLocal(): [EstadoLocal, (fn: Actualizador) => void, boolean] {
  const estado = useSyncExternalStore(suscribir, obtenerSnapshot, obtenerSnapshotServidor);
  const cargado = useSyncExternalStore(
    suscribir,
    () => true,
    () => false,
  );

  const actualizar = useCallback((fn: Actualizador) => {
    /* Siempre sobre lo último guardado, para no borrar lo que hizo otra pestaña. */
    publicar(fn(alDia()));
  }, []);

  return [estado, actualizar, cargado];
}

/** Estado de un reto concreto, con ayudas inicializadas según la configuración del docente. */
export function useEstadoReto(slug: string) {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const reto = estado.retos[claveReto(estado, slug)] ?? retoVacio();
  const ayudas = reto.ayudas ?? estado.configDocente.ayudasPorReto;

  const actualizarReto = useCallback(
    (fn: (actual: EstadoReto, config: EstadoLocal["configDocente"]) => EstadoReto) => {
      actualizar((global) => {
        const clave = claveReto(global, slug);
        const actual = global.retos[clave] ?? retoVacio();
        const base =
          actual.ayudas === null ? { ...actual, ayudas: global.configDocente.ayudasPorReto } : actual;
        return { ...global, retos: { ...global.retos, [clave]: fn(base, global.configDocente) } };
      });
    },
    [actualizar, slug],
  );

  return { reto: { ...reto, ayudas }, actualizarReto, cargado, global: estado, actualizar };
}

/** Sesión de la pareja en este computador: iniciar al entrar con el código y cerrar al salir. */
export function useSesion() {
  const [estado, actualizar, cargado] = useEstadoLocal();

  const iniciar = useCallback(
    (datos: Omit<Sesion, "parejaId" | "iniciada">) => {
      actualizar((global) => {
        const parejaId = idDePareja(datos.clase, datos.pareja);
        const clave = claveDeNombres(datos.pareja);
        /* Si la pareja escribió otro código de clase, recupera su perfil y su progreso por nombres. */
        let perfiles = global.perfiles ?? {};
        if (!perfiles[parejaId]) {
          const previo = Object.keys(perfiles).find((id) => nombresDeId(id) === clave);
          if (previo) perfiles = { ...perfiles, [parejaId]: perfiles[previo] };
        }
        const retos = { ...global.retos };
        for (const [llave, valor] of Object.entries(global.retos)) {
          const [id, slug] = llave.split("::");
          const nueva = `${parejaId}::${slug}`;
          if (id !== parejaId && nombresDeId(id) === clave && !retos[nueva]) retos[nueva] = valor;
        }
        return {
          ...global,
          perfiles,
          retos,
          sesion: { ...datos, parejaId, iniciada: new Date().toISOString() },
        };
      });
    },
    [actualizar],
  );

  const cerrar = useCallback(() => {
    actualizar((global) => {
      const { sesion: _cerrada, ...resto } = global;
      void _cerrada;
      return resto;
    });
  }, [actualizar]);

  return { sesion: cargado ? estado.sesion : undefined, iniciar, cerrar, cargado };
}

/** Perfil de la pareja que tiene la sesión abierta en este computador. */
export function usePerfil() {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const sesion = cargado ? estado.sesion : undefined;
  const perfil: Perfil = (sesion && estado.perfiles?.[sesion.parejaId]) || {};

  const actualizarPerfil = useCallback(
    (cambios: Partial<Perfil>) => {
      actualizar((global) => {
        const id = global.sesion?.parejaId ?? "sin-sesion";
        const actual = global.perfiles?.[id] ?? {};
        return { ...global, perfiles: { ...global.perfiles, [id]: { ...actual, ...cambios } } };
      });
    },
    [actualizar],
  );

  return { perfil, sesion, actualizarPerfil, cargado };
}

/** Sesión del docente en este equipo: entrar desde el formulario y salir desde el panel. */
export function useSesionDocente() {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const entrar = useCallback(() => {
    /* Al entrar se vuelve a preguntar qué curso quiere ver. */
    actualizar((global) => ({
      ...global,
      docenteActivo: { iniciada: new Date().toISOString() },
      configDocente: { ...global.configDocente, claseActiva: undefined },
    }));
  }, [actualizar]);
  const salir = useCallback(() => {
    actualizar((global) => {
      const { docenteActivo: _fuera, ...resto } = global;
      void _fuera;
      return resto;
    });
  }, [actualizar]);
  return { activa: cargado ? Boolean(estado.docenteActivo) : null, entrar, salir };
}
