"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGaugeHigh, faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AVATARES, FONDOS, iniciales, LARGO_APODO } from "./avatares";
import { useSesion, usePerfil } from "@/lib/retos/estado-local";
import { infoNivel } from "@/lib/retos/niveles";
import { useRanking } from "@/lib/retos/ranking";
import { useVozPixi } from "@/lib/voz";
import { cn } from "@/lib/utils";

/** Círculo de perfil de la pareja con un menú para elegir avatar, ver o repetir su nivel y salir. */
export function PerfilPareja() {
  const { perfil, sesion, actualizarPerfil } = usePerfil();
  const { cerrar } = useSesion();
  const { mio } = useRanking();
  const voz = useVozPixi();
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const panelId = useId();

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

  if (!sesion) {
    return (
      <Link
        href="/unirse"
        className="inline-flex h-10 items-center rounded-full bg-noche px-4 text-[14px] font-semibold text-white"
      >
        Entrar a mi clase
      </Link>
    );
  }

  const avatar = AVATARES.find((opcion) => opcion.id === perfil.avatar);
  const fondo = FONDOS.find((opcion) => opcion.id === perfil.avatarFondo) ?? FONDOS[0];
  const nivel = perfil.nivel ? infoNivel(perfil.nivel) : null;

  return (
    <div ref={raiz} className="relative">
      <button
        type="button"
        onClick={() => setAbierto((valor) => !valor)}
        aria-expanded={abierto}
        aria-controls={panelId}
        aria-label={`Perfil de ${sesion.pareja[0]} y ${sesion.pareja[1]}`}
        style={{ background: fondo.color }}
        className={cn(
          "grid size-11 place-items-center overflow-hidden rounded-full font-heading text-[15px] font-semibold shadow-[0_0_0_3px_#fff] transition-transform hover:scale-105",
          fondo.id === "noche" ? "text-lima" : "text-morado-2",
        )}
      >
        {avatar ? <Image src={avatar.imagen} alt="" className="h-7 w-auto" /> : iniciales(sesion.pareja)}
      </button>

      <AnimatePresence>
        {abierto && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-[calc(100%+10px)] right-0 z-40 w-[320px] origin-top-right rounded-2xl bg-white p-4 shadow-[0_24px_48px_-16px_rgba(14,10,24,0.35),0_0_0_1px_rgba(14,10,24,0.06)]"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid size-16 shrink-0 place-items-center rounded-2xl"
                style={{ background: fondo.color }}
                aria-hidden="true"
              >
                {avatar ? (
                  <Image src={avatar.imagen} alt="" className="h-10 w-auto" />
                ) : (
                  <b className={cn("font-heading text-[20px]", fondo.id === "noche" ? "text-lima" : "text-morado-2")}>
                    {iniciales(sesion.pareja)}
                  </b>
                )}
              </span>
              <div className="min-w-0">
                {perfil.apodo && <p className="m-0 truncate font-heading text-[17px] font-semibold text-noche">{perfil.apodo}</p>}
                <p className="m-0 text-[14px] font-semibold text-noche">
                  {sesion.pareja[0]} y {sesion.pareja[1]}
                </p>
                <p className="m-0 text-[13px] text-gris">
                  Computador {sesion.computador}, clase {sesion.clase}
                </p>
              </div>
            </div>

            <label className="mt-4 block">
              <span className="mb-1.5 block text-[13px] font-semibold text-noche">Nombre del equipo</span>
              <input
                value={perfil.apodo ?? ""}
                maxLength={LARGO_APODO}
                onChange={(evento) => actualizarPerfil({ apodo: evento.target.value })}
                placeholder="Por ejemplo: Las Depuradoras"
                className="h-10 w-full rounded-xl bg-perla px-3 text-[14px] text-noche outline-none focus:shadow-[0_0_0_2px_var(--morado)]"
              />
            </label>

            <p className="mt-4 mb-2 text-[13px] font-semibold text-noche">Personaje</p>
            <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Avatar de la pareja">
              {AVATARES.map((opcion) => (
                <button
                  key={opcion.id}
                  type="button"
                  role="radio"
                  aria-checked={perfil.avatar === opcion.id}
                  aria-label={opcion.nombre}
                  onClick={() => actualizarPerfil({ avatar: opcion.id })}
                  style={{ background: fondo.color }}
                  className={cn(
                    "grid aspect-square place-items-center rounded-xl transition-colors",
                    perfil.avatar === opcion.id ? "ring-2 ring-morado" : "opacity-80 hover:opacity-100",
                  )}
                >
                  <Image src={opcion.imagen} alt="" className="h-6 w-auto" />
                </button>
              ))}
            </div>

            <p className="mt-4 mb-2 text-[13px] font-semibold text-noche">Color</p>
            <div className="flex gap-2" role="radiogroup" aria-label="Color del avatar">
              {FONDOS.map((opcion) => (
                <button
                  key={opcion.id}
                  type="button"
                  role="radio"
                  aria-checked={fondo.id === opcion.id}
                  aria-label={opcion.nombre}
                  title={opcion.nombre}
                  onClick={() => actualizarPerfil({ avatarFondo: opcion.id })}
                  style={{ background: opcion.color }}
                  className={cn(
                    "size-8 rounded-full shadow-[0_0_0_1px_rgba(14,10,24,0.12)] transition-transform hover:scale-110",
                    fondo.id === opcion.id && "ring-2 ring-morado ring-offset-2",
                  )}
                />
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-center">
              <span className="rounded-xl bg-noche px-2 py-2 text-white">
                <b className="block font-heading text-[18px] leading-none text-lima">{mio?.pixiPoints ?? 0}</b>
                <small className="text-[11.5px]">PixiPoints{mio ? `, ${mio.puesto}.º puesto` : ""}</small>
              </span>
              <span className="rounded-xl bg-perla px-2 py-2 text-noche">
                <b className="block font-heading text-[18px] leading-none">{perfil.grado ? `${perfil.grado}°` : "—"}</b>
                <small className="text-[11.5px] text-gris">Grado</small>
              </span>
            </div>
            <button
              type="button"
              onClick={voz.alternarSilencio}
              aria-pressed={!voz.silenciada}
              className="mt-2 flex w-full items-center justify-between rounded-xl bg-perla px-3 py-2 text-[13px] text-noche"
            >
              Voz y sonidos de Pixi
              <b className={voz.silenciada ? "text-gris" : "text-[#3F6B00]"}>{voz.silenciada ? "Apagados" : "Encendidos"}</b>
            </button>

            <div className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-perla px-3 py-2.5">
              <span className="text-[13px] text-noche">
                {nivel ? (
                  <>
                    Su nivel: <b>{nivel.nombre}</b>
                  </>
                ) : (
                  "Aún sin nivel"
                )}
              </span>
              <Link
                href="/retos/nivel"
                onClick={() => setAbierto(false)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-morado-2 underline underline-offset-4"
              >
                <FontAwesomeIcon icon={faGaugeHigh} className="size-3" />
                {nivel ? "Repetir prueba" : "Hacer prueba"}
              </Link>
            </div>

            <p className="mt-3 mb-0 text-[12px] text-gris">
              ¿No son estos nombres? Pídanle al docente que cambie la pareja de este computador.
            </p>

            <button
              type="button"
              onClick={() => {
                router.push("/");
                window.setTimeout(cerrar, 400);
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
