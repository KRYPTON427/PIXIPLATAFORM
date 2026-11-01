"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faLightbulb,
  faPlay,
  faRotateLeft,
  faStop,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { useCallback, useEffect, useRef, useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { ChipNivel } from "@/components/retos/ChipNivel";
import { EJEMPLOS_LIBRERIAS, revisarActividad, type ActividadPython } from "@/lib/python/actividades";
import type { ErrorPython } from "@/lib/python/errores";
import { useValorCliente } from "@/lib/hooks/useValorCliente";
import { usePython, type LineaSalida } from "@/lib/python/usePython";
import { usePerfil } from "@/lib/retos/estado-local";
import { sonar } from "@/lib/sonidos";
import { cn } from "@/lib/utils";
import { EditorPython } from "./EditorPython";
import styles from "./EntornoPython.module.css";

const CODIGO_LIBRE = `# Espacio libre: escriban cualquier programa y presionen Ejecutar.
# Pueden usar math, random, statistics, numpy, pandas y matplotlib.
print("¡Hola desde Python!")
`;

type Revision = { tipo: "bien"; nuevo: boolean } | { tipo: "falta"; texto: string } | null;

/**
 * Entorno de Python: instrucciones, predicción, editor, consola con la salida,
 * los gráficos y los errores explicados. Sin actividad funciona como espacio libre.
 */
export function EntornoPython({ actividad }: { actividad?: ActividadPython }) {
  const motor = usePython();
  const { perfil, sesion, actualizarPerfil } = usePerfil();
  const inicial = actividad?.codigoInicial ?? CODIGO_LIBRE;
  const claveBorrador = `pixi-code:borrador-python:${actividad?.id ?? "libre"}`;
  /* El código que escriben se guarda solo en este equipo: si cierran la página, sigue ahí. */
  const borrador = useValorCliente(() => {
    try {
      return window.localStorage.getItem(claveBorrador);
    } catch {
      return null;
    }
  }, null);
  const [escrito, setCodigo] = useState<string | null>(null);
  const codigo = escrito ?? borrador ?? inicial;
  const [tamano, setTamano] = useState(14.5);
  const [duracion, setDuracion] = useState<number | null>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (codigo === inicial) window.localStorage.removeItem(claveBorrador);
        else window.localStorage.setItem(claveBorrador, codigo);
      } catch {
        /* sin almacenamiento: el borrador no se guarda */
      }
    }, 400);
    return () => window.clearTimeout(id);
  }, [codigo, inicial, claveBorrador]);
  const [salida, setSalida] = useState<LineaSalida[]>([]);
  const [figuras, setFiguras] = useState<string[]>([]);
  const [error, setError] = useState<ErrorPython | null>(null);
  const [revision, setRevision] = useState<Revision>(null);
  const [prediccion, setPrediccion] = useState("");
  const [verPista, setVerPista] = useState(false);
  const [ejecuto, setEjecuto] = useState(false);
  const codigoRef = useRef(codigo);
  const perfilRef = useRef(perfil);

  useEffect(() => {
    codigoRef.current = codigo;
    perfilRef.current = perfil;
  });

  const ocupado = motor.estado === "ocupado";

  const ejecutar = useCallback(async () => {
    setSalida([]);
    setFiguras([]);
    setError(null);
    setRevision(null);
    setEjecuto(true);
    setDuracion(null);
    const empezo = performance.now();
    const resultado = await motor.ejecutar(codigoRef.current, (linea) =>
      setSalida((actual) => [...actual, linea]),
    );
    setFiguras(resultado.figuras);
    setError(resultado.error);
    setDuracion((performance.now() - empezo) / 1000);
    if (resultado.detenido) return;
    if (resultado.error) {
      sonar("error");
      return;
    }
    if (!actividad) return;
    const texto = resultado.salida.filter((l) => l.tipo === "salida").map((l) => l.texto).join("\n");
    const falta = revisarActividad(actividad, texto, resultado.figuras.length);
    if (falta) {
      setRevision({ tipo: "falta", texto: falta });
      return;
    }
    const hechas = perfilRef.current.pythonCompletadas ?? [];
    const nuevo = !hechas.includes(actividad.id);
    if (nuevo && sesion) {
      actualizarPerfil({
        pythonCompletadas: [...hechas, actividad.id],
        puntos: (perfilRef.current.puntos ?? 0) + 1,
      });
    }
    setRevision({ tipo: "bien", nuevo: nuevo && Boolean(sesion) });
    sonar("premio");
    // motor.ejecutar es estable; actividad y sesión cambian solo al cambiar de página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actividad, sesion, actualizarPerfil]);

  const estadoTexto =
    motor.estado === "cargando"
      ? "Cargando Python… la primera vez tarda unos segundos."
      : motor.estado === "fallo"
        ? "No se pudo cargar Python. Revisen la conexión a internet y recarguen la página."
        : motor.fase === "paquetes"
          ? `Descargando ${motor.paquetes.join(", ") || "librerías"}…`
          : motor.fase === "ejecutando"
            ? "Ejecutando…"
            : "Python listo. También pueden ejecutar con Ctrl + Enter.";

  return (
    <div className={styles.entorno}>
      {actividad && (
        <section className={styles.instrucciones} aria-labelledby="actividad-titulo">
          <div className={styles.instruccionesCab}>
            <ChipNivel nivel={actividad.nivel} />
            <span className={styles.tema}>{actividad.tema}</span>
            {actividad.libreria && <code className={styles.libreria}>import {actividad.libreria}</code>}
          </div>
          <h1 id="actividad-titulo" className={styles.titulo}>
            {actividad.titulo}
          </h1>
          <p className={styles.objetivo}>{actividad.objetivo}</p>
          <p className={styles.concepto}>
            <b>Recuerda que…</b> {actividad.concepto}
          </p>
          <label className={styles.prediccion}>
            <span>Antes de ejecutar: ¿qué creen que va a mostrar?</span>
            <textarea
              rows={2}
              value={prediccion}
              onChange={(e) => setPrediccion(e.target.value)}
              placeholder="Escriban su predicción con sus palabras"
            />
          </label>
        </section>
      )}

      <div className={styles.trabajo}>
        <section className={styles.editorCaja} aria-label="Código">
          <div className={styles.barra}>
            <BotonPixi
              type="button"
              tono="lima"
              className="h-10 text-[14px]"
              onClick={() => void ejecutar()}
              disabled={motor.estado !== "listo"}
            >
              <FontAwesomeIcon icon={faPlay} className="size-3.5" />
              Ejecutar
            </BotonPixi>
            {ocupado && (
              <button type="button" className={styles.detener} onClick={motor.detener}>
                <FontAwesomeIcon icon={faStop} className="size-3" />
                Detener
              </button>
            )}
            <button
              type="button"
              className={styles.reiniciar}
              onClick={() => {
                setCodigo(inicial);
                setError(null);
              }}
              disabled={codigo === inicial}
            >
              <FontAwesomeIcon icon={faRotateLeft} className="size-3" />
              Código inicial
            </button>
            <span className={styles.herramientas}>
              <button type="button" onClick={() => setTamano((t) => Math.max(12, t - 1))} aria-label="Letra más pequeña" title="Letra más pequeña">
                A−
              </button>
              <button type="button" onClick={() => setTamano((t) => Math.min(20, t + 1))} aria-label="Letra más grande" title="Letra más grande">
                A+
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(codigo);
                    setCopiado(true);
                    window.setTimeout(() => setCopiado(false), 2000);
                  } catch {
                    setCopiado(false);
                  }
                }}
                title="Copiar el código"
              >
                {copiado ? "¡Copiado!" : "Copiar"}
              </button>
              <button
                type="button"
                onClick={() => {
                  const url = URL.createObjectURL(new Blob([codigo], { type: "text/x-python" }));
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `${actividad?.id ?? "mi-programa"}.py`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                title="Descargar como archivo .py"
              >
                Descargar .py
              </button>
            </span>
          </div>
          <div className={styles.editor}>
            <EditorPython
              tamano={tamano}
              codigo={codigo}
              alCambiar={(nuevo) => {
                setCodigo(nuevo);
                if (error) setError(null);
              }}
              alEjecutar={() => void ejecutar()}
              error={error?.linea ? { linea: error.linea, mensaje: error.explicacion } : null}
            />
          </div>
          {!actividad && (
            <div className={styles.ejemplos}>
              <p>Ejemplos de librerías</p>
              <div>
                {EJEMPLOS_LIBRERIAS.map((ejemplo) => (
                  <button
                    key={ejemplo.libreria}
                    type="button"
                    title={ejemplo.descripcion}
                    onClick={() => {
                      setCodigo(ejemplo.codigo);
                      setError(null);
                    }}
                  >
                    {ejemplo.libreria}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className={styles.consola} aria-label="Consola" aria-live="polite">
          <div className={styles.consolaCab}>
            <span className={cn(styles.luz, styles[`luz_${motor.estado}`])} aria-hidden="true" />
            <span>Consola</span>
            {ejecuto && !ocupado && (
              <button
                type="button"
                className={styles.limpiar}
                onClick={() => {
                  setSalida([]);
                  setFiguras([]);
                  setError(null);
                  setRevision(null);
                  setEjecuto(false);
                }}
              >
                Limpiar
              </button>
            )}
            <small>
              {estadoTexto}
              {duracion !== null && !ocupado && ` Tardó ${duracion.toFixed(1).replace(".", ",")} s.`}
            </small>
            {motor.estado === "fallo" && (
              <button type="button" className={styles.limpiar} onClick={() => window.location.reload()}>
                Reintentar
              </button>
            )}
          </div>
          <div className={styles.consolaCuerpo}>
            {!ejecuto && <p className={styles.vacio}>Aquí aparece lo que muestre el programa.</p>}
            {salida.length > 0 && (
              <pre className={styles.salida}>
                {salida.map((linea, i) => (
                  <span key={i} className={linea.tipo === "aviso" ? styles.aviso : undefined}>
                    {linea.texto}
                    {"\n"}
                  </span>
                ))}
              </pre>
            )}
            {figuras.map((figura, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={`data:image/png;base64,${figura}`} alt={`Gráfico ${i + 1} del programa`} className={styles.figura} />
            ))}
            {ejecuto && !ocupado && !error && salida.length === 0 && figuras.length === 0 && (
              <p className={styles.vacio}>El programa terminó sin mostrar nada. ¿Les falta un print?</p>
            )}

            {error && (
              <div className={styles.error} role="alert">
                <p className={styles.errorTitulo}>
                  <FontAwesomeIcon icon={faTriangleExclamation} />
                  {error.linea ? `Error en la línea ${error.linea}` : "El programa se detuvo"}
                </p>
                <p className={styles.errorTexto}>{error.explicacion}</p>
                {error.detalle && <pre className={styles.errorDetalle}>{error.detalle}</pre>}
              </div>
            )}

            {revision?.tipo === "bien" && (
              <div className={styles.bien} role="status">
                <FontAwesomeIcon icon={faCircleCheck} />
                <div>
                  <b>¡Lo lograron!</b>
                  <span>
                    {revision.nuevo ? "Ganaron 1 punto extra para su próximo examen." : "Esta actividad ya la habían resuelto."}
                    {prediccion.trim() && ` Su predicción fue: «${prediccion.trim()}». ¿Acertaron?`}
                  </span>
                </div>
              </div>
            )}
            {revision?.tipo === "falta" && actividad && (
              <div className={styles.falta} role="status">
                <p>
                  <b>Casi.</b> {revision.texto}
                </p>
                {verPista ? (
                  <p className={styles.pista}>
                    <FontAwesomeIcon icon={faLightbulb} /> {actividad.pista}
                  </p>
                ) : (
                  <button type="button" onClick={() => setVerPista(true)}>
                    Ver una pista
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
