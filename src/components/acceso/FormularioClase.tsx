"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDesktop } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useState, type FormEvent } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { OtpInput, type OtpStatus } from "@/components/ui/otp-input";
import { useSesion } from "@/lib/retos/estado-local";
import type { Computador } from "@/lib/retos/types";
import { useValorCliente } from "@/lib/hooks/useValorCliente";
import { useComputadores, type ClaseComputadores } from "@/lib/retos/computadores";
import { cn } from "@/lib/utils";

const LARGO_CODIGO = 6;

const CAMPO =
  "block h-11 w-full rounded-xl border border-border bg-perla px-4 text-[15px] text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/70 focus:border-morado focus:ring-[3px] focus:ring-morado/25";

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

interface FormularioClaseProps {
  /** Clases del docente con sus computadores. El código escrito elige la clase. */
  clases: ClaseComputadores[];
}

/**
 * Unión de una pareja a su clase: código y computador en el que trabajan.
 * La lista se autocompleta con los nombres que puso el docente; solo el
 * docente puede cambiar una pareja.
 */
function leerCodigoInicial(): string {
  const delEnlace = new URLSearchParams(window.location.search).get("codigo");
  let anterior = "";
  try {
    anterior = window.localStorage.getItem("pixi-code:ultimo-codigo") ?? "";
  } catch {
    anterior = "";
  }
  return (delEnlace ?? anterior).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, LARGO_CODIGO);
}

