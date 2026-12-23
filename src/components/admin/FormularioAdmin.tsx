"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useAdmin } from "@/lib/admin/admin";

const CAMPO =
  "block h-12 w-full rounded-full border-[1.5px] border-noche/25 bg-white px-5 text-[15px] text-noche outline-none placeholder:text-gris/80 focus:border-morado focus:ring-[3px] focus:ring-morado/20";

/** Acceso del administrador con la clave que se configura en el servidor. */
export function FormularioAdmin() {
  const router = useRouter();
  const { entrar } = useAdmin();
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mayus, setMayus] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEnviando(true);
    setError("");
    try {
      const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clave }) });
      const datos = (await r.json()) as { ok?: boolean; error?: string };
      if (!datos.ok) {
        setError(datos.error ?? "La clave no es correcta.");
        setEnviando(false);
        return;
      }
      entrar();
      /* Olvida lo que el navegador guardó antes de entrar y abre el panel. */
      router.refresh();
      router.push("/admin");
    } catch {
      setError("No pudimos comprobar la clave. Revisen la conexión.");
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} className="mt-6 space-y-3">
      <label className="block">
        <span className="sr-only">Clave de administrador</span>
        <input type="password" required autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} placeholder="Clave de administrador" className={CAMPO} onKeyUp={(e) => setMayus(e.getModifierState("CapsLock"))} />
      </label>
      {mayus && <p className="m-0 px-4 text-[13px] font-semibold text-[#7A5A0D]">Las mayúsculas están activadas.</p>}
      {error && (
        <p role="alert" className="m-0 text-[14px] font-semibold text-error">
          {error}
        </p>
      )}
      <BotonPixi type="submit" tono="noche" className="h-12 w-full text-[15px]" disabled={enviando || !clave}>
        {enviando ? "Comprobando…" : "Entrar al panel de administración"}
      </BotonPixi>
    </form>
  );
}
