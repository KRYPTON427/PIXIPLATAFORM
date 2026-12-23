"use client";

import { Icono, iOjo, iOjoCerrado } from "@/components/ui/Icono";
import { useRouter } from "next/navigation";
import { useEstadoLocal, useSesionDocente } from "@/lib/retos/estado-local";
import { useEffect, useId, useState, type FormEvent } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { cuentaCorrecta, puedeCifrar } from "@/lib/retos/cuenta-docente";

const CAMPO =
  "block h-12 w-full rounded-full border-[1.5px] border-noche/25 bg-white px-5 text-[15px] text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/80 focus:border-morado focus:ring-[3px] focus:ring-morado/20";

/**
 * Acceso de docentes. Si en este computador ya hay una cuenta, pide correo y contraseña;
 * si no, ofrece crearla o mirar la demostración.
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
  const [global, , cargado] = useEstadoLocal();
  const cuenta = global.cuentaDocente;
  const bloqueado = (global.admin?.docentesInactivos ?? []).includes("d1");
  const [error, setError] = useState("");
  const [mayusculas, setMayusculas] = useState(false);

  function entrar() {
    setEnviando(true);
    abrirSesion();
    router.push("/docente");
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    if (!cuenta) return;
    if (!puedeCifrar()) {
      setError("Abre Pixi Code con una dirección que empiece por https para poder entrar.");
      return;
    }
    setError("");
    setEnviando(true);
    if (await cuentaCorrecta(cuenta, String(datos.get("correo")), String(datos.get("clave")))) {
      entrar();
      return;
    }
    setEnviando(false);
    setError("El correo o la contraseña no coinciden. Revísalos y vuelve a intentar.");
  }

  /* Mientras se lee lo guardado en el equipo, se reserva el espacio para que nada salte. */
  if (!cargado) return <div className="mt-6 min-h-[210px]" />;

  if (!cuenta) {
    return (
      <div className="mt-6 space-y-3">
        <p className="rounded-2xl bg-perla px-4 py-3 text-[15px] text-noche">
          En este computador todavía no hay una cuenta de docente. Créala una vez y quedará protegida con tu contraseña.
        </p>
        <BotonPixi href="/entrar/docente/registro" tono="noche" className="w-full">
          Crear mi cuenta
        </BotonPixi>
        {bloqueado ? (
          <p className="m-0 text-center text-[14px] text-gris">El administrador cerró la demostración.</p>
        ) : (
          <button
            type="button"
            onClick={entrar}
            disabled={enviando}
            className="block min-h-11 w-full text-[15px] font-semibold text-morado-2 underline underline-offset-4"
          >
            {enviando ? "Abriendo…" : "Ver la demostración con un curso de ejemplo"}
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="mt-6 space-y-3">
      {mayusculas && (
        <p role="status" className="m-0 px-4 text-[13px] font-semibold text-[#7A5A0D]">
          Las mayúsculas están activadas.
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-2xl bg-[#FFF1EC] px-4 py-2 text-[14px] font-semibold text-[#B5321F]">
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
          <Icono icono={verClave ? iOjoCerrado : iOjo} className="size-4" />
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
          La cuenta vive solo en este computador. Pide al administrador que la restablezca en su panel, en
          «Desarrollo». Tus cursos y notas no se borran.
        </p>
      )}

      <BotonPixi type="submit" tono="noche" className="w-full" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </BotonPixi>
    </form>
  );
}
