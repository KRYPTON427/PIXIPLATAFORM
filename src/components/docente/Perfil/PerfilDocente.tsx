"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAhora } from "@/lib/hooks/useAhora";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { COLORES_DOCENTE, usePerfilDocente } from "@/lib/retos/docente";
import { useSesionDocente } from "@/lib/retos/estado-local";
import type { Docente } from "@/lib/retos/types";
import { cn } from "@/lib/utils";

const LARGO = 60;
const campo =
  "h-10 w-full rounded-xl bg-perla px-3 text-[14px] text-noche outline-none focus:shadow-[0_0_0_2px_var(--morado)]";

function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

/** Círculo del docente con un menú para editar su nombre, institución, área y color. */
export function PerfilDocente({ docente }: { docente: Docente }) {
  const { perfil, editar, editado } = usePerfilDocente(docente);
  const [abierto, setAbierto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { salir } = useSesionDocente();
  const config = useConfigPlataforma();

  useEffect(() => {
    if (!abierto) return;
    const fuera = (evento: PointerEvent) => {
      if (!raiz.current?.contains(evento.target as Node)) setAbierto(false);
    };
    const escape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", escape);
    };
  }, [abierto]);

  return (
    <div ref={raiz} className="relative">
      <button
        type="button"
        onClick={() => setAbierto((valor) => !valor)}
        aria-expanded={abierto}
        aria-label={`Perfil de ${perfil.nombre}`}
        style={{ background: perfil.color.fondo, color: perfil.color.tinta }}
        className="grid size-11 place-items-center rounded-full font-heading text-[15px] font-semibold shadow-[0_0_0_3px_#fff] transition-transform hover:scale-105"
      >
        {iniciales(perfil.nombre)}
      </button>

      <AnimatePresence>
        {abierto && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            role="dialog"
            aria-label="Editar perfil del docente"
            className="absolute top-[calc(100%+10px)] right-0 z-40 w-[320px] origin-top-right rounded-2xl bg-white p-4 shadow-[0_24px_48px_-16px_rgba(14,10,24,0.35),0_0_0_1px_rgba(14,10,24,0.06)]"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid size-14 shrink-0 place-items-center rounded-2xl font-heading text-[20px] font-semibold"
                style={{ background: perfil.color.fondo, color: perfil.color.tinta }}
                aria-hidden="true"
              >
                {iniciales(perfil.nombre)}
              </span>
              <div className="min-w-0">
                <p className="m-0 truncate text-[15px] font-semibold text-noche">{perfil.nombre}</p>
                <p className="m-0 truncate text-[13px] text-gris">{perfil.area}</p>
              </div>
            </div>

            <label className="mt-4 block">
              <span className="mb-1.5 block text-[13px] font-semibold text-noche">Nombre</span>
              <input
                className={campo}
                maxLength={LARGO}
                value={editado.nombre ?? perfil.nombre}
                onChange={(e) => editar({ nombre: e.target.value })}
              />
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-[13px] font-semibold text-noche">Institución</span>
              <input
                className={campo}
                maxLength={LARGO}
                value={editado.institucion ?? perfil.institucion}
                onChange={(e) => editar({ institucion: e.target.value })}
              />
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-[13px] font-semibold text-noche">Área</span>
              <input
                className={campo}
                maxLength={LARGO}
                value={editado.area ?? perfil.area}
                onChange={(e) => editar({ area: e.target.value })}
              />
            </label>

            <p className="mt-3 mb-2 text-[13px] font-semibold text-noche">Color</p>
            <div className="flex gap-2" role="radiogroup" aria-label="Color del avatar">
              {COLORES_DOCENTE.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  role="radio"
                  aria-checked={perfil.color.id === color.id}
                  aria-label={color.id}
                  onClick={() => editar({ color: color.id })}
                  style={{ background: color.fondo }}
                  className={cn(
                    "size-8 rounded-full shadow-[0_0_0_1px_rgba(14,10,24,0.12)] transition-transform hover:scale-110",
                    perfil.color.id === color.id && "ring-2 ring-morado ring-offset-2",
                  )}
                />
              ))}
            </div>

            <p className="mt-3 mb-0 text-[12px] text-gris">
              Los cambios se guardan solos. ¿Ayuda? <a href={`mailto:${config.correoSoporte}`} className="font-semibold text-morado-2 underline">{config.correoSoporte}</a>
            </p>

            <button
              type="button"
              onClick={() => {
                router.push("/");
                window.setTimeout(salir, 400);
              }}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-[14px] font-semibold text-noche transition-colors hover:bg-perla"
            >
              <FontAwesomeIcon icon={faRightFromBracket} className="size-3.5" />
              Salir
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Nombre e institución del docente en la barra lateral, con lo que haya editado. */
export function NombreDocente({ docente, className }: { docente: Docente; className?: string }) {
  const { perfil } = usePerfilDocente(docente);
  return (
    <p className={className}>
      <b>{perfil.nombre}</b>
      {perfil.institucion}
    </p>
  );
}

/** «Hola, …» del panel docente con el nombre editado. */
export function SaludoDocente({ docente }: { docente: Docente }) {
  const { perfil } = usePerfilDocente(docente);
  const ahora = useAhora();
  const hora = ahora === null ? null : new Date(ahora).getHours();
  const saludo = hora === null ? "Hola" : hora < 12 ? "Buenos días" : hora < 19 ? "Buenas tardes" : "Buenas noches";
  return (
    <>
      {saludo}, {perfil.nombre.split(" ")[0]}
    </>
  );
}
