"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { leerConfigPlataforma, useConfigPlataforma } from "@/lib/admin/admin";
import { errorDeTiempo, interpretarError, type ErrorPython } from "./errores";

export type EstadoMotor = "cargando" | "listo" | "ocupado" | "fallo";
export type FaseEjecucion = "paquetes" | "ejecutando" | null;

export interface LineaSalida {
  tipo: "salida" | "aviso";
  texto: string;
}

export interface ResultadoPython {
  salida: LineaSalida[];
  figuras: string[];
  error: ErrorPython | null;
  detenido?: boolean;
}

const RUTA_MOTOR = "/python/motor.js";
/** Una figura válida es solo base64 de PNG; cualquier otra cosa se descarta. */
const BASE64 = /^[A-Za-z0-9+/=]+$/;

interface Pendiente {
  id: number;
  salida: LineaSalida[];
  alSalir: (linea: LineaSalida) => void;
  resolver: (resultado: ResultadoPython) => void;
  limite?: number;
}

/**
 * Motor de Python en el navegador: crea el worker de Pyodide, ejecuta código y
 * devuelve la salida, los gráficos y el error explicado. Se puede detener en cualquier momento.
 */
export function usePython() {
  /** Segundos que puede correr un programa (no cuenta la descarga de librerías). Los define el administrador. */
  const { limitePython } = useConfigPlataforma();
  const [estado, setEstado] = useState<EstadoMotor>("cargando");
  const [fase, setFase] = useState<FaseEjecucion>(null);
  const [paquetes, setPaquetes] = useState<string[]>([]);
  const worker = useRef<Worker | null>(null);
  const pendiente = useRef<Pendiente | null>(null);
  const contador = useRef(0);
  /** El límite de tiempo llama a detener desde un temporizador; se guarda la versión más reciente. */
  const detenerRef = useRef<(porTiempo: boolean) => void>(() => {});

  const terminar = useCallback((resultado: ResultadoPython) => {
    const actual = pendiente.current;
    if (!actual) return;
    if (actual.limite) window.clearTimeout(actual.limite);
    pendiente.current = null;
    setFase(null);
    setEstado("listo");
    actual.resolver(resultado);
  }, []);

  /** Crea el worker de Python y escucha sus mensajes. */
  const crear = useCallback(() => {
    const nuevo = new Worker(RUTA_MOTOR);
    worker.current = nuevo;
    nuevo.onmessage = ({ data }: MessageEvent) => {
      if (data.tipo === "listo") {
        setEstado((actual) => (actual === "cargando" ? "listo" : actual));
        return;
      }
      if (data.tipo === "fallo-carga") {
        setEstado("fallo");
        return;
      }
      const actual = pendiente.current;
      if (!actual || data.id !== actual.id) return;
      switch (data.tipo) {
        case "paquetes":
          setFase("paquetes");
          setPaquetes(Array.isArray(data.nombres) ? data.nombres.map(String) : []);
          break;
        case "ejecutando":
          setFase("ejecutando");
          actual.limite = window.setTimeout(() => detenerRef.current(true), leerConfigPlataforma().limitePython * 1000);
          break;
        case "salida":
        case "aviso": {
          const linea: LineaSalida = { tipo: data.tipo, texto: String(data.texto) };
          actual.salida.push(linea);
          actual.alSalir(linea);
          break;
        }
        case "fin": {
          const figuras = Array.isArray(data.figuras)
            ? data.figuras.map(String).filter((f: string) => BASE64.test(f))
            : [];
          terminar({ salida: actual.salida, figuras, error: null });
          break;
        }
        case "excepcion":
          terminar({ salida: actual.salida, figuras: [], error: interpretarError(String(data.texto)) });
          break;
      }
    };
    nuevo.onerror = () => setEstado("fallo");
  }, [terminar]);

  /** Detiene el programa: termina el worker y crea uno nuevo (Python vuelve a cargar). */
  function detenerInterno(porTiempo: boolean) {
    worker.current?.terminate();
    const actual = pendiente.current;
    setEstado("cargando");
    crear();
    if (actual) {
      if (actual.limite) window.clearTimeout(actual.limite);
      pendiente.current = null;
      setFase(null);
      actual.resolver({
        salida: actual.salida,
        figuras: [],
        error: porTiempo ? errorDeTiempo(leerConfigPlataforma().limitePython) : null,
        detenido: !porTiempo,
      });
    }
  }

  useEffect(() => {
    detenerRef.current = detenerInterno;
  });

  useEffect(() => {
    crear();
    return () => {
      worker.current?.terminate();
      worker.current = null;
    };
  }, [crear]);

  const ejecutar = useCallback(
    (codigo: string, alSalir: (linea: LineaSalida) => void = () => {}) =>
      new Promise<ResultadoPython>((resolver) => {
        if (!worker.current || pendiente.current) {
          resolver({ salida: [], figuras: [], error: null, detenido: true });
          return;
        }
        contador.current += 1;
        pendiente.current = { id: contador.current, salida: [], alSalir, resolver };
        setEstado("ocupado");
        setPaquetes([]);
        worker.current.postMessage({ id: contador.current, codigo });
      }),
    [],
  );

  return { estado, fase, paquetes, ejecutar, detener: () => detenerInterno(false), limite: limitePython };
}
