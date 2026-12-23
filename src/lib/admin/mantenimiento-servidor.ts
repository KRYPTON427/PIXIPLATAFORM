import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { SIN_MANTENIMIENTO, type Mantenimiento } from "./mantenimiento";

/*
 * El mantenimiento vive en un archivo del servidor, así vale para todos los computadores a la vez
 * y sigue encendido si el servidor se reinicia. Necesita un servidor con disco propio;
 * en alojamientos sin disco (por ejemplo Vercel) hará falta la base de datos.
 */
const ARCHIVO = path.join(process.cwd(), "datos", "mantenimiento.json");

export async function leerMantenimiento(): Promise<Mantenimiento> {
  try {
    const d = JSON.parse(await readFile(ARCHIVO, "utf8")) as Partial<Mantenimiento>;
    return { activo: d.activo === true, mensaje: String(d.mensaje ?? ""), hasta: d.hasta || undefined };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("No se pudo leer el mantenimiento", error);
    return SIN_MANTENIMIENTO;
  }
}

export async function guardarMantenimiento(nuevo: Mantenimiento): Promise<void> {
  await mkdir(path.dirname(ARCHIVO), { recursive: true });
  /* Se escribe aparte y se cambia de una vez, para que nadie lea un archivo a medias. */
  const temporal = `${ARCHIVO}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(temporal, JSON.stringify(nuevo, null, 2));
  await rename(temporal, ARCHIVO);
}
