"use client";

import { useSyncExternalStore } from "react";

/*
 * Hora actual que se actualiza cada segundo. En el servidor y en la primera
 * pintura vale null, para no leer el reloj durante el prerenderizado.
 */

function suscribir(avisar: () => void) {
  const id = window.setInterval(avisar, 1000);
  return () => window.clearInterval(id);
}

const segundoActual = () => Math.floor(Date.now() / 1000) * 1000;

export function useAhora(): number | null {
  return useSyncExternalStore(suscribir, segundoActual, () => null);
}
