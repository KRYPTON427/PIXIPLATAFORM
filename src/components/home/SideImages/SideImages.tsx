import Image, { type StaticImageData } from "next/image";
import { cx } from "@/lib/cx";
import styles from "./SideImages.module.css";

interface SideImagesProps {
  left: StaticImageData;
  right: StaticImageData;
}

/** Ilustraciones decorativas a ambos lados del héroe (ocultas en móvil). */
export function SideImages({ left, right }: SideImagesProps) {
  return (
    <>
      <Image
        className={cx(styles.ladoImg, styles.izq)}
        src={left}
        alt=""
        priority
        sizes="23vw"
      />
      <Image
        className={cx(styles.ladoImg, styles.der)}
        src={right}
        alt=""
        priority
        sizes="23vw"
      />
    </>
  );
}
