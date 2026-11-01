"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullhorn, faFileCircleCheck, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NotificationBell } from "@/components/ui/notification-bell";
import { useAhora } from "@/lib/hooks/useAhora";
import { useEstadoLocal, usePerfil } from "@/lib/retos/estado-local";
import { estadoDelExamen, fechaDelExamen, useExamenes } from "@/lib/retos/examenes";
import { abrirChatPixi, PUNTOS_DESAFIO, PUNTOS_RIESGO } from "@/lib/retos/puntos-extra";
import { sonar } from "@/lib/sonidos";
import styles from "./Riel.module.css";

interface Aviso {
  id: string;
  icono: typeof faFileCircleCheck;
  titulo: string;
  detalle: string;
  href?: string;
  accion?: () => void;
}

/**
 * Campana del riel con los avisos de la pareja: exámenes que programó el docente
 * y actividades nuevas de Pixi. Al entrar con un examen pendiente suena una vez.
 */
export function Notificaciones() {
  const { perfil, sesion } = usePerfil();
  const { deLaClase, resultadoDePareja, cargado } = useExamenes();
  const ahora = useAhora();
  const [abierto, setAbierto] = useState(false);
  const [estadoGlobal, actualizar] = useEstadoLocal();
  const raiz = useRef<HTMLDivElement>(null);

  const avisos: Aviso[] = [];
  if (sesion && ahora !== null) {
    for (const examen of deLaClase(sesion.clase)) {
      const estado = estadoDelExamen(examen, ahora);
      if (estado === "cerrado" || resultadoDePareja(examen.id)) continue;
      avisos.push({
        id: examen.id,
        icono: faFileCircleCheck,
        titulo: estado === "abierto" ? `Examen abierto: ${examen.titulo}` : `Nuevo examen: ${examen.titulo}`,
        detalle: estado === "abierto" ? "Pueden presentarlo ahora." : `Empieza el ${fechaDelExamen(examen.inicio)}.`,
        href: estado === "abierto" ? `/retos/examen/${examen.id}` : "/retos",
      });
    }
    const puntos = perfil.puntos ?? 0;
    if (puntos !== 0) {
      avisos.push({
        id: "pixi",
        icono: faWandMagicSparkles,
        titulo: puntos < 0 ? "Pixi: actividad para recuperar nota" : "Pixi: reto más difícil",
        detalle:
          puntos < 0
            ? `Pueden ganar ${PUNTOS_RIESGO} o perder ${PUNTOS_RIESGO} más.`
            : `Pueden ganar ${PUNTOS_DESAFIO} o perder ${PUNTOS_DESAFIO}.`,
        accion: abrirChatPixi,
      });
    }
  }

  const anuncio = estadoGlobal.admin?.config?.anuncio?.trim();
  if (anuncio) {
    avisos.unshift({ id: `anuncio-${anuncio.length}-${anuncio.slice(0, 12)}`, icono: faBullhorn, titulo: "Aviso de Pixi Code", detalle: anuncio });
  }
  const vistos = estadoGlobal.avisosVistos ?? [];
  const pendientes = avisos.filter((a) => !vistos.includes(a.id));

  function marcarVistos() {
    actualizar((g) => ({ ...g, avisosVistos: [...new Set([...(g.avisosVistos ?? []), ...avisos.map((a) => a.id)])].slice(-80) }));
  }

  const hayExamen = avisos.some((aviso) => aviso.id !== "pixi" && !aviso.id.startsWith("anuncio"));

  /* Suena una sola vez por sesión cuando entran y el docente programó un examen. */
  useEffect(() => {
    if (!cargado || !sesion || !hayExamen) return;
    const clave = `pixi-code:aviso-sonado:${sesion.iniciada}`;
    try {
      if (window.localStorage.getItem(clave)) return;
      window.localStorage.setItem(clave, "1");
    } catch {
      /* sin almacenamiento: suena igual */
    }
    sonar("premio");
  }, [cargado, sesion, hayExamen]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (evento: PointerEvent) => {
      if (!raiz.current?.contains(evento.target as Node)) setAbierto(false);
    };
    document.addEventListener("pointerdown", cerrar);
    return () => document.removeEventListener("pointerdown", cerrar);
  }, [abierto]);

  return (
    <div ref={raiz} className={styles.avisos}>
      <NotificationBell
        variant="count"
        color="violet"
        size={40}
        count={pendientes.length}
        onClick={() => setAbierto((actual) => !actual)}
        aria-expanded={abierto}
        aria-label={avisos.length === 1 ? "1 aviso" : `${avisos.length} avisos`}
      />
      <AnimatePresence>
        {abierto && (
          <motion.div
            className={styles.avisosPanel}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-label="Avisos"
          >
            <div className="flex items-baseline justify-between">
              <p className={styles.avisosTitulo}>Avisos</p>
              {pendientes.length > 0 && (
                <button type="button" onClick={marcarVistos} className="text-[12.5px] font-semibold text-morado-2 underline underline-offset-4">
                  Marcar como vistos
                </button>
              )}
            </div>
            {avisos.length === 0 ? (
              <p className={styles.avisosVacio}>No hay avisos nuevos.</p>
            ) : (
              <ul className={styles.avisosLista}>
                {avisos.map((aviso) => {
                  const contenido = (
                    <>
                      <span className={styles.avisoIcono}>
                        <FontAwesomeIcon icon={aviso.icono} />
                      </span>
                      <span>
                        <b>{aviso.titulo}</b>
                        <small>{aviso.detalle}</small>
                      </span>
                    </>
                  );
                  return (
                    <li key={aviso.id}>
                      {aviso.href ? (
                        <Link href={aviso.href} className={styles.avisoFila} onClick={() => setAbierto(false)}>
                          {contenido}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className={styles.avisoFila}
                          onClick={() => {
                            setAbierto(false);
                            aviso.accion?.();
                          }}
                        >
                          {contenido}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
