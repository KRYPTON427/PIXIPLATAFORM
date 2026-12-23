import type { Metadata } from "next";
import { Migas } from "@/components/panel/Migas/Migas";
import { ListaActividadesPython } from "@/components/python/ListaActividadesPython";

export const metadata: Metadata = {
  title: "Python",
};

export default function PythonPage() {
  return (
    <>
      <Migas items={[{ label: "Mis retos", href: "/retos" }, { label: "Python" }]} />
      <div className="mx-auto max-w-[1100px] px-[clamp(16px,3vw,40px)] py-6">
        <h1 className="m-0 font-heading text-[30px] leading-tight font-semibold tracking-tight text-noche">Programar en Python</h1>
        <p className="m-0 mt-1 mb-6 max-w-[640px] text-[15px] text-[#3A3746]">
          Escriban código de verdad, ejecútenlo y miren qué pasa. Si algo falla, Pixi les explica el error en palabras
          sencillas y les marca la línea.
        </p>
        <ListaActividadesPython />
      </div>
    </>
  );
}
