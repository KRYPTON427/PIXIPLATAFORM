import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./BotonPixi.module.css";

export type TonoBoton = "lima" | "morado" | "noche" | "blanco";

type BotonPixiProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tono?: TonoBoton;
  children: ReactNode;
  /** Si se indica, el botón es un enlace. */
  href?: string;
};

/**
 * Botón de Pixi Code con el relieve de «Botón aprender»:
 * base de color más oscuro, se eleva al pasar el cursor y se hunde al pulsar.
 */
export function BotonPixi({ tono = "lima", className, children, href, ...props }: BotonPixiProps) {
  const clases = cn(styles.boton, styles[tono], className);

  if (href) {
    return (
      <Link href={href} className={clases}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={clases} {...props}>
      {children}
    </button>
  );
}
