"use client";

import { useClasesDocente } from "@/lib/retos/clases-docente";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faFolder, faFolderOpen, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { sonar } from "@/lib/sonidos";
import { CambioClase } from "./CambioClase";
import { Esqueleto } from "@/components/ui/Esqueleto/Esqueleto";
import { useClaseActiva } from "@/lib/retos/docente";
import type { Clase } from "@/lib/retos/types";
import { cn } from "@/lib/utils";
import { ArbolClaseActual } from "./ArbolClaseActual";
import { CodigoClase } from "./CodigoClase";
import styles from "./Lateral.module.css";

/** Árbol de la clase abierta y la lista «Mis clases»: elegir una cambia la clase de todo el panel. */
export function ClasesDocente({ clases: clasesBase }: { clases: Clase[] }) {
  const clases = useClasesDocente(clasesBase);
  const { clase: claseActiva, elegir, elegida } = useClaseActiva(clases);
  /* Hasta que el docente elija un curso, ninguna clase aparece como abierta. */
  const clase = elegida ? claseActiva : undefined;
  const router = useRouter();
  const [, actualizar] = useEstadoLocal();
  const [cambiando, setCambiando] = useState<string | null>(null);
  if (elegida === null) {
    return (
      <div className="grid gap-2 py-2" aria-hidden="true">
        <Esqueleto alto={40} className="!bg-white/10 !bg-none" />
        <Esqueleto alto={28} ancho="70%" className="!bg-white/10 !bg-none" />
        <Esqueleto alto={28} ancho="60%" className="!bg-white/10 !bg-none" />
      </div>
    );
  }

  function cambiar(codigo: string, nombre: string) {
    if (codigo === clase?.codigo) {
      router.push("/docente");
      return;
    }
    setCambiando(nombre);
    sonar("desplegar");
    elegir(codigo);
    router.push("/docente");
    window.setTimeout(() => setCambiando(null), 900);
  }

  return (
    <>
      <CambioClase nombre={cambiando} />
      {clase && (
        <>
          <ArbolClaseActual clase={clase} />
          <div className={styles.brillo} />
        </>
      )}
      <div className={styles.tituloSec}>{clases.length === 0 ? "Aún no hay cursos" : clase ? "Mis clases" : "Elijan un curso"}</div>
      {clases.map((c) => {
        const activa = c.codigo === clase?.codigo;
        return (
          <button
            key={c.codigo}
            type="button"
            onClick={() => cambiar(c.codigo, c.nombre)}
            aria-current={activa ? "true" : undefined}
            className={cn(styles.carp, styles.carpBoton, activa && styles.carpActiva)}
          >
            <FontAwesomeIcon icon={activa ? faFolderOpen : faFolder} />
            {c.nombre}
            <span className={styles.num}>{c.computadores.length}</span>
            {activa && <FontAwesomeIcon icon={faCheck} className={styles.chev} />}
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => {
          actualizar((global) => ({ ...global, configDocente: { ...global.configDocente, claseActiva: undefined } }));
          router.push("/docente");
        }}
        className={cn(styles.carp, styles.carpBoton, styles.carpNuevo)}
      >
        <FontAwesomeIcon icon={faPlus} />
        Nuevo curso
      </button>
    </>
  );
}

/** Tarjeta «Comparte el código» con el código de la clase abierta. Sin curso elegido no muestra ningún código. */
export function CodigoClaseActiva({ clases: clasesBase }: { clases: Clase[] }) {
  const clases = useClasesDocente(clasesBase);
  const { clase, elegida } = useClaseActiva(clases);
  if (!elegida || !clase) return null;
  return (
    <div className={cn(styles.promo, styles.promoSinMascota)}>
      <h2>Comparte el código</h2>
      <p>Tus estudiantes de {clase.nombre} entran en «Unirse a una clase» con este código y eligen su computador.</p>
      <CodigoClase codigo={clase.codigo} />
    </div>
  );
}
