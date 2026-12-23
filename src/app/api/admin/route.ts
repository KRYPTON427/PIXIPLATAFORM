import { cookies } from "next/headers";
import { claveCorrecta, COOKIE_ADMIN, crearSesion, DURACION_SEGUNDOS } from "@/lib/admin/sesion-servidor";
import { crearLimite } from "@/lib/limite-ip";

/*
 * POST   /api/admin { clave }  comprueba la clave (variable ADMIN_CLAVE) y abre la sesión.
 * DELETE /api/admin            cierra la sesión.
 */
const permitido = crearLimite(8, 10 * 60_000);

export async function POST(request: Request) {
  if (!permitido(request)) {
    return Response.json({ ok: false, error: "Demasiados intentos. Esperen 10 minutos." }, { status: 429 });
  }
  let clave: unknown;
  try {
    ({ clave } = await request.json());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (typeof clave !== "string" || !claveCorrecta(clave)) return Response.json({ ok: false }, { status: 401 });

  const seguro = (request.headers.get("x-forwarded-proto") ?? new URL(request.url).protocol).startsWith("https");
  (await cookies()).set(COOKIE_ADMIN, crearSesion(), {
    httpOnly: true,
    sameSite: "strict",
    secure: seguro,
    path: "/",
    maxAge: DURACION_SEGUNDOS,
  });
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).delete(COOKIE_ADMIN);
  return Response.json({ ok: true });
}
