/** Estado del mantenimiento de la plataforma. Lo decide el administrador y vale para todos los equipos. */
export interface Mantenimiento {
  activo: boolean;
  mensaje: string;
  /** Hora aproximada de regreso, «HH:MM». */
  hasta?: string;
}

export const SIN_MANTENIMIENTO: Mantenimiento = { activo: false, mensaje: "" };
export const LARGO_MENSAJE = 240;
