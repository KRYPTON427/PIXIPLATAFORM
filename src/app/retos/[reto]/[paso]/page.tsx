import { EsqueletoPaso } from "@/components/ui/Esqueleto/Pantallas";
import { iAtras, Icono, iFlecha } from "@/components/ui/Icono";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Migas } from "@/components/panel/Migas/Migas";
import { PasoListo } from "@/components/retos/AvanceReto";
import { ChipNivel } from "@/components/retos/ChipNivel";
import { MASCOTAS, PIXI_CARA } from "@/components/retos/mascotas";
import { PanelPaso } from "@/components/retos/Pasos/PanelPaso";
import { StepperPasos } from "@/components/retos/Pasos/StepperPasos";
import { esPasoId, obtenerPaso, PASOS, TOTAL_PASOS } from "@/lib/retos/pasos";
import { listarSlugs, obtenerReto } from "@/lib/retos/repositorio";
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

  const { reto } = datos;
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
        <StepperPasos retoSlug={reto.slug} actual={paso.id} />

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
          <ChipNivel nivel={reto.nivel} className="ml-auto self-start max-sm:hidden" />
        </header>

        <div className="grid gap-3 lg:grid-cols-2">
        <div className={styles.pixiDice}>
          <Image src={PIXI_CARA} alt="" />
          <p className="m-0">
            <b>Pixi dice:</b> {paso.guia}
          </p>
        </div>

        {reto.recuerda[paso.id] && (
          <aside className="rounded-2xl bg-lima/35 px-5 py-4 text-[15px] leading-normal text-noche shadow-[0_0_0_1px_rgba(147,184,58,0.45)]">
            <b className="text-[#3F6B00]">Recuerda que…</b> {reto.recuerda[paso.id]}
          </aside>
        )}
        </div>

        <section className={styles.panel} aria-label={`Actividad: ${paso.titulo}`}>
          <PanelPaso reto={reto} paso={paso} />
        </section>

        <PasoListo slug={reto.slug} pasoId={paso.id} />

        <nav className={styles.navegacion} aria-label="Pasos anterior y siguiente">
          {anterior ? (
            <Link href={`/retos/${reto.slug}/${anterior.id}`} className={styles.navBoton}>
              <Icono icono={iAtras} />
              {anterior.titulo}
            </Link>
          ) : (
            <Link href={`/retos/${reto.slug}`} className={styles.navBoton}>
              <Icono icono={iAtras} />
              Ver el reto
            </Link>
          )}
          {siguiente ? (
            <Link
              href={`/retos/${reto.slug}/${siguiente.id}`}
              className={styles.navBoton}
            >
              {siguiente.titulo}
              <Icono icono={iFlecha} />
            </Link>
          ) : (
            <Link href="/retos" className={styles.navBoton}>
              Volver a mis retos
              <Icono icono={iFlecha} />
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
