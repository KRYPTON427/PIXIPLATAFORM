"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Selector } from "@/components/ui/Selector/Selector";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { useAhora } from "@/lib/hooks/useAhora";
import type { ItemExamen } from "@/lib/retos/estado-local";
import { ConstructorPreguntas } from "./ConstructorPreguntas";
import { GRADOS, gradoDeClase, infoGrado } from "@/lib/retos/grados";
import { estadoDelExamen, fechaDelExamen, itemsDelExamen, useExamenes, type EstadoExamen } from "@/lib/retos/examenes";
import { formatoNota } from "@/lib/retos/puntos-extra";
import { descargarCsv, nombreArchivo } from "@/lib/csv";
import { preguntaDelBanco } from "@/lib/retos/banco-examen";
import { ejercicioBloques } from "@/lib/retos/banco-bloques";
import { cn } from "@/lib/utils";

interface ClaseOpcion {
  codigo: string;
  nombre: string;
}

const DURACIONES = [10, 15, 20, 30, 45, 60];

const ETIQUETA_ESTADO: Record<EstadoExamen, { texto: string; clase: string }> = {
  proximo: { texto: "Programado", clase: "bg-lila-c text-morado-2" },
  abierto: { texto: "Abierto ahora", clase: "bg-lima text-noche" },
  cerrado: { texto: "Cerrado", clase: "bg-perla text-gris" },
};

/** Valor para un input datetime-local con la hora del equipo. */
function aValorLocal(fecha: Date): string {
  const desfase = fecha.getTimezoneOffset() * 60_000;
  return new Date(fecha.getTime() - desfase).toISOString().slice(0, 16);
}

const campo =
  "h-11 w-full rounded-xl bg-white px-3 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]";

/**
 * El docente programa un examen: título, clase, día y hora, duración y preguntas del banco.
 * Aparece en el panel de las estudiantes de esa clase y se abre a la hora indicada.
 */
