import { NextResponse, type NextRequest } from "next/server";
import { leerMantenimiento } from "@/lib/admin/mantenimiento-servidor";
import { COOKIE_ADMIN, sesionValida } from "@/lib/admin/sesion-servidor";

const CIERRE = "/mantenimiento";

/**
 * Antes de entregar una página: el panel de administración pide la clave, y si la plataforma está
 * en mantenimiento todos ven el aviso, menos el administrador.
 */
export async function proxy(request: NextRequest) {
  const ruta = request.nextUrl.pathname;
  const admin = sesionValida(request.cookies.get(COOKIE_ADMIN)?.value);

  if (ruta === "/admin" || ruta.startsWith("/admin/")) {
    return admin ? NextResponse.next() : NextResponse.redirect(new URL("/entrar/admin", request.url));
  }
  /* El acceso del administrador nunca se cierra: desde ahí se vuelve a abrir la plataforma. */
  if (ruta === "/entrar/admin") return NextResponse.next();

  const { activo } = await leerMantenimiento();
  if (activo && !admin) return NextResponse.rewrite(new URL(CIERRE, request.url));
  if (!activo && ruta === CIERRE) return NextResponse.redirect(new URL("/", request.url));
  return NextResponse.next();
}

export const config = {
  /* Todas las páginas; no los archivos (tienen punto), ni la API, ni lo interno de Next. */
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
