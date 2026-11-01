import { MASCOTAS, PIXI_CARA } from "@/components/retos/mascotas";

/* Opciones del avatar de cada pareja: personaje, color de fondo y nombre de equipo. */

export const AVATARES = [
  { id: "pixi", imagen: PIXI_CARA, nombre: "Pixi" },
  { id: "descomponer", imagen: MASCOTAS.descomponer, nombre: "Llaves" },
  { id: "ordenar", imagen: MASCOTAS.ordenar, nombre: "Rombo" },
  { id: "encontrar-error", imagen: MASCOTAS["encontrar-error"], nombre: "Bichito" },
  { id: "construir", imagen: MASCOTAS.construir, nombre: "Play" },
  { id: "modificar", imagen: MASCOTAS.modificar, nombre: "Giro" },
] as const;

/** Colores de fondo del avatar, todos de la paleta de Pixi Code. */
export const FONDOS = [
  { id: "lila", color: "#E6E0FF", nombre: "Lila" },
  { id: "lima", color: "#E4F6B5", nombre: "Lima" },
  { id: "cielo", color: "#DCEBFF", nombre: "Cielo" },
  { id: "durazno", color: "#FFE2D2", nombre: "Durazno" },
  { id: "rosa", color: "#FFDDEE", nombre: "Rosa" },
  { id: "noche", color: "#0E0A18", nombre: "Noche" },
] as const;

export const LARGO_APODO = 24;

export function iniciales(pareja: [string, string]): string {
  return pareja.map((nombre) => nombre.trim().charAt(0).toUpperCase()).join("");
}

