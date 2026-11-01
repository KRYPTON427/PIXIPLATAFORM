import type { StaticImageData } from "next/image";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavMenuItem extends NavLink {
  description?: string;
}

export type NavEntry =
  | { kind: "menu"; label: string; items: NavMenuItem[] }
  | ({ kind: "link" } & NavLink);

export interface HeaderContent {
  entries: NavEntry[];
  signIn: NavLink;
  cta: NavLink;
}

export interface Position {
  left?: string;
  right?: string;
  top: string;
}

export interface HeroContent {
  subtitle: string;
  cta: { label: string; href: string };
}

export interface Sparkle {
  size: number;
  position: Position;
  delay?: string;
}

export interface FloatingFigure {
  id: string;
  image: StaticImageData;
  position: Position;
  /** Giro del vaivén (variable --r). */
  rotation: string;
  /** Retardo de entrada (variable --d). */
  delay: string;
  /** Duración del flote (variable --t). */
  duration: string;
  /** Ancho máximo (variable --w). */
  width: string;
  /** Factor de parallax del marcado original (data-p). */
  parallax: string;
  /** Comportamiento en pantallas de hasta 1560px. */
  mediumScreen?: "hide" | "shift";
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterContent {
  tagline: string;
  logoSlots: string[];
  explore: { title: string; links: FooterLink[] };
  method: { title: string; links: FooterLink[] };
  practice: { title: string; name: string; lines: string[] };
  motto: string;
  mottoNote: string;
  copyright: string;
  /** Librerías de interfaz que exigen crédito visible. */
  credits: FooterLink[];
}