export function ProgramadorExamenes({ clases: clasesBase }: { clases: ClaseOpcion[] }) {
  const clases = useClasesDocente(clasesBase);
  const { examenes, programar, editar, eliminar, resultadosDe, cargado } = useExamenes();
  const [abiertoPreguntas, setAbiertoPreguntas] = useState<string | null>(null);
  const ahora = useAhora();
  const config = useConfigPlataforma();
  const [titulo, setTitulo] = useState("");
  const [clase, setClase] = useState("todas");
  const [inicio, setInicio] = useState("");
  const [duracion, setDuracion] = useState(20);
  const [items, setItems] = useState<ItemExamen[]>([]);
  const [grado, setGrado] = useState(7);
  const [aviso, setAviso] = useState("");

  const listo = titulo.trim() !== "" && inicio !== "" && items.length > 0;
  /* Aviso si la fecha elegida ya pasó hace más de 5 minutos. */
  const enPasado = inicio !== "" && ahora !== null && new Date(inicio).getTime() < ahora - 5 * 60_000;
  const nombreClase = (codigo: string) =>
    codigo === "todas" ? "Todas mis clases" : (clases.find((c) => c.codigo === codigo)?.nombre ?? codigo);

  function enviar() {
    if (!listo) return;
    programar({
      titulo: titulo.trim(),
      clase,
      inicio: new Date(inicio).toISOString(),
      duracionMin: duracion,
      preguntas: items.filter((i) => i.tipo === "banco").map((i) => i.id),
      items,
    });
    setAviso(`Listo. «${titulo.trim()}» ya aparece en el panel de ${nombreClase(clase).toLowerCase()}.`);
    setTitulo("");
    setInicio("");
    setItems([]);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <form
        className="space-y-5 rounded-3xl bg-white p-6 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]"
        onSubmit={(evento) => {
          evento.preventDefault();
          enviar();
        }}
      >
        <h2 className="m-0 font-heading text-[22px] font-semibold tracking-tight text-noche">Programar un examen</h2>
        <p className="m-0 -mt-3 text-[14px] text-gris">
          Las preguntas cambian según el grado: en grado {infoGrado(grado).nombre} se evalúan {infoGrado(grado).temas}.
        </p>

        <label className="block space-y-1.5">
          <span className="text-[14px] font-semibold text-noche">Título</span>
          <input
            className={campo}
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Por ejemplo: Bucles y condicionales"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block space-y-1.5">
            <span className="text-[14px] font-semibold text-noche">Clase</span>
            <Selector
              etiqueta="Clase"
              valor={clase}
              alCambiar={(valor) => {
                setClase(valor);
                const delCurso = gradoDeClase(valor);
                if (delCurso) {
                  setGrado(delCurso);
                  setItems((actual) => actual.filter((i) => i.tipo === "propia"));
                }
              }}
              opciones={[
                { valor: "todas", etiqueta: "Todas mis clases" },
                ...clases.map((c) => ({ valor: c.codigo, etiqueta: c.nombre })),
              ]}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[14px] font-semibold text-noche">Grado</span>
            <Selector
              etiqueta="Grado"
              valor={String(grado)}
              alCambiar={(valor) => {
                setGrado(Number(valor));
                setItems((actual) => actual.filter((i) => i.tipo === "propia"));
              }}
              opciones={GRADOS.map((g) => ({ valor: String(g.numero), etiqueta: `${g.numero}°, ${g.nombre}` }))}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[14px] font-semibold text-noche">Duración</span>
            <Selector
              etiqueta="Duración"
              valor={String(duracion)}
              alCambiar={(valor) => setDuracion(Number(valor))}
              opciones={DURACIONES.filter((m) => m <= config.duracionMaximaExamen).map((minutos) => ({ valor: String(minutos), etiqueta: `${minutos} minutos` }))}
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-[14px] font-semibold text-noche">Día y hora de inicio</span>
          <div className="flex gap-2">
            <input
              type="datetime-local"
              className={campo}
              value={inicio}
              onChange={(e) => setInicio(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setInicio(aValorLocal(new Date()))}
              className="h-11 shrink-0 rounded-xl bg-lila-c px-4 text-[14px] font-semibold text-morado-2"
            >
              Ahora mismo
            </button>
          </div>
        </label>

        {enPasado && (
          <p role="status" className="m-0 rounded-xl bg-[#FFF1C9] px-3 py-2 text-[13.5px] text-[#7A5A0D]">
            Esa fecha ya pasó: el examen quedará cerrado. Elijan otra hora o usen «Ahora mismo».
          </p>
        )}
        <ConstructorPreguntas grado={grado} items={items} alCambiar={setItems} />

        <div className="flex flex-wrap items-center gap-4">
          <BotonPixi type="submit" tono="lima" className="h-11 text-[15px]" disabled={!listo}>
            Programar examen
          </BotonPixi>
          {aviso && (
            <p role="status" className="m-0 text-[14px] font-semibold text-[#3F6B00]">
              {aviso}
            </p>
          )}
        </div>
      </form>

      <section className="space-y-4" aria-labelledby="programados-titulo">
        <h2 id="programados-titulo" className="m-0 font-heading text-[22px] font-semibold tracking-tight text-noche">
          Exámenes programados
        </h2>
        {cargado && examenes.length === 0 && (
          <p className="m-0 rounded-2xl bg-white p-5 text-[14px] text-gris shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
            Todavía no hay exámenes. Programen el primero y aparecerá en el panel de las estudiantes.
          </p>
        )}
        {[...examenes]
          .sort((a, b) => a.inicio.localeCompare(b.inicio))
          .map((examen) => {
            const estado = ahora === null ? null : ETIQUETA_ESTADO[estadoDelExamen(examen, ahora)];
            const resultados = resultadosDe(examen.id);
            const promedio =
              resultados.length > 0 ? resultados.reduce((suma, r) => suma + r.nota, 0) / resultados.length : null;
            return (
              <article key={examen.id} className="rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="m-0 text-[16px] font-bold text-noche">{examen.titulo}</h3>
                    <p className="m-0 mt-1 text-[13.5px] text-gris">
                      {nombreClase(examen.clase)}. Empieza el {fechaDelExamen(examen.inicio)}. Dura {examen.duracionMin}{" "}
                      minutos y tiene {(examen.items ?? examen.preguntas).length} preguntas.
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {estado && (
                      <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-semibold", estado.clase)}>
                        {estado.texto}
                      </span>
                    )}
                    {ahora !== null && estadoDelExamen(examen, ahora) === "abierto" && (
                      <button
                        type="button"
                        onClick={() => {
                          const transcurrido = Math.ceil((Date.now() - new Date(examen.inicio).getTime()) / 60_000);
                          editar(examen.id, { duracionMin: Math.max(0, transcurrido - 1) });
                        }}
                        className="rounded-full bg-[#FFF1EC] px-3 py-1 text-[12px] font-semibold text-[#B5321F]"
                      >
                        Cerrar ahora
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setTitulo(`${examen.titulo} (copia)`);
                        setClase(examen.clase);
                        setDuracion(examen.duracionMin);
                        setItems(examen.items ?? examen.preguntas.map((id) => ({ tipo: "banco" as const, id })));
                        setAviso("Copia lista en el formulario: elijan la nueva fecha y prográmenla.");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="rounded-full bg-perla px-3 py-1 text-[12px] font-semibold text-noche"
                    >
                      Duplicar
                    </button>
                    <button
                      type="button"
                      onClick={() => eliminar(examen.id)}
                      className="grid size-8 place-items-center rounded-full text-gris hover:bg-perla hover:text-coral"
                      aria-label={`Eliminar el examen ${examen.titulo}`}
                    >
                      <FontAwesomeIcon icon={faTrashCan} className="size-3.5" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAbiertoPreguntas(abiertoPreguntas === examen.id ? null : examen.id)}
                  aria-expanded={abiertoPreguntas === examen.id}
                  className="mt-2 text-[13px] font-semibold text-morado-2 underline underline-offset-4"
                >
                  {abiertoPreguntas === examen.id ? "Ocultar preguntas" : "Ver preguntas"}
                </button>
                {abiertoPreguntas === examen.id && (
                  <ol className="m-0 mt-2 grid gap-1 pl-5 text-[13px] text-[#3A3746]">
                    {itemsDelExamen(examen).map((item, i) => (
                      <li key={i}>
                        {item.tipo === "propia"
                          ? item.pregunta
                          : item.tipo === "bloques"
                            ? `Ordenar bloques: ${ejercicioBloques(item.id)?.instruccion ?? item.id}`
                            : (preguntaDelBanco(item.id)?.pregunta ?? item.id)}
                      </li>
                    ))}
                  </ol>
                )}
                {resultados.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      descargarCsv(`resultados-${nombreArchivo(examen.titulo)}`, [
                        ["Estudiantes", "Aciertos", "Total", "Nota sin puntos extra", "Puntos extra", "Nota final", "Entregado"],
                        ...resultados.map((r) => [r.pareja.join(" y "), r.aciertos, r.total, formatoNota(r.notaBase), r.puntosUsados, formatoNota(r.nota), new Date(r.entregado).toLocaleString("es-CO")]),
                      ])
                    }
                    className="mt-2 ml-4 text-[13px] font-semibold text-morado-2 underline underline-offset-4"
                  >
                    Descargar resultados en Excel
                  </button>
                )}
                {resultados.length > 0 ? (
                  <div className="mt-3">
                    <p className="m-0 text-[13px] font-semibold text-noche">
                      {resultados.length === 1 ? "1 pareja entregó" : `${resultados.length} parejas entregaron`}.
                      Promedio {formatoNota(promedio ?? 0)}.
                    </p>
                    <ul className="m-0 mt-2 list-none space-y-1 p-0">
                      {resultados.map((r) => (
                        <li key={r.parejaId} className="flex items-center justify-between rounded-lg bg-perla px-3 py-1.5 text-[13px]">
                          <span className="text-noche">{r.pareja.join(" y ")}</span>
                          <b className="text-noche">{formatoNota(r.nota)}</b>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="m-0 mt-3 text-[13px] text-gris">Ninguna pareja ha entregado todavía.</p>
                )}
              </article>
            );
          })}
      </section>
    </div>
  );
}
