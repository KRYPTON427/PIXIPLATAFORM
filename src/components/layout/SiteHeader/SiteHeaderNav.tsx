"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faChevronDown,
  faChevronRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { HeaderContent, NavEntry, NavLink } from "@/types/home";
import styles from "./SiteHeader.module.css";

interface SiteHeaderNavProps {
  content: HeaderContent;
}

function EnlaceNav({ link, className }: { link: NavLink; className: string }) {
  if (link.external) {
    return (
      <a className={className} href={link.href} target="_blank" rel="noreferrer">
        {link.label}
      </a>
    );
  }
  return (
    <Link className={className} href={link.href}>
      {link.label}
    </Link>
  );
}

function MenuDesplegable({
  entry,
}: {
  entry: Extract<NavEntry, { kind: "menu" }>;
}) {
  const [abierto, setAbierto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!abierto) return;
    const cerrarFuera = (evento: PointerEvent) => {
      if (!raiz.current?.contains(evento.target as Node)) setAbierto(false);
    };
    const cerrarEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    document.addEventListener("pointerdown", cerrarFuera);
    document.addEventListener("keydown", cerrarEscape);
    return () => {
      document.removeEventListener("pointerdown", cerrarFuera);
      document.removeEventListener("keydown", cerrarEscape);
    };
  }, [abierto]);

  return (
    <div
      ref={raiz}
      className={styles.menu}
      onMouseEnter={() => setAbierto(true)}
      onMouseLeave={() => setAbierto(false)}
    >
      <button
        type="button"
        className={styles.disparador}
        aria-expanded={abierto}
        aria-haspopup="true"
        aria-controls={panelId}
        /* Al pasar el cursor ya se abrió; el clic no debe cerrarlo. Escape o un clic afuera lo cierran. */
        onClick={() => setAbierto(true)}
      >
        {entry.label}
        <FontAwesomeIcon icon={faChevronDown} className={styles.chevron} />
      </button>
      <AnimatePresence>
        {abierto && (
          <motion.div
            id={panelId}
            className={styles.panel}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {entry.items.map((item) => (
              <Link
                key={item.label}
                className={styles.opcion}
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                onClick={() => setAbierto(false)}
              >
                <b>{item.label}</b>
                {item.description && <span>{item.description}</span>}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeaderNav({ content }: SiteHeaderNavProps) {
  const [movilAbierto, setMovilAbierto] = useState(false);

  useEffect(() => {
    if (!movilAbierto) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setMovilAbierto(false);
    document.addEventListener("keydown", cerrar);
    return () => document.removeEventListener("keydown", cerrar);
  }, [movilAbierto]);
  const movilId = useId();

  return (
    <>
      <nav className={styles.nav} aria-label="Principal">
        {content.entries.map((entry) =>
          entry.kind === "menu" ? (
            <MenuDesplegable key={entry.label} entry={entry} />
          ) : (
            <EnlaceNav key={entry.label} link={entry} className={styles.enlace} />
          ),
        )}
      </nav>

      <div className={styles.acciones}>
        <EnlaceNav link={content.signIn} className={styles.entrar} />
        <Link className={styles.cta} href={content.cta.href}>
          {content.cta.label}
          <FontAwesomeIcon icon={faChevronRight} />
        </Link>
      </div>

      <button
        type="button"
        className={styles.hamburguesa}
        aria-expanded={movilAbierto}
        aria-controls={movilId}
        aria-label={movilAbierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setMovilAbierto((valor) => !valor)}
      >
        <FontAwesomeIcon icon={movilAbierto ? faXmark : faBars} />
      </button>

      <div id={movilId} className={styles.movil} data-abierto={movilAbierto}>
        {content.entries.map((entry) =>
          entry.kind === "menu" ? (
            <div key={entry.label} className={styles.movilGrupo}>
              <span className={styles.movilTitulo}>{entry.label}</span>
              {entry.items.map((item) => (
                <Link
                  key={item.label}
                  className={styles.movilEnlace}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ) : (
            <EnlaceNav key={entry.label} link={entry} className={styles.movilEnlace} />
          ),
        )}
        <div className={styles.movilAcciones}>
          <EnlaceNav link={content.signIn} className={styles.cta} />
          <Link className={styles.cta} href={content.cta.href}>
            {content.cta.label}
            <FontAwesomeIcon icon={faChevronRight} />
          </Link>
        </div>
      </div>
    </>
  );
}
