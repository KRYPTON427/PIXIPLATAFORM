import type { Metadata } from "next";
import { Migas } from "@/components/panel/Migas/Migas";
import { EntornoPython } from "@/components/python/EntornoPython";

export const metadata: Metadata = {
  title: "Espacio libre de Python",
};

export default function PythonLibrePage() {
  return (
    <>
      <Migas
        items={[
          { label: "Mis retos", href: "/retos" },
          { label: "Python", href: "/retos/python" },
          { label: "Espacio libre" },
        ]}
      />
      <div className="px-[clamp(16px,3vw,40px)] py-6">
        <h1 className="m-0 mb-4 font-heading text-[28px] leading-tight font-semibold tracking-tight text-noche">Espacio libre</h1>
        <EntornoPython />
      </div>
    </>
  );
}
