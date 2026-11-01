"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { motion, useReducedMotion } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { A11y, Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Tilt, TiltContent } from "@/components/animate-ui/primitives/effects/tilt";
import { Esqueleto } from "@/components/ui/Esqueleto/Esqueleto";
import { MASCOTAS, PIXI_CARA } from "@/components/retos/mascotas";
import styles from "./Testimonios.module.css";

interface Testimonio {
  nombre: string;
  rol: string;
  texto: string;
  fecha: string;
  avatar: StaticImageData;
  fondo: string;
}

/*
 * Opiniones de ejemplo para el diseño. Se reemplazarán por las que escriban
 * las estudiantes y docentes del Liceo cuando usen la plataforma.
 */
const TESTIMONIOS: Testimonio[] = [
  {
    nombre: "Pareja del computador 2",
    rol: "Estudiantes de 701",
    texto: "Antes armábamos bloques al azar. Con las cinco preguntas supimos qué hacer primero y nos salió a la segunda.",
    fecha: "Octubre de 2026",
    avatar: MASCOTAS.descomponer,
    fondo: "#E6E0FF",
  },
  {
    nombre: "Pareja del computador 5",
    rol: "Estudiantes de 702",
    texto: "Encontrar el error fue lo más difícil, pero cuando lo vimos entendimos por qué el gato se iba para atrás.",
    fecha: "Octubre de 2026",
    avatar: MASCOTAS["encontrar-error"],
    fondo: "#EAF6C9",
  },
  {
    nombre: "Docente de tecnología",
    rol: "Liceo Femenino Mercedes Nariño",
    texto: "Veo en qué paso está cada pareja y a quién se le acabaron las ayudas. Así sé a quién acercarme primero.",
    fecha: "Octubre de 2026",
    avatar: PIXI_CARA,
    fondo: "#FFE9DC",
  },
  {
    nombre: "Pareja del computador 7",
    rol: "Estudiantes de 701",
    texto: "Nos gusta que Pixi nos pregunte por qué funcionó. Ahora lo explicamos antes de mostrárselo al profe.",
    fecha: "Octubre de 2026",
    avatar: MASCOTAS.construir,
    fondo: "#E8F2FF",
  },
  {
    nombre: "Pareja del computador 3",
    rol: "Estudiantes de 702",
    texto: "Cuando se nos acabaron las ayudas hicimos el examen y recuperamos una. Valió la pena estudiar.",
    fecha: "Octubre de 2026",
    avatar: MASCOTAS.modificar,
    fondo: "#E6E0FF",
  },
];

/** Opiniones en carrusel, con flechas y puntos, arriba del pie de página. */
export function Testimonios() {
  const [anterior, setAnterior] = useState<HTMLButtonElement | null>(null);
  const [siguiente, setSiguiente] = useState<HTMLButtonElement | null>(null);
  const [puntos, setPuntos] = useState<HTMLDivElement | null>(null);
  const sinMovimiento = useReducedMotion();
  const aparecer = (retardo: number) =>
    sinMovimiento
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: retardo },
        };

  return (
    <section className={styles.seccion} aria-labelledby="testimonios-titulo">
      <motion.h2 id="testimonios-titulo" className={styles.titulo} {...aparecer(0)}>
        Lo que dicen
        <br />
        <span className={styles.resalte}>las estudiantes</span> de Pixi
      </motion.h2>
      <motion.p className={styles.sub} {...aparecer(0.1)}>
        Pensar antes de programar se nota en cómo resuelven los retos.
      </motion.p>

      <motion.div className={styles.carrusel} {...aparecer(0.2)}>
        <button ref={setAnterior} type="button" className={styles.flecha} aria-label="Opinión anterior">
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>

        {!(anterior && siguiente && puntos) && (
          <div className={styles.esqueletos} role="status" aria-label="Cargando opiniones">
            {[0, 1, 2].map((i) => (
              <div key={i} className={styles.tarjeta}>
                <div className={styles.autor}>
                  <Esqueleto ancho={48} alto={48} redondo />
                  <span className={styles.esqueletoNombre}>
                    <Esqueleto ancho="70%" />
                    <Esqueleto ancho="45%" alto={10} />
                  </span>
                </div>
                <Esqueleto ancho="95%" className={styles.esqueletoTexto} />
                <Esqueleto ancho="85%" />
                <Esqueleto ancho="60%" />
              </div>
            ))}
          </div>
        )}
        {anterior && siguiente && puntos && (
          <Swiper
            modules={[A11y, Autoplay, Keyboard, Navigation, Pagination]}
            loop
            speed={700}
            autoplay={sinMovimiento ? false : { delay: 3800, pauseOnMouseEnter: true, disableOnInteraction: false }}
            navigation={{ prevEl: anterior, nextEl: siguiente }}
            pagination={{
              el: puntos,
              clickable: true,
              bulletClass: styles.punto,
              bulletActiveClass: styles.puntoActivo,
            }}
            keyboard={{ enabled: true }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{ 700: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className={styles.swiper}
          >
            {TESTIMONIOS.map((t) => (
              <SwiperSlide key={t.nombre} className={styles.slide}>
                <Tilt maxTilt={6} className={styles.inclinar}>
                  <TiltContent className={styles.tarjeta}>
                  <figcaption className={styles.autor}>
                    <span className={styles.avatar} style={{ background: t.fondo }}>
                      <Image src={t.avatar} alt="" />
                    </span>
                    <span>
                      <b>{t.nombre}</b>
                      <small>{t.rol}</small>
                    </span>
                  </figcaption>
                  <blockquote className={styles.texto}>{t.texto}</blockquote>
                  <p className={styles.fecha}>{t.fecha}</p>
                  </TiltContent>
                </Tilt>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        <button ref={setSiguiente} type="button" className={styles.flecha} aria-label="Opinión siguiente">
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </motion.div>
      <div ref={setPuntos} className={styles.puntos} />
      <p className={styles.nota}>Opiniones de ejemplo mientras se recogen las de la clase.</p>
    </section>
  );
}
