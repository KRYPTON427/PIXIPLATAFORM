import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Migas } from "@/components/panel/Migas/Migas";
import { TarjetasPasos } from "@/components/panel/TarjetasPasos/TarjetasPasos";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { ChipEstado } from "@/components/retos/ChipEstado";
import { ChipNivel } from "@/components/retos/ChipNivel";
import { PIXI_CARA } from "@/components/retos/mascotas";
import { PASOS, TOTAL_PASOS } from "@/lib/retos/pasos";
import { listarSlugs, obtenerReto } from "@/lib/retos/repositorio";
import { cn } from "@/lib/utils";
import styles from "./reto.module.css";

interface RetoPageProps {
  params: Promise<{ reto: string }>;
}

const NOMBRE_PLATAFORMA = { mblock: "mBlock", microbit: "micro:bit" } as const;

export function generateStaticParams() {
  return listarSlugs().map((reto) => ({ reto }));
}

export async function generateMetadata({ params }: RetoPageProps): Promise<Metadata> {
  const { reto } = await params;
  const datos = await obtenerReto(reto);
  return { title: datos?.reto.titulo ?? "Reto" };
}

export default async function RetoPage({ params }: RetoPageProps) {
  const { reto: slug } = await params;
  const datos = await obtenerReto(slug);
  if (!datos) notFound();

  const { reto, progreso } = datos;
  const pasoActual = PASOS[Math.min(progreso.pasoActual, TOTAL_PASOS) - 1];
  const terminado = progreso.estado === "listo";

  return (
    <>
      <Migas
        items={[
          { label: "Retos", href: "/retos" },
          { label: NOMBRE_PLATAFORMA[reto.plataforma] },
          { label: reto.titulo },
        ]}
      />
      <div className={styles.contenido}>
        <header className={styles.cabecera}>
          <div>
            <span className={styles.plataforma}>
              <span
                className={cn(
                  styles.plataformaIcono,
                  reto.plataforma === "mblock" ? styles.iconoM : styles.iconoU,
                )}
                aria-hidden="true"
              >
                {reto.plataforma === "mblock" ? "m" : "μ"}
              </span>
              {NOMBRE_PLATAFORMA[reto.plataforma]}
            </span>{" "}
            <ChipNivel nivel={reto.nivel} className="ml-2 align-middle" />
            <h1>{reto.titulo}</h1>
            <p>{reto.descripcion}</p>
          </div>

          <aside className={styles.resumen} aria-label="Tu avance en este reto">
            <div className={styles.resumenFila}>
              <span>Avance</span>
              <strong>
                {terminado ? "Completo" : `Paso ${progreso.pasoActual} de ${TOTAL_PASOS}`}
              </strong>
            </div>
            <div className={styles.resumenFila}>
              <span>Estado</span>
              <ChipEstado estado={progreso.estado} />
            </div>
            <div className={styles.resumenFila}>
              <span>Última vez</span>
              <strong>{progreso.actualizado}</strong>
            </div>
            <BotonPixi href={`/retos/${reto.slug}/${pasoActual.id}`} tono="morado" className="w-full">
                {terminado ? "Repasar el reto" : `Continuar: ${pasoActual.titulo}`}
                <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
              </BotonPixi>
          </aside>
        </header>

        <div className={styles.pixiDice}>
          <Image src={PIXI_CARA} alt="" />
          <p className="m-0">
            <b>Pixi dice:</b> {pasoActual.guia}
          </p>
        </div>

        <section aria-labelledby="pasos-reto-titulo">
          <h2 id="pasos-reto-titulo" className={styles.titulo}>
            Los 5 pasos
          </h2>
          <TarjetasPasos retoSlug={reto.slug} progreso={progreso} modo="cuadricula" />
        </section>
      </div>
    </>
  );
}
