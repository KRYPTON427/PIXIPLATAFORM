"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { iAtras, iCheck, Icono, iFlecha } from "@/components/ui/Icono";
import { useEstadoReto, type EstadoReto } from "@/lib/retos/estado-local";
import { PREGUNTAS_DESCOMPONER } from "@/lib/retos/pasos";
import { conPasoHecho, conTrabajo, planCompleto } from "@/lib/retos/progreso";
import { sonar } from "@/lib/sonidos";
import type { Reto } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

interface PasoDescomponerProps {
  reto: Reto;
}

type Plan = EstadoReto["plan"];

interface FormularioPlanProps {
  reto: Reto;
  inicial: Plan;
  onBorrador: (plan: Plan) => void;
  onTerminar: (plan: Plan) => void;
}

/** Una pantalla por pregunta: la predicción, las cinco preguntas y las instrucciones. */
const PANTALLAS = [
  {
    titulo: "Antes de empezar: ¿cuál creen que es la solución?",
    ayuda: "Con sus palabras. No importa si después cambia: lo importante es pensar primero.",
    ejemplo: "Ejemplo: primero aparece, después saluda y al final se esconde.",
  },
  ...PREGUNTAS_DESCOMPONER.map((titulo, i) => ({
    titulo,
    ayuda: `Pregunta ${i + 1} de ${PREGUNTAS_DESCOMPONER.length}. Una respuesta corta está bien.`,
    ejemplo: "Escriban su respuesta con sus palabras",
  })),
  {
    titulo: "¿Cuáles pueden ser las instrucciones del código?",
    ayuda: "Una instrucción por línea, en orden, y al menos dos. Después las compararán con sus bloques.",
    ejemplo: "1. Cuando empiece el programa\n2. Mostrar el personaje\n3. Decir hola",
  },
];
const ULTIMA = PANTALLAS.length - 1;
const ESPERA_BORRADOR = 500;

const separar = (texto: string) =>
  texto
    .split("\n")
    .map((linea) => linea.replace(/^\s*\d+[.)]\s*/, "").trim())
    .filter((linea) => linea.length > 0);

