"use client";

import Image from "next/image";
import {
  AvatarGroup,
  AvatarGroupTooltip,
} from "@/components/animate-ui/components/animate/avatar-group";
import { MASCOTAS } from "@/components/retos/mascotas";
import { Folder as FolderComponent } from "@/components/ui/folder-component";
import { obtenerPaso } from "@/lib/retos/pasos";
import type { Carpeta } from "@/lib/retos/types";
import styles from "./Carpetas.module.css";

const COLOR_CARPETA: Record<Carpeta["tono"], "black" | "white" | "blue"> = {
  oscura: "black",
  clara: "white",
  lima: "blue",
};

interface CarpetasProps {
  carpetas: Carpeta[];
}

/** Carpetas de retos: la carpeta animada de Rare UI y las mascotas como avatares. */
export function Carpetas({ carpetas }: CarpetasProps) {
  return (
    <div className={styles.rejilla}>
      {carpetas.map((carpeta) => (
        <article key={carpeta.slug} className={styles.carpeta}>
          <div className={styles.visual}>
            <FolderComponent color={COLOR_CARPETA[carpeta.tono]} size="sm" />
          </div>
          <div className={styles.pie}>
            <div>
              <h3>{carpeta.titulo}</h3>
              <p>{carpeta.detalle}</p>
            </div>
            <AvatarGroup className="h-10 -space-x-2.5">
              {carpeta.mascotas.map((id) => (
                <div key={id} className={styles.avatar}>
                  <Image src={MASCOTAS[id]} alt="" />
                  <AvatarGroupTooltip>{obtenerPaso(id)?.titulo}</AvatarGroupTooltip>
                </div>
              ))}
            </AvatarGroup>
          </div>
        </article>
      ))}
    </div>
  );
}
