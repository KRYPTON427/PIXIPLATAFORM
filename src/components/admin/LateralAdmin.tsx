"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faCircle } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BotonPlegar } from "@/components/panel/MarcoPanel/MarcoPanel";
import { useAdmin } from "@/lib/admin/admin";
import { SECCIONES_ADMIN } from "@/components/panel/Riel/Riel";
import { cn } from "@/lib/utils";
import styles from "@/components/panel/Lateral/Lateral.module.css";

/** Barra lateral del administrador: secciones y estado de la plataforma. */
export function LateralAdmin() {
  const { mantenimiento, colegios } = useAdmin();
  return (
    <aside className={styles.lateral} aria-label="Administración">
      <div className={styles.latTop}>
        <BotonPlegar className={styles.circulo} />
        <h1>Administración</h1>
      </div>
      <p className={styles.sesion}>
        <b>Pixi Code</b>
        {colegios.length} colegios vinculados
      </p>
      <nav aria-label="Secciones de administración">
        {SECCIONES_ADMIN.map((s) => (
          <Link key={s.id} href={s.href ?? "/admin"} className={styles.carp}>
            <FontAwesomeIcon icon={s.icono} />
            {s.etiqueta}
            <FontAwesomeIcon icon={faChevronRight} className={styles.chev} />
          </Link>
        ))}
      </nav>
      <div className={styles.espacio} aria-hidden="true" />
      <Link href="/admin/mantenimiento" className={cn(styles.promo, styles.promoSinMascota)}>
        <h2>Estado de la plataforma</h2>
        <p className={cn(styles.promoFrase, "!mb-0 flex items-center gap-2")}>
          <FontAwesomeIcon icon={faCircle} className={cn("size-2.5", mantenimiento.activo ? "text-[#FF8068]" : "text-lima")} />
          {mantenimiento.activo ? "En mantenimiento" : "Funcionando normal"}
        </p>
      </Link>
    </aside>
  );
}

/** Sin sesión de administrador, lleva al acceso. */
const DURACION_SESION = 8 * 60 * 60 * 1000;

export function GuardiaAdmin() {
  const { sesion, iniciada, salir } = useAdmin();
  const router = useRouter();
  useEffect(() => {
    if (sesion === false) router.replace("/entrar/admin");
    /* Por seguridad la sesión de administrador vence a las 8 horas. */
    if (sesion && iniciada && Date.parse(iniciada) + DURACION_SESION < Date.now()) {
      salir();
      router.replace("/entrar/admin");
    }
  }, [sesion, iniciada, salir, router]);
  return null;
}
