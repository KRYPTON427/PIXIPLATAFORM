import Link from "next/link";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";
import type { HeaderContent } from "@/types/home";
import { SiteHeaderNav } from "./SiteHeaderNav";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
  content: HeaderContent;
}

/** Barra superior del sitio: logotipo, menús, acceso y botón principal. */
export function SiteHeader({ content }: SiteHeaderProps) {
  return (
    <header className={styles.cabecera}>
      <div className={styles.interior}>
        <Link className={styles.marca} href="/" aria-label="Pixi Code, inicio">
          <PixiCodeLogo />
        </Link>
        <SiteHeaderNav content={content} />
      </div>
    </header>
  );
}
