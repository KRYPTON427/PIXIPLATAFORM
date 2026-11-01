"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Si algo falla en una página, se explica sin tecnicismos y se puede intentar otra vez. */
export default function ErrorDePagina({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-[60svh] place-items-center px-5 py-10">
      <div className="max-w-[520px] text-center">
        <p className="m-0 font-mono text-[14px] font-semibold text-morado-2">Algo no salió bien</p>
        <h1 className="m-0 mt-2 font-heading text-[34px] leading-tight font-semibold tracking-tight text-noche">
          Pixi encontró un error en esta página
        </h1>
        <p className="m-0 mt-3 text-[15px] text-[#3A3746]">Su progreso está guardado. Intenten de nuevo o vuelvan al inicio.</p>
        {error.digest && <p className="m-0 mt-2 text-[12px] text-gris">Código del error: {error.digest}</p>}
        <div className="mt-6 flex justify-center gap-3 text-[15px] font-semibold">
          <button type="button" onClick={reset} className="rounded-full bg-noche px-5 py-2.5 text-white">
            Intentar de nuevo
          </button>
          <Link href="/" className="rounded-full bg-lila-c px-5 py-2.5 text-morado-2">
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
