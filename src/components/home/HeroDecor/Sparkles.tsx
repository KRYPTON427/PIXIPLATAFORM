import { cx } from "@/lib/cx";
import type { Sparkle } from "@/types/home";
import styles from "./HeroDecor.module.css";

interface SparklesProps {
  sparkles: Sparkle[];
}

/** Destellos de cuatro puntas que parpadean sobre el héroe. */
export function Sparkles({ sparkles }: SparklesProps) {
  return (
    <>
      {sparkles.map((sparkle, index) => (
        <svg
          key={index}
          className={cx(styles.deco, styles.brilla)}
          style={{ ...sparkle.position, animationDelay: sparkle.delay }}
          width={sparkle.size}
          height={sparkle.size}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z"
            fill="none"
            stroke="#B9B4C8"
            strokeWidth="1.4"
          />
        </svg>
      ))}
    </>
  );
}
