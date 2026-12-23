/*
 * Contraseña del docente en este computador. Se guarda cifrada (PBKDF2), nunca como se escribió.
 * Las cuentas que sirven en cualquier computador llegarán con Supabase Auth.
 */

export interface CuentaDocente {
  correo: string;
  sal: string;
  clave: string;
}

const VUELTAS = 310_000;
const aTexto = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
const aBytes = (texto: string) => new Uint8Array((texto.match(/../g) ?? []).map((par) => Number.parseInt(par, 16)));

/** El navegador solo cifra en páginas seguras (https) o en el mismo computador (localhost). */
export const puedeCifrar = () => typeof crypto !== "undefined" && Boolean(crypto.subtle);

async function cifrar(clave: string, sal: string): Promise<string> {
  const llave = await crypto.subtle.importKey("raw", new TextEncoder().encode(clave), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: aBytes(sal), iterations: VUELTAS },
    llave,
    256,
  );
  return aTexto(new Uint8Array(bits));
}

const limpiar = (correo: string) => correo.trim().toLowerCase();

export async function crearCuenta(correo: string, clave: string): Promise<CuentaDocente> {
  const sal = aTexto(crypto.getRandomValues(new Uint8Array(16)));
  return { correo: limpiar(correo), sal, clave: await cifrar(clave, sal) };
}

export async function cuentaCorrecta(cuenta: CuentaDocente, correo: string, clave: string): Promise<boolean> {
  return limpiar(correo) === cuenta.correo && (await cifrar(clave, cuenta.sal)) === cuenta.clave;
}
