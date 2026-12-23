"use client";

import { useMovimientoReducido } from "@/lib/hooks/useMovimientoReducido";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./CodigoPython.module.css";

type TipoToken = "deco" | "clave" | "texto" | "numero" | "funcion" | "comentario" | "normal";

const PATRON =
  /(#.*$)|(@[\w.]+(?:\([^)]*\))?)|("[^"]*"|'[^']*')|\b(def|for|in|range|while|if|elif|else|not|and|or|import|from|True|False|global|return)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\()/g;

interface Token {
  tipo: TipoToken;
  texto: string;
}

function tokenizar(linea: string): Token[] {
  const tokens: Token[] = [];
  let ultimo = 0;
  for (const m of linea.matchAll(PATRON)) {
    const i = m.index ?? 0;
    if (i > ultimo) tokens.push({ tipo: "normal", texto: linea.slice(ultimo, i) });
    const tipo: TipoToken = m[1]
      ? "comentario"
      : m[2]
        ? "deco"
        : m[3]
          ? "texto"
          : m[4]
            ? "clave"
            : m[5]
              ? "numero"
              : "funcion";
    tokens.push({ tipo, texto: m[0] });
    ultimo = i + m[0].length;
  }
  if (ultimo < linea.length) tokens.push({ tipo: "normal", texto: linea.slice(ultimo) });
  return tokens;
}

/** Recorta los tokens para mostrar solo los primeros `cantidad` caracteres. */
function recortar(tokens: Token[], cantidad: number): Token[] {
  const salida: Token[] = [];
  let resto = cantidad;
  for (const t of tokens) {
    if (resto <= 0) break;
    salida.push(t.texto.length <= resto ? t : { ...t, texto: t.texto.slice(0, resto) });
    resto -= t.texto.length;
  }
  return salida;
}

interface CodigoPythonProps {
  codigo: string;
  /** Escribe el código letra por letra, como si alguien lo tecleara. */
  escribir?: boolean;
  /** Muestra el código dentro de una ventana con barra y tres puntos grises. */
  ventana?: boolean;
  /** Nombre del archivo en la barra de la ventana. */
  archivo?: string;
  /** Texto pequeño a la derecha de la barra, por ejemplo el nivel. */
  detalle?: string;
  className?: string;
  etiqueta?: string;
}

const VELOCIDAD = 34;

/** Programa en Python con números de línea y colores. Puede escribirse letra por letra. */
export function CodigoPython({ codigo, escribir, ventana, archivo, detalle, className, etiqueta }: CodigoPythonProps) {
  const sinMovimiento = useMovimientoReducido();
  const lineas = codigo.replace(/\n+$/, "").split("\n");
  const total = lineas.reduce((suma, l) => suma + l.length, 0);
  const animar = Boolean(escribir) && !sinMovimiento;
  const [escritos, setEscritos] = useState(animar ? 0 : total);

  useEffect(() => {
    if (!animar) return;
    const id = window.setInterval(() => {
      setEscritos((actual) => {
        if (actual >= total) {
          window.clearInterval(id);
          return actual;
        }
        return actual + 1;
      });
    }, VELOCIDAD);
    return () => window.clearInterval(id);
  }, [animar, total]);

  const visibles = animar ? escritos : total;
  const inicios = lineas.map((_, i) => lineas.slice(0, i).reduce((suma, l) => suma + l.length, 0));
  const cantidades = lineas.map((linea, i) => Math.max(0, Math.min(linea.length, visibles - inicios[i])));
  const sinTerminar = cantidades.findIndex((cantidad, i) => cantidad < lineas[i].length);
  const lineaCursor = sinTerminar === -1 ? lineas.length - 1 : sinTerminar;

  const cuerpo = (
    <ol className={styles.lineas}>
      {lineas.map((linea, i) => (
        <li key={i}>
          <span className={styles.numero}>{i + 1}</span>
          <code>
            {recortar(tokenizar(linea), cantidades[i]).map((t, j) => (
              <span key={j} className={styles[`t_${t.tipo}`]}>
                {t.texto}
              </span>
            ))}
            {i === lineaCursor && <span className={styles.cursor} aria-hidden="true" />}
          </code>
        </li>
      ))}
    </ol>
  );

  if (!ventana && !archivo) {
    return (
      <figure className={cn(styles.tarjeta, className)} aria-label={etiqueta ?? codigo}>
        {cuerpo}
      </figure>
    );
  }

  return (
    <figure className={cn(styles.ventana, className)} aria-label={etiqueta ?? codigo}>
      <div className={styles.barra}>
        <span className={styles.semaforo} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {archivo && <span className={styles.archivo}>{archivo}</span>}
        {detalle && <span className={styles.detalle}>{detalle}</span>}
      </div>
      <div className={styles.contenido}>{cuerpo}</div>
    </figure>
  );
}
