import { cookies } from "next/headers";
import { guardarMantenimiento, leerMantenimiento } from "@/lib/admin/mantenimiento-servidor";
import { LARGO_MENSAJE } from "@/lib/admin/mantenimiento";
import { COOKIE_ADMIN, sesionValida } from "@/lib/admin/sesion-servidor";

/*
 * GET /api/mantenimiento  cualquiera: si la plataforma está cerrada, el mensaje y si quien pregunta es el administrador.
 * PUT /api/mantenimiento  solo el administrador: la cierra o la abre para todos.
 */
const esAdmin = async () => sesionValida((await cookies()).get(COOKIE_ADMIN)?.value);
const SIN_GUARDAR = { headers: { "Cache-Control": "no-store" } };

export async function GET() {
  const admin = await esAdmin();
  return Response.json({ ...(await leerMantenimiento()), admin }, SIN_GUARDAR);
}

export async function PUT(request: Request) {
  if (!(await esAdmin())) {
    return Response.json({ error: "Su sesión de administrador se cerró. Entren otra vez." }, { status: 401 });
  }
  let datos: { activo?: unknown; mensaje?: unknown; hasta?: unknown } | null;
  try {
    datos = await request.json();
  } catch {
    datos = null;
  }
  if (!datos || typeof datos.activo !== "boolean" || typeof datos.mensaje !== "string") {
    return Response.json({ error: "Faltan datos del mantenimiento." }, { status: 400 });
  }
  const hasta = typeof datos.hasta === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(datos.hasta) ? datos.hasta : undefined;
  const nuevo = { activo: datos.activo, mensaje: datos.mensaje.trim().slice(0, LARGO_MENSAJE), hasta };
  try {
    await guardarMantenimiento(nuevo);
  } catch (error) {
    console.error("No se pudo guardar el mantenimiento", error);
    return Response.json(
      { error: "El servidor no pudo guardar el cambio. La plataforma sigue como estaba." },
      { status: 503 },
    );
  }
  return Response.json({ ...nuevo, admin: true }, SIN_GUARDAR);
}
