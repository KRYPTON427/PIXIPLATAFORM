import { createHmac, timingSafeEqual } from "node:crypto";

/*
 * Sesión del administrador. El servidor firma una cookie que el navegador no puede leer ni inventar.
 * Al cambiar ADMIN_CLAVE se cierran todas las sesiones abiertas. Solo para código del servidor.
 */

export const COOKIE_ADMIN = "pixi-admin";
export const DURACION_SEGUNDOS = 8 * 60 * 60;

/** Sin la variable, en desarrollo se usa «pixi-admin»; en producción no deja entrar. */
export function claveAdmin(): string {
  return process.env.ADMIN_CLAVE ?? (process.env.NODE_ENV === "production" ? "" : "pixi-admin");
}

const firmar = (vence: string) => createHmac("sha256", claveAdmin()).update(`admin.${vence}`).digest("hex");

function iguales(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function claveCorrecta(clave: string): boolean {
  const esperada = claveAdmin();
  return esperada !== "" && iguales(clave, esperada);
}

export function crearSesion(): string {
  const vence = String(Date.now() + DURACION_SEGUNDOS * 1000);
  return `${vence}.${firmar(vence)}`;
}

export function sesionValida(cookie: string | undefined): boolean {
  if (!cookie || claveAdmin() === "") return false;
  const [vence, firma = ""] = cookie.split(".");
  return Number(vence) > Date.now() && iguales(firma, firmar(vence));
}
