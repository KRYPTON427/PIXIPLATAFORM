"use client";

import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { Bloque, ParteBloque } from "@/lib/retos/types";
import { textoDeBloque } from "@/lib/retos/bloques";
import { cn } from "@/lib/utils";
import {
  anchoEstimado,
  bordeC,
  bordeInferior,
  bordeSombrero,
  bordeSuperior,
  COLOR_NUMERO,
  COLORES,
  flechaDesplegable,
  GEOM,
  hexagono,
  type ColorBloque,
} from "./geometria";
import styles from "./Bloques.module.css";

export type MarcaBloque = "marcado" | "incorrecto" | "correcto" | "probado";

/** Borde de cada marca (mismos colores que el editor del diagnóstico). */
const TRAZO_MARCA: Record<MarcaBloque, { stroke: string; trazo: number } | null> = {
  marcado: { stroke: "#0E0A18", trazo: 3.5 },
  incorrecto: { stroke: "#E0141E", trazo: 3.5 },
  correcto: { stroke: "#1E7A3C", trazo: 3.5 },
  probado: null,
};

type Medidor = (texto: string) => number;

/** Mide el texto con la fuente real cuando hay navegador; antes, con una estimación. */
function useMedidor(): Medidor {
  const [medidor, setMedidor] = useState<Medidor>(() => anchoEstimado);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const familia =
      getComputedStyle(document.documentElement).getPropertyValue("--font-pixi-text").trim() ||
      "sans-serif";
    const fuente = `600 ${GEOM.tam}px ${familia}`;
    const medir = () => {
      ctx.font = fuente;
      setMedidor(() => (texto: string) => ctx.measureText(texto).width);
    };
    if (document.fonts?.load) {
      document.fonts.load(fuente).then(medir, medir);
    } else {
      medir();
    }
  }, []);

  return medidor;
}

interface Elemento {
  w: number;
  h: number;
  texto?: boolean;
  dibujar: (x: number, yc: number, clave: string) => ReactNode;
}

function elemento(parte: ParteBloque, color: ColorBloque, medir: Medidor): Elemento {
  switch (parte.tipo) {
    case "etiqueta": {
      const w = medir(parte.texto);
      return {
        w,
        h: 0,
        texto: true,
        dibujar: (x, yc, clave) => (
          <text key={clave} x={x} y={yc + GEOM.linea} fill="#fff">
            {parte.texto}
          </text>
        ),
      };
    }
    case "entrada": {
      const tw = medir(parte.texto);
      const o = GEOM.ovalo;
      const w = Math.max(o.anchoMin, tw + 2 * o.pad);
      return {
        w,
        h: o.alto,
        dibujar: (x, yc, clave) => (
          <g key={clave}>
            <rect
              x={x}
              y={yc - o.alto / 2}
              width={w}
              height={o.alto}
              rx={o.alto / 2}
              fill="#fff"
              stroke={color.stroke}
              strokeWidth={GEOM.trazo}
            />
            <text x={x + (w - tw) / 2} y={yc + GEOM.linea} fill={COLOR_NUMERO}>
              {parte.texto}
            </text>
          </g>
        ),
      };
    }
    case "menu": {
      const c = GEOM.campo;
      const tw = medir(parte.texto);
      const anchoFlecha = GEOM.flecha.a * 2 + GEOM.flecha.sw;
      const w = c.padIzq + tw + c.gapFlecha + anchoFlecha + c.padDer;
      return {
        w,
        h: c.alto,
        dibujar: (x, yc, clave) => (
          <g key={clave}>
            <rect
              x={x}
              y={yc - c.alto / 2}
              width={w}
              height={c.alto}
              rx={c.alto / 2}
              fill={color.campo}
              stroke={color.stroke}
              strokeWidth={GEOM.trazo}
            />
            <text x={x + c.padIzq} y={yc + GEOM.linea} fill="#fff">
              {parte.texto}
            </text>
            <path
              d={flechaDesplegable(x + c.padIzq + tw + c.gapFlecha + anchoFlecha / 2, yc)}
              fill="none"
              stroke="#fff"
              strokeWidth={GEOM.flecha.sw}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ),
      };
    }
    case "condicion": {
      const tw = medir(parte.texto);
      const h = GEOM.hexagono;
      const w = Math.max(tw + 2 * h.pad, h.alto + 8);
      const sensores = COLORES.sensores;
      return {
        w,
        h: h.alto,
        dibujar: (x, yc, clave) => (
          <g key={clave}>
            <path
              d={hexagono(x, yc, w)}
              fill={sensores.fill}
              stroke={sensores.stroke}
              strokeWidth={GEOM.trazo}
              strokeLinejoin="round"
            />
            <text x={x + (w - tw) / 2} y={yc + GEOM.linea} fill="#fff">
              {parte.texto}
            </text>
          </g>
        ),
      };
    }
    case "bandera": {
      const t = GEOM.bandera;
      return {
        w: t,
        h: t,
        dibujar: (x, yc, clave) => (
          <g key={clave} transform={`translate(${x} ${yc - t / 2}) scale(${t / 30})`}>
            <path d="M5 3 V27" stroke="#45993D" strokeWidth="2.6" strokeLinecap="round" />
            <path
              d="M5 4 c5 -3 9 -1 12 1 s7 3 11 0 V17 c-4 3 -8 2 -11 0 s-7 -4 -12 -1 Z"
              fill="#4CBF56"
              stroke="#45993D"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>
        ),
      };
    }
  }
}

