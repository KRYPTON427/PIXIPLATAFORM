/** Descarga una tabla como CSV que Excel abre con tildes (BOM UTF-8 y punto y coma). */
export function descargarCsv(nombre: string, filas: (string | number | null | undefined)[][]) {
  const celda = (v: string | number | null | undefined) => {
    const crudo = v === null || v === undefined ? "" : String(v);
    /* Excel ejecuta como fórmula lo que empieza por = + - @; el apóstrofo lo deja como texto. */
    const t = typeof v === "string" && /^[=+\-@\t\r]/.test(crudo) ? `'${crudo}` : crudo;
    return /[";\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  const texto = "﻿" + filas.map((f) => f.map(celda).join(";")).join("\n");
  const url = URL.createObjectURL(new Blob([texto], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre.endsWith(".csv") ? nombre : `${nombre}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** «Clase 701» → «clase-701» para nombres de archivo. */
export function nombreArchivo(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
