"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faDownload,
  faFileExcel,
  faPlus,
  faRotateLeft,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { descargarCsv, nombreArchivo } from "@/lib/csv";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { AnimatePresence } from "motion/react";
import { TarjetaComputador } from "@/components/docente/Cursos/TarjetaComputador";
import { useComputadores, type ClaseComputadores } from "@/lib/retos/computadores";
import { useClaseActiva } from "@/lib/retos/docente";
import { listadoDesdeFilas, PLANTILLA_CSV, type ResultadoListado } from "@/lib/retos/listado-excel";
import type { Computador } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

const MAX_BYTES = 2 * 1024 * 1024;

interface EditorProps {
  clase: ClaseComputadores;
  inicial: Computador[];
  editada: boolean;
  onGuardar: (lista: Computador[]) => void;
  onRestaurar: () => void;
}

/** Importar un Excel: arrastrar o elegir el archivo, ver la vista previa y usarla. */
function ImportarExcel({ alUsar }: { alUsar: (lista: Computador[]) => void }) {
  const entrada = useRef<HTMLInputElement>(null);
  const [encima, setEncima] = useState(false);
  const [leyendo, setLeyendo] = useState(false);
  const [error, setError] = useState("");
  const [vista, setVista] = useState<(ResultadoListado & { archivo: string }) | null>(null);

  async function leer(archivo: File) {
    setError("");
    setVista(null);
    if (!/\.xlsx$/i.test(archivo.name)) {
      setError("El archivo debe ser de Excel (.xlsx).");
      return;
    }
    if (archivo.size > MAX_BYTES) {
      setError("El archivo pesa más de 2 MB. Dejen solo la hoja con el listado.");
      return;
    }
    setLeyendo(true);
    try {
      const { default: leerXlsx } = await import("read-excel-file");
      const filas = (await leerXlsx(archivo)) as unknown[][];
      setVista({ ...listadoDesdeFilas(filas), archivo: archivo.name });
    } catch {
      setError("No pudimos leer el archivo. Ábranlo en Excel, guárdenlo otra vez como .xlsx y súbanlo.");
    } finally {
      setLeyendo(false);
    }
  }

  function descargarPlantilla() {
    const url = URL.createObjectURL(new Blob([PLANTILLA_CSV], { type: "text/csv;charset=utf-8" }));
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "plantilla-parejas-pixi.csv";
    enlace.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]" aria-labelledby="excel-titulo">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="excel-titulo" className="m-0 font-heading text-[20px] font-semibold tracking-tight text-noche">
            Subir el listado desde Excel
          </h2>
          <p className="m-0 mt-1 max-w-[560px] text-[14px] text-[#3A3746]">
            Con columnas Computador, Estudiante 1 y Estudiante 2. También sirve una sola columna de nombres: las
            emparejamos en orden.
          </p>
        </div>
        <button
          type="button"
          onClick={descargarPlantilla}
          className="inline-flex items-center gap-2 rounded-full bg-lila-c px-4 py-2 text-[13.5px] font-semibold text-morado-2"
        >
          <FontAwesomeIcon icon={faDownload} className="size-3.5" />
          Descargar plantilla
        </button>
      </div>

      <button
        type="button"
        onClick={() => entrada.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setEncima(true);
        }}
        onDragLeave={() => setEncima(false)}
        onDrop={(e) => {
          e.preventDefault();
          setEncima(false);
          const archivo = e.dataTransfer.files[0];
          if (archivo) void leer(archivo);
        }}
        className={cn(
          "mt-4 flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-4 py-7 text-center transition-colors",
          encima ? "border-morado bg-lila-c" : "border-[rgba(14,10,24,0.15)] bg-perla hover:border-morado/60",
        )}
      >
        <FontAwesomeIcon icon={faFileExcel} className="size-8 text-[#1D7044]" />
        <b className="text-[15px] text-noche">{leyendo ? "Leyendo el archivo…" : "Arrastren el Excel aquí o hagan clic para elegirlo"}</b>
        <span className="text-[13px] text-gris">Archivo .xlsx de máximo 2 MB</span>
      </button>
      <input
        ref={entrada}
        type="file"
        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          const archivo = e.target.files?.[0];
          if (archivo) void leer(archivo);
          e.target.value = "";
        }}
      />

      {error && (
        <p role="alert" className="m-0 mt-3 flex items-center gap-2 text-[14px] font-semibold text-coral">
          <FontAwesomeIcon icon={faTriangleExclamation} />
          {error}
        </p>
      )}

      {vista && (
        <div className="mt-4 rounded-2xl bg-perla p-4">
          <p className="m-0 text-[14px] font-semibold text-noche">
            {vista.archivo}: {vista.computadores.length} computadores y {vista.computadores.length * 2} puestos.
          </p>
          {vista.avisos.map((aviso) => (
            <p key={aviso} className="m-0 mt-1 text-[13px] text-[#7A5A0D]">
              {aviso}
            </p>
          ))}
          <ul className="m-0 mt-3 grid max-h-[220px] list-none gap-1 overflow-y-auto p-0 sm:grid-cols-2">
            {vista.computadores.map((c) => (
              <li key={c.numero} className="rounded-lg bg-white px-3 py-1.5 text-[13px]">
                <b className="text-noche">Computador {c.numero}:</b> <span className="text-[#3A3746]">{c.estudiantes.join(" y ")}</span>
              </li>
            ))}
          </ul>
          {vista.computadores.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-3">
              <BotonPixi
                type="button"
                tono="lima"
                className="h-10 text-[14px]"
                onClick={() => {
                  alUsar(vista.computadores);
                  setVista(null);
                }}
              >
                Usar este listado
              </BotonPixi>
              <button type="button" onClick={() => setVista(null)} className="text-[13.5px] font-semibold text-gris underline underline-offset-4">
                Descartar
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

/** Lista editable de computadores: una fila por computador con sus dos estudiantes. */
function EditorComputadores({ clase, inicial, editada, onGuardar, onRestaurar }: EditorProps) {
  const [lista, setLista] = useState<Computador[]>(inicial);
  const [guardado, setGuardado] = useState(false);
  const sinGuardar = JSON.stringify(lista) !== JSON.stringify(inicial) && !guardado;

  /* Si cambian parejas y se van sin guardar, el navegador pregunta antes de salir. */
  useEffect(() => {
    if (!sinGuardar) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [sinGuardar]);

  /** Reparte a todas las estudiantes al azar en los mismos computadores. */
  function mezclar() {
    const nombres = lista.flatMap((c) => c.estudiantes);
    for (let i = nombres.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nombres[i], nombres[j]] = [nombres[j], nombres[i]];
    }
    setLista(lista.map((c, i) => ({ ...c, estudiantes: [nombres[i * 2], nombres[i * 2 + 1]] })));
    setGuardado(false);
  }

  const repetidos = useMemo(() => {
    const vistos = new Map<string, number>();
    lista
      .flatMap((c) => c.estudiantes.map((n) => n.trim()))
      .filter(Boolean)
      .forEach((n) => vistos.set(n, (vistos.get(n) ?? 0) + 1));
    return new Set([...vistos.entries()].filter(([, veces]) => veces > 1).map(([n]) => n));
  }, [lista]);
  const incompletos = lista.some((c) => !c.estudiantes[0].trim() || !c.estudiantes[1].trim());
  const valido = repetidos.size === 0 && !incompletos;

  function cambiar(numero: number, posicion: 0 | 1, nombre: string) {
    setGuardado(false);
    setLista((actual) =>
      actual.map((c) =>
        c.numero === numero
          ? { ...c, estudiantes: posicion === 0 ? [nombre, c.estudiantes[1]] : [c.estudiantes[0], nombre] }
          : c,
      ),
    );
  }

  return (
    <section className="rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]" aria-labelledby="lista-titulo">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="lista-titulo" className="m-0 font-heading text-[20px] font-semibold tracking-tight text-noche">
          {clase.nombre}: {lista.length === 1 ? "1 computador" : `${lista.length} computadores`}
        </h2>
        {editada && (
          <button type="button" onClick={onRestaurar} className="inline-flex items-center gap-2 text-[13px] font-semibold text-gris hover:text-noche">
            <FontAwesomeIcon icon={faRotateLeft} className="size-3" />
            Volver al listado original
          </button>
        )}
      </div>

      {lista.length === 0 ? (
        <p className="m-0 mt-4 rounded-2xl border-2 border-dashed border-[rgba(14,10,24,0.12)] px-4 py-8 text-center text-[14px] text-gris">
          Este curso todavía no tiene computadores. Suban el Excel de arriba o agréguenlos uno por uno.
        </p>
      ) : (
        <ul className="m-0 mt-4 grid list-none grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4 p-0">
          <AnimatePresence initial={false}>
            {lista.map((c, i) => (
              <TarjetaComputador
                key={c.numero}
                computador={c}
                indice={i}
                repetidos={repetidos}
                alCambiar={(posicion, nombre) => cambiar(c.numero, posicion, nombre)}
                alQuitar={() => {
                  setGuardado(false);
                  setLista((actual) => actual.filter((x) => x.numero !== c.numero));
                }}
              />
            ))}
          </AnimatePresence>
        </ul>
      )}

      {!valido && (
        <p role="alert" className="m-0 mt-3 text-[13px] font-semibold text-coral">
          {repetidos.size > 0
            ? "Hay una estudiante en dos puestos a la vez. Revisen los nombres marcados en rojo."
            : "Falta escribir algún nombre. Cada computador lleva dos estudiantes."}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <BotonPixi
          type="button"
          tono="morado"
          className="h-10 text-[14px]"
          disabled={!valido || lista.length === 0}
          onClick={() => {
            onGuardar(lista.map((c) => ({ ...c, estudiantes: [c.estudiantes[0].trim(), c.estudiantes[1].trim()] })));
            setGuardado(true);
          }}
        >
          Guardar parejas
        </BotonPixi>
        {lista.length > 1 && (
          <>
            <button type="button" onClick={mezclar} className="text-[13.5px] font-semibold text-morado-2">
              Mezclar parejas al azar
            </button>
            <button
              type="button"
              onClick={() => {
                setLista(lista.map((c, i) => ({ ...c, numero: i + 1 })));
                setGuardado(false);
              }}
              className="text-[13.5px] font-semibold text-morado-2"
            >
              Renumerar 1, 2, 3…
            </button>
            <button
              type="button"
              onClick={() =>
                descargarCsv(`parejas-${nombreArchivo(clase.nombre)}`, [
                  ["Computador", "Estudiante 1", "Estudiante 2"],
                  ...lista.map((c) => [c.numero, c.estudiantes[0], c.estudiantes[1]]),
                ])
              }
              className="text-[13.5px] font-semibold text-morado-2"
            >
              Descargar en Excel
            </button>
          </>
        )}
        {sinGuardar && <span className="text-[13px] font-semibold text-[#7A5A0D]">Hay cambios sin guardar.</span>}
        <button
          type="button"
          onClick={() => {
            const numero = Math.max(0, ...lista.map((c) => c.numero)) + 1;
            setLista((actual) => [...actual, { numero, estudiantes: ["", ""] }]);
            setGuardado(false);
          }}
          className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-morado-2"
        >
          <FontAwesomeIcon icon={faPlus} className="size-3" />
          Agregar computador
        </button>
        {guardado && (
          <p role="status" className="m-0 inline-flex items-center gap-2 text-[14px] font-semibold text-[#3F6B00]">
            <FontAwesomeIcon icon={faCircleCheck} />
            Guardado. Las parejas ya ven su computador al entrar.
          </p>
        )}
      </div>
    </section>
  );
}

/** Parejas por computador de la clase abierta: importar un Excel o ajustar a mano. Solo el docente las cambia. */
export function AsignacionComputadores({ clases: clasesBase }: { clases: ClaseComputadores[] }) {
  const clases = useClasesDocente(clasesBase);
  const { clase } = useClaseActiva(clases);
  const { deClase, guardar, restablecer, editada, cargado } = useComputadores(clases);
  const [version, setVersion] = useState(0);
  if (!clase || !cargado) return null;
  const lista = deClase(clase.codigo) ?? clase.computadores;

  return (
    <div className="space-y-5">
      <ImportarExcel
        alUsar={(nueva) => {
          guardar(clase.codigo, nueva);
          setVersion((v) => v + 1);
        }}
      />
      <EditorComputadores
        key={`${clase.codigo}-${version}`}
        clase={clase}
        inicial={lista}
        editada={editada(clase.codigo)}
        onGuardar={(nueva) => guardar(clase.codigo, nueva)}
        onRestaurar={() => {
          restablecer(clase.codigo);
          setVersion((v) => v + 1);
        }}
      />
    </div>
  );
}
