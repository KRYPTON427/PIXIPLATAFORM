import { timingSafeEqual } from "node:crypto";

/*
 * Comprueba la clave del administrador en el servidor (variable ADMIN_CLAVE).
 * Sin la variable, en desarrollo se usa «pixi-admin»; en producción no deja entrar.
 */
const intentos = new Map<string, { cuenta: number; desde: number }>();

function permitido(ip: string): boolean {
  const ahora = Date.now();
  const r = intentos.get(ip);
  if (!r || ahora - r.desde > 10 * 60_000) {
    intentos.set(ip, { cuenta: 1, desde: ahora });
    return true;
  }
  r.cuenta += 1;
  return r.cuenta <= 8;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!permitido(ip)) return Response.json({ ok: false, error: "Demasiados intentos. Esperen 10 minutos." }, { status: 429 });

  const esperada = process.env.ADMIN_CLAVE ?? (process.env.NODE_ENV === "production" ? "" : "pixi-admin");
  let clave = "";
  try {
    ({ clave } = await request.json());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (!esperada || typeof clave !== "string") return Response.json({ ok: false }, { status: 401 });
  const a = Buffer.from(clave);
  const b = Buffer.from(esperada);
  const ok = a.length === b.length && timingSafeEqual(a, b);
  return Response.json({ ok }, { status: ok ? 200 : 401 });
}
