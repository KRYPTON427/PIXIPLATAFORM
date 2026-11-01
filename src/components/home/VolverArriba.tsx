"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

/** Botón para volver arriba que aparece al bajar por la Home. */
export function VolverArriba() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const revisar = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Volver arriba"
      className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-noche text-lima shadow-[0_12px_24px_-10px_rgba(14,10,24,0.6)] transition-transform hover:-translate-y-1"
    >
      <FontAwesomeIcon icon={faArrowUp} className="size-4" />
    </button>
  );
}
