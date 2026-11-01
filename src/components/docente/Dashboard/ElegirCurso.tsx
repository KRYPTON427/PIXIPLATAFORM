"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faDesktop, faPlus, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { CrearCurso } from "@/components/docente/Cursos/CrearCurso";
import { EsqueletoDocente } from "@/components/ui/Esqueleto/Pantallas";
import { CambioClase } from "@/components/panel/Lateral/CambioClase";
import { Folder } from "@/components/ui/folder-component";
import { useClasesDocente, useCursos } from "@/lib/retos/clases-docente";
import { useClaseActiva, usePerfilDocente } from "@/lib/retos/docente";
import { CLASES, DOCENTE } from "@/lib/retos/datos-ejemplo";
import type { Clase } from "@/lib/retos/types";
import { sonar } from "@/lib/sonidos";

/** Color de carpeta de cada curso, en orden. */
const COLORES = ["noche", "lima", "lila"] as const;

/**
 * Antes del panel, el docente elige qué curso quiere ver o crea uno nuevo.
 * Un docente nuevo empieza aquí sin cursos. Después, todo el panel muestra el curso elegido.
 */
export function ElegirCurso({ clases: clasesBase, children }: { clases: Clase[]; children: ReactNode }) {
  const clases = useClasesDocente(clasesBase);
  const { elegida, elegir } = useClaseActiva(clases);
  const { borrar, esCreada } = useCursos();
  const { perfil } = usePerfilDocente(DOCENTE);
  const router = useRouter();
  const [cambiando, setCambiando] = useState<string | null>(null);
  const [creando, setCreando] = useState(false);
  const [borrarCodigo, setBorrarCodigo] = useState<string | null>(null);

  /* Mientras se leen los datos del docente se muestra el esqueleto del panel, no una pantalla vacía. */
  if (elegida === null) return <EsqueletoDocente />;
  if (elegida && !cambiando) return <>{children}</>;

  const usados = [...CLASES.map((c) => c.codigo), ...clases.map((c) => c.codigo)];
  const sinCursos = clases.length === 0;

  function abrir(codigo: string, nombre: string) {
    sonar("desplegar");
    setCambiando(nombre);
    elegir(codigo);
    window.setTimeout(() => setCambiando(null), 900);
  }

  return (
    <>
      <CambioClase nombre={cambiando} />
      <section className="px-[clamp(16px,3vw,40px)] py-10" aria-labelledby="elegir-curso">
        <h2 id="elegir-curso" className="m-0 font-heading text-[clamp(28px,3vw,38px)] font-semibold tracking-tight text-noche">
          {sinCursos ? `Bienvenido, ${perfil.nombre.split(" ")[0]}. Creen su primer curso` : "¿Qué curso quieren ver?"}
        </h2>
        <p className="m-0 mt-1 max-w-[680px] text-[15px] text-[#3A3746]">
          {sinCursos
            ? "Cada curso tiene su propio código para que las estudiantes entren. Después suben el listado de parejas por computador."
            : "Elijan un curso o creen uno nuevo. Después pueden cambiarlo en «Mis clases», en la barra lateral."}
        </p>

        {(sinCursos || creando) && (
          <div className="mt-6 max-w-[640px]">
            <CrearCurso
              usados={usados}
              alCancelar={sinCursos ? undefined : () => setCreando(false)}
              alCrear={(curso) => {
                sonar("premio");
                setCreando(false);
                setCambiando(curso.nombre);
                router.push("/docente/parejas");
                window.setTimeout(() => setCambiando(null), 900);
              }}
            />
          </div>
        )}

        {!sinCursos && (
          <ul className="m-0 mt-6 grid list-none gap-5 p-0 sm:grid-cols-2 xl:grid-cols-3">
            {clases.map((clase, i) => (
              <li key={clase.codigo} className="relative">
                <button
                  type="button"
                  onClick={() => abrir(clase.codigo, clase.nombre)}
                  className="group flex h-full w-full flex-col items-center gap-3 rounded-3xl bg-white px-5 pt-8 pb-5 text-center shadow-[0_18px_36px_-26px_rgba(14,10,24,0.5),0_0_0_1px_rgba(14,10,24,0.06)] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_24px_44px_-24px_rgba(134,82,253,0.55),0_0_0_1.5px_rgba(134,82,253,0.35)]"
                >
                  <span className="pointer-events-none flex h-[190px] w-full items-end justify-center" aria-hidden="true">
                    <Folder color={COLORES[i % COLORES.length]} size="sm" className="pointer-events-auto" />
                  </span>
                  <span className="font-heading text-[26px] leading-none font-semibold text-noche">{clase.nombre}</span>
                  <span className="text-[14px] text-gris">{clase.grado}</span>
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-noche">
                    <FontAwesomeIcon icon={faDesktop} className="size-3.5" />
                    {clase.computadores.length === 1 ? "1 computador" : `${clase.computadores.length} computadores`}, código {clase.codigo}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-noche px-4 py-2 text-[13.5px] font-bold text-white transition-colors group-hover:bg-morado">
                    Ver este curso
                    <FontAwesomeIcon icon={faArrowRight} className="size-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
                {esCreada(clase.codigo) &&
                  (borrarCodigo === clase.codigo ? (
                    <div className="absolute top-3 right-3 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12.5px] shadow-[0_8px_20px_-10px_rgba(14,10,24,0.5)]">
                      ¿Borrar el curso?
                      <button type="button" className="font-bold text-coral" onClick={() => borrar(clase.codigo)}>
                        Sí
                      </button>
                      <button type="button" className="font-semibold text-gris" onClick={() => setBorrarCodigo(null)}>
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setBorrarCodigo(clase.codigo)}
                      className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-gris hover:bg-perla hover:text-coral"
                      aria-label={`Borrar ${clase.nombre}`}
                    >
                      <FontAwesomeIcon icon={faTrashCan} className="size-3.5" />
                    </button>
                  ))}
              </li>
            ))}
            {!creando && (
              <li>
                <button
                  type="button"
                  onClick={() => setCreando(true)}
                  className="flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[rgba(134,82,253,0.35)] text-morado-2 transition-colors hover:border-morado hover:bg-lila-c/50"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-lila-c">
                    <FontAwesomeIcon icon={faPlus} className="size-5" />
                  </span>
                  <b className="font-heading text-[22px] font-semibold">Crear un curso</b>
                  <span className="text-[13.5px] text-gris">Con su propio código y su listado</span>
                </button>
              </li>
            )}
          </ul>
        )}
      </section>
    </>
  );
}
