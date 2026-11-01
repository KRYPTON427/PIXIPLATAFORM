import type { MetadataRoute } from "next";

/** Los paneles privados no se indexan en buscadores. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/docente", "/retos", "/api", "/entrar/admin"] }],
    sitemap: "/sitemap.xml",
  };
}
