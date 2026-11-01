import { cx } from "@/lib/cx";
import styles from "./PixiCodeLogo.module.css";

interface PixiCodeLogoProps {
  /** «claro» para fondos oscuros; «oscuro» para fondos claros. */
  tone?: "claro" | "oscuro";
  size?: "sm" | "md";
  /** Solo la palabra «Pixi», por ejemplo para el chat de la mascota. */
  soloPixi?: boolean;
  className?: string;
}

/** Logotipo «Pixi Code»: «Pixi» con píxeles por puntos y «Code» con cursor de editor. */
export function PixiCodeLogo({
  tone = "oscuro",
  size = "md",
  soloPixi = false,
  className,
}: PixiCodeLogoProps) {
  return (
    <span
      role="img"
      aria-label={soloPixi ? "Pixi" : "Pixi Code"}
      className={cx(
        styles.logo,
        tone === "claro" && styles.claro,
        size === "sm" && styles.sm,
        className,
      )}
    >
      <span className={styles.palabras} aria-hidden="true">
        <span className={styles.pixi}>
          P<span className={styles.i} />x<span className={styles.i} />
        </span>
        {!soloPixi && (
          <span className={styles.code}>
            Code
            <span className={styles.cursor} />
          </span>
        )}
      </span>
    </span>
  );
}
