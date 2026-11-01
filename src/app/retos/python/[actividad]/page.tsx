import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EsqueletoPaso } from "@/components/ui/Esqueleto/Pantallas";
import { Migas } from "@/components/panel/Migas/Migas";
import { EntornoPython } from "@/components/python/EntornoPython";
import { ACTIVIDADES_PYTHON, actividadPython } from "@/lib/python/actividades";

interface ActividadPageProps {
  params: Promise<{ actividad: string }>;
}

export function generateStaticParams() {
  return ACTIVIDADES_PYTHON.map((a) => ({ actividad: a.id }));
}

export async function generateMetadata({ params }: ActividadPageProps): Promise<Metadata> {
  const { actividad } = await params;
  return { title: actividadPython(actividad)?.titulo ?? "Python" };
}

export default function ActividadPythonPage({ params }: ActividadPageProps) {
  return (
    <Suspense fallback={<EsqueletoPaso />}>
      <ContenidoActividad params={params} />
    </Suspense>
  );
}

async function ContenidoActividad({ params }: ActividadPageProps) {
  const { actividad: id } = await params;
  const actividad = actividadPython(id);
  if (!actividad) notFound();

  const indice = ACTIVIDADES_PYTHON.findIndex((a) => a.id === id);
  const anterior = ACTIVIDADES_PYTHON[indice - 1];
  const siguiente = ACTIVIDADES_PYTHON[indice + 1];
  const enlace =
    "inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.1)] hover:shadow-[0_0_0_1.5px_var(--morado)]";

  return (
    <>
      <Migas
        items={[
          { label: "Mis retos", href: "/retos" },
          { label: "Python", href: "/retos/python" },
          { label: actividad.titulo },
        ]}
      />
      <div className="px-[clamp(16px,3vw,40px)] py-6">
        <EntornoPython key={actividad.id} actividad={actividad} />
        <nav className="mt-5 flex flex-wrap justify-between gap-3" aria-label="Otras actividades">
          {anterior ? (
            <Link href={`/retos/python/${anterior.id}`} className={enlace}>
              <FontAwesomeIcon icon={faArrowLeft} className="size-3" />
              {anterior.titulo}
            </Link>
          ) : (
            <span />
          )}
          {siguiente && (
            <Link href={`/retos/python/${siguiente.id}`} className={enlace}>
              {siguiente.titulo}
              <FontAwesomeIcon icon={faArrowRight} className="size-3" />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
