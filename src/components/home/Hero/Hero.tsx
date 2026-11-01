import { HeroBloques } from "@/components/home/HeroBloques/HeroBloques";
import { PROGRAMAS_HERO } from "@/components/home/HeroBloques/programas";
import type { HeroContent } from "@/types/home";
import { ScribbleUnderline } from "./ScribbleUnderline";
import styles from "./Hero.module.css";

interface HeroProps {
  content: HeroContent;
}

export function Hero({ content }: HeroProps) {
  return (
    <section className={styles.heroe}>
      <h1 className={styles.titulo}>
        <span className={styles.linea}>
          Planea{" "}
          <span className={styles.garab}>
            antes
            <ScribbleUnderline className={styles.garabato} />
          </span>{" "}
          de{" "}
        </span>
        <span className={styles.linea}>
          programar con Pixi
        </span>
      </h1>

      <p className={styles.sub}>{content.subtitle}</p>

      <div className={styles.ctas}>
        <HeroBloques programas={PROGRAMAS_HERO} modo="bloques" className={styles.bloquesTitulo} />
        <HeroBloques programas={PROGRAMAS_HERO} modo="python" inicio={3} className={styles.bloquesCta} />
        <div className={styles.anillo}>
          <a className={styles.btnLima} href={content.cta.href}>
            <span className={styles.chispa} aria-hidden="true">
              <span>+</span>
              <span className={styles.chispaX}>✕</span>
            </span>
            {content.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
