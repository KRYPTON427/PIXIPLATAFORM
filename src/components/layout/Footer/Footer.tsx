import Link from "next/link";
import { Fragment } from "react";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";
import type { FooterContent, FooterLink } from "@/types/home";
import styles from "./Footer.module.css";

interface FooterProps {
  content: FooterContent;
}

function ListaEnlaces({ links }: { links: FooterLink[] }) {
  return (
    <ul className={styles.lista}>
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  );
}

/** Pie compacto a todo el ancho: mensaje y práctica, enlaces, instituciones y cierre. */
export function Footer({ content }: FooterProps) {
  const { tagline, logoSlots, explore, method, practice, motto, mottoNote, copyright, credits } =
    content;

  return (
    <footer className={styles.pie}>
      <div className={styles.pieIn}>
        <div className={styles.arriba}>
          <div className={styles.mensaje}>
            <strong className={styles.lema}>{motto}</strong>
            <p className={styles.texto}>{tagline}</p>
            <div className={styles.datos}>
              <div>
                <b>{practice.title}</b>
                <p>
                  {practice.name}
                  <br />
                  {practice.lines[0]}
                </p>
              </div>
              <div>
                <b>Formación</b>
                <ul className={styles.formacion}>
                  {practice.lines.slice(1).map((linea) => (
                    <li key={linea}>{linea}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <nav aria-label={explore.title}>
            <h2 className={styles.titulo}>{explore.title}</h2>
            <ListaEnlaces links={explore.links} />
          </nav>

          <nav aria-label={method.title}>
            <h2 className={styles.titulo}>{method.title}</h2>
            <ListaEnlaces links={method.links} />
          </nav>

          <div className={styles.instituciones} aria-label="Instituciones">
            {logoSlots.map((slot) => (
              <div key={slot} className={styles.vacio}>
                {slot}
              </div>
            ))}
            <p className={styles.nota}>{mottoNote}</p>
          </div>
        </div>

        <div className={styles.abajo}>
          <Link className={styles.pieMarca} href="/" aria-label="Pixi Code, inicio">
            <PixiCodeLogo tone="claro" size="sm" />
          </Link>
          <p className={styles.copy}>
            {copyright} Componentes animados de{" "}
            {credits.map((credit, index) => (
              <Fragment key={credit.href}>
                {index > 0 && " y "}
                <a href={credit.href} target="_blank" rel="noreferrer">
                  {credit.label}
                </a>
              </Fragment>
            ))}
            .
          </p>
          <a className={styles.pieSubir} href="#" aria-label="Volver arriba">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 15l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
