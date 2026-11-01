"use client";

import Link from "next/link";
import { usePerfil, useSesion } from "@/lib/retos/estado-local";
import styles from "./Lateral.module.css";

/** Quién está trabajando en este computador; si nadie entró, invita a hacerlo. */
export function SesionPareja() {
  const { sesion, cargado } = useSesion();
  const { perfil } = usePerfil();

  if (!cargado) return <p className={styles.sesion} aria-hidden="true" />;

  if (!sesion) {
    return (
      <p className={styles.sesion}>
        Nadie ha entrado en este computador.{" "}
        <Link href="/unirse">Entrar con el código de la clase</Link>
      </p>
    );
  }

  return (
    <p className={styles.sesion}>
      {perfil.apodo && <b className="!text-lima">{perfil.apodo}</b>}
      <b>
        {sesion.pareja[0]} y {sesion.pareja[1]}
      </b>
      Computador {sesion.computador}, clase {sesion.clase}
    </p>
  );
}
