"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { CajaAyudas } from "@/components/retos/Ayudas/CajaAyudas";
import { BloquesSVG, type MarcaBloque } from "@/components/retos/Bloques/BloquesSVG";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { MetaReto } from "@/components/retos/Meta/MetaReto";
import { Reflexion } from "@/components/retos/Reflexion/Reflexion";
import { bloque, entrada, menu, textoDeBloque } from "@/lib/retos/bloques";
import { useEstadoReto } from "@/lib/retos/estado-local";
import { conPasoHecho } from "@/lib/retos/progreso";
import { sonar } from "@/lib/sonidos";
import type { Bloque, Reto } from "@/lib/retos/types";
import estilosBloques from "@/components/retos/Bloques/Bloques.module.css";

interface PasoOrdenarProps {
  reto: Reto;
}

interface Pieza {
  id: number;
  bloque: Bloque;
  giro: string;
}

/** Bloques de más que no van en el programa (problema de Parsons con distractores). */
const DISTRACTORES: Bloque[] = [
  bloque("movimiento", "girar", entrada("15"), "grados"),
  bloque("apariencia", "cambiar fondo a", menu("azul")),
];

const GIROS = ["-3deg", "2deg", "-1.5deg", "3deg", "-2deg", "1deg", "-2.5deg", "2.5deg"];

/** Mezcla determinista (misma mezcla en cada visita, sin saltos entre servidor y cliente). */
function mezclar<T>(lista: T[], semilla: string): T[] {
  let estado = 0;
  for (const caracter of semilla) estado = (estado * 31 + caracter.charCodeAt(0)) >>> 0;
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    const j = estado % (i + 1);
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

const META_POR_DEFECTO = { intentosObjetivo: 2, descripcion: "Armar el programa en dos intentos o menos." };

/** Paso 2: tocar las piezas sueltas en orden para armar el programa, con ayudas, meta y reflexión. */
export function PasoOrdenar({ reto }: PasoOrdenarProps) {
  const [sombrero, ...cuerpo] = reto.programa;
  const meta = reto.metas.ordenar ?? META_POR_DEFECTO;
  const { reto: estado, actualizarReto } = useEstadoReto(reto.slug);
  const intentos = estado.intentos.ordenar ?? 0;

  const piezasIniciales = useMemo<Pieza[]>(
    () =>
      mezclar([...cuerpo, ...DISTRACTORES], reto.slug).map((pieza, indice) => ({
        id: indice,
        bloque: pieza,
        giro: GIROS[indice % GIROS.length],
      })),
    [cuerpo, reto.slug],
  );

  const [armado, setArmado] = useState<Pieza[]>([]);
  const [resultado, setResultado] = useState<"exito" | "fallo" | null>(null);

  const sueltas = piezasIniciales.filter(
    (pieza) => !armado.some((puesta) => puesta.id === pieza.id),
  );
  const programaArmado = useMemo(
    () => [sombrero, ...armado.map((pieza) => pieza.bloque)],
    [sombrero, armado],
  );

  function agregar(pieza: Pieza) {
    if (resultado === "exito") return;
    setResultado(null);
    setArmado((actual) => [...actual, pieza]);
  }

  function quitar(indice: number) {
    if (resultado === "exito") return;
    setResultado(null);
    setArmado((actual) => actual.filter((_, posicion) => posicion !== indice));
  }

  function comprobar() {
    const correcto =
      armado.length === cuerpo.length &&
      armado.every(
        (pieza, indice) => textoDeBloque(pieza.bloque) === textoDeBloque(cuerpo[indice]),
      );
    const nuevosIntentos = intentos + 1;
    setResultado(correcto ? "exito" : "fallo");
    sonar(correcto ? "acierto" : "error");
    actualizarReto((actual) => ({
      ...(correcto ? conPasoHecho(actual, "ordenar") : actual),
      intentos: { ...actual.intentos, ordenar: nuevosIntentos },
      metas: correcto
        ? { ...actual.metas, ordenar: nuevosIntentos <= meta.intentosObjetivo ? "cumplida" : "pendiente" }
        : actual.metas,
    }));
  }

  function reiniciar() {
    setArmado([]);
    setResultado(null);
  }

  const marcas: Partial<Record<number, MarcaBloque>> = {};
  if (resultado) {
    armado.forEach((pieza, indice) => {
      const bien =
        resultado === "exito" ||
        textoDeBloque(pieza.bloque) === textoDeBloque(cuerpo[indice] ?? pieza.bloque);
      marcas[indice + 1] = bien ? "correcto" : "incorrecto";
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-[1fr_1fr] gap-8 max-md:grid-cols-1">
        <section aria-labelledby="sueltas-titulo">
          <h3 id="sueltas-titulo" className="m-0 text-[15px] font-semibold text-gris">
            Piezas sueltas: toca una para ponerla
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-4">
            {sueltas.map((pieza) => (
              <BloquesSVG
                key={pieza.id}
                programa={[pieza.bloque]}
                onBloqueClick={() => agregar(pieza)}
                className={estilosBloques.suelto}
                style={{ "--giro": pieza.giro } as CSSProperties}
                etiqueta={`Pieza suelta: ${textoDeBloque(pieza.bloque)}`}
              />
            ))}
            {sueltas.length === 0 && (
              <p className="m-0 text-[14px] text-gris">No quedan piezas sueltas.</p>
            )}
          </div>
        </section>

        <section aria-labelledby="programa-titulo">
          <h3 id="programa-titulo" className="m-0 text-[15px] font-semibold text-gris">
            Tu programa: toca un bloque para devolverlo
          </h3>
          <div className="mt-4 overflow-x-auto rounded-2xl bg-perla p-4">
            <BloquesSVG
              programa={programaArmado}
              marcas={marcas}
              deshabilitados={[0]}
              onBloqueClick={(indice) => quitar(indice - 1)}
              etiqueta="Programa armado"
            />
            {armado.length === 0 && (
              <p className="mt-3 mb-0 text-[14px] text-gris">
                Arma el programa debajo de «{textoDeBloque(sombrero)}». Sobran {DISTRACTORES.length}{" "}
                bloques.
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <BotonPixi
              type="button"
              tono="lima"
              disabled={armado.length === 0 || resultado === "exito"}
              onClick={comprobar}
            >
              Ejecutar
            </BotonPixi>
            <BotonPixi type="button" tono="blanco" onClick={reiniciar}>
              Reiniciar
            </BotonPixi>
          </div>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <MetaReto
          meta={meta}
          intentos={intentos}
          resultado={resultado}
          preguntaPausa={`¿Qué debería pasar primero después de «${textoDeBloque(sombrero)}»? Dilo antes de tocar.`}
          onReintentar={reiniciar}
        />
        <CajaAyudas
          retoSlug={reto.slug}
          pasoId="ordenar"
          pistas={reto.pistas.ordenar ?? []}
          examen={reto.examen}
        />
      </div>

      {resultado === "exito" && (
        <Reflexion
          retoSlug={reto.slug}
          pasoId="ordenar"
          bloques={programaArmado.map(textoDeBloque)}
          titulo="Reflexiona: tu plan y tus bloques"
        />
      )}
    </div>
  );
}
