import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./Esqueleto.module.css";

interface EsqueletoProps {
  className?: string;
  ancho?: CSSProperties["width"];
  alto?: CSSProperties["height"];
  redondo?: boolean;
}

/** Bloque gris con brillo que ocupa el lugar del contenido mientras carga. */
export function Esqueleto({ className, ancho, alto, redondo }: EsqueletoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(styles.esqueleto, redondo && styles.redondo, className)}
      style={{ width: ancho, height: alto }}
    />
  );
}

/** Contenedor de una pantalla en carga, anunciado a lectores de pantalla. */
export function PantallaCargando({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className} role="status" aria-busy="true" aria-label="Cargando">
      {children}
    </div>
  );
}
