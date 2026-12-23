"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icono, iFlecha } from "@/components/ui/Icono";
import { TarjetaPaso } from "@/components/panel/TarjetasPasos/TarjetaPaso";
import tarjetas from "@/components/panel/TarjetasPasos/TarjetasPasos.module.css";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { ChipEstado } from "@/components/retos/ChipEstado";
import { PIXI_CARA } from "@/components/retos/mascotas";
import { estadoDelPaso, PASOS, TOTAL_PASOS } from "@/lib/retos/pasos";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { useProgresoReto } from "@/lib/retos/progreso";
import styles from "@/app/retos/[reto]/reto.module.css";

/** Cuadro con el avance de la pareja en el reto y el botón para seguir. */
export function ResumenReto({ slug }: { slug: string }) {
  const progreso = useProgresoReto(slug);
  const paso = PASOS[progreso.pasoActual - 1];

  return (
    <aside className={styles.resumen} aria-label="Su avance en este reto">
      <div className={styles.resumenFila}>
        <span>Pasos terminados</span>
        <strong>
          {progreso.completados.length} de {TOTAL_PASOS}
        </strong>
      </div>
      <div className={styles.resumenFila}>
        <span>Estado</span>
        <ChipEstado estado={progreso.estado} />
      </div>
      <BotonPixi href={`/retos/${slug}/${progreso.estado === "listo" ? PASOS[0].id : paso.id}`} tono="lima" className="w-full">
        {progreso.estado === "listo" ? "Repasar el reto" : `${progreso.estado === "nuevo" ? "Empezar" : "Continuar"}: ${paso.titulo}`}
        <Icono icono={iFlecha} className="size-4" />
      </BotonPixi>
    </aside>
  );
}

/** Lo que dice Pixi del paso que sigue y las tarjetas de los cinco pasos. */
export function PasosReto({ slug }: { slug: string }) {
  const progreso = useProgresoReto(slug);

  return (
    <>
      <div className={styles.pixiDice}>
        <Image src={PIXI_CARA} alt="" />
        <p className="m-0">
          <b>Pixi dice:</b>{" "}
          {progreso.estado === "listo"
            ? "¡Terminaron los cinco pasos! Pueden repasar el que quieran."
            : PASOS[progreso.pasoActual - 1].guia}
        </p>
      </div>
      <section aria-labelledby="pasos-reto-titulo">
        <h2 id="pasos-reto-titulo" className={styles.titulo}>
          Los 5 pasos
        </h2>
        <div className={tarjetas.cuadricula}>
          {PASOS.map((paso) => (
            <TarjetaPaso key={paso.id} paso={paso} estado={estadoDelPaso(paso, progreso)} href={`/retos/${slug}/${paso.id}`} />
          ))}
        </div>
      </section>
    </>
  );
}

const CON_REFLEXION = ["ordenar", "encontrar-error", "construir"];

/** Al terminar un paso: celebra y ofrece una sola acción, seguir con el que falta. */
export function PasoListo({ slug, pasoId }: { slug: string; pasoId: string }) {
  const progreso = useProgresoReto(slug);
  const [, , cargado] = useEstadoLocal();
  const hecho = progreso.completados.some((id) => id === pasoId);
  const caja = useRef<HTMLDivElement>(null);
  const antes = useRef<boolean | null>(null);

  /* Al terminarlo ahora mismo, el aviso queda a la vista. Si sigue la reflexión, primero reflexionan. */
  useEffect(() => {
    if (!cargado) return;
    if (antes.current === false && hecho && !CON_REFLEXION.includes(pasoId)) {
      caja.current?.scrollIntoView({ block: "center" });
    }
    antes.current = hecho;
  }, [cargado, hecho, pasoId]);

  if (!hecho) return null;
  const terminado = progreso.estado === "listo";
  const siguiente = PASOS[progreso.pasoActual - 1];

  return (
    <div ref={caja} role="status" className="flex flex-wrap items-center gap-4 rounded-3xl bg-noche p-5 text-white">
      <Image src={PIXI_CARA} alt="" className="h-12 w-auto shrink-0" />
      <p className="m-0 min-w-[200px] flex-1 text-[15px] text-[#DCD6EA]">
        <b className="block font-heading text-[22px] font-semibold text-lima">{terminado ? "¡Reto completo!" : "¡Paso listo!"}</b>
        {terminado ? "Primero pensaron, luego programaron." : `Ganaron 2 PixiPoints. Ahora sigue «${siguiente.titulo}».`}
      </p>
      <BotonPixi href={terminado ? "/retos" : `/retos/${slug}/${siguiente.id}`} tono="lima">
        {terminado ? "Elegir otro reto" : `Seguir con ${siguiente.titulo}`}
        <Icono icono={iFlecha} className="size-4" />
      </BotonPixi>
    </div>
  );
}
