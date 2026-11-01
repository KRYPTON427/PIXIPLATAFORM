import type { Metadata } from "next";
import { Suspense } from "react";
import { PresentarExamen } from "@/components/panel/Examenes/PresentarExamen";
import { Migas } from "@/components/panel/Migas/Migas";
import { EsqueletoPaso } from "@/components/ui/Esqueleto/Pantallas";

export const metadata: Metadata = {
  title: "Examen",
};

interface ExamenPageProps {
  params: Promise<{ id: string }>;
}

async function Contenido({ params }: ExamenPageProps) {
  const { id } = await params;
  return <PresentarExamen id={id} />;
}

export default function ExamenPage({ params }: ExamenPageProps) {
  return (
    <>
      <Migas items={[{ label: "Mis retos", href: "/retos" }, { label: "Examen" }]} />
      <div className="mx-auto max-w-[820px] px-[clamp(16px,3vw,40px)] py-6">
        <Suspense fallback={<EsqueletoPaso />}>
          <Contenido params={params} />
        </Suspense>
      </div>
    </>
  );
}
