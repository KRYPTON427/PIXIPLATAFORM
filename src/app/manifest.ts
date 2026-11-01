import type { MetadataRoute } from "next";

/** Permite instalar Pixi Code como aplicación en los computadores del colegio. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pixi Code",
    short_name: "Pixi Code",
    description: "Planea antes de programar: retos de bloques y Python para colegios.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#0E0A18",
    lang: "es-CO",
    icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
  };
}
