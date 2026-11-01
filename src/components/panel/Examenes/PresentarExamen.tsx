"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useAhora } from "@/lib/hooks/useAhora";
import type { RespuestaExamen, ResultadoExamen } from "@/lib/retos/estado-local";
import { estadoDelExamen, examenDeLaClase, finDelExamen, itemsDelExamen, useExamenes } from "@/lib/retos/examenes";
import { PreguntaExamen } from "./PreguntaExamen";
import { formatoBono, formatoNota } from "@/lib/retos/puntos-extra";

const TARJETA = "rounded-3xl bg-white p-6 text-[15px] text-[#3A3746] shadow-[0_0_0_1px_rgba(14,10,24,0.06)]";

function Resultado({ resultado }: { resultado: ResultadoExamen }) {
  return (
    <div className={TARJETA}>
      <p className="m-0 text-[14px] font-semibold text-morado-2">Examen entregado</p>
      <p className="m-0 mt-2 font-heading text-[56px] leading-none font-semibold text-noche">
        {formatoNota(resultado.nota)}
      </p>
      <ul className="m-0 mt-4 list-none space-y-1 p-0 text-[14px]">
        <li>
          Acertaron {resultado.aciertos} de {resultado.total} preguntas: nota {formatoNota(resultado.notaBase)}.
        </li>
        <li>
          Puntos extra de Pixi: {formatoBono(resultado.puntosUsados)}.
          {resultado.puntosUsados < 0 && " Arriesgaron y esta vez restó."}
        </li>
        <li>Los puntos extra vuelven a cero para el próximo examen.</li>
      </ul>
      {resultado.detalle && (
        <ol className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0" aria-label="Pregunta por pregunta">
          {resultado.detalle.map((bien, i) => (
            <li
              key={i}
              className={bien ? "rounded-full bg-lima px-3 py-1 text-[13px] font-semibold text-noche" : "rounded-full bg-[#FFE1DC] px-3 py-1 text-[13px] font-semibold text-[#B5321F]"}
            >
              {i + 1}. {bien ? "Bien" : "Revisar"}
            </li>
          ))}
        </ol>
      )}
      <BotonPixi href="/retos" tono="noche" className="mt-5 h-11 text-[15px]">
        Volver a mis retos
      </BotonPixi>
    </div>
  );
}

function Aviso({ texto, enlace, href }: { texto: string; enlace: string; href: string }) {
  return (
    <p className={TARJETA}>
      {texto}{" "}
      <Link href={href} className="font-semibold text-morado-2 underline underline-offset-4">
        {enlace}
      </Link>
    </p>
  );
}

/** Examen programado por el docente: preguntas, tiempo que queda y nota de 1,0 a 5,0. */
export function PresentarExamen({ id }: { id: string }) {
  const { examenes, sesion, entregar, resultadoDePareja, puntos, cargado } = useExamenes();
  const ahora = useAhora();
  const [respuestas, setRespuestas] = useState<RespuestaExamen[] | null>(null);
  const [entregado, setEntregado] = useState<ResultadoExamen | null>(null);
  const [confirmar, setConfirmar] = useState(false);
  const enCurso = Boolean(respuestas) && !entregado;

  /* Si ya marcaron respuestas, el navegador pregunta antes de cerrar o recargar la página. */
  useEffect(() => {
    if (!enCurso) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [enCurso]);

  const examen = examenes.find((e) => e.id === id);
  const previo = entregado ?? (examen ? resultadoDePareja(examen.id) : undefined);
  const estado = examen && ahora !== null ? estadoDelExamen(examen, ahora) : null;

  /* El tiempo que queda se ve también en la pestaña del navegador. */
  useEffect(() => {
    if (!examen || estado !== "abierto" || ahora === null || entregado) return;
    const resto = Math.max(0, new Date(examen.inicio).getTime() + examen.duracionMin * 60_000 - ahora);
    const antes = document.title;
    document.title = `${Math.floor(resto / 60_000)}:${String(Math.floor((resto % 60_000) / 1000)).padStart(2, "0")} | Examen`;
    return () => {
      document.title = antes;
    };
  }, [examen, estado, ahora, entregado]);


  /* Si se acaba el tiempo con respuestas marcadas, el examen se entrega solo para no perderlas. */
  useEffect(() => {
    if (examen && sesion && estado === "cerrado" && respuestas && !previo) entregar(examen, respuestas);
  }, [examen, sesion, estado, respuestas, previo, entregar]);

  if (!cargado || ahora === null) return null;
  if (!examen) return <Aviso texto="Este examen ya no existe." enlace="Volver a mis retos" href="/retos" />;
  if (!sesion) {
    return (
      <Aviso
        texto="Para presentar el examen, primero entren con el código de la clase."
        enlace="Entrar con el código"
        href="/unirse"
      />
    );
  }
  if (!examenDeLaClase(examen, sesion.clase)) {
    return <Aviso texto="Este examen es de otra clase." enlace="Volver a mis retos" href="/retos" />;
  }
  if (previo) return <Resultado resultado={previo} />;
  if (estado !== "abierto") {
    return (
      <Aviso
        texto={estado === "proximo" ? "Este examen todavía no ha empezado." : "El tiempo de este examen ya terminó."}
        enlace="Volver a mis retos"
        href="/retos"
      />
    );
  }

  const examenAbierto = examen;
  const preguntas = itemsDelExamen(examen);
  const elegidas = respuestas ?? preguntas.map(() => null);
  const restante = Math.max(0, finDelExamen(examen) - ahora);
  const minutos = Math.floor(restante / 60_000);
  const segundos = Math.floor((restante % 60_000) / 1000);
  const contestadas = elegidas.filter((r) => r !== null).length;
  return (
    <form
      className="space-y-4"
      onSubmit={(evento) => {
        evento.preventDefault();
        if (contestadas < preguntas.length && !confirmar) {
          setConfirmar(true);
          return;
        }
        setEntregado(entregar(examenAbierto, elegidas));
      }}
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-noche px-5 py-3 text-white">
        <span className="text-[14px]">
          Contestaron {contestadas} de {preguntas.length}
        </span>
        <span className="text-[14px]">
          Puntos extra: <b className="text-lima">{formatoBono(puntos)}</b>
        </span>
        <span
          className={restante < 60_000 ? "animate-pulse rounded-lg bg-coral px-2 font-mono text-[18px] font-semibold" : "font-mono text-[18px] font-semibold"}
          aria-label={`Quedan ${minutos} minutos`}
        >
          {String(minutos).padStart(2, "0")}:{String(segundos).padStart(2, "0")}
        </span>
      </div>

      {preguntas.map((item, i) => (
        <PreguntaExamen
          key={item.id + i}
          item={item}
          numero={i + 1}
          respuesta={elegidas[i]}
          alResponder={(valor) => setRespuestas(elegidas.map((actual, k) => (k === i ? valor : actual)))}
        />
      ))}

      <div className="flex flex-wrap items-center gap-4">
        <BotonPixi type="submit" tono="lima" className="h-12 text-[16px]" disabled={contestadas === 0}>
          Entregar examen
        </BotonPixi>
        {contestadas < preguntas.length && (
          <p className={confirmar ? "m-0 text-[14px] font-semibold text-[#B5321F]" : "m-0 text-[14px] text-gris"}>
            {confirmar
              ? `Les faltan ${preguntas.length - contestadas} preguntas. Presionen «Entregar examen» otra vez para entregar así.`
              : `Les faltan ${preguntas.length - contestadas} preguntas. Pueden entregar igual.`}
          </p>
        )}
      </div>
    </form>
  );
}
