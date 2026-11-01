"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileExcel, faPrint } from "@fortawesome/free-solid-svg-icons";
import { Fragment, useState } from "react";
import { descargarCsv, nombreArchivo } from "@/lib/csv";
import { useEstadoLocal, type RegistroPixi, type ResultadoExamen } from "@/lib/retos/estado-local";
import { claveDeNombres, datosDePareja, nombresDeId } from "@/lib/retos/parejas";
import { calcularRanking } from "@/lib/retos/ranking";
import { MINI_RETOS } from "@/lib/retos/mini-retos";
import { formatoBono, formatoNota, notaBase } from "@/lib/retos/puntos-extra";
import type { Computador } from "@/lib/retos/types";
import { useClaseActiva } from "@/lib/retos/docente";
import { cn } from "@/lib/utils";

interface ClaseNotas {
  codigo: string;
  nombre: string;
  computadores: Computador[];
}

/** Escala de desempeño colombiana (Decreto 1290) sobre notas de 1,0 a 5,0. */
const RANGOS = [
  { id: "superior", nombre: "Superior", desde: 4.6, clase: "bg-lima text-noche" },
  { id: "alto", nombre: "Alto", desde: 4.0, clase: "bg-[#DDF0FF] text-[#1D5C99]" },
  { id: "basico", nombre: "Básico", desde: 3.0, clase: "bg-[#FFF1C9] text-[#7A5A0D]" },
  { id: "bajo", nombre: "Bajo", desde: 1.0, clase: "bg-[#FFE1DC] text-[#B5321F]" },
] as const;

type IdRango = (typeof RANGOS)[number]["id"];

function rangoDe(nota: number) {
  return RANGOS.find((rango) => nota >= rango.desde) ?? RANGOS[RANGOS.length - 1];
}

const redondear = (n: number) => Math.round(n * 10) / 10;
const NOMBRE_MODO = { normal: "Normal", riesgo: "Arriesgar nota", desafio: "Reto más difícil" } as const;
const preguntaDe = (id: string) => MINI_RETOS.find((r) => r.id === id)?.pregunta ?? id;
const fechaCorta = (iso: string) =>
  new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(
    new Date(iso),
  );
const conSigno = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");

interface Fila {
  computador: number;
  pareja: string[];
  historial: RegistroPixi[];
  ganados: number;
  perdidos: number;
  /** Puntos extra que aún no se han usado en un examen. */
  pendientes: number;
  /** Nota de las actividades de Pixi: aciertos al primer intento sobre actividades, de 1,0 a 5,0. */
  notaPixi: number | null;
  examenes: ResultadoExamen[];
  /** Nota de las dos: promedio entre exámenes y actividades de Pixi (lo que haya). */
  promedio: number | null;
}

/**
 * Notas del docente por computador: cada computador es una pareja y su nota es la de las dos chicas.
 * Muestra el puesto, las actividades de Pixi con lo que ganaron y perdieron, la nota de actividades,
 * los exámenes y la nota de las dos con su rango de desempeño.
 */
