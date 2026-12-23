import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Migas } from "@/components/panel/Migas/Migas";
import { ChipNivel } from "@/components/retos/ChipNivel";
import { PasosReto, ResumenReto } from "@/components/retos/AvanceReto";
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

  const { reto } = datos;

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

          <ResumenReto slug={reto.slug} />
        </header>

        <PasosReto slug={reto.slug} />
      </div>
    </>
  );
}
