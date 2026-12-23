import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_ADMIN, sesionValida } from "@/lib/admin/sesion-servidor";

/** El panel de administración solo se entrega a quien entró con la clave. */
export function proxy(request: NextRequest) {
  if (sesionValida(request.cookies.get(COOKIE_ADMIN)?.value)) return NextResponse.next();
  return NextResponse.redirect(new URL("/entrar/admin", request.url));
}

export const config = {
  matcher: "/admin/:path*",
};
