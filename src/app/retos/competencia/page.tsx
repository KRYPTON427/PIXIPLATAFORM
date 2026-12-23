import type { Metadata } from "next";
import { Migas } from "@/components/panel/Migas/Migas";
import { Competencia } from "@/components/panel/Ranking/Competencia";

export const metadata: Metadata = {
  title: "Competencia",
};

export default function CompetenciaPage() {
  return (
    <>
      <Migas items={[{ label: "Mis retos", href: "/retos" }, { label: "Competencia" }]} />
      <div className="mx-auto max-w-[860px] px-[clamp(16px,3vw,40px)] py-6">
        <h1 className="m-0 mb-5 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Competencia de PixiPoints</h1>
        <Competencia />
      </div>
    </>
  );
}