export function NotasPorComputador({ clases: clasesBase }: { clases: ClaseNotas[] }) {
  const clases = useClasesDocente(clasesBase);
  const [estado, , cargado] = useEstadoLocal();
  const { clase: claseElegida, elegir: setClaseActiva } = useClaseActiva(clases);
  const [filtro, setFiltro] = useState<IdRango | "todos">("todos");
  const [abierta, setAbierta] = useState<number | null>(null);
  const [busqueda, setBusqueda] = useState("");

  const clase = claseElegida;
  if (!clase) return null;

  const filas: Fila[] = clase.computadores.map((computador) => {
    const { perfil, examenes } = datosDePareja(computador.estudiantes, estado.perfiles ?? {}, estado.resultados ?? {});
    const historial = perfil.historialPixi ?? [];
    const promedioExamenes =
      examenes.length > 0 ? redondear(examenes.reduce((s, r) => s + r.nota, 0) / examenes.length) : null;
    const notaPixi = historial.length > 0 ? notaBase(historial.filter((h) => h.acierto).length, historial.length) : null;
    const partes = [promedioExamenes, notaPixi].filter((n): n is number => n !== null);
    return {
      computador: computador.numero,
      pareja: computador.estudiantes,
      historial,
      ganados: historial.filter((h) => h.cambio > 0).reduce((s, h) => s + h.cambio, 0),
      perdidos: historial.filter((h) => h.cambio < 0).reduce((s, h) => s + h.cambio, 0),
      pendientes: perfil.puntos ?? 0,
      notaPixi,
      examenes,
      promedio: partes.length > 0 ? redondear(partes.reduce((s, n) => s + n, 0) / partes.length) : null,
    };
  });

  const competencia = calcularRanking(clase, estado.perfiles ?? {}, (pareja) => {
    const clave = claveDeNombres(pareja);
    return Object.entries(estado.retos)
      .filter(([llave]) => nombresDeId(llave.split("::")[0]) === clave)
      .reduce((suma, [, reto]) => suma + Object.values(reto.metas).filter((m) => m === "cumplida").length, 0);
  });
  const ppDe = (numero: number) => competencia.find((c) => c.computador === numero);

  const ordenadas = [...filas].sort(
    (a, b) =>
      (b.promedio ?? -1) - (a.promedio ?? -1) || b.historial.length - a.historial.length || a.computador - b.computador,
  );
  const termino = busqueda.trim().toLowerCase();
  const visibles = ordenadas.filter(
    (fila) =>
      (filtro === "todos" || (fila.promedio !== null && rangoDe(fila.promedio).id === filtro)) &&
      (!termino || fila.pareja.join(" ").toLowerCase().includes(termino) || String(fila.computador) === termino),
  );

  function exportar() {
    descargarCsv(`notas-${nombreArchivo(clase.nombre)}`, [
      ["Puesto", "Computador", "Estudiante 1", "Estudiante 2", "PixiPoints", "Actividades de Pixi", "Nota de actividades", "Exámenes", "Nota de las dos", "Rango"],
      ...ordenadas.map((f) => [
        ordenadas.indexOf(f) + 1,
        f.computador,
        f.pareja[0],
        f.pareja[1],
        ppDe(f.computador)?.pixiPoints ?? 0,
        f.historial.length,
        f.notaPixi !== null ? formatoNota(f.notaPixi) : "",
        f.examenes.map((r) => formatoNota(r.nota)).join(" "),
        f.promedio !== null ? formatoNota(f.promedio) : "",
        f.promedio !== null ? rangoDe(f.promedio).nombre : "",
      ]),
    ]);
  }
  const conteo = (id: IdRango) => filas.filter((f) => f.promedio !== null && rangoDe(f.promedio).id === id).length;
  const chipInactivo = "bg-white text-gris shadow-[0_0_0_1px_rgba(14,10,24,0.08)]";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Clases">
        {clases.map((c) => (
          <button
            key={c.codigo}
            type="button"
            role="tab"
            aria-selected={c.codigo === clase.codigo}
            onClick={() => setClaseActiva(c.codigo)}
            className={cn(
              "rounded-full px-4 py-2 text-[14px] font-semibold",
              c.codigo === clase.codigo ? "bg-noche text-white" : chipInactivo,
            )}
          >
            {c.nombre}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2" data-no-imprimir>
        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar estudiante o computador"
          aria-label="Buscar estudiante o computador"
          className="h-10 w-[min(280px,100%)] rounded-full bg-white px-4 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]"
        />
        <button type="button" onClick={exportar} className="ml-auto inline-flex items-center gap-2 rounded-full bg-lila-c px-4 py-2 text-[13.5px] font-semibold text-morado-2">
          <FontAwesomeIcon icon={faFileExcel} className="size-3.5" />
          Descargar en Excel
        </button>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13.5px] font-semibold text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)]">
          <FontAwesomeIcon icon={faPrint} className="size-3.5" />
          Imprimir
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2" aria-label="Filtrar por rango de desempeño">
        <button
          type="button"
          onClick={() => setFiltro("todos")}
          aria-pressed={filtro === "todos"}
          className={cn("rounded-full px-3 py-1.5 text-[13px] font-semibold", filtro === "todos" ? "bg-morado text-white" : chipInactivo)}
        >
          Todos los computadores ({filas.length})
        </button>
        {RANGOS.map((rango) => (
          <button
            key={rango.id}
            type="button"
            onClick={() => setFiltro(rango.id)}
            aria-pressed={filtro === rango.id}
            className={cn("rounded-full px-3 py-1.5 text-[13px] font-semibold", filtro === rango.id ? rango.clase : chipInactivo)}
          >
            {rango.nombre} ({conteo(rango.id)})
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-3xl bg-white shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
        <table className="w-full min-w-[1000px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="text-[12.5px] text-gris">
              <th className="px-5 py-3 font-semibold">Puesto</th>
              <th className="px-3 py-3 font-semibold">Computador y pareja</th>
              <th className="px-3 py-3 text-center font-semibold">PixiPoints</th>
              <th className="px-3 py-3 text-center font-semibold">Actividades de Pixi</th>
              <th className="px-3 py-3 text-center font-semibold">Ganados y perdidos</th>
              <th className="px-3 py-3 text-center font-semibold">Nota de actividades</th>
              <th className="px-3 py-3 font-semibold">Exámenes</th>
              <th className="px-5 py-3 text-right font-semibold">Nota de las dos</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((fila) => {
              const puesto = ordenadas.indexOf(fila) + 1;
              const rango = fila.promedio !== null ? rangoDe(fila.promedio) : null;
              const expandida = abierta === fila.computador;
              return (
                <Fragment key={fila.computador}>
                  <tr className="border-t border-[rgba(14,10,24,0.06)]">
                    <td className="px-5 py-3">
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-full text-[13px] font-bold",
                          fila.promedio !== null && puesto <= 3 ? "bg-noche text-lima" : "bg-perla text-gris",
                        )}
                      >
                        {puesto}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <b className="block text-noche">Computador {fila.computador}</b>
                      <span className="text-[13px] text-gris">{fila.pareja.join(" y ")}</span>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <b className="block text-noche">{ppDe(fila.computador)?.pixiPoints ?? 0}</b>
                      <small className="text-[12px] text-gris">{ppDe(fila.computador)?.puesto}.º en la competencia</small>
                    </td>
                    <td className="px-3 py-3 text-center">
                      {fila.historial.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setAbierta(expandida ? null : fila.computador)}
                          aria-expanded={expandida}
                          className="font-semibold text-morado-2 underline underline-offset-4"
                        >
                          {fila.historial.length} {fila.historial.length === 1 ? "actividad" : "actividades"}
                        </button>
                      ) : (
                        <span className="text-[13px] text-gris">{cargado ? "Ninguna" : "…"}</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-center text-[13px] font-semibold">
                      <span className="text-[#3F6B00]">+{fila.ganados}</span>{" "}
                      <span className="text-coral">{fila.perdidos < 0 ? conSigno(fila.perdidos) : "−0"}</span>
                      <small className="block font-medium text-gris">Sin usar {formatoBono(fila.pendientes)}</small>
                    </td>
                    <td className="px-3 py-3 text-center font-semibold text-noche">
                      {fila.notaPixi !== null ? (
                        formatoNota(fila.notaPixi)
                      ) : (
                        <span className="text-[13px] font-normal text-gris">Sin nota</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-[13px] text-gris">
                      {fila.examenes.length === 0 ? "Sin exámenes" : fila.examenes.map((r) => formatoNota(r.nota)).join(", ")}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {fila.promedio !== null && rango ? (
                        <span className="inline-flex items-center gap-2">
                          <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-semibold", rango.clase)}>
                            {rango.nombre}
                          </span>
                          <b className="text-[18px] text-noche">{formatoNota(fila.promedio)}</b>
                        </span>
                      ) : (
                        <span className="text-[13px] text-gris">Sin nota</span>
                      )}
                    </td>
                  </tr>
                  {expandida && (
                    <tr className="bg-perla/60">
                      <td colSpan={8} className="px-5 py-3">
                        <ul className="m-0 grid list-none gap-1.5 p-0">
                          {[...fila.historial].reverse().map((h) => (
                            <li key={h.fecha} className="flex flex-wrap items-center gap-3 text-[13px]">
                              <span className="w-28 shrink-0 text-gris">{fechaCorta(h.fecha)}</span>
                              <span className="w-32 shrink-0 font-semibold text-noche">{NOMBRE_MODO[h.modo]}</span>
                              <span className="min-w-0 flex-1 text-[#3A3746]">{preguntaDe(h.retoId)}</span>
                              <span className="text-gris">{h.acierto ? "Al primer intento" : h.cambio > 0 ? "Con pistas" : "Fallaron"}</span>
                              <b className={h.cambio > 0 ? "text-[#3F6B00]" : "text-coral"}>{conSigno(h.cambio)}</b>
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
            {visibles.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-6 text-center text-[14px] text-gris">
                  Ningún computador coincide con la búsqueda o el rango.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="m-0 max-w-[820px] text-[13px] text-gris">
        Rangos de desempeño: Superior de 4,6 a 5,0. Alto de 4,0 a 4,5. Básico de 3,0 a 3,9. Bajo de 1,0 a 2,9. La nota de
        actividades sale de las actividades de Pixi resueltas al primer intento. La nota de las dos promedia esa nota con
        los exámenes, que ya incluyen los puntos extra.
      </p>
    </div>
  );
}
