import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Fragment } from "react";

export interface Miga {
  label: string;
  href?: string;
  /** Flecha de menú junto al texto (como «mBlock ⌄» en la guía). */
  menu?: boolean;
  /** Cifra en una pastilla, como «Actividad reciente 12». */
  chip?: number;
}

interface MigasProps {
  items: Miga[];
}

/** Ruta de navegación: Retos / mBlock / Tecla F. */
export function Migas({ items }: MigasProps) {
  return (
    <nav
      aria-label="Ruta"
      className="relative flex flex-wrap items-center gap-2.5 border-b border-[#ECEBF1] px-7 py-4 text-[16px] text-[#4A4658] max-sm:px-4"
    >
      {items.map((item, index) => {
        const ultimo = index === items.length - 1;
        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && (
              <span aria-hidden="true" className="text-[#B9B4C8]">
                /
              </span>
            )}
            {item.href && !ultimo ? (
              <Link href={item.href} className="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-noche">
                {item.label}
                {item.menu && <FontAwesomeIcon icon={faChevronDown} className="size-3" />}
              </Link>
            ) : (
              <span
                className={ultimo ? "inline-flex items-center gap-1.5 font-semibold text-noche" : "inline-flex items-center gap-1.5"}
                aria-current={ultimo ? "page" : undefined}
              >
                {item.label}
                {item.menu && <FontAwesomeIcon icon={faChevronDown} className="size-3" />}
              </span>
            )}
            {item.chip !== undefined && (
              <span className="rounded-lg bg-[#ECEAF2] px-2 py-0.5 text-[13px] text-[#3A3746]">{item.chip}</span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
