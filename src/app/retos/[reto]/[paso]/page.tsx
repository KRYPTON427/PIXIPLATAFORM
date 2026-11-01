import { EsqueletoPaso } from "@/components/ui/Esqueleto/Pantallas";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Migas } from "@/components/panel/Migas/Migas";
import { ChipNivel } from "@/components/retos/ChipNivel";
import { MASCOTAS, PIXI_CARA } from "@/components/retos/mascotas";
import { PanelPaso } from "@/components/retos/Pasos/PanelPaso";
import { StepperPasos } from "@/components/retos/Pasos/StepperPasos";
import { esPasoId, obtenerPaso, PASOS, TOTAL_PASOS } from "@/lib/retos/pasos";
import { listarSlugs, obtenerReto } from "@/lib/retos/repositorio";
import { cn } from "@/lib/utils";
import styles from "../reto.module.css";

interface PasoPageProps {
  params: Promise<{ reto: string; paso: string }>;
}

export function generateStaticParams() {
  return listarSlugs().flatMap((reto) => PASOS.map((paso) => ({ reto, paso: paso.id })));
}

export async function generateMetadata({ params }: PasoPageProps): Promise<Metadata> {
  const { reto, paso } = await params;
  const datos = await obtenerReto(reto);
  const pasoDatos = obtenerPaso(paso);
  if (!datos || !pasoDatos) return { title: "Paso" };
  return { title: `${pasoDatos.titulo}: ${datos.reto.titulo}` };
}

async function ContenidoPaso({ params }: PasoPageProps) {
  const { reto: slug, paso: pasoId } = await params;
  if (!esPasoId(pasoId)) notFound();
  const datos = await obtenerReto(slug);
  const paso = obtenerPaso(pasoId);
  if (!datos || !paso) notFound();

  const { reto, progreso } = datos;
  const anterior = PASOS[paso.numero - 2];
  const siguiente = PASOS[paso.numero];

  return (
    <>
      <Migas
        items={[
          { label: "Retos", href: "/retos" },
          { label: reto.titulo, href: `/retos/${reto.slug}` },
          { label: `Paso ${paso.numero}: ${paso.titulo}` },
        ]}
      />
      <div className={styles.contenido}>
        <StepperPasos retoSlug={reto.slug} progreso={progreso} actual={paso.id} />

        <header className={styles.pasoCabecera}>
          <span className={styles.pasoMascota}>
            <Image src={MASCOTAS[paso.id]} alt="" />
          </span>
          <div>
            <span className={styles.pasoEtiqueta}>
              Paso {paso.numero} de {TOTAL_PASOS}
            </span>
            <h1 className="mt-1 mb-0 font-heading text-[clamp(26px,3vw,36px)] leading-[1.05] font-semibold tracking-[-0.6px] text-noche">
              {paso.titulo}
            </h1>
            <p className="mt-1 mb-0 text-[16px] text-[#3A3746]">{paso.resumen}</p>
          </div>
          <ChipNivel nivel={reto.nivel} className="ml-auto self-start" />
        </header>

        <div className={styles.pixiDice}>
          <Image src={PIXI_CARA} alt="" />
          <p className="m-0">
            <b>Pixi dice:</b> {paso.guia}
          </p>
        </div>

        {reto.recuerda[paso.id] && (
          <aside className="rounded-2xl bg-lima/35 px-5 py-4 text-[15px] leading-relaxed text-noche shadow-[0_0_0_1px_rgba(147,184,58,0.45)]">
            <b className="text-[#3F6B00]">Recuerda que…</b> {reto.recuerda[paso.id]}
          </aside>
        )}

        <section className={styles.panel} aria-label={`Actividad: ${paso.titulo}`}>
          <PanelPaso reto={reto} paso={paso} />
        </section>

        <nav className={styles.navegacion} aria-label="Pasos anterior y siguiente">
          {anterior ? (
            <Link href={`/retos/${reto.slug}/${anterior.id}`} className={styles.navBoton}>
              <FontAwesomeIcon icon={faArrowLeft} />
              {anterior.titulo}
            </Link>
          ) : (
            <Link href={`/retos/${reto.slug}`} className={styles.navBoton}>
              <FontAwesomeIcon icon={faArrowLeft} />
              Ver el reto
            </Link>
          )}
          {siguiente ? (
            <Link
              href={`/retos/${reto.slug}/${siguiente.id}`}
              className={cn(styles.navBoton, styles.navSiguiente)}
            >
              {siguiente.titulo}
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          ) : (
            <Link href="/retos" className={cn(styles.navBoton, styles.navSiguiente)}>
              Volver a mis retos
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}

export default function PasoPage({ params }: PasoPageProps) {
  return (
    <Suspense fallback={<EsqueletoPaso />}>
      <ContenidoPaso params={params} />
    </Suspense>
  );
}
