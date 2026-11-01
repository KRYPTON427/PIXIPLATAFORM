"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowUp, faCubes, faListCheck, faPen, faPlus, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { BloquesSVG } from "@/components/retos/Bloques/BloquesSVG";
import { BANCO_BLOQUES, ejercicioBloques } from "@/lib/retos/banco-bloques";
import { BANCO_EXAMEN, preguntaDelBanco } from "@/lib/retos/banco-examen";
import type { ItemExamen } from "@/lib/retos/estado-local";
import { cn } from "@/lib/utils";

type Pestana = "banco" | "bloques" | "propia";

const PESTANAS: { id: Pestana; titulo: string; icono: typeof faListCheck }[] = [
  { id: "banco", titulo: "Preguntas del banco", icono: faListCheck },
  { id: "bloques", titulo: "Ordenar bloques", icono: faCubes },
  { id: "propia", titulo: "Escribir una pregunta", icono: faPen },
];

const LARGO = 200;

function resumen(item: ItemExamen): { tipo: string; texto: string } {
  if (item.tipo === "bloques") return { tipo: "Ordenar bloques", texto: ejercicioBloques(item.id)?.instruccion ?? item.id };
  if (item.tipo === "propia") return { tipo: "Pregunta propia", texto: item.pregunta };
  return { tipo: preguntaDelBanco(item.id)?.tema ?? "Banco", texto: preguntaDelBanco(item.id)?.pregunta ?? item.id };
}

interface ConstructorPreguntasProps {
  grado: number;
  items: ItemExamen[];
  alCambiar: (items: ItemExamen[]) => void;
}

/**
 * Arma el examen: preguntas del banco del grado, ejercicios de ordenar bloques de mBlock
 * y preguntas escritas por el docente. El orden se ajusta con las flechas.
 */
