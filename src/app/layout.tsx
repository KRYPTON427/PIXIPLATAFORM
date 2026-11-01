import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { MantenimientoGlobal } from "@/components/admin/Mantenimiento";
import { siteMeta } from "@/content/home";
import { cn } from "@/lib/utils";
import "./globals.css";

/* Los iconos de Font Awesome ya traen su CSS arriba; evita que lo inyecten de nuevo. */
config.autoAddCss = false;

/* Tipografía base de Pixi Code (Fontshare, alojada en el propio sitio). */
const textFont = localFont({
  src: "../assets/fonts/Satoshi-Variable.woff2",
  variable: "--font-pixi-text",
  weight: "300 900",
  display: "swap",
});

const displayFont = localFont({
  src: "../assets/fonts/ClashDisplay-Variable.woff2",
  variable: "--font-pixi-display",
  weight: "200 700",
  display: "swap",
});

const monoFont = localFont({
  src: "../assets/fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-pixi-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteMeta.title,
    template: "%s | Pixi Code",
  },
  description: siteMeta.description,
  applicationName: "Pixi Code",
  openGraph: {
    title: "Pixi Code: planea antes de programar",
    description: siteMeta.description,
    locale: "es_CO",
    type: "website",
    siteName: "Pixi Code",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E0A18",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="es"
      className={cn(textFont.variable, displayFont.variable, monoFont.variable)}
    >
      <body>
        <a href="#contenido" className="saltar">
          Saltar al contenido
        </a>
        {children}
        <MantenimientoGlobal />
      </body>
    </html>
  );
}
