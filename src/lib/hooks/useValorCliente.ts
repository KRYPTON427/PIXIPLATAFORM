"use client";

import { useSyncExternalStore } from "react";

const sinSuscripcion = () => () => {};

/**
 * Lee un valor que solo existe en el navegador (localStorage, la URL) sin romper la hidratación:
 * en el servidor y en la primera pintura usa «enServidor».
 */
export function useValorCliente<T>(leer: () => T, enServidor: T): T {
  return useSyncExternalStore(sinSuscripcion, leer, () => enServidor);
}
