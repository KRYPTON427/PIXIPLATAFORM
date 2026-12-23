"use client";

import { useState } from "react";
import { CajaAyudas } from "@/components/retos/Ayudas/CajaAyudas";
import { BloquesSVG, type MarcaBloque } from "@/components/retos/Bloques/BloquesSVG";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { MetaReto } from "@/components/retos/Meta/MetaReto";
import { Reflexion } from "@/components/retos/Reflexion/Reflexion";
import { textoDeBloque } from "@/lib/retos/bloques";
import { useEstadoReto } from "@/lib/retos/estado-local";
import { conPasoHecho } from "@/lib/retos/progreso";
import { sonar } from "@/lib/sonidos";
import type { Reto } from "@/lib/retos/types";

interface PasoEncontrarErrorProps {
  reto: Reto;
}

const INTENTOS = 2;
const META_POR_DEFECTO = { intentosObjetivo: 1, descripcion: "Señalar el bloque que falla a la primera." };

/** Paso 3: el programa tiene un bloque equivocado; hay dos intentos, ayudas, una meta y reflexión. */
export function PasoEncontrarError({ reto }: PasoEncontrarErrorProps) {
  const programa = reto.programa.map((pieza, indice) =>
    indice === reto.error.indice ? reto.error.bloque : pieza,
  );
  const textoErroneo = textoDeBloque(reto.error.bloque);
  const textoCorrecto = textoDeBloque(reto.programa[reto.error.indice]);
  const meta = reto.metas["encontrar-error"] ?? META_POR_DEFECTO;
  const { actualizarReto } = useEstadoReto(reto.slug);

  const [elegido, setElegido] = useState<number | null>(null);
  const [probados, setProbados] = useState<number[]>([]);
  const [resuelto, setResuelto] = useState(false);
  const [ronda, setRonda] = useState(0);

  const sinIntentos = probados.length >= INTENTOS && !resuelto;
  const terminado = resuelto || sinIntentos;
  const intentosUsados = probados.length + (resuelto ? 1 : 0);

  function registrar(correcto: boolean, intentosTotales: number) {
    sonar(correcto ? "acierto" : "error");
    actualizarReto((actual) => ({
      ...(correcto ? conPasoHecho(actual, "encontrar-error") : actual),
      intentos: { ...actual.intentos, "encontrar-error": intentosTotales },
      metas: correcto
        ? {
            ...actual.metas,
            "encontrar-error": intentosTotales <= meta.intentosObjetivo ? "cumplida" : "pendiente",
          }
        : actual.metas,
    }));
  }

  function comprobar() {
    if (elegido === null) return;
    if (elegido === reto.error.indice) {
      setResuelto(true);
      registrar(true, probados.length + 1);
      return;
    }
    const nuevos = [...probados, elegido];
    setProbados(nuevos);
    setElegido(null);
    registrar(false, nuevos.length);
  }

  function reintentar() {
    setElegido(null);
    setProbados([]);
    setResuelto(false);
    setRonda((valor) => valor + 1);
  }

  const marcas: Partial<Record<number, MarcaBloque>> = {};
  programa.forEach((_, indice) => {
    if (terminado && indice === reto.error.indice) marcas[indice] = "correcto";
    else if (probados.includes(indice)) marcas[indice] = "probado";
    else if (elegido === indice) marcas[indice] = "marcado";
  });
  const deshabilitados = terminado ? programa.map((_, i) => i) : probados;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-[1.1fr_1fr] gap-8 max-md:grid-cols-1">
        <section aria-labelledby="programa-error-titulo">
          <h3 id="programa-error-titulo" className="m-0 text-[15px] font-semibold text-gris">
            Este programa debería hacer: <b className="text-noche">{reto.descripcion}</b>
          </h3>
          <div className="mt-4 overflow-x-auto rounded-2xl bg-perla p-4">
            <BloquesSVG
              key={ronda}
              programa={programa}
              marcas={marcas}
              deshabilitados={deshabilitados}
              onBloqueClick={(indice) => setElegido(indice)}
              etiqueta="Programa con un error: toca el bloque que falla"
            />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <p className="m-0 text-[15px] text-[#3A3746]">
            Antes de tocar: lee el programa completo y piensa qué bloque no encaja con lo que debería
            pasar. Luego pulsa <b>Comprobar</b>. Tienes {INTENTOS} intentos.
          </p>
          <p className="m-0 text-[14px] font-semibold text-gris">
            {resuelto
              ? `Correcta en el intento ${probados.length + 1}`
              : sinIntentos
                ? `Sin intentos: ${INTENTOS} de ${INTENTOS}`
                : probados.length === 0
                  ? `Intento 1 de ${INTENTOS}`
                  : `Les queda ${INTENTOS - probados.length} intento`}
          </p>
          <div>
            <BotonPixi
              type="button"
              tono="lima"
              disabled={elegido === null || terminado}
              onClick={comprobar}
            >
              Comprobar
            </BotonPixi>
          </div>
          {resuelto && (
            <p role="status" className="m-0 rounded-2xl bg-lima/50 px-4 py-3 text-[15px] font-semibold text-[#3F6B00]">
              ¡Lo encontraste! El bloque «{textoErroneo}» debía ser «{textoCorrecto}».
            </p>
          )}
          {sinIntentos && (
            <p role="status" className="m-0 rounded-2xl bg-coral/10 px-4 py-3 text-[15px] font-semibold text-error">
              Se acabaron los intentos. El bloque que fallaba era «{textoErroneo}»: debía ser «
              {textoCorrecto}».
            </p>
          )}
          {!terminado && probados.length > 0 && (
            <p role="status" className="m-0 text-[15px] font-semibold text-error">
              Ese bloque está bien. Prueba con otro.
            </p>
          )}
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <MetaReto
          meta={meta}
          intentos={intentosUsados}
          resultado={resuelto ? "exito" : sinIntentos ? "fallo" : null}
          preguntaPausa="¿Qué bloque tiene un número o una palabra que no encaja con lo que debería pasar?"
          onReintentar={reintentar}
        />
        <CajaAyudas
          retoSlug={reto.slug}
          pasoId="encontrar-error"
          pistas={reto.pistas["encontrar-error"] ?? []}
          examen={reto.examen}
        />
      </div>

      {terminado && (
        <Reflexion
          retoSlug={reto.slug}
          pasoId="encontrar-error"
          bloques={reto.programa.map(textoDeBloque)}
          titulo="Reflexiona: ¿por qué fallaba?"
        />
      )}
    </div>
  );
}
