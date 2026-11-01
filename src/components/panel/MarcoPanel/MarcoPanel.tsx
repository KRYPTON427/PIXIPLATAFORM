"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesLeft, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { createContext, useContext, useState, type ReactNode } from "react";
import { sonar } from "@/lib/sonidos";

interface ContextoMarco {
  plegada: boolean;
  alternar: () => void;
  /** En el celular la barra lateral es un cajón que se abre con el botón de menú. */
  menuAbierto: boolean;
  alternarMenu: () => void;
}

const Contexto = createContext<ContextoMarco | null>(null);

/** Estado de la barra lateral: plegada deja más espacio al contenido de la actividad. */
export function useMarcoPanel() {
  return useContext(Contexto);
}

interface MarcoPanelProps {
  className: string;
  children: ReactNode;
}

/** Contenedor del panel (riel, barra lateral y contenido) que puede plegar la barra lateral. */
export function MarcoPanel({ className, children }: MarcoPanelProps) {
  const [plegada, setPlegada] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <Contexto.Provider
      value={{
        plegada,
        alternar: () => {
          sonar(plegada ? "desplegar" : "plegar");
          setPlegada(!plegada);
        },
        menuAbierto,
        alternarMenu: () => setMenuAbierto((v) => !v),
      }}
    >
      <div
        className={className}
        data-plegada={plegada || undefined}
        data-menu={menuAbierto || undefined}
        onClickCapture={(evento) => {
          /* En el celular, al tocar un enlace del cajón, el cajón se cierra. */
          if (menuAbierto && (evento.target as HTMLElement).closest("aside a, aside [data-cierra-menu]")) setMenuAbierto(false);
        }}
      >
        {children}
      </div>
    </Contexto.Provider>
  );
}

/** Botón «« de la barra lateral: la pliega para dar más espacio a la actividad. */
export function BotonPlegar({ className }: { className: string }) {
  const marco = useMarcoPanel();
  return (
    <button
      type="button"
      className={className}
      onClick={marco?.alternar}
      aria-label="Plegar la barra lateral"
      aria-expanded={!marco?.plegada}
    >
      <FontAwesomeIcon icon={faAnglesLeft} />
    </button>
  );
}

/** Botón de menú del celular: abre y cierra la barra lateral como un cajón. */
export function BotonMenu({ className }: { className: string }) {
  const marco = useMarcoPanel();
  return (
    <button
      type="button"
      className={className}
      onClick={marco?.alternarMenu}
      aria-expanded={marco?.menuAbierto}
      aria-label={marco?.menuAbierto ? "Cerrar el menú" : "Abrir el menú"}
    >
      <FontAwesomeIcon icon={marco?.menuAbierto ? faXmark : faBars} />
    </button>
  );
}
