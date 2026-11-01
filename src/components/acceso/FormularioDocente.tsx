"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { useEstadoLocal, useSesionDocente } from "@/lib/retos/estado-local";
import { useEffect, useId, useState, type FormEvent } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { LogoGoogle } from "./LogoGoogle";

const CAMPO =
  "block h-12 w-full rounded-full border-[1.5px] border-noche/25 bg-white px-5 text-[15px] text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/80 focus:border-morado focus:ring-[3px] focus:ring-morado/20";

/**
 * Acceso de docentes: correo y contraseña, o Google.
 * Todavía sin cuentas: ambos caminos abren el panel del docente con datos de ejemplo.
 * Con Supabase Auth, el botón de Google iniciará la sesión real.
 */
export function FormularioDocente() {
  const router = useRouter();
  const correoId = useId();
  const claveId = useId();
  const [verClave, setVerClave] = useState(false);
  const [olvido, setOlvido] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // Next conserva el estado de las páginas visitadas: al salir de esta, se reinicia el envío.
  useEffect(() => () => setEnviando(false), []);

  const { entrar: abrirSesion } = useSesionDocente();
  const [global] = useEstadoLocal();
  const bloqueado = (global.admin?.docentesInactivos ?? []).includes("d1");
  const [error, setError] = useState("");
  const [mayusculas, setMayusculas] = useState(false);

  function entrar() {
    /* Si el administrador le quitó el acceso a la cuenta de muestra, no entra. */
    if (bloqueado) {
      setError("Esta cuenta no tiene acceso. Escriban al administrador de Pixi Code.");
      return;
    }
    setEnviando(true);
    abrirSesion();
    router.push("/docente");
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    entrar();
  }

  return (
    <form onSubmit={enviar} className="mt-6 space-y-3">
      {mayusculas && (
        <p role="status" className="m-0 px-4 text-[13px] font-semibold text-[#7A5A0D]">
          Las mayúsculas están activadas.
        </p>
      )}
      {error && (
        <p role="alert" className="m-0 rounded-2xl bg-[#FFF1EC] px-4 py-2 text-[14px] font-semibold text-[#B5321F]">
          {error}
        </p>
      )}
      <label htmlFor={correoId} className="sr-only">
        Correo del docente
      </label>
      <input
        id={correoId}
        name="correo"
        type="email"
        autoComplete="email"
        required
        placeholder="Correo del docente"
        className={CAMPO}
      />
      <div className="relative">
        <label htmlFor={claveId} className="sr-only">
          Contraseña
        </label>
        <input
          id={claveId}
          name="clave"
          type={verClave ? "text" : "password"}
          autoComplete="current-password"
          required
          minLength={6}
          placeholder="Contraseña"
          className={`${CAMPO} pr-14`}
          onKeyUp={(e) => setMayusculas(e.getModifierState("CapsLock"))}
        />
        <button
          type="button"
          onClick={() => setVerClave((valor) => !valor)}
          aria-label={verClave ? "Ocultar contraseña" : "Mostrar contraseña"}
          aria-pressed={verClave}
          className="absolute top-1/2 right-4 grid size-9 -translate-y-1/2 place-items-center rounded-full text-gris transition-colors hover:text-noche"
        >
          <FontAwesomeIcon icon={verClave ? faEyeSlash : faEye} className="size-4" />
        </button>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOlvido((valor) => !valor)}
          className="text-[13px] font-semibold text-noche/70 underline-offset-4 hover:underline"
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>
      {olvido && (
        <p role="status" className="m-0 rounded-xl bg-perla px-4 py-3 text-[13px] text-gris">
          Cuando conectemos las cuentas podrás recuperarla por correo. Por ahora entra con cualquier
          dato o con Google.
        </p>
      )}

      <BotonPixi type="submit" tono="noche" className="w-full" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </BotonPixi>

      <div className="flex items-center gap-4 py-1" role="separator" aria-label="o continúa con">
        <span className="h-px flex-1 bg-noche/15" />
        <span className="text-[13px] text-gris">o continúa con</span>
        <span className="h-px flex-1 bg-noche/15" />
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={entrar}
          disabled={enviando}
          aria-label="Iniciar sesión con Google"
          className="grid size-14 place-items-center rounded-full border-[1.5px] border-noche/20 bg-white transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-12px_rgba(14,10,24,0.5)] disabled:opacity-50"
        >
          <LogoGoogle className="size-6" />
        </button>
      </div>

    </form>
  );
}