interface BloqueMedido {
  bloque: Bloque;
  color: ColorBloque;
  w: number;
  /** Alto total, incluida la cúpula si es sombrero. */
  h: number;
  cupula: number;
  elementos: Elemento[];
  anchoFila: number;
  altoFila: number;
  /** Solo en bloques en C. */
  cuerpo?: BloqueMedido[];
  wCab: number;
  hBoca: number;
  /** Turno en que aparece al armar el programa (recorre también los bloques de dentro). */
  orden: number;
}

/** Numera los bloques en el orden en que se arman: cada bloque y luego los de dentro. */
function numerar(lista: BloqueMedido[], inicio: number): [BloqueMedido[], number] {
  let siguiente = inicio;
  const numerados = lista.map((b) => {
    const orden = siguiente;
    siguiente += 1;
    if (!b.cuerpo) return { ...b, orden };
    const [cuerpo, despues] = numerar(b.cuerpo, siguiente);
    siguiente = despues;
    return { ...b, orden, cuerpo };
  });
  return [numerados, siguiente];
}

const PASO_ENTRADA = 0.45;

function medirBloque(bloque: Bloque, medir: Medidor): BloqueMedido {
  const color = COLORES[bloque.categoria];
  const elementos = bloque.partes.map((parte) => elemento(parte, color, medir));
  const ultimo = elementos[elementos.length - 1];
  let anchoFila = GEOM.padIzq + (ultimo?.texto ? GEOM.padDer : GEOM.padDerCampo);
  let hMax = 0;
  elementos.forEach((e, i) => {
    anchoFila += e.w + (i ? GEOM.sep : 0);
    hMax = Math.max(hMax, e.h);
  });
  const altoFila = Math.max(GEOM.alto, hMax + 2 * GEOM.padFila);
  const sombrero = bloque.forma === "sombrero";
  const cupula = sombrero ? GEOM.cupula : 0;
  const wCab = Math.max(sombrero ? GEOM.anchoMinSombrero : GEOM.anchoMin, anchoFila);

  if (bloque.forma === "c") {
    const cuerpo = (bloque.cuerpo ?? []).map((hijo) => medirBloque(hijo, medir));
    const altoCuerpo = cuerpo.reduce((suma, hijo) => suma + hijo.h, 0);
    const hBoca = Math.max(GEOM.bocaMin, altoCuerpo);
    const anchoCuerpo = Math.max(0, ...cuerpo.map((hijo) => hijo.w));
    const w = Math.max(wCab, GEOM.brazo + anchoCuerpo);
    return {
      bloque, color, w, h: altoFila + hBoca + GEOM.brazoInf, cupula: 0,
      elementos, anchoFila, altoFila, cuerpo, wCab, hBoca, orden: 0,
    };
  }

  return { bloque, color, w: wCab, h: altoFila + cupula, cupula, elementos, anchoFila, altoFila, wCab, hBoca: 0, orden: 0 };
}

/** Dibujo de un bloque (y, si es en C, de los bloques de dentro). */
function dibujarBloque(
  b: BloqueMedido,
  x: number,
  yTop: number,
  clave: string,
  trazo?: { stroke: string; trazo: number } | null,
  animar = false,
): ReactNode {
  const yCuerpo = yTop + b.cupula;
  const d =
    b.bloque.forma === "c"
      ? bordeC(x, yTop, b.wCab, b.altoFila, b.hBoca)
      : (b.cupula ? bordeSombrero(x, yTop, b.wCab) : bordeSuperior(x, yTop, b.wCab)) +
        bordeInferior(x, yCuerpo + b.altoFila, b.wCab);
  const yc = yCuerpo + b.altoFila / 2;
  const inicios = b.elementos.reduce<number[]>((lista, e, i) => {
    lista.push(i === 0 ? x + GEOM.padIzq : lista[i - 1] + b.elementos[i - 1].w + GEOM.sep);
    return lista;
  }, []);
  const hijos = b.cuerpo ?? [];
  const yHijos = hijos.reduce<number[]>((lista, hijo, i) => {
    lista.push(i === 0 ? yTop + b.altoFila : lista[i - 1] + hijos[i - 1].h);
    return lista;
  }, []);

  return (
    <g key={clave}>
      <path
        d={d}
        fill={b.color.fill}
        stroke={trazo?.stroke ?? b.color.stroke}
        strokeWidth={trazo?.trazo ?? GEOM.trazo}
        strokeLinejoin="round"
      />
      {b.elementos.map((e, i) => e.dibujar(inicios[i], yc, `${clave}-${i}`))}
      {hijos.map((hijo, i) =>
        animar ? (
          <g
            key={`${clave}-c${i}`}
            className={styles.entra}
            style={{ animationDelay: `${hijo.orden * PASO_ENTRADA}s` }}
          >
            {dibujarBloque(hijo, x + GEOM.brazo, yHijos[i], `${clave}-c${i}-b`, null, animar)}
          </g>
        ) : (
          dibujarBloque(hijo, x + GEOM.brazo, yHijos[i], `${clave}-c${i}`)
        ),
      )}
    </g>
  );
}

