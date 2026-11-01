import Image from "next/image";
import Link from "next/link";
import chicaDulce from "@/assets/images/chica-dulce.png";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";

/** Página 404 propia: la ruta no existe y Pixi ofrece caminos para volver. */
export default function NoEncontrada() {
  return (
    <main className="grid min-h-svh place-items-center bg-white px-5 py-10">
      <div className="grid w-full max-w-[880px] items-center gap-8 md:grid-cols-[1fr_260px]">
        <div>
          <PixiCodeLogo />
          <p className="m-0 mt-8 font-mono text-[15px] font-semibold text-morado-2">Error 404</p>
          <h1 className="m-0 mt-1 font-heading text-[clamp(32px,4.5vw,52px)] leading-none font-semibold tracking-tight text-noche">
            Esta página no existe
          </h1>
          <p className="m-0 mt-3 max-w-[460px] text-[16px] text-[#3A3746]">
            Puede que el enlace esté mal escrito o que la página ya no esté. Como en un programa con un bug: revisemos el
            camino.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-[15px] font-semibold">
            <Link href="/" className="rounded-full bg-noche px-5 py-2.5 text-white">
              Ir al inicio
            </Link>
            <Link href="/retos" className="rounded-full bg-lila-c px-5 py-2.5 text-morado-2">
              Mis retos
            </Link>
            <Link href="/unirse" className="rounded-full px-5 py-2.5 text-noche underline underline-offset-4">
              Unirme a una clase
            </Link>
          </div>
        </div>
        <Image src={chicaDulce} alt="" className="mx-auto h-auto w-[230px]" priority />
      </div>
    </main>
  );
}
