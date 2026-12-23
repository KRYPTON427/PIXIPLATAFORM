"use client";

import { iCerrar, Icono, iGrafica, iTrofeo } from "@/components/ui/Icono";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nombresCortos, ordinal, useRanking } from "@/lib/retos/ranking";
import { sonar } from "@/lib/sonidos";

const DURACION = 7000;

/**
 * Aviso de la competencia en cada reto: quién va arriba y cuánto les falta,
 * o que subieron de puesto cuando ganan PixiPoints.
 */
export function AvisoRanking() {
  const { ranking, mio } = useRanking();
  const ruta = usePathname();
  const [aviso, setAviso] = useState<{ titulo: string; texto: string; subio: boolean } | null>(null);
  const puestoAnterior = useRef<number | null>(null);
  const puntosAnteriores = useRef<number | null>(null);
  /** El aviso de «quién va arriba» sale una sola vez por visita, para no distraer en cada paso. */
  const yaAvisado = useRef(false);
  const firma = mio ? `${mio.puesto}-${mio.pixiPoints}` : "";

  /* Al entrar a un reto: muestra quién va justo arriba de ellas. */
  useEffect(() => {
    if (yaAvisado.current || !mio || ranking[0].pixiPoints === 0 || !/^\/retos\/[^/]+/.test(ruta) || ruta.startsWith("/retos/nivel") || ruta.startsWith("/retos/examen")) return;
    const arriba = ranking[mio.puesto - 2];
    const lider = ranking[0];
    const id = window.setTimeout(() => {
      yaAvisado.current = true;
      setAviso(
        arriba
          ? {
              titulo: `El computador ${arriba.computador} va de ${ordinal(arriba.puesto)}`,
              texto: `${nombresCortos(arriba.pareja)} tienen ${arriba.pixiPoints} PixiPoints. Ustedes van de ${ordinal(mio.puesto)} con ${mio.pixiPoints}: les faltan ${arriba.pixiPoints - mio.pixiPoints + 1}.`,
              subio: false,
            }
          : {
              titulo: "¡Van de primeras!",
              texto: `Tienen ${lider.pixiPoints} PixiPoints. El computador ${ranking[1]?.computador ?? ""} viene detrás con ${ranking[1]?.pixiPoints ?? 0}.`,
              subio: false,
            },
      );
    }, 1200);
    return () => window.clearTimeout(id);
    // Al cambiar de página o cuando terminan de cargar los datos de la pareja.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruta, Boolean(mio)]);

  /* Cuando ganan PixiPoints: avisa si subieron de puesto. */
  useEffect(() => {
    if (!mio) return;
    const antes = puestoAnterior.current;
    const puntosAntes = puntosAnteriores.current;
    puestoAnterior.current = mio.puesto;
    puntosAnteriores.current = mio.pixiPoints;
    if (antes === null || puntosAntes === null) return;
    if (mio.puesto < antes) {
      sonar("premio");
      setAviso({
        titulo: `¡Subieron al ${ordinal(mio.puesto)} puesto!`,
        texto: `Ahora tienen ${mio.pixiPoints} PixiPoints.`,
        subio: true,
      });
    } else if (mio.pixiPoints > puntosAntes) {
      setAviso({ titulo: `+${mio.pixiPoints - puntosAntes} PixiPoints`, texto: `Siguen de ${ordinal(mio.puesto)}.`, subio: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firma]);

  useEffect(() => {
    if (!aviso) return;
    const id = window.setTimeout(() => setAviso(null), DURACION);
    return () => window.clearTimeout(id);
  }, [aviso]);

  return (
    <AnimatePresence>
      {aviso && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="fixed top-20 right-6 z-[45] flex w-[min(340px,calc(100vw-32px))] gap-3 rounded-2xl bg-noche p-4 text-white shadow-[0_24px_48px_-20px_rgba(14,10,24,0.7)]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lima text-noche">
            <Icono icono={aviso.subio ? iGrafica : iTrofeo} className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <b className="block text-[14.5px]">{aviso.titulo}</b>
            <p className="m-0 mt-0.5 text-[13px] leading-snug text-[#CFC9DE]">{aviso.texto}</p>
            <Link href="/retos/competencia" className="mt-1.5 inline-block text-[13px] font-semibold text-lima underline underline-offset-4">
              Ver la competencia
            </Link>
          </div>
          <button type="button" onClick={() => setAviso(null)} className="self-start text-[#CFC9DE]" aria-label="Cerrar aviso">
            <Icono icono={iCerrar} className="size-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