function FormularioPlan({ reto, inicial, onBorrador, onTerminar }: FormularioPlanProps) {
  const id = useId();
  const campo = useRef<HTMLTextAreaElement>(null);
  const [textos, setTextos] = useState<string[]>(() => [
    inicial.prediccion,
    ...PREGUNTAS_DESCOMPONER.map((_, i) => inicial.respuestas[i] ?? ""),
    inicial.instrucciones.join("\n"),
  ]);
  const listas = textos.map((texto, i) => (i === ULTIMA ? separar(texto).length >= 2 : texto.trim() !== ""));
  /* Al volver, abre en la primera pregunta que falta. */
  const [pantalla, setPantalla] = useState(() => Math.max(0, listas.indexOf(false)));
  const [cambio, setCambio] = useState(false);

  const plan: Plan = {
    prediccion: textos[0].trim(),
    respuestas: textos.slice(1, ULTIMA),
    instrucciones: separar(textos[ULTIMA]),
  };
  const guardarBorrador = useRef(() => {});
  useEffect(() => {
    guardarBorrador.current = () => onBorrador(plan);
  });

  /* Lo que escriben se guarda solo: si se va la luz o cambian de página, no se pierde. */
  useEffect(() => {
    if (!cambio) return;
    const espera = window.setTimeout(() => guardarBorrador.current(), ESPERA_BORRADOR);
    return () => window.clearTimeout(espera);
  }, [textos, cambio]);

  function ir(destino: number) {
    if (cambio) guardarBorrador.current();
    setPantalla(destino);
    window.requestAnimationFrame(() => campo.current?.focus());
  }

  const actual = PANTALLAS[pantalla];
  const faltan = listas.filter((lista) => !lista).length;

  return (
    <form
      onSubmit={(evento) => {
        evento.preventDefault();
        if (pantalla < ULTIMA) {
          ir(pantalla + 1);
          return;
        }
        if (!planCompleto(plan)) {
          ir(listas.indexOf(false));
          return;
        }
        onTerminar(plan);
      }}
    >
      <p className="m-0 text-[15px] text-gris">
        El reto: <b className="text-noche">{reto.descripcion}</b>
      </p>

      <ol className="m-0 mt-4 flex list-none gap-1.5 p-0" aria-label="Preguntas del plan">
        {PANTALLAS.map((p, i) => (
          <li key={p.titulo} className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => ir(i)}
              aria-label={`${p.titulo} ${listas[i] ? "Respondida" : "Sin responder"}`}
              aria-current={i === pantalla ? "step" : undefined}
              className={cn(
                "grid h-9 w-full place-items-center rounded-xl text-[14px] font-bold transition-colors",
                i === pantalla
                  ? "bg-noche text-white"
                  : listas[i]
                    ? "bg-lima text-[#3F6B00]"
                    : "bg-perla text-gris hover:bg-lila-c",
              )}
            >
              {listas[i] && i !== pantalla ? <Icono icono={iCheck} className="size-4" trazo={3} /> : i + 1}
            </button>
          </li>
        ))}
      </ol>

      <label htmlFor={id} className="mt-6 block font-heading text-[clamp(20px,2vw,25px)] leading-tight font-semibold text-noche">
        {actual.titulo}
      </label>
      <p id={`${id}-ayuda`} className="mt-1.5 mb-0 text-[15px] text-gris">
        {actual.ayuda}
      </p>
      <textarea
        id={id}
        ref={campo}
        rows={pantalla === ULTIMA ? 5 : 3}
        value={textos[pantalla]}
        aria-describedby={`${id}-ayuda`}
        onChange={(evento) => {
          const valor = evento.target.value;
          setCambio(true);
          setTextos((previos) => previos.map((texto, i) => (i === pantalla ? valor : texto)));
        }}
        onBlur={() => cambio && guardarBorrador.current()}
        placeholder={actual.ejemplo}
        className="mt-3 block w-full resize-y rounded-2xl border border-border bg-perla px-4 py-3 text-[17px] leading-relaxed text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/80 focus:border-morado focus:ring-[3px] focus:ring-morado/25"
      />

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {pantalla > 0 && (
          <BotonPixi type="button" tono="blanco" onClick={() => ir(pantalla - 1)}>
            <Icono icono={iAtras} className="size-4" />
            Anterior
          </BotonPixi>
        )}
        <BotonPixi type="submit" tono="lima" disabled={!listas[pantalla]}>
          {pantalla === ULTIMA ? (faltan === 0 ? "Guardar mi plan" : "Ver lo que falta") : "Siguiente"}
          {pantalla < ULTIMA && <Icono icono={iFlecha} className="size-4" />}
        </BotonPixi>
        <p className="m-0 text-[14px] text-gris" role="status">
          {faltan === 0 ? "¡Todo respondido!" : `${faltan === 1 ? "Falta" : "Faltan"} ${faltan} de ${PANTALLAS.length}.`} Se guarda solo.
        </p>
      </div>
    </form>
  );
}

/**
 * Paso 1: antes de tocar un bloque, la pareja predice la solución, responde las cinco
 * preguntas y escribe las instrucciones con sus palabras, de a una por pantalla.
 * Ese plan se compara después con los bloques que armen.
 */
export function PasoDescomponer({ reto }: PasoDescomponerProps) {
  const { reto: estado, actualizarReto, cargado } = useEstadoReto(reto.slug);

  return (
    <FormularioPlan
      key={cargado ? "guardado" : "inicial"}
      reto={reto}
      inicial={estado.plan}
      onBorrador={(plan) => actualizarReto((actual) => ({ ...conTrabajo(actual), plan }))}
      onTerminar={(plan) => {
        sonar("acierto");
        actualizarReto((actual) => ({ ...conPasoHecho(actual, "descomponer"), plan }));
      }}
    />
  );
}
