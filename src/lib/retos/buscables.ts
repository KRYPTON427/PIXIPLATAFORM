import type { Clase } from "./types";

/** Lo que el docente puede encontrar con el buscador: parejas por computador y sus páginas. */
export function buscablesDocente(clases: Clase[]) {
  return [
    ...clases.flatMap((clase) =>
      clase.computadores.map((c) => ({
        etiqueta: c.estudiantes.join(" y "),
        detalle: `${clase.nombre}, computador ${c.numero}`,
        href: `/docente/estudiantes#computador-${c.numero}`,
      })),
    ),
    { etiqueta: "Notas por computador", detalle: "Ranking y rangos de desempeño", href: "/docente/notas" },
    { etiqueta: "Exámenes", detalle: "Programar y ver resultados", href: "/docente/examenes" },
    { etiqueta: "Parejas por computador", detalle: "Cambiar las parejas", href: "/docente/parejas" },
    { etiqueta: "Ajustes de la clase", detalle: "Ayudas por reto", href: "/docente/ajustes" },
  ];
}
