import { connection } from "next/server";

/*
 * Voz de Pixi con ElevenLabs. La clave vive solo en el servidor (ELEVENLABS_API_KEY)
 * y nunca llega al navegador. Sin clave, el navegador usa su propia voz.
 *
 * GET  /api/voz            → { disponible: boolean }
 * POST /api/voz { texto }  → audio/mpeg con la frase dicha por Pixi
 */

import { esVozPermitida, VOZ_POR_DEFECTO } from "@/lib/voces-pixi";
const MODELO = "eleven_multilingual_v2";
const LARGO_MAXIMO = 400;

/** Límite sencillo por IP para que nadie gaste los créditos llamando sin parar. */
const LIMITE_POR_MINUTO = 40;
const pedidos = new Map<string, { cuenta: number; desde: number }>();

/** Las frases de Pixi se repiten mucho: se guardan las últimas en memoria. */
const CACHE_MAXIMO = 300;
const cache = new Map<string, ArrayBuffer>();

function permitido(ip: string): boolean {
  const ahora = Date.now();
  const registro = pedidos.get(ip);
  if (!registro || ahora - registro.desde > 60_000) {
    pedidos.set(ip, { cuenta: 1, desde: ahora });
    return true;
  }
  registro.cuenta += 1;
  return registro.cuenta <= LIMITE_POR_MINUTO;
}

export async function GET() {
  await connection();
  return Response.json({ disponible: Boolean(process.env.ELEVENLABS_API_KEY) });
}

export async function POST(request: Request) {
  const clave = process.env.ELEVENLABS_API_KEY;
  if (!clave) return Response.json({ error: "Sin voz de ElevenLabs configurada" }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!permitido(ip)) return Response.json({ error: "Demasiadas frases seguidas" }, { status: 429 });

  let texto: unknown;
  let vozPedida: unknown;
  try {
    ({ texto, voz: vozPedida } = await request.json());
  } catch {
    return Response.json({ error: "Cuerpo inválido" }, { status: 400 });
  }
  if (typeof texto !== "string" || texto.trim() === "" || texto.length > LARGO_MAXIMO) {
    return Response.json({ error: "Texto inválido" }, { status: 400 });
  }
  const frase = texto.trim();

  /* Solo voces de la lista: nadie puede gastar créditos con otra voz. */
  const voz = esVozPermitida(vozPedida) ? vozPedida : process.env.PIXI_VOZ_ID || VOZ_POR_DEFECTO;
  const llave = `${voz}::${frase}`;
  const guardado = cache.get(llave);
  if (guardado) {
    return new Response(guardado, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=86400" } });
  }

  const respuesta = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voz)}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": clave, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({
      text: frase,
      model_id: MODELO,
      language_code: "es",
      voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true },
    }),
  });
  if (!respuesta.ok) {
    return Response.json({ error: "ElevenLabs no respondió" }, { status: 502 });
  }

  const audio = await respuesta.arrayBuffer();
  if (cache.size >= CACHE_MAXIMO) cache.delete(cache.keys().next().value as string);
  cache.set(llave, audio);
  return new Response(audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=86400" } });
}
