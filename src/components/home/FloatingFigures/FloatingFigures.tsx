import Image from "next/image";
import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";
import type { FloatingFigure } from "@/types/home";
import styles from "./FloatingFigures.module.css";

interface FloatingFiguresProps {
  figures: FloatingFigure[];
}

type FigureStyle = CSSProperties & Record<`--${string}`, string | undefined>;

const mediumScreenClass: Record<
  NonNullable<FloatingFigure["mediumScreen"]>,
  string
> = {
  hide: styles.ocultaEnMedio,
  shift: styles.desplazaEnMedio,
};

/** Traduce la configuración de una figura a las variables CSS que usa la hoja de estilos. */
function figureStyle(figure: FloatingFigure): FigureStyle {
  return {
    "--left": figure.position.left,
    "--right": figure.position.right,
    "--top": figure.position.top,
    "--r": figure.rotation,
    "--d": figure.delay,
    "--t": figure.duration,
    "--w": figure.width,
  };
}

export function FloatingFigures({ figures }: FloatingFiguresProps) {
  return (
    <div className={styles.figuras} aria-hidden="true">
      {figures.map((figure) => (
        <div
          key={figure.id}
          className={cx(
            styles.fig,
            figure.mediumScreen && mediumScreenClass[figure.mediumScreen],
          )}
          style={figureStyle(figure)}
          data-p={figure.parallax}
        >
          <Image className={styles.figImg} src={figure.image} alt="" />
        </div>
      ))}
    </div>
  );
}
