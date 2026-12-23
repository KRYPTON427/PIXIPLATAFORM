"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { PIXI_CARA } from "@/components/retos/mascotas";
import { usePerfil } from "@/lib/retos/estado-local";
import {
  infoNivel,
  NIVELES,
  PERCEPCIONES,
  PRUEBA_INICIAL,
  recomendarNivel,
  type Percepcion,
} from "@/lib/retos/niveles";
import { cn } from "@/lib/utils";

type Etapa = "percepcion" | "prueba" | "resultado";

/** Antes del primer reto: cómo te sientes, una prueba corta y un nivel recomendado. */
export function Autoevaluacion() {
  const { perfil, actualizarPerfil, cargado } = usePerfil();
  const [etapa, setEtapa] = useState<Etapa>("percepcion");
  /** Si ya tienen nivel, se muestra su nivel; la prueba solo vuelve si piden repetirla. */
  const [repetir, setRepetir] = useState(false);
  const [percepcion, setPercepcion] = useState<Percepcion | null>(null);
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() =>
    PRUEBA_INICIAL.map(() => null),
  );

  const aciertos = PRUEBA_INICIAL.filter((p, i) => respuestas[i] === p.correcta).length;
  const recomendacion = percepcion ? recomendarNivel(aciertos, percepcion) : null;

  function terminar() {
    if (!percepcion || !recomendacion) return;
    actualizarPerfil({ nivel: recomendacion.nivel, percepcion, aciertosPrueba: aciertos });
    setEtapa("resultado");
    setRepetir(false);
  }

  if (!cargado) return null;

  if (perfil.nivel && !repetir && etapa === "percepcion") {
    const actual = infoNivel(perfil.nivel);
    return (
      <div className="mx-auto max-w-[720px]">
        <section className="flex items-start gap-4 rounded-2xl bg-lila-c p-5">
          <Image src={PIXI_CARA} alt="" className="h-12 w-auto shrink-0" />
          <div>
            <p className="m-0 text-[15px] font-semibold text-morado-2">
              {perfil.aciertosPrueba !== undefined
                ? `Ya hicieron la prueba. Acertaron ${perfil.aciertosPrueba} de ${PRUEBA_INICIAL.length}.`
                : "Ya tienen un nivel."}
            </p>
            <h1 className="mt-1 mb-0 font-heading text-[26px] font-semibold tracking-tight text-noche">
              Su nivel: {actual.nombre}
            </h1>
            <p className="mt-2 mb-0 text-[15px] leading-relaxed text-noche">{actual.descripcion}</p>
          </div>
        </section>
        <ol className="mt-5 grid gap-2 sm:grid-cols-2">
          {NIVELES.map((nivel) => (
            <li
              key={nivel.id}
              aria-current={nivel.id === actual.id ? "step" : undefined}
              className={cn(
                "rounded-xl px-4 py-3 text-[14px]",
                nivel.id === actual.id ? "bg-noche text-white" : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.06)]",
              )}
            >
              <b>
                Nivel {nivel.numero}: {nivel.nombre}
              </b>
              <span className={cn("block text-[13px]", nivel.id === actual.id ? "text-white/80" : "text-gris")}>
                {nivel.descripcion}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <BotonPixi href="/retos" tono="lima">
            Seguir con mis retos
          </BotonPixi>
          <button
            type="button"
            onClick={() => setRepetir(true)}
            className="text-[14px] font-semibold text-morado-2 underline underline-offset-4"
          >
            Repetir la prueba
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[720px]">
      <ol className="flex flex-wrap gap-2 text-[13px] font-semibold" aria-label="Etapas">
        {[
          ["percepcion", "1. ¿Cómo te sientes?"],
          ["prueba", "2. Comienza tu prueba"],
          ["resultado", "3. Tu nivel"],
        ].map(([id, etiqueta]) => (
          <li
            key={id}
            aria-current={etapa === id ? "step" : undefined}
            className={cn(
              "rounded-full px-3 py-1.5",
              etapa === id ? "bg-noche text-white" : "bg-white text-gris shadow-[0_0_0_1px_rgba(14,10,24,0.08)]",
            )}
          >
            {etiqueta}
          </li>
        ))}
      </ol>

      {etapa === "percepcion" && (
        <section className="mt-6">
          <h1 className="m-0 font-heading text-[28px] leading-tight font-semibold tracking-tight text-noche">
            ¿Qué tan capaz te sientes programando con bloques?
          </h1>
          <p className="mt-2 mb-0 text-[15px] text-gris">
            No hay respuesta mala. Sirve para empezar en el nivel justo y crecer desde ahí.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {PERCEPCIONES.map((opcion) => (
              <button
                key={opcion.id}
                type="button"
                onClick={() => setPercepcion(opcion.id)}
                aria-pressed={percepcion === opcion.id}
                className={cn(
                  "rounded-2xl p-4 text-left transition-[box-shadow,transform] hover:-translate-y-0.5",
                  percepcion === opcion.id
                    ? "bg-noche text-white shadow-[0_14px_28px_-16px_rgba(14,10,24,0.7)]"
                    : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.08)]",
                )}
              >
                <b className="block text-[16px]">{opcion.titulo}</b>
                <span className={cn("text-[13px]", percepcion === opcion.id ? "text-white/80" : "text-gris")}>
                  {opcion.detalle}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6">
            <BotonPixi type="button" tono="lima" disabled={!percepcion} onClick={() => setEtapa("prueba")}>
              Comienza tu prueba
            </BotonPixi>
          </div>
        </section>
      )}

      {etapa === "prueba" && (
        <form
          className="mt-6 space-y-5"
          onSubmit={(evento) => {
            evento.preventDefault();
            terminar();
          }}
        >
          <h1 className="m-0 font-heading text-[28px] leading-tight font-semibold tracking-tight text-noche">
            Tres preguntas rápidas
          </h1>
          {PRUEBA_INICIAL.map((pregunta, i) => (
            <fieldset key={pregunta.pregunta} className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
              <legend className="float-left mb-1 w-full p-0 text-[15px] leading-snug font-semibold text-noche">
                {i + 1}. {pregunta.pregunta}
              </legend>
              <div className="clear-both space-y-1 pt-1">
                {pregunta.opciones.map((opcion, j) => (
                  <label
                    key={opcion}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[14px] text-[#3A3746] hover:bg-perla"
                  >
                    <input
                      type="radio"
                      name={`prueba-${i}`}
                      checked={respuestas[i] === j}
                      onChange={() =>
                        setRespuestas((actual) => actual.map((valor, k) => (k === i ? j : valor)))
                      }
                      className="accent-morado"
                    />
                    {opcion}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <BotonPixi type="submit" tono="lima" disabled={respuestas.some((valor) => valor === null)}>
            Ver mi nivel
          </BotonPixi>
        </form>
      )}

      {etapa === "resultado" && recomendacion && (
        <section className="mt-6">
          <div className="flex items-start gap-4 rounded-2xl bg-lila-c p-5">
            <Image src={PIXI_CARA} alt="" className="h-12 w-auto shrink-0" />
            <div>
              <p className="m-0 text-[15px] font-semibold text-morado-2">
                Acertaste {aciertos} de {PRUEBA_INICIAL.length}
              </p>
              <h1 className="mt-1 mb-0 font-heading text-[26px] font-semibold tracking-tight text-noche">
                Nivel recomendado: {infoNivel(recomendacion.nivel).nombre}
              </h1>
              <p className="mt-2 mb-0 text-[15px] leading-relaxed text-noche">{recomendacion.mensaje}</p>
            </div>
          </div>
          <ol className="mt-5 grid gap-2 sm:grid-cols-2">
            {NIVELES.map((nivel) => (
              <li
                key={nivel.id}
                className={cn(
                  "rounded-xl px-4 py-3 text-[14px]",
                  nivel.id === recomendacion.nivel
                    ? "bg-noche text-white"
                    : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.06)]",
                )}
              >
                <b>
                  Nivel {nivel.numero}: {nivel.nombre}
                </b>
                <span className={cn("block text-[13px]", nivel.id === recomendacion.nivel ? "text-white/80" : "text-gris")}>
                  {nivel.descripcion}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <BotonPixi href="/retos" tono="lima">
              Empezar en este nivel
            </BotonPixi>
            <Link
              href="/retos/nivel"
              onClick={(evento) => {
                evento.preventDefault();
                setEtapa("percepcion");
                setRepetir(true);
                setRespuestas(PRUEBA_INICIAL.map(() => null));
              }}
              className="text-[14px] font-semibold text-morado-2 underline underline-offset-4"
            >
              Repetir la prueba
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
