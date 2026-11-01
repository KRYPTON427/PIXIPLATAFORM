"use client";

import { A11y, Keyboard, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { estadoDelPaso, PASOS } from "@/lib/retos/pasos";
import type { ProgresoReto } from "@/lib/retos/types";
import { TarjetaPaso } from "./TarjetaPaso";
import styles from "./TarjetasPasos.module.css";

interface TarjetasPasosProps {
  retoSlug: string;
  progreso: ProgresoReto;
  /** «carrusel» para el panel; «cuadricula» para la página del reto. */
  modo?: "carrusel" | "cuadricula";
}

/** Los cinco pasos de un reto como tarjetas; en el panel se deslizan con Swiper. */
export function TarjetasPasos({
  retoSlug,
  progreso,
  modo = "carrusel",
}: TarjetasPasosProps) {
  const tarjetas = PASOS.map((paso) => (
    <TarjetaPaso
      key={paso.id}
      paso={paso}
      estado={estadoDelPaso(paso, progreso)}
      href={`/retos/${retoSlug}/${paso.id}`}
    />
  ));

  if (modo === "cuadricula") {
    return <div className={styles.cuadricula}>{tarjetas}</div>;
  }

  return (
    <Swiper
      modules={[A11y, Keyboard, Mousewheel]}
      slidesPerView="auto"
      spaceBetween={16}
      grabCursor
      keyboard={{ enabled: true }}
      mousewheel={{ forceToAxis: true }}
      className={styles.carrusel}
    >
      {tarjetas.map((tarjeta, index) => (
        <SwiperSlide key={PASOS[index].id} className={styles.slide}>
          {tarjeta}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
