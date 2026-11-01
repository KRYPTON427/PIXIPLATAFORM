import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";

export function CabeceraAcceso() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-8 max-sm:px-4">
      <Link href="/" className="rounded-lg" aria-label="Pixi Code, inicio">
        <PixiCodeLogo />
      </Link>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[15px] font-semibold text-noche/70 transition-colors hover:text-noche"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="size-3.5" />
        Volver al inicio
      </Link>
    </header>
  );
}
