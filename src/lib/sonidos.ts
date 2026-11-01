"use client";

/*
 * Sonidos cortos del chat de Pixi hechos con Web Audio, sin archivos.
 * acierto: dos notas que suben. error: una nota grave que baja.
 * mensaje: un «pop» suave. riesgo: tres notas de suspenso.
 */

export type Sonido = "acierto" | "error" | "mensaje" | "riesgo" | "premio" | "plegar" | "desplegar";

/** Misma preferencia que la voz de Pixi: si la silenciaron, tampoco suenan efectos. */
function silenciado(): boolean {
  try {
    return window.localStorage.getItem("pixi-code:voz-silenciada") === "1";
  } catch {
    return false;
  }
}

function barrido(ctx: AudioContext, desde: number, hasta: number) {
  const osc = ctx.createOscillator();
  const gan = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(desde, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(hasta, ctx.currentTime + 0.18);
  gan.gain.setValueAtTime(0.07, ctx.currentTime);
  gan.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
  osc.connect(gan).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.25);
}

let contexto: AudioContext | null = null;

function obtenerContexto(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  contexto ??= new Ctor();
  if (contexto.state === "suspended") void contexto.resume();
  return contexto;
}

function nota(ctx: AudioContext, frecuencia: number, inicio: number, duracion: number, tipo: OscillatorType, volumen = 0.12) {
  const osc = ctx.createOscillator();
  const gan = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(frecuencia, ctx.currentTime + inicio);
  gan.gain.setValueAtTime(0, ctx.currentTime + inicio);
  gan.gain.linearRampToValueAtTime(volumen, ctx.currentTime + inicio + 0.02);
  gan.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + inicio + duracion);
  osc.connect(gan).connect(ctx.destination);
  osc.start(ctx.currentTime + inicio);
  osc.stop(ctx.currentTime + inicio + duracion + 0.05);
}

export function sonar(sonido: Sonido) {
  if (typeof window === "undefined" || silenciado()) return;
  const ctx = obtenerContexto();
  if (!ctx) return;
  switch (sonido) {
    case "acierto":
      nota(ctx, 659, 0, 0.18, "triangle");
      nota(ctx, 988, 0.12, 0.3, "triangle");
      break;
    case "premio":
      nota(ctx, 523, 0, 0.16, "triangle");
      nota(ctx, 659, 0.1, 0.16, "triangle");
      nota(ctx, 784, 0.2, 0.16, "triangle");
      nota(ctx, 1047, 0.3, 0.4, "triangle");
      break;
    case "error": {
      const osc = ctx.createOscillator();
      const gan = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.3);
      gan.gain.setValueAtTime(0.06, ctx.currentTime);
      gan.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      osc.connect(gan).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
      break;
    }
    case "riesgo":
      nota(ctx, 392, 0, 0.14, "square", 0.05);
      nota(ctx, 370, 0.16, 0.14, "square", 0.05);
      nota(ctx, 349, 0.32, 0.3, "square", 0.05);
      break;
    case "plegar":
      barrido(ctx, 700, 300);
      break;
    case "desplegar":
      barrido(ctx, 300, 700);
      break;
    case "mensaje":
      nota(ctx, 880, 0, 0.08, "sine", 0.06);
      break;
  }
}
