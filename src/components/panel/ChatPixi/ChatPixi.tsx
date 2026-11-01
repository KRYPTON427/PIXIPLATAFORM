"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVolumeHigh, faVolumeXmark, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PixiCodeLogo } from "@/components/brand/PixiCodeLogo";
import { useMarcoPanel } from "@/components/panel/MarcoPanel/MarcoPanel";
import { BloquesSVG } from "@/components/retos/Bloques/BloquesSVG";
import { CodigoPython } from "@/components/retos/Codigo/CodigoPython";
import { PIXI_CARA } from "@/components/retos/mascotas";
import { useEstadoLocal, usePerfil, type Perfil } from "@/lib/retos/estado-local";
import { GRADOS, gradoDePareja, infoGrado } from "@/lib/retos/grados";
import { MINI_RETOS, type MiniReto } from "@/lib/retos/mini-retos";
import {
  alPedirChat,
  formatoBono,
  PUNTOS_DESAFIO,
  PUNTOS_NORMAL,
  PUNTOS_RIESGO,
} from "@/lib/retos/puntos-extra";
import { sonar } from "@/lib/sonidos";
import { useFunciones } from "@/lib/admin/admin";
import { cn } from "@/lib/utils";
import { useVozPixi } from "@/lib/voz";
import styles from "./ChatPixi.module.css";

type Modo = "normal" | "riesgo" | "desafio";

type Mensaje =
  | { id: number; de: "pixi"; texto: string }
  | { id: number; de: "pareja"; texto: string }
  | { id: number; de: "reto"; reto: MiniReto; modo: Modo };

type MensajeDePixi = { de: "pixi"; texto: string } | { de: "reto"; reto: MiniReto; modo: Modo };

const PAUSA = 650;
const PUNTOS_POR_MODO: Record<Modo, number> = {
  normal: PUNTOS_NORMAL,
  riesgo: PUNTOS_RIESGO,
  desafio: PUNTOS_DESAFIO,
};

interface OpcionModo {
  modo: Modo;
  titulo: string;
  detalle: string;
  oscura?: boolean;
}

/**
 * Qué actividades ofrece Pixi según cómo van:
 * con puntos negativos, una para recuperar nota; con positivos, un reto más difícil que también puede restar.
 */
export function opcionesDeModo(puntos: number): OpcionModo[] {
  const normal: OpcionModo = { modo: "normal", titulo: "Actividad normal", detalle: `+${PUNTOS_NORMAL} punto, pueden reintentar` };
  if (puntos < 0) {
    return [
      { modo: "riesgo", titulo: "Recuperar nota", detalle: `+${PUNTOS_RIESGO} o −${PUNTOS_RIESGO}, un solo intento`, oscura: true },
      normal,
    ];
  }
  if (puntos > 0) {
    return [
      { modo: "desafio", titulo: "Reto más difícil", detalle: `+${PUNTOS_DESAFIO} o −${PUNTOS_DESAFIO}, de un grado más arriba`, oscura: true },
      { modo: "riesgo", titulo: "Arriesgar nota", detalle: `+${PUNTOS_RIESGO} o −${PUNTOS_RIESGO}, un solo intento` },
      normal,
    ];
  }
  return [normal, { modo: "riesgo", titulo: "Arriesgar nota", detalle: `+${PUNTOS_RIESGO} o −${PUNTOS_RIESGO}, un solo intento`, oscura: true }];
}

function buscarReto(modo: Modo, grado: number | null, resueltos: string[]): MiniReto | undefined {
  const libres = MINI_RETOS.filter((r) => !resueltos.includes(r.id));
  const delGrado = (r: MiniReto) => grado === null || r.grados.includes(grado);
  if (modo === "normal") return libres.find((r) => !r.riesgo && delGrado(r));
  if (modo === "riesgo") return libres.find((r) => r.riesgo && delGrado(r));
  return (
    libres.find((r) => r.riesgo && grado !== null && Math.min(...r.grados) > grado) ??
    libres.find((r) => r.riesgo && grado !== null && Math.max(...r.grados) > grado) ??
    libres.find((r) => r.riesgo && delGrado(r))
  );
}

/** Lo que Pixi propone después de cada resultado, para que el reto siga creciendo. */
function siguientePaso(puntos: number): string | null {
  if (puntos < 0) return `Tienen una actividad nueva para recuperar nota. Pueden ganar ${PUNTOS_RIESGO} o perder ${PUNTOS_RIESGO} más.`;
  if (puntos > 0) return `¡Van ganando! Les tengo un reto más difícil, de un grado más arriba: +${PUNTOS_DESAFIO} o −${PUNTOS_DESAFIO}.`;
  return null;
}

