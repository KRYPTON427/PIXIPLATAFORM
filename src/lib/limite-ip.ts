/** Límite sencillo de pedidos por IP, en memoria. Los registros vencidos se borran para no llenarla. */
export function crearLimite(maximo: number, ventanaMs: number) {
  const registros = new Map<string, { cuenta: number; desde: number }>();
  return (request: Request): boolean => {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const ahora = Date.now();
    if (registros.size > 500) {
      for (const [llave, r] of registros) if (ahora - r.desde > ventanaMs) registros.delete(llave);
    }
    const registro = registros.get(ip);
    if (!registro || ahora - registro.desde > ventanaMs) {
      registros.set(ip, { cuenta: 1, desde: ahora });
      return true;
    }
    registro.cuenta += 1;
    return registro.cuenta <= maximo;
  };
}
