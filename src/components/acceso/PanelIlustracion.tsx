import Image from "next/image";
import ladoDer from "@/assets/images/lado-der.png";
import { FrasesRotativas } from "./FrasesRotativas";

/** Panel ilustrado del acceso: una de las chicas de la Home y frases de Pixi que rotan. */
export function PanelIlustracion() {
  return (
    <aside className="relative hidden h-full max-h-[620px] min-h-0 flex-col items-center justify-end overflow-hidden rounded-[32px] bg-[#F1EDFF] px-10 pt-10 lg:flex">
      <FrasesRotativas />
      <Image
        src={ladoDer}
        alt=""
        aria-hidden="true"
        priority
        className="h-[72%] w-auto object-contain object-bottom"
      />
    </aside>
  );
}
