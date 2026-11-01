import type { StaticImageData } from "next/image";
import construir from "@/assets/images/pasos/construir.png";
import cubo from "@/assets/images/pasos/cubo.png";
import descomponer from "@/assets/images/pasos/descomponer.png";
import encontrarError from "@/assets/images/pasos/encontrar-error.png";
import modificar from "@/assets/images/pasos/modificar.png";
import ordenar from "@/assets/images/pasos/ordenar.png";
import pixiCara from "@/assets/images/pasos/pixi-cara.png";
import type { PasoId } from "@/lib/retos/types";

/** Mascota de cada paso (ilustraciones de la guía de carpetas). */
export const MASCOTAS: Record<PasoId, StaticImageData> = {
  descomponer,
  ordenar,
  "encontrar-error": encontrarError,
  construir,
  modificar,
};

export const PIXI_CARA = pixiCara;
export const CUBO = cubo;
