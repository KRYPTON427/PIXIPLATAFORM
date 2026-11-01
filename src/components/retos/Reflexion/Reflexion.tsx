"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useEstadoReto, type Reflexion as DatosReflexion } from "@/lib/retos/estado-local";
import { MENSAJES } from "@/lib/retos/mensajes";
import type { PasoId } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

interface ReflexionProps {
  retoSlug: string;
  pasoId: PasoId;
  /** Qué se compara con el plan: los bloques armados, en texto. */
  bloques?: string[];
  titulo?: string;
}

interface FormularioReflexionProps {
  retoSlug: string;
  instrucciones: string[];
  bloques?: string[];
  titulo: string;
  inicial: DatosReflexion | undefined;
  onGuardar: (datos: DatosReflexion) => void;
}

function FormularioReflexion({
  retoSlug,
  instrucciones,
  bloques,
  titulo,
  inicial,
  onGuardar,
}: FormularioReflexionProps) {
  const baseId = useId();
  const [funciono, setFunciono] = useState<boolean | null>(inicial?.funciono ?? null);
  const [porque, setPorque] = useState(inicial?.porque ?? "");
  const [coincidencias, setCoincidencias] = useState<boolean[]>(() =>
    instrucciones.map((_, i) => inicial?.coincidencias[i] ?? false),
  );
  const [guardado, setGuardado] = useState(false);
  const coinciden = coincidencias.filter(Boolean).length;

  return (
    <section
      aria-labelledby={`${baseId}-titulo`}
      className="rounded-2xl bg-lila-c/60 p-5 shadow-[0_0_0_1px_rgba(134,82,253,0.15)]"
    >
      <h3 id={`${baseId}-titulo`} className="m-0 font-heading text-[20px] font-semibold text-noche">
        {titulo}
      </h3>
      <p className="mt-1 mb-0 text-[14px] text-[#3A3746]">
        Conecta lo que pensaste con lo que pasó. Así el acierto, o el error, se convierte en aprendizaje.
      </p>

      <fieldset className="mt-4">
        <legend className="text-[15px] font-semibold text-noche">¿Funcionó?</legend>
        <div className="mt-2 flex gap-2">
          {[
            { valor: true, etiqueta: "Sí, funcionó" },
            { valor: false, etiqueta: "No, todavía no" },
          ].map((opcion) => (
            <button
              key={opcion.etiqueta}
              type="button"
              onClick={() => {
                setFunciono(opcion.valor);
                setGuardado(false);
              }}
              aria-pressed={funciono === opcion.valor}
              className={cn(
                "rounded-full px-4 py-2 text-[14px] font-semibold transition-colors",
                funciono === opcion.valor
                  ? "bg-noche text-white"
                  : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] hover:bg-perla",
              )}
            >
              {opcion.etiqueta}
            </button>
          ))}
        </div>
      </fieldset>

      {funciono !== null && (
        <div className="mt-4">
          <label htmlFor={`${baseId}-porque`} className="text-[15px] font-semibold text-noche">
            {funciono ? "¿Por qué funcionó?" : "¿Por qué no funcionó?"}
          </label>
          <textarea
            id={`${baseId}-porque`}
            rows={2}
            value={porque}
            onChange={(evento) => {
              setPorque(evento.target.value);
              setGuardado(false);
            }}
            placeholder={
              funciono
                ? "Ejemplo: porque puse «mostrar» antes de «decir», como en mi plan."
                : "Ejemplo: porque olvidé la espera y todo pasó al mismo tiempo."
            }
            className="mt-1.5 block w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-[14px] text-noche outline-none focus:border-morado focus:ring-[3px] focus:ring-morado/25"
          />
        </div>
      )}

      <div className="mt-4">
        <p className="m-0 text-[15px] font-semibold text-noche">Compara tu plan con tus bloques</p>
        {instrucciones.length === 0 ? (
          <p className="mt-1.5 mb-0 text-[14px] text-[#3A3746]">
            {MENSAJES.sinPlan}{" "}
            <Link
              href={`/retos/${retoSlug}/descomponer`}
              className="font-semibold text-morado-2 underline underline-offset-4"
            >
              Ir al paso 1
            </Link>
          </p>
        ) : (
          <div className="mt-2 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-white p-3">
              <p className="m-0 text-[12px] font-bold text-gris">
                Lo que escribiste
              </p>
              <ol className="mt-2 space-y-1.5">
                {instrucciones.map((instruccion, i) => (
                  <li key={i}>
                    <label className="flex cursor-pointer items-start gap-2 text-[14px] text-noche">
                      <input
                        type="checkbox"
                        checked={coincidencias[i] ?? false}
                        onChange={(evento) => {
                          const marcado = evento.target.checked;
                          setCoincidencias((actual) =>
                            instrucciones.map((_, k) => (k === i ? marcado : (actual[k] ?? false))),
                          );
                          setGuardado(false);
                        }}
                        className="mt-1 accent-morado"
                      />
                      <span>
                        {i + 1}. {instruccion}
                      </span>
                    </label>
                  </li>
                ))}
              </ol>
              <p className="mt-2 mb-0 text-[12px] text-gris">
                Marca las que sí estaban en tus bloques: {coinciden} de {instrucciones.length}.
              </p>
            </div>
            {bloques && bloques.length > 0 && (
              <div className="rounded-xl bg-white p-3">
                <p className="m-0 text-[12px] font-bold text-gris">
                  Lo que armaste
                </p>
                <ol className="mt-2 space-y-1.5 text-[14px] text-noche">
                  {bloques.map((bloque, i) => (
                    <li key={`${bloque}-${i}`}>
                      {i + 1}. {bloque}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <BotonPixi
          type="button"
          tono="morado"
          className="h-10 text-[14px]"
          onClick={() => {
            onGuardar({ funciono, porque, coincidencias });
            setGuardado(true);
          }}
          disabled={funciono === null || porque.trim().length === 0}
        >
          Guardar reflexión
        </BotonPixi>
        {guardado && (
          <p role="status" className="m-0 text-[14px] font-semibold text-morado-2">
            Guardada. Esto es lo que te hace programadora: pensar sobre lo que hiciste.
          </p>
        )}
      </div>
    </section>
  );
}

/**
 * Reflexión después de actuar: ¿funcionó?, ¿por qué?, y la comparación
 * entre las instrucciones que escribió la pareja y los bloques que armó.
 */
export function Reflexion({ retoSlug, pasoId, bloques, titulo = "Reflexiona" }: ReflexionProps) {
  const { reto, actualizarReto, cargado } = useEstadoReto(retoSlug);

  return (
    <FormularioReflexion
      key={cargado ? "guardado" : "inicial"}
      retoSlug={retoSlug}
      instrucciones={reto.plan.instrucciones}
      bloques={bloques}
      titulo={titulo}
      inicial={reto.reflexiones[pasoId]}
      onGuardar={(datos) =>
        actualizarReto((actual) => ({
          ...actual,
          reflexiones: { ...actual.reflexiones, [pasoId]: datos },
        }))
      }
    />
  );
}
