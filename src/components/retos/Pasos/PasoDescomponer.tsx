"use client";

import { useId, useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useEstadoReto, type EstadoReto } from "@/lib/retos/estado-local";
import { PREGUNTAS_DESCOMPONER } from "@/lib/retos/pasos";
import type { Reto } from "@/lib/retos/types";

interface PasoDescomponerProps {
  reto: Reto;
}

const CAMPO =
  "mt-2 block w-full resize-y rounded-xl border border-border bg-perla px-4 py-3 text-[15px] text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/70 focus:border-morado focus:ring-[3px] focus:ring-morado/25";

interface FormularioPlanProps {
  reto: Reto;
  inicial: EstadoReto["plan"];
  onGuardar: (plan: EstadoReto["plan"]) => void;
}

function FormularioPlan({ reto, inicial, onGuardar }: FormularioPlanProps) {
  const baseId = useId();
  const [prediccion, setPrediccion] = useState(inicial.prediccion);
  const [respuestas, setRespuestas] = useState<string[]>(() =>
    inicial.respuestas.length === PREGUNTAS_DESCOMPONER.length
      ? inicial.respuestas
      : PREGUNTAS_DESCOMPONER.map(() => ""),
  );
  const [instrucciones, setInstrucciones] = useState(inicial.instrucciones.join("\n"));
  const [guardado, setGuardado] = useState(false);

  const respondidas = respuestas.filter((texto) => texto.trim().length > 0).length;
  const lineas = instrucciones
    .split("\n")
    .map((linea) => linea.replace(/^\s*\d+[.)]\s*/, "").trim())
    .filter((linea) => linea.length > 0);
  const completo =
    prediccion.trim().length > 0 && respondidas === PREGUNTAS_DESCOMPONER.length && lineas.length >= 2;

  return (
    <form
      onSubmit={(evento) => {
        evento.preventDefault();
        onGuardar({ prediccion: prediccion.trim(), respuestas, instrucciones: lineas });
        setGuardado(true);
      }}
      className="space-y-7"
    >
      <p className="m-0 text-[15px] text-gris">
        El reto: <b className="text-noche">{reto.descripcion}</b>
      </p>

      <section>
        <label htmlFor={`${baseId}-prediccion`} className="text-[16px] font-semibold text-noche">
          Antes de empezar: ¿cuál crees que es la solución?
        </label>
        <p className="mt-0.5 mb-0 text-[13px] text-gris">
          Con tus palabras. No importa si después cambia: lo importante es pensar primero.
        </p>
        <textarea
          id={`${baseId}-prediccion`}
          rows={2}
          value={prediccion}
          onChange={(evento) => {
            setPrediccion(evento.target.value);
            setGuardado(false);
          }}
          placeholder="Ejemplo: cuando presione F, el animal tiene que aparecer, saludar y esconderse."
          className={CAMPO}
        />
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-[16px] font-semibold text-noche">Las cinco preguntas</p>
          <span className="rounded-full bg-perla px-3 py-1 text-[13px] font-semibold text-gris">
            {respondidas} de {PREGUNTAS_DESCOMPONER.length} respondidas
          </span>
        </div>
        <ol className="mt-3 space-y-4">
          {PREGUNTAS_DESCOMPONER.map((pregunta, indice) => {
            const id = `${baseId}-${indice}`;
            return (
              <li key={pregunta} className="flex gap-4">
                <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-noche text-[13px] font-bold text-white">
                  {indice + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <label htmlFor={id} className="block text-[15px] font-semibold text-noche">
                    {pregunta}
                  </label>
                  <textarea
                    id={id}
                    rows={2}
                    value={respuestas[indice]}
                    onChange={(evento) => {
                      const valor = evento.target.value;
                      setGuardado(false);
                      setRespuestas((actual) =>
                        actual.map((texto, posicion) => (posicion === indice ? valor : texto)),
                      );
                    }}
                    placeholder="Escribe tu respuesta con tus palabras"
                    className={CAMPO}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <label htmlFor={`${baseId}-instrucciones`} className="text-[16px] font-semibold text-noche">
          ¿Cuáles pueden ser las instrucciones del código?
        </label>
        <p className="mt-0.5 mb-0 text-[13px] text-gris">
          Una instrucción por línea, en orden. Después las compararás con tus bloques.
        </p>
        <textarea
          id={`${baseId}-instrucciones`}
          rows={5}
          value={instrucciones}
          onChange={(evento) => {
            setInstrucciones(evento.target.value);
            setGuardado(false);
          }}
          placeholder={"1. Cuando presionen la tecla F\n2. Mostrar el animal\n3. Decir hola\n4. Esperar un segundo\n5. Esconderlo"}
          className={`${CAMPO} font-mono text-[14px]`}
        />
        {lineas.length > 0 && (
          <p className="mt-1.5 mb-0 text-[13px] text-gris">
            {lineas.length} {lineas.length === 1 ? "instrucción" : "instrucciones"} escritas.
          </p>
        )}
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <BotonPixi type="submit" tono="lima" disabled={!completo}>
          Guardar mi plan
        </BotonPixi>
        {guardado && (
          <p role="status" className="m-0 text-[15px] font-semibold text-morado-2">
            ¡Tienes un plan! Pasa a ordenar los bloques y luego compara.
          </p>
        )}
        {!completo && !guardado && (
          <p className="m-0 text-[14px] text-gris">
            Predice, responde las cinco preguntas y escribe al menos dos instrucciones.
          </p>
        )}
      </div>
    </form>
  );
}

/**
 * Paso 1: antes de tocar un bloque, la pareja predice la solución,
 * responde las cinco preguntas y escribe las instrucciones con sus palabras.
 * Ese plan se compara después con los bloques que armen.
 */
export function PasoDescomponer({ reto }: PasoDescomponerProps) {
  const { reto: estado, actualizarReto, cargado } = useEstadoReto(reto.slug);

  return (
    <FormularioPlan
      key={cargado ? "guardado" : "inicial"}
      reto={reto}
      inicial={estado.plan}
      onGuardar={(plan) => actualizarReto((actual) => ({ ...actual, plan }))}
    />
  );
}
