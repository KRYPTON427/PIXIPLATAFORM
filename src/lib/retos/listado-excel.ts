import type { Computador } from "./types";

/*
 * Lee el listado de estudiantes de un Excel (.xlsx o .csv) y lo convierte en parejas por computador.
 * Acepta dos formas:
 *  1. Columnas «Computador», «Estudiante 1», «Estudiante 2» (los nombres de columna pueden variar).
 *  2. Una sola columna de nombres: se arman parejas en orden (1 y 2 en el computador 1, 3 y 4 en el 2…).
 */

export interface ResultadoListado {
  computadores: Computador[];
  /** Avisos para el docente, por ejemplo una estudiante sin pareja. */
  avisos: string[];
}

const MAX_FILAS = 200;
const MAX_LARGO = 60;

const texto = (valor: unknown) =>
  String(valor ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_LARGO);

const simple = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Pone mayúscula inicial a cada palabra: «ANA PÉREZ» → «Ana Pérez». */
function nombrePropio(nombre: string): string {
  return nombre
    .toLowerCase()
    .split(" ")
    .map((p) => (p ? p.charAt(0).toUpperCase() + p.slice(1) : p))
    .join(" ");
}

export function listadoDesdeFilas(filas: unknown[][]): ResultadoListado {
  const avisos: string[] = [];
  const limpias = filas.slice(0, MAX_FILAS + 1).map((fila) => fila.map(texto));
  const encabezado = limpias.findIndex((fila) => fila.some((celda) => /computador|estudiante|nombre|alumna/.test(simple(celda))));
  const cabeza = encabezado >= 0 ? limpias[encabezado].map(simple) : [];
  const datos = (encabezado >= 0 ? limpias.slice(encabezado + 1) : limpias).filter((fila) => fila.some(Boolean));

  const colPc = cabeza.findIndex((c) => /computador|equipo|pc/.test(c));
  const colNombres = cabeza
    .map((c, i) => (/estudiante|nombre|alumna|integrante/.test(c) ? i : -1))
    .filter((i) => i >= 0);

  let computadores: Computador[] = [];

  if (colNombres.length >= 2) {
    // Forma 1: una fila por computador.
    datos.forEach((fila, i) => {
      const a = nombrePropio(fila[colNombres[0]] ?? "");
      const b = nombrePropio(fila[colNombres[1]] ?? "");
      if (!a && !b) return;
      const numero = colPc >= 0 ? Number.parseInt(fila[colPc], 10) : Number.NaN;
      if (!a || !b) avisos.push(`El computador de la fila ${i + 1} tiene una sola estudiante.`);
      computadores.push({ numero: Number.isFinite(numero) && numero > 0 ? numero : i + 1, estudiantes: [a || b, b || a] });
    });
  } else {
    // Forma 2: una columna de nombres, se emparejan en orden.
    const col = colNombres[0] ?? 0;
    const nombres = datos.map((fila) => nombrePropio(fila[col] ?? "")).filter(Boolean);
    for (let i = 0; i < nombres.length; i += 2) {
      const a = nombres[i];
      const b = nombres[i + 1];
      if (!b) avisos.push(`${a} quedó sin pareja. Asígnenla a un computador o agreguen otra estudiante.`);
      computadores.push({ numero: i / 2 + 1, estudiantes: [a, b ?? a] });
    }
  }

  // Números de computador únicos y en orden.
  const usados = new Set<number>();
  computadores = computadores
    .sort((x, y) => x.numero - y.numero)
    .map((c) => {
      let n = c.numero;
      while (usados.has(n)) n += 1;
      usados.add(n);
      return { ...c, numero: n };
    });

  if (filas.length > MAX_FILAS + 1) avisos.push(`Solo se leyeron las primeras ${MAX_FILAS} filas.`);
  if (computadores.length === 0) avisos.push("No encontramos nombres en el archivo. Revisen que la primera hoja tenga el listado.");
  return { computadores, avisos };
}

/** Filas de un archivo .csv guardado por Excel: con tildes, separado por punto y coma o por coma. */
export function filasDeCsv(datos: ArrayBuffer): string[][] {
  let contenido: string;
  try {
    contenido = new TextDecoder("utf-8", { fatal: true }).decode(datos);
  } catch {
    contenido = new TextDecoder("windows-1252").decode(datos);
  }
  const primera = contenido.split(/\r?\n/, 1)[0];
  const separador = primera.includes(";") ? ";" : primera.includes("\t") ? "\t" : ",";
  const filas: string[][] = [[""]];
  let entreComillas = false;
  for (let i = 0; i < contenido.length; i += 1) {
    const c = contenido[i];
    const fila = filas[filas.length - 1];
    if (entreComillas) {
      if (c !== '"') fila[fila.length - 1] += c;
      else if (contenido[i + 1] === '"') {
        fila[fila.length - 1] += c;
        i += 1;
      } else entreComillas = false;
    } else if (c === '"') entreComillas = true;
    else if (c === separador) fila.push("");
    else if (c === "\n") filas.push([""]);
    else if (c !== "\r") fila[fila.length - 1] += c;
  }
  return filas;
}

/** Plantilla en CSV que Excel abre directamente. */
export const PLANTILLA_CSV =
  "﻿Computador;Estudiante 1;Estudiante 2\n1;Ana Pérez;Laura Gómez\n2;Sara Camila García;Danna Michell Perdomo\n";