function VisualReto({ reto }: { reto: MiniReto }) {
  if (reto.visual.tipo === "python") {
    return <CodigoPython codigo={reto.visual.codigo} ventana className={styles.python} />;
  }
  return (
    <div className={styles.bloques}>
      <BloquesSVG programa={reto.visual.programa} escala={0.62} etiqueta="Programa con un bug" />
    </div>
  );
}

function saludoHora() {
  const h = new Date().getHours();
  return h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
}

function textoPuntos(puntos: number) {
  return Math.abs(puntos) === 1 ? `${puntos} punto extra` : `${puntos} puntos extra`;
}

const ETIQUETA_MODO: Record<Exclude<Modo, "normal">, string> = {
  riesgo: `Arriesgar nota: +${PUNTOS_RIESGO} o −${PUNTOS_RIESGO}`,
  desafio: `Reto más difícil: +${PUNTOS_DESAFIO} o −${PUNTOS_DESAFIO}`,
};

/**
 * Chat de Pixi con actividades extra para el examen. Se abre desde la tarjeta de Pixi
 * de la barra lateral y aparece junto a ella, sin tapar el contenido de la actividad.
 */
export function ChatPixi() {
  const { perfil, sesion, actualizarPerfil, cargado } = usePerfil();
  const [estadoGlobal] = useEstadoLocal();
  const cursosCreados = (estadoGlobal.configDocente.clasesCreadas ?? []).map((c) => ({
    codigo: c.codigo,
    gradoNumero: c.grado,
    computadores: estadoGlobal.configDocente.computadoresPorClase?.[c.codigo] ?? c.computadores,
  }));
  const marco = useMarcoPanel();
  const sinMovimiento = useReducedMotion();
  const voz = useVozPixi();
  const funciones = useFunciones();
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [escribiendo, setEscribiendo] = useState(false);
  const [retoActivo, setRetoActivo] = useState<{ reto: MiniReto; modo: Modo } | null>(null);
  const [resuelto, setResuelto] = useState(false);
  const [fallidas, setFallidas] = useState<number[]>([]);
  const [preguntandoGrado, setPreguntandoGrado] = useState(false);
  const contador = useRef(0);
  const temporizadores = useRef<number[]>([]);
  const lista = useRef<HTMLDivElement>(null);
  const abrirRef = useRef<() => void>(() => {});
  /** Evita que un doble clic sume puntos dos veces mientras Pixi responde. */
  const bloqueo = useRef(false);
  const liberar = () => {
    bloqueo.current = false;
  };

  const puntos = perfil.puntos ?? 0;
  const resueltos = perfil.miniRetosResueltos ?? [];
  const grado = perfil.grado ?? (sesion ? gradoDePareja(sesion.clase, sesion.pareja, cursosCreados) : null);
  const eligiendo =
    Boolean(sesion) && !preguntandoGrado && !escribiendo && mensajes.length > 0 && (retoActivo === null || resuelto);

  useEffect(() => {
    const pendientes = temporizadores.current;
    return () => pendientes.forEach((id) => window.clearTimeout(id));
  }, []);

  useEffect(() => alPedirChat(() => abrirRef.current()), []);

  /* Escape cierra el chat. */
  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        voz.callar();
        setAbierto(false);
      }
    };
    document.addEventListener("keydown", cerrar);
    return () => document.removeEventListener("keydown", cerrar);
  }, [abierto, voz]);

  useEffect(() => {
    const el = lista.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: sinMovimiento ? "auto" : "smooth" });
  }, [mensajes.length, escribiendo, sinMovimiento]);

  /** Pixi «escribe», suena un pop y lee en voz alta cada mensaje. */
  function pixiDice(nuevos: MensajeDePixi[], alTerminar?: () => void) {
    nuevos.forEach((mensaje, i) => {
      const empezar = window.setTimeout(() => setEscribiendo(true), i * PAUSA);
      const mostrar = window.setTimeout(() => {
        contador.current += 1;
        const id = contador.current;
        setMensajes((actual) => [...actual, { ...mensaje, id }]);
        setEscribiendo(false);
        sonar("mensaje");
        voz.hablar(
          mensaje.de === "pixi"
            ? mensaje.texto
            : `${mensaje.reto.pregunta} Las opciones son: ${mensaje.reto.opciones.join(", ")}.`,
        );
        if (i === nuevos.length - 1) alTerminar?.();
      }, (i + 1) * PAUSA);
      temporizadores.current.push(empezar, mostrar);
    });
  }

  function decirPareja(texto: string) {
    contador.current += 1;
    const id = contador.current;
    setMensajes((actual) => [...actual, { id, de: "pareja", texto }]);
  }

  function elegir(opcion: OpcionModo) {
    if (bloqueo.current) return;
    bloqueo.current = true;
    /* Cada actividad nueva empieza con el chat limpio; los puntos ya quedaron guardados. */
    setMensajes([]);
    decirPareja(opcion.titulo);
    if (opcion.modo !== "normal") sonar("riesgo");
    const reto = buscarReto(opcion.modo, grado, resueltos);
    setResuelto(false);
    setFallidas([]);
    setRetoActivo(null);
    if (!reto) {
      pixiDice([{ de: "pixi", texto: "Ya resolvieron todas las actividades de este tipo. ¡Prueben otra!" }], liberar);
      return;
    }
    const aviso: MensajeDePixi[] =
      opcion.modo === "normal"
        ? []
        : [
            {
              de: "pixi",
              texto: `Un solo intento. Si aciertan ganan ${PUNTOS_POR_MODO[opcion.modo]} puntos. Si fallan pierden ${PUNTOS_POR_MODO[opcion.modo]}.`,
            },
          ];
    pixiDice([...aviso, { de: "reto", reto, modo: opcion.modo }], () => {
      setRetoActivo({ reto, modo: opcion.modo });
      liberar();
    });
  }

  function presentar(numero: number, saludo: string) {
    const info = infoGrado(numero);
    const consejo = siguientePaso(puntos);
    pixiDice([
      { de: "pixi", texto: `${saludo} Para grado ${info.nombre} tengo retos de ${info.temas}.` },
      { de: "pixi", texto: "Cada punto extra suma una décima a la nota de su próximo examen, de 1,0 a 5,0." },
      ...(consejo ? [{ de: "pixi" as const, texto: consejo }] : []),
    ]);
  }

  function abrir() {
    setAbierto(true);
    voz.desbloquear();
    if (mensajes.length > 0) {
      /* Al volver a abrir, Pixi lee otra vez su último mensaje. */
      const ultimo = [...mensajes].reverse().find((m) => m.de !== "pareja");
      if (ultimo) {
        voz.hablar(
          ultimo.de === "reto"
            ? `${ultimo.reto.pregunta} Las opciones son: ${ultimo.reto.opciones.join(", ")}.`
            : ultimo.texto,
        );
      }
      return;
    }
    if (!sesion) {
      voz.hablar("Para ganar puntos extra, primero entren con el código de la clase.");
      return;
    }
    const nombres = sesion.pareja.map((nombre) => nombre.split(" ")[0]).join(" y ");
    if (grado === null) {
      pixiDice(
        [
          { de: "pixi", texto: `¡${saludoHora()}, ${nombres}! Tengo actividades extra con bugs escondidos.` },
          { de: "pixi", texto: "Para darles retos de su curso, cuéntenme: ¿en qué grado están?" },
        ],
        () => setPreguntandoGrado(true),
      );
      return;
    }
    presentar(grado, `¡${saludoHora()}, ${nombres}!`);
  }

  useEffect(() => {
    abrirRef.current = abrir;
  });

  function elegirGrado(numero: number) {
    setPreguntandoGrado(false);
    decirPareja(`Grado ${infoGrado(numero).nombre}`);
    actualizarPerfil({ grado: numero });
    presentar(numero, "¡Listo!");
  }

  function responder(indice: number) {
    if (!retoActivo || resuelto || bloqueo.current) return;
    bloqueo.current = true;
    const { reto, modo } = retoActivo;
    decirPareja(reto.opciones[indice]);
    const acierto = indice === reto.correcta;
    sonar(acierto ? (modo === "normal" ? "acierto" : "premio") : "error");

    if (modo === "normal" && !acierto) {
      setFallidas((actual) => [...actual, indice]);
      pixiDice([{ de: "pixi", texto: `Casi. ${reto.pista}` }], liberar);
      return;
    }

    const valor = PUNTOS_POR_MODO[modo];
    const cambio = acierto ? valor : -valor;
    const nuevos = puntos + cambio;
    const fecha = new Date().toISOString();
    const cambios: Partial<Perfil> = {
      puntos: nuevos,
      miniRetosResueltos: [...resueltos, reto.id],
      ultimaActividad: { modo, cambio, fecha },
      historialPixi: [
        ...(perfil.historialPixi ?? []),
        { retoId: reto.id, modo, acierto: acierto && fallidas.length === 0, cambio, fecha },
      ],
    };
    setResuelto(true);
    actualizarPerfil(cambios);

    const consejo = siguientePaso(nuevos);
    pixiDice([
      {
        de: "pixi",
        texto: acierto
          ? modo === "normal"
            ? `¡Lo encontraron! +${valor} punto extra.`
            : `¡Arriesgaron y ganaron! +${valor} puntos extra.`
          : `Esta vez no. Pierden ${valor} puntos extra.`,
      },
      { de: "pixi", texto: reto.explicacion },
      ...(consejo ? [{ de: "pixi" as const, texto: consejo }] : []),
    ], liberar);
  }

  if (!cargado || !funciones.chatPixi) return null;

  return (
    <div className={cn(styles.raiz, marco?.plegada && styles.raizPlegada)}>
      <AnimatePresence>
        {abierto && (
          <motion.section
            className={styles.panel}
            aria-label="Chat con Pixi"
            initial={sinMovimiento ? false : { opacity: 0, x: -16, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={sinMovimiento ? { opacity: 0 } : { opacity: 0, x: -16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className={styles.cabecera}>
              <span className={styles.avatar}>
                <Image src={PIXI_CARA} alt="" />
              </span>
              <div className={styles.titulo}>
                <PixiCodeLogo tone="claro" size="sm" soloPixi className={styles.marca} />
                <small>Actividades extra para el examen</small>
              </div>
              {voz.disponible && (
                <button
                  type="button"
                  className={styles.cerrar}
                  onClick={voz.alternarSilencio}
                  aria-pressed={!voz.silenciada}
                  aria-label={voz.silenciada ? "Activar la voz y los sonidos" : "Silenciar la voz y los sonidos"}
                  title={voz.silenciada ? "Activar la voz" : "Silenciar la voz"}
                >
                  <FontAwesomeIcon icon={voz.silenciada ? faVolumeXmark : faVolumeHigh} />
                </button>
              )}
              <button
                type="button"
                className={styles.cerrar}
                onClick={() => {
                  voz.callar();
                  setAbierto(false);
                }}
                aria-label="Cerrar el chat"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </header>

            {sesion && (
              <div className={styles.marcador}>
                <div className={styles.puntos}>
                  <b>{textoPuntos(puntos)}</b>
                  <small>
                    {grado !== null && `Grado ${infoGrado(grado).nombre}. `}
                    Suman a la nota del próximo examen, máximo un punto.{" "}
                    {MINI_RETOS.filter((r) => !resueltos.includes(r.id) && (grado === null || r.grados.includes(grado))).length} actividades
                    disponibles.
                  </small>
                </div>
                <span className={cn(styles.bono, puntos < 0 && styles.bonoNegativo)}>{formatoBono(puntos)}</span>
              </div>
            )}

            <div ref={lista} className={styles.mensajes} aria-live="polite">
              {!sesion && (
                <div className={cn(styles.burbuja, styles.dePixi)}>
                  Para ganar puntos extra, primero entren con el código de la clase.
                  <Link href="/unirse" className={styles.enlace}>
                    Entrar con el código
                  </Link>
                </div>
              )}

              {mensajes.map((mensaje) =>
                mensaje.de === "reto" ? (
                  <div key={mensaje.id} className={cn(styles.tarjetaReto, mensaje.modo !== "normal" && styles.tarjetaRiesgo)}>
                    {mensaje.modo !== "normal" && <span className={styles.etiquetaRiesgo}>{ETIQUETA_MODO[mensaje.modo]}</span>}
                    <p>{mensaje.reto.pregunta}</p>
                    <VisualReto reto={mensaje.reto} />
                  </div>
                ) : (
                  <div
                    key={mensaje.id}
                    className={cn(styles.burbuja, mensaje.de === "pixi" ? styles.dePixi : styles.dePareja)}
                  >
                    {mensaje.texto}
                  </div>
                ),
              )}

              {escribiendo && (
                <div className={cn(styles.burbuja, styles.dePixi, styles.escribiendo)} aria-label="Pixi está escribiendo">
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>

            {sesion && preguntandoGrado && !escribiendo && (
              <div className={cn(styles.respuestas, styles.grados)}>
                {GRADOS.map((g) => (
                  <button key={g.numero} type="button" className={styles.opcion} onClick={() => elegirGrado(g.numero)}>
                    {g.numero}°
                  </button>
                ))}
              </div>
            )}

            {eligiendo && (
              <div className={styles.respuestas}>
                {opcionesDeModo(puntos).map((opcion) => (
                  <button
                    key={opcion.modo}
                    type="button"
                    className={cn(styles.opcion, opcion.oscura && styles.opcionRiesgo)}
                    onClick={() => elegir(opcion)}
                  >
                    {opcion.titulo}
                    <small>{opcion.detalle}</small>
                  </button>
                ))}
              </div>
            )}

            {sesion && retoActivo && !resuelto && !escribiendo && (
              <div className={styles.respuestas}>
                {retoActivo.reto.opciones.map((opcion, i) => (
                  <button
                    key={opcion}
                    type="button"
                    className={styles.opcion}
                    onClick={() => responder(i)}
                    disabled={fallidas.includes(i)}
                  >
                    {opcion}
                  </button>
                ))}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
