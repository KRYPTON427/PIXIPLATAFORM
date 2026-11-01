"use client";

import { useCallback } from "react";
import { preguntaDelBanco } from "./banco-examen";
import { ejercicioBloques } from "./banco-bloques";
import {
  useEstadoLocal,
  type ExamenProgramado,
  type ItemExamen,
  type RespuestaExamen,
  type ResultadoExamen,
} from "./estado-local";
import { claveDeNombres, nombresDeId } from "./parejas";
import { notaBase, notaFinal } from "./puntos-extra";

/** Preguntas del examen en orden. Los exámenes viejos solo tienen ids del banco. */
export function itemsDelExamen(examen: ExamenProgramado): ItemExamen[] {
  return examen.items ?? examen.preguntas.map((id) => ({ tipo: "banco" as const, id }));
}

export function esCorrecta(item: ItemExamen, respuesta: RespuestaExamen): boolean {
  if (item.tipo === "bloques") {
    const ejercicio = ejercicioBloques(item.id);
    return Boolean(ejercicio && Array.isArray(respuesta) && respuesta.length === ejercicio.bloques.length && respuesta.every((v, i) => v === i));
  }
  if (item.tipo === "propia") return respuesta === item.correcta;
  const pregunta = preguntaDelBanco(item.id);
  return Boolean(pregunta && respuesta === pregunta.correcta);
}

export type EstadoExamen = "proximo" | "abierto" | "cerrado";

export function finDelExamen(examen: ExamenProgramado): number {
  return new Date(examen.inicio).getTime() + examen.duracionMin * 60_000;
}

export function estadoDelExamen(examen: ExamenProgramado, ahora: number): EstadoExamen {
  if (ahora < new Date(examen.inicio).getTime()) return "proximo";
  if (ahora < finDelExamen(examen)) return "abierto";
  return "cerrado";
}

/** «miércoles 15 de octubre, 10:30 a. m.» */
export function fechaDelExamen(iso: string): string {
  return new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

const mismaClase = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Un examen es para la clase si el docente lo programó para todas o para ese código. */
export function examenDeLaClase(examen: ExamenProgramado, clase: string): boolean {
  return examen.clase === "todas" || mismaClase(examen.clase, clase);
}

/** Exámenes programados por el docente y resultados de las parejas. */
export function useExamenes() {
  const [estado, actualizar, cargado] = useEstadoLocal();
  const examenes = estado.configDocente.examenes ?? [];
  const resultados = estado.resultados ?? {};

  const programar = useCallback(
    (examen: Omit<ExamenProgramado, "id">) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          examenes: [
            ...(global.configDocente.examenes ?? []),
            { ...examen, id: `ex-${Date.now().toString(36)}` },
          ],
        },
      }));
    },
    [actualizar],
  );

  /** Cambia datos de un examen ya programado (por ejemplo cerrarlo antes de tiempo). */
  const editar = useCallback(
    (id: string, cambios: Partial<ExamenProgramado>) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          examenes: (global.configDocente.examenes ?? []).map((e) => (e.id === id ? { ...e, ...cambios } : e)),
        },
      }));
    },
    [actualizar],
  );

  const eliminar = useCallback(
    (id: string) => {
      actualizar((global) => ({
        ...global,
        configDocente: {
          ...global.configDocente,
          examenes: (global.configDocente.examenes ?? []).filter((examen) => examen.id !== id),
        },
      }));
    },
    [actualizar],
  );

  /**
   * Califica y guarda el examen de la pareja con sesión. Los puntos extra
   * de Pixi se aplican a esta nota y vuelven a cero.
   */
  const entregar = useCallback(
    (examen: ExamenProgramado, respuestas: RespuestaExamen[]): ResultadoExamen | null => {
      let resultado: ResultadoExamen | null = null;
      actualizar((global) => {
        const sesion = global.sesion;
        if (!sesion) return global;
        /* Un examen se presenta una sola vez por pareja, aunque cambien el código de clase. */
        const clave = claveDeNombres(sesion.pareja);
        const anterior = Object.values(global.resultados ?? {}).find(
          (r) => r.examenId === examen.id && nombresDeId(r.parejaId) === clave,
        );
        if (anterior) {
          resultado = anterior;
          return global;
        }
        if (!examenDeLaClase(examen, sesion.clase)) return global;
        const items = itemsDelExamen(examen);
        const detalle = items.map((item, i) => esCorrecta(item, respuestas[i]));
        const aciertos = detalle.filter(Boolean).length;
        const total = items.length;
        const perfil = global.perfiles?.[sesion.parejaId] ?? {};
        const puntos = perfil.puntos ?? 0;
        const base = notaBase(aciertos, total);
        resultado = {
          examenId: examen.id,
          parejaId: sesion.parejaId,
          pareja: sesion.pareja,
          aciertos,
          total,
          notaBase: base,
          puntosUsados: puntos,
          nota: notaFinal(base, puntos),
          entregado: new Date().toISOString(),
          detalle,
        };
        return {
          ...global,
          resultados: { ...global.resultados, [`${examen.id}::${sesion.parejaId}`]: resultado },
          perfiles: { ...global.perfiles, [sesion.parejaId]: { ...perfil, puntos: 0 } },
        };
      });
      return resultado;
    },
    [actualizar],
  );

  return {
    cargado,
    examenes,
    sesion: cargado ? estado.sesion : undefined,
    puntos: estado.sesion ? (estado.perfiles?.[estado.sesion.parejaId]?.puntos ?? 0) : 0,
    resultadosDe: (examenId: string) =>
      Object.values(resultados).filter((resultado) => resultado.examenId === examenId),
    resultadoDePareja: (examenId: string) => {
      const sesion = estado.sesion;
      if (!sesion) return undefined;
      const clave = claveDeNombres(sesion.pareja);
      return Object.values(resultados).find((r) => r.examenId === examenId && nombresDeId(r.parejaId) === clave);
    },
    deLaClase: (clase: string) => examenes.filter((examen) => examenDeLaClase(examen, clase)),
    programar,
    editar,
    eliminar,
    entregar,
  };
}