interface BloquesSVGProps {
  programa: Bloque[];
  marcas?: Partial<Record<number, MarcaBloque>>;
  /** Si se indica, cada bloque es un botón. */
  onBloqueClick?: (indice: number) => void;
  deshabilitados?: number[];
  etiqueta?: string;
  className?: string;
  style?: CSSProperties;
  /** Los bloques aparecen uno tras otro, como si se armara el programa. */
  animarEntrada?: boolean;
  /** Escala del dibujo: 1 = tamaño real de mBlock. */
  escala?: number;
}

/** Un programa dibujado como bloques de mBlock, con la geometría del diagnóstico. */
export function BloquesSVG({
  programa,
  marcas = {},
  onBloqueClick,
  deshabilitados = [],
  etiqueta,
  className,
  style,
  animarEntrada = false,
  escala = 1,
}: BloquesSVGProps) {
  const medir = useMedidor();
  const medidos = useMemo(
    () => numerar(programa.map((b) => medirBloque(b, medir)), 0)[0],
    [programa, medir],
  );

  const m = GEOM.margen + 2; // sitio para los bordes gruesos de las marcas
  const ancho = Math.ceil(Math.max(...medidos.map((b) => b.w), GEOM.anchoMin) + 2 * m);
  const altoTotal = medidos.reduce((suma, b) => suma + b.h, 0);
  const alto = Math.ceil(altoTotal + GEOM.pestana + 2 * m);

  const x = m;
  const posiciones = medidos.reduce<number[]>((lista, b, i) => {
    lista.push(i === 0 ? m : lista[i - 1] + medidos[i - 1].h);
    return lista;
  }, []);

  return (
    <svg
      className={cn(styles.svg, className)}
      style={style}
      width={ancho * escala}
      height={alto * escala}
      viewBox={`0 0 ${ancho} ${alto}`}
      role={onBloqueClick ? "group" : "img"}
      aria-label={etiqueta ?? programa.map(textoDeBloque).join(", luego ")}
      fontFamily="var(--font-pixi-text), sans-serif"
      fontSize={GEOM.tam}
      fontWeight={600}
    >
      {medidos.map((b, indice) => {
        const yTop = posiciones[indice];
        const marca = marcas[indice];
        const trazo = marca ? TRAZO_MARCA[marca] : null;
        const yc = yTop + b.cupula + b.altoFila / 2;
        const interactivo = Boolean(onBloqueClick) && !deshabilitados.includes(indice);
        const alPulsar = (evento: KeyboardEvent<SVGGElement>) => {
          if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            onBloqueClick?.(indice);
          }
        };
        return (
          <g
            key={indice}
            className={cn(
              interactivo && styles.interactivo,
              marca === "probado" && styles.probado,
              animarEntrada && styles.entra,
            )}
            style={animarEntrada ? { animationDelay: `${b.orden * PASO_ENTRADA}s` } : undefined}
            role={onBloqueClick ? "button" : undefined}
            tabIndex={interactivo ? 0 : undefined}
            aria-label={onBloqueClick ? textoDeBloque(b.bloque) : undefined}
            aria-pressed={onBloqueClick ? marca === "marcado" : undefined}
            aria-disabled={onBloqueClick && !interactivo ? true : undefined}
            onClick={interactivo ? () => onBloqueClick?.(indice) : undefined}
            onKeyDown={interactivo ? alPulsar : undefined}
          >
            {dibujarBloque(b, x, yTop, String(indice), trazo, animarEntrada)}
            {marca === "probado" && (
              <text
                x={x + b.wCab - 10}
                y={yc + GEOM.linea}
                textAnchor="end"
                fill="#E0141E"
                fontWeight={700}
              >
                ✗
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