export function ConstructorPreguntas({ grado, items, alCambiar }: ConstructorPreguntasProps) {
  const [pestana, setPestana] = useState<Pestana>("banco");
  const [pregunta, setPregunta] = useState("");
  const [opciones, setOpciones] = useState(["", "", ""]);
  const [correcta, setCorrecta] = useState(0);

  const tiene = (tipo: ItemExamen["tipo"], id: string) => items.some((i) => i.tipo === tipo && i.id === id);
  const alternar = (item: ItemExamen) =>
    alCambiar(tiene(item.tipo, item.id) ? items.filter((i) => !(i.tipo === item.tipo && i.id === item.id)) : [...items, item]);
  const mover = (desde: number, hacia: number) => {
    if (hacia < 0 || hacia >= items.length) return;
    const nuevo = [...items];
    [nuevo[desde], nuevo[hacia]] = [nuevo[hacia], nuevo[desde]];
    alCambiar(nuevo);
  };

  const banco = BANCO_EXAMEN.filter((p) => p.grados.includes(grado));
  const bloques = BANCO_BLOQUES.filter((e) => e.grados.includes(grado));
  const propiaLista = pregunta.trim() !== "" && opciones.filter((o) => o.trim()).length >= 2 && opciones[correcta]?.trim();

  function agregarPropia() {
    if (!propiaLista) return;
    const validas = opciones.map((o) => o.trim());
    const llenas = validas.map((o, i) => ({ o, i })).filter(({ o }) => o);
    alCambiar([
      ...items,
      {
        tipo: "propia",
        id: `p-${Date.now().toString(36)}`,
        pregunta: pregunta.trim().slice(0, LARGO),
        opciones: llenas.map(({ o }) => o.slice(0, LARGO)),
        correcta: llenas.findIndex(({ i }) => i === correcta),
      },
    ]);
    setPregunta("");
    setOpciones(["", "", ""]);
    setCorrecta(0);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="m-0 mb-2 flex items-center justify-between text-[14px] font-semibold text-noche">
          Orden del examen
          <span className="font-medium text-gris">{items.length === 1 ? "1 pregunta" : `${items.length} preguntas`}</span>
        </p>
        {items.length === 0 ? (
          <p className="m-0 rounded-2xl border-2 border-dashed border-[rgba(14,10,24,0.12)] px-4 py-5 text-center text-[13.5px] text-gris">
            Todavía no hay preguntas. Agréguenlas desde abajo y ordénenlas con las flechas.
          </p>
        ) : (
          <ol className="m-0 grid list-none gap-1.5 p-0">
            {items.map((item, i) => {
              const r = resumen(item);
              return (
                <li key={`${item.tipo}-${item.id}`} className="flex items-center gap-2 rounded-xl bg-perla px-2 py-1.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-noche text-[12px] font-bold text-lima">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <small className="block text-[11.5px] font-semibold text-morado-2">{r.tipo}</small>
                    <span className="line-clamp-2 text-[13.5px] text-noche">{r.texto}</span>
                  </span>
                  <button type="button" onClick={() => mover(i, i - 1)} disabled={i === 0} className="grid size-7 place-items-center rounded-lg text-gris hover:bg-white disabled:opacity-30" aria-label={`Subir la pregunta ${i + 1}`}>
                    <FontAwesomeIcon icon={faArrowUp} className="size-3" />
                  </button>
                  <button type="button" onClick={() => mover(i, i + 1)} disabled={i === items.length - 1} className="grid size-7 place-items-center rounded-lg text-gris hover:bg-white disabled:opacity-30" aria-label={`Bajar la pregunta ${i + 1}`}>
                    <FontAwesomeIcon icon={faArrowDown} className="size-3" />
                  </button>
                  <button type="button" onClick={() => alCambiar(items.filter((_, k) => k !== i))} className="grid size-7 place-items-center rounded-lg text-gris hover:bg-white hover:text-coral" aria-label={`Quitar la pregunta ${i + 1}`}>
                    <FontAwesomeIcon icon={faXmark} className="size-3" />
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tipo de pregunta">
        {PESTANAS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={pestana === p.id}
            onClick={() => setPestana(p.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold",
              pestana === p.id ? "bg-noche text-white" : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.1)]",
            )}
          >
            <FontAwesomeIcon icon={p.icono} className="size-3.5" />
            {p.titulo}
          </button>
        ))}
      </div>

      {pestana === "banco" && (
        <ul className="m-0 max-h-[280px] list-none space-y-1 overflow-y-auto p-0 pr-1">
          {banco.length === 0 && <li className="text-[13.5px] text-gris">No hay preguntas del banco para este grado.</li>}
          {banco.map((p) => (
            <li key={p.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 hover:bg-perla">
                <input type="checkbox" className="mt-1 accent-morado" checked={tiene("banco", p.id)} onChange={() => alternar({ tipo: "banco", id: p.id })} />
                <span className="text-[14px] leading-snug text-noche">
                  <b className="mr-2 rounded-full bg-lila-c px-2 py-0.5 text-[11.5px] font-semibold text-morado-2">{p.tema}</b>
                  {p.pregunta}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      {pestana === "bloques" && (
        <ul className="m-0 grid max-h-[340px] list-none gap-2 overflow-y-auto p-0 pr-1">
          {bloques.length === 0 && <li className="text-[13.5px] text-gris">No hay ejercicios de bloques para este grado.</li>}
          {bloques.map((e) => {
            const elegido = tiene("bloques", e.id);
            return (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => alternar({ tipo: "bloques", id: e.id })}
                  aria-pressed={elegido}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-2xl p-3 text-left transition-shadow",
                    elegido ? "bg-lila-c shadow-[0_0_0_2px_var(--morado)]" : "bg-perla hover:shadow-[0_0_0_1.5px_rgba(134,82,253,0.4)]",
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <b className="block text-[14px] text-noche">{e.instruccion}</b>
                    <span className="mt-2 block overflow-x-auto">
                      <BloquesSVG programa={[e.evento, ...e.bloques]} escala={0.55} etiqueta="Programa del ejercicio en el orden correcto" />
                    </span>
                  </span>
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-full", elegido ? "bg-morado text-white" : "bg-white text-gris")}>
                    <FontAwesomeIcon icon={elegido ? faXmark : faPlus} className="size-3" />
                  </span>
                </button>
              </li>
            );
          })}
          <li className="text-[12.5px] text-gris">Se muestran en el orden correcto. A las estudiantes les salen mezclados.</li>
        </ul>
      )}

      {pestana === "propia" && (
        <div className="space-y-3 rounded-2xl bg-perla p-4">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-noche">Pregunta</span>
            <textarea
              rows={2}
              maxLength={LARGO}
              value={pregunta}
              onChange={(e) => setPregunta(e.target.value)}
              placeholder="Por ejemplo: ¿Qué bloque hace que el programa empiece?"
              className="w-full resize-y rounded-xl bg-white px-3 py-2 text-[14px] text-noche outline-none focus:shadow-[0_0_0_2px_var(--morado)]"
            />
          </label>
          <fieldset className="space-y-2">
            <legend className="mb-1.5 text-[13px] font-semibold text-noche">Opciones (marquen la correcta)</legend>
            {opciones.map((opcion, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correcta-propia"
                  checked={correcta === i}
                  onChange={() => setCorrecta(i)}
                  className="accent-morado"
                  aria-label={`La opción ${i + 1} es la correcta`}
                />
                <input
                  value={opcion}
                  maxLength={LARGO}
                  onChange={(e) => setOpciones(opciones.map((o, k) => (k === i ? e.target.value : o)))}
                  placeholder={`Opción ${i + 1}`}
                  className="h-10 min-w-0 flex-1 rounded-xl bg-white px-3 text-[14px] text-noche outline-none focus:shadow-[0_0_0_2px_var(--morado)]"
                />
              </div>
            ))}
            {opciones.length < 4 && (
              <button type="button" onClick={() => setOpciones([...opciones, ""])} className="text-[13px] font-semibold text-morado-2">
                + Otra opción
              </button>
            )}
          </fieldset>
          <button
            type="button"
            onClick={agregarPropia}
            disabled={!propiaLista}
            className="inline-flex items-center gap-2 rounded-full bg-noche px-4 py-2 text-[13.5px] font-semibold text-white disabled:opacity-40"
          >
            <FontAwesomeIcon icon={faPlus} className="size-3" />
            Agregar al examen
          </button>
        </div>
      )}
    </div>
  );
}
