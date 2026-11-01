import type { MetadataRoute } from "next";

/** Páginas públicas de Pixi Code. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITIO ?? "https://pixicode.co";
  return ["", "/entrar", "/unirse", "/entrar/docente", "/entrar/docente/registro"].map((ruta) => ({
    url: `${base}${ruta}`,
    changeFrequency: "monthly",
    priority: ruta === "" ? 1 : 0.6,
  }));
}
