"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { leerConfigPlataforma } from "@/lib/admin/admin";

/*
 * Voz de Pixi. Si el servidor tiene la clave de ElevenLabs, habla con una voz joven
 * de español de México («Valentina»). Si no, usa la síntesis de voz del navegador y busca
 * una voz femenina mexicana (Dalia en Edge, Paulina en Mac, Sabina o Renata en otros equipos).
 */

const NOMBRES_PREFERIDOS = /dalia|paulina|sabina|renata|marisol|camila|mia|paloma|female|mujer/i;
const CLAVE_SILENCIO = "pixi-code:voz-silenciada";

function elegirVoz(voces: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const mexicanas = voces.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("es-mx"));
  return (
    mexicanas.find((v) => NOMBRES_PREFERIDOS.test(v.name) && /natural|online/i.test(v.name)) ??
    mexicanas.find((v) => NOMBRES_PREFERIDOS.test(v.name)) ??
    mexicanas[0] ??
    voces.find((v) => /es-us/i.test(v.lang) && /google|paloma|female/i.test(v.name)) ??
    voces.find((v) => v.lang.toLowerCase().startsWith("es")) ??
    null
  );
}

/** Quita lo que no se debe leer en voz alta, como el signo menos o las comillas. */
function limpiar(texto: string): string {
  return texto.replace(/−/g, "menos ").replace(/\+(\d)/g, "más $1").replace(/[«»"]/g, "");
}

/** Se pregunta una sola vez al servidor si hay voz de ElevenLabs. */
let elevenDisponible: Promise<boolean> | null = null;
function hayEleven(): Promise<boolean> {
  elevenDisponible ??= fetch("/api/voz")
    .then((r) => (r.ok ? r.json() : { disponible: false }))
    .then((datos: { disponible?: boolean }) => Boolean(datos.disponible))
    .catch(() => false);
  return elevenDisponible;
}

/** Pide el audio a ElevenLabs. Devuelve null si no se pudo, para usar la voz del navegador. */
async function audioDeEleven(texto: string): Promise<Blob | null> {
  if (!(await hayEleven())) return null;
  try {
    const guardado = JSON.parse(window.localStorage.getItem("pixi-code:estado") ?? "{}");
    if (guardado?.admin?.funciones?.vozEleven === false) return null;
  } catch {
    /* sin estado: se usa la voz de ElevenLabs si hay clave */
  }
  try {
    const respuesta = await fetch("/api/voz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texto, voz: leerConfigPlataforma().vozPixi }),
    });
    return respuesta.ok ? await respuesta.blob() : null;
  } catch {
    return null;
  }
}

export function useVozPixi() {
  const [silenciada, setSilenciada] = useState(() => {
    try {
      return typeof window !== "undefined" && window.localStorage.getItem(CLAVE_SILENCIO) === "1";
    } catch {
      return false;
    }
  });
  const voz = useRef<SpeechSynthesisVoice | null>(null);
  /** Las frases suenan en orden, una tras otra. */
  const cola = useRef<Promise<void>>(Promise.resolve());
  /** Sube al callar: las frases pendientes de antes ya no suenan. */
  const generacion = useRef(0);
  const audioActual = useRef<HTMLAudioElement | null>(null);
  const hayNavegador = typeof window !== "undefined" && "speechSynthesis" in window;
  const disponible = typeof window !== "undefined";

  useEffect(() => {
    if (!hayNavegador) return;
    const cargar = () => {
      voz.current = elegirVoz(window.speechSynthesis.getVoices());
    };
    cargar();
    window.speechSynthesis.addEventListener("voiceschanged", cargar);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", cargar);
      window.speechSynthesis.cancel();
    };
  }, [hayNavegador]);

  useEffect(
    () => () => {
      audioActual.current?.pause();
    },
    [],
  );

  const hablarNavegador = useCallback(
    (texto: string) =>
      new Promise<void>((listo) => {
        if (!hayNavegador) return listo();
        const frase = new SpeechSynthesisUtterance(texto);
        frase.lang = voz.current?.lang ?? "es-MX";
        if (voz.current) frase.voice = voz.current;
        frase.pitch = 1.15;
        frase.rate = 1.02;
        frase.onend = () => listo();
        frase.onerror = () => listo();
        // Chrome a veces deja la voz en pausa; se reanuda antes de hablar.
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        window.speechSynthesis.speak(frase);
      }),
    [hayNavegador],
  );

  const hablar = useCallback(
    (texto: string) => {
      if (!disponible || silenciada) return;
      const limpio = limpiar(texto);
      const turno = generacion.current;
      // El audio se pide de una vez para que no haya silencios largos entre frases.
      const pedido = audioDeEleven(limpio);
      cola.current = cola.current.then(async () => {
        const audio = await pedido;
        if (turno !== generacion.current) return;
        if (!audio) {
          await hablarNavegador(limpio);
          return;
        }
        const url = URL.createObjectURL(audio);
        const reproductor = new Audio(url);
        audioActual.current = reproductor;
        await new Promise<void>((listo) => {
          reproductor.onended = () => listo();
          reproductor.onerror = () => listo();
          reproductor.play().catch(() => listo());
        });
        URL.revokeObjectURL(url);
      });
    },
    [disponible, silenciada, hablarNavegador],
  );

  /** Detiene lo que esté sonando y descarta las frases pendientes. */
  const callar = useCallback(() => {
    generacion.current += 1;
    cola.current = Promise.resolve();
    audioActual.current?.pause();
    if (hayNavegador) window.speechSynthesis.cancel();
  }, [hayNavegador]);

  /**
   * Algunos navegadores solo dejan hablar si la voz empieza durante un clic.
   * Se llama en el mismo clic que abre el chat. También pregunta si hay voz de ElevenLabs.
   */
  const desbloquear = useCallback(() => {
    if (silenciada) return;
    void hayEleven();
    if (!hayNavegador) return;
    window.speechSynthesis.cancel();
    const vacia = new SpeechSynthesisUtterance(" ");
    vacia.volume = 0;
    window.speechSynthesis.speak(vacia);
    window.speechSynthesis.resume();
  }, [silenciada, hayNavegador]);

  const alternarSilencio = useCallback(() => {
    setSilenciada((actual) => {
      const nuevo = !actual;
      if (nuevo) {
        generacion.current += 1;
        audioActual.current?.pause();
        if (hayNavegador) window.speechSynthesis.cancel();
      }
      try {
        window.localStorage.setItem(CLAVE_SILENCIO, nuevo ? "1" : "0");
      } catch {
        /* sin almacenamiento: la preferencia dura mientras la página esté abierta */
      }
      return nuevo;
    });
  }, [hayNavegador]);

  return { hablar, callar, desbloquear, silenciada, alternarSilencio, disponible };
}