export function FormularioClase({ clases: clasesBase }: FormularioClaseProps) {
  const clases = useClasesDocente(clasesBase);
  const router = useRouter();
  const baseId = useId();
  const { iniciar } = useSesion();

  /* Si llegan con el enlace de invitación (?codigo=…) o ya entraron antes en este equipo, el código aparece escrito. */
  const codigoInicial = useValorCliente(leerCodigoInicial, "");
  const [escrito, setCodigo] = useState<string | null>(null);
  const codigo = escrito ?? codigoInicial;
  const [estadoCodigo, setEstadoCodigo] = useState<OtpStatus>("idle");
  const [busqueda, setBusqueda] = useState("");
  const [computador, setComputador] = useState<Computador | null>(null);
  const [listaAbierta, setListaAbierta] = useState(false);
  const { deClase } = useComputadores(clases);
  const codigoCompleto = codigo.length === LARGO_CODIGO;
  const delCodigo = codigoCompleto ? deClase(codigo) : null;
  const nombreClase = delCodigo ? clases.find((c) => c.codigo.toUpperCase() === codigo.toUpperCase())?.nombre : undefined;
  /* Mientras escriben el código no se muestran nombres: así nadie ve listas de otras clases. */
  const computadores = useMemo(() => delCodigo ?? [], [delCodigo]);
  const codigoDesconocido = codigoCompleto && delCodigo === null;
  const [enviando, setEnviando] = useState(false);

  // Next conserva el estado de las páginas visitadas: al salir de esta, se reinicia el envío.
  useEffect(() => () => setEnviando(false), []);

  const coincidencias = useMemo(() => {
    const termino = normalizar(busqueda.trim());
    if (!termino) return computadores.slice(0, 5);
    return computadores
      .filter(
        (c) =>
          String(c.numero) === termino ||
          `computador ${c.numero}`.includes(termino) ||
          c.estudiantes.some((nombre) => normalizar(nombre).includes(termino)),
      )
      .slice(0, 5);
  }, [busqueda, computadores]);

  const listo = codigoCompleto && !codigoDesconocido && computador !== null;

  function elegir(c: Computador) {
    setComputador(c);
    setBusqueda(`Computador ${c.numero}`);
    setListaAbierta(false);
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!codigoCompleto || codigoDesconocido) {
      setEstadoCodigo("error");
      return;
    }
    if (!computador) return;
    setEstadoCodigo("success");
    setEnviando(true);
    iniciar({ clase: codigo, computador: computador.numero, pareja: computador.estudiantes });
    try {
      window.localStorage.setItem("pixi-code:ultimo-codigo", codigo);
    } catch {
      /* sin almacenamiento: la próxima vez lo escriben otra vez */
    }
    router.push("/retos");
  }

  const listaId = `${baseId}-computadores`;

  return (
    <form onSubmit={enviar} className="mt-5 space-y-4">
      <div>
        <p className="text-[14px] font-semibold text-noche">Código de la clase</p>
        <div className="mt-2 flex justify-center">
          <OtpInput
            length={LARGO_CODIGO}
            type="both"
            size="sm"
            autoFocus
            status={estadoCodigo}
            value={codigo}
            onChange={(valor) => {
              setCodigo(valor.toUpperCase());
              setComputador(null);
              setBusqueda("");
              if (estadoCodigo === "error") setEstadoCodigo("idle");
            }}
            slotClassName="uppercase font-heading"
            aria-label="Código de la clase"
          />
        </div>
        {codigo && (
          <p className="mt-1 text-center">
            <button
              type="button"
              onClick={() => {
                setCodigo("");
                setComputador(null);
                setBusqueda("");
              }}
              className="text-[12.5px] font-semibold text-gris underline underline-offset-4"
            >
              Borrar código
            </button>
          </p>
        )}
        {nombreClase && (
          <p role="status" className="mt-1.5 text-center text-[13px] font-semibold text-[#3F6B00]">
            Código de la {nombreClase}. Ahora busquen su computador.
          </p>
        )}
        {(estadoCodigo === "error" || codigoDesconocido) && (
          <p role="alert" className="mt-1.5 text-center text-[13px] font-semibold text-coral">
            {codigoDesconocido ? "Ese código no es de ninguna clase. Revísenlo con su docente." : "Faltan letras: el código tiene seis."}
          </p>
        )}
      </div>

      <div className="relative">
        <label htmlFor={`${baseId}-buscar`} className="text-[14px] font-semibold text-noche">
          ¿En qué computador están?
        </label>
        <div className="relative mt-1.5">
          <FontAwesomeIcon
            icon={faDesktop}
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gris"
          />
          <input
            id={`${baseId}-buscar`}
            type="text"
            role="combobox"
            aria-expanded={listaAbierta && computador === null}
            aria-controls={listaId}
            aria-autocomplete="list"
            autoComplete="off"
            value={busqueda}
            onFocus={() => setListaAbierta(true)}
            onBlur={() => window.setTimeout(() => setListaAbierta(false), 150)}
            onChange={(evento) => {
              setBusqueda(evento.target.value);
              setComputador(null);
              setListaAbierta(true);
            }}
            placeholder="Escribe el número o un nombre"
            className={cn(CAMPO, "pl-11")}
          />
        </div>
        {listaAbierta && computador === null && (
          <ul
            id={listaId}
            role="listbox"
            className="absolute z-10 mt-1.5 max-h-48 w-full overflow-y-auto rounded-xl bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(14,10,24,0.45),0_0_0_1px_rgba(14,10,24,0.06)]"
          >
            {coincidencias.length === 0 && (
              <li className="px-3 py-2 text-[14px] text-gris">
                No encontramos ese computador ni ese nombre.
              </li>
            )}
            {coincidencias.map((c) => (
              <li key={c.numero} role="option" aria-selected={false}>
                <button
                  type="button"
                  onMouseDown={(evento) => evento.preventDefault()}
                  onClick={() => elegir(c)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-lila-c focus-visible:bg-lila-c focus-visible:outline-none"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-perla text-[13px] font-bold text-noche">
                    {c.numero}
                  </span>
                  <span className="min-w-0">
                    <b className="block text-[14px] text-noche">Computador {c.numero}</b>
                    <span className="block truncate text-[13px] text-gris">
                      {c.estudiantes[0]} y {c.estudiantes[1]}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {computador && (
        <div className="rounded-2xl bg-perla p-4">
          <p className="m-0 text-[13px] font-semibold text-gris">
            Computador {computador.numero}
          </p>
          <p className="mt-1 mb-0 text-[16px] font-semibold text-noche">
            {computador.estudiantes[0]} y {computador.estudiantes[1]}
          </p>
          <p className="mt-2 mb-0 text-[13px] text-gris">
            ¿No es tu pareja? Pídele a tu docente que la cambie desde su panel.
          </p>
        </div>
      )}

      <BotonPixi type="submit" tono="lima" className="w-full" disabled={!listo || enviando}>
        {enviando ? "Entrando…" : "Ir a mi clase"}
      </BotonPixi>
    </form>
  );
}
