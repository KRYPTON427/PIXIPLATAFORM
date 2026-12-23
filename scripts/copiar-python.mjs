/*
 * Copia Python (Pyodide) a public/python para que el editor funcione sin depender de otra página.
 * Corre solo antes de «npm run dev» y «npm run build». La carpeta copiada no se guarda en git.
 * Las librerías grandes (pandas, matplotlib) se siguen descargando de internet cuando se usan.
 */
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const origen = path.join(raiz, "node_modules", "pyodide");
const { version } = JSON.parse(await readFile(path.join(origen, "package.json"), "utf8"));
const destino = path.join(raiz, "public", "python", `pyodide-${version}`);

await mkdir(destino, { recursive: true });
for (const archivo of ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip"]) {
  await copyFile(path.join(origen, archivo), path.join(destino, archivo));
}

const lista = JSON.parse(await readFile(path.join(origen, "pyodide-lock.json"), "utf8"));
for (const paquete of Object.values(lista.packages)) {
  paquete.file_name = `https://cdn.jsdelivr.net/pyodide/v${version}/full/${paquete.file_name}`;
}
await writeFile(path.join(destino, "pyodide-lock.json"), JSON.stringify(lista));
console.log(`Python ${lista.info.python} listo en public/python/pyodide-${version}`);
