"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface ResultadoBusqueda {
  etiqueta: string;
  detalle?: string;
  href: string;
}

interface BuscadorProps {
  opciones: ResultadoBusqueda[];
  placeholder: string;
  /** «oscuro» para la barra lateral; «claro» para fondos blancos. */
  tono?: "claro" | "oscuro";
  className?: string;
}

const MAXIMO = 6;

/** Quita tildes y mayúsculas para que «pixi» encuentre «Pixí». */
const simple = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Campo de búsqueda con resultados debajo. Se navega con flechas y Enter. */
export function Buscador({ opciones, placeholder, tono = "claro", className }: BuscadorProps) {
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const lista = useId();

  const consulta = simple(texto.trim());
  const resultados = consulta
    ? opciones.filter((o) => simple(`${o.etiqueta} ${o.detalle ?? ""}`).includes(consulta)).slice(0, MAXIMO)
    : [];

  /* La tecla «/» lleva al buscador, como en otras plataformas. */
  useEffect(() => {
    if (tono !== "claro") return;
    const atajo = (e: KeyboardEvent) => {
      const destino = e.target as HTMLElement;
      if (e.key !== "/" || destino.closest("input, textarea, [contenteditable=true], .cm-editor")) return;
      e.preventDefault();
      raiz.current?.querySelector("input")?.focus();
    };
    document.addEventListener("keydown", atajo);
    return () => document.removeEventListener("keydown", atajo);
  }, [tono]);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (evento: PointerEvent) => {
      if (!raiz.current?.contains(evento.target as Node)) setAbierto(false);
    };
    document.addEventListener("pointerdown", fuera);
    return () => document.removeEventListener("pointerdown", fuera);
  }, [abierto]);

  const oscuro = tono === "oscuro";

  return (
    <div ref={raiz} className={cn("relative", className)} role="search">
      <label
        className={cn(
          "flex h-10 items-center gap-2.5 rounded-full px-3.5 text-[14px]",
          oscuro
            ? "bg-white/[0.06] text-[#EDEAF6] focus-within:bg-white/[0.1]"
            : "bg-white text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.1)] focus-within:shadow-[0_0_0_2px_var(--morado)]",
        )}
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} className={cn("size-3.5 shrink-0", oscuro ? "text-[#BFB9D0]" : "text-gris")} />
        <input
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            setActivo(0);
            setAbierto(true);
          }}
          onFocus={() => setAbierto(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActivo((i) => Math.min(i + 1, resultados.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActivo((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter" && resultados[activo]) {
              e.preventDefault();
              raiz.current?.querySelectorAll<HTMLAnchorElement>("[data-resultado]")[activo]?.click();
            } else if (e.key === "Escape") {
              setAbierto(false);
            }
          }}
          placeholder={tono === "claro" ? `${placeholder} (tecla /)` : placeholder}
          aria-label={placeholder}
          aria-expanded={abierto && consulta !== ""}
          aria-controls={lista}
          role="combobox"
          aria-autocomplete="list"
          className={cn(
            "min-w-0 flex-1 bg-transparent outline-none",
            oscuro ? "placeholder:text-[#BFB9D0]" : "placeholder:text-gris",
          )}
        />
      </label>

      {abierto && consulta !== "" && (
        <ul
          id={lista}
          role="listbox"
          className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 m-0 list-none rounded-2xl bg-white p-1.5 shadow-[0_24px_48px_-16px_rgba(14,10,24,0.35),0_0_0_1px_rgba(14,10,24,0.06)]"
        >
          {resultados.length === 0 ? (
            <li className="px-3 py-2 text-[13.5px] text-gris">No encontramos «{texto.trim()}».</li>
          ) : (
            resultados.map((resultado, i) => (
              <li key={`${resultado.href}-${resultado.etiqueta}`} role="option" aria-selected={i === activo}>
                <Link
                  href={resultado.href}
                  data-resultado
                  onClick={() => {
                    setAbierto(false);
                    setTexto("");
                  }}
                  onMouseEnter={() => setActivo(i)}
                  className={cn("block rounded-xl px-3 py-2", i === activo && "bg-lila-c")}
                >
                  <b className="block text-[14px] font-semibold text-noche">{resultado.etiqueta}</b>
                  {resultado.detalle && <small className="block text-[12.5px] text-gris">{resultado.detalle}</small>}
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
