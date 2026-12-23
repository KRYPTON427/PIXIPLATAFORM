/*
 * Motor de Python de Pixi Code: Pyodide (Python completo compilado a WebAssembly)
 * dentro de un Web Worker, para que un programa con un ciclo infinito se pueda
 * detener sin congelar la página.
 *
 * Mensajes que recibe:  { id, codigo }
 * Mensajes que envía:   { tipo: "listo" } cuando Python ya cargó
 *                       { id, tipo: "paquetes", nombres } mientras descarga librerías
 *                       { id, tipo: "ejecutando" } al empezar a correr el código
 *                       { id, tipo: "salida", texto } por cada línea de print
 *                       { id, tipo: "aviso", texto } por cada línea de stderr
 *                       { id, tipo: "fin", figuras } con los gráficos en PNG (base64)
 *                       { id, tipo: "excepcion", texto } con el traceback de Python
 */

/* global loadPyodide */
const VERSION = "0.27.2";
/* Primero la copia que sirve la misma plataforma; si falta, la de internet. */
let base = new URL(`/python/pyodide-${VERSION}/`, self.location.origin).href;
try {
  importScripts(`${base}pyodide.js`);
} catch {
  base = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`;
  importScripts(`${base}pyodide.js`);
}

const RECOGER_FIGURAS = `
import io, base64
import matplotlib.pyplot as _plt
_imagenes = []
for _numero in _plt.get_fignums():
    _bufer = io.BytesIO()
    _plt.figure(_numero).savefig(_bufer, format="png", dpi=110, bbox_inches="tight")
    _imagenes.append(base64.b64encode(_bufer.getvalue()).decode())
_plt.close("all")
_imagenes
`;

let pyodide = null;

const listo = (async () => {
  try {
    pyodide = await loadPyodide({ indexURL: base });
    // input() no está disponible: devuelve fin de archivo y Python lanza EOFError.
    pyodide.setStdin({ stdin: () => null });
    await pyodide.runPythonAsync("import warnings\nwarnings.filterwarnings('ignore')");
    self.postMessage({ tipo: "listo" });
  } catch (error) {
    self.postMessage({ tipo: "fallo-carga", texto: String(error && error.message ? error.message : error) });
  }
})();

self.onmessage = async ({ data }) => {
  await listo;
  if (!pyodide) return;
  const { id, codigo } = data;

  pyodide.setStdout({ batched: (texto) => self.postMessage({ id, tipo: "salida", texto }) });
  pyodide.setStderr({
    batched: (texto) => {
      // Aviso técnico de la primera vez que se usa matplotlib; no le sirve a las estudiantes.
      if (/font cache/i.test(texto)) return;
      self.postMessage({ id, tipo: "aviso", texto });
    },
  });

  let espacio = null;
  try {
    // Librerías que el programa importa, para avisar mientras se descargan.
    const nombres = [...new Set([...codigo.matchAll(/^\s*(?:import|from)\s+([A-Za-z_]\w*)/gm)].map((m) => m[1]))];
    if (nombres.length > 0) {
      self.postMessage({ id, tipo: "paquetes", nombres });
      await pyodide.loadPackagesFromImports(codigo);
    }

    const usaGraficos = /matplotlib|pyplot/.test(codigo);
    if (usaGraficos) {
      await pyodide.runPythonAsync("import matplotlib\nmatplotlib.use('Agg')\nimport matplotlib.pyplot as _plt\n_plt.close('all')");
    }

    self.postMessage({ id, tipo: "ejecutando" });
    // Cada ejecución empieza con variables nuevas, como un programa recién abierto.
    espacio = pyodide.globals.get("dict")();
    await pyodide.runPythonAsync(codigo, { globals: espacio });

    let figuras = [];
    if (usaGraficos) {
      const resultado = await pyodide.runPythonAsync(RECOGER_FIGURAS);
      figuras = resultado.toJs();
      resultado.destroy();
    }
    self.postMessage({ id, tipo: "fin", figuras });
  } catch (error) {
    self.postMessage({ id, tipo: "excepcion", texto: String(error && error.message ? error.message : error) });
  } finally {
    if (espacio) espacio.destroy();
  }
};
