"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { leerConfigPlataforma, useFunciones } from "@/lib/admin/admin";
import { useEstadoLocal } from "@/lib/retos/estado-local";
import { COLEGIOS } from "@/lib/admin/datos";

const CAMPO =
  "block h-12 w-full rounded-full border-[1.5px] border-noche/25 bg-white px-5 text-[15px] text-noche outline-none transition-[box-shadow,border-color] placeholder:text-gris/80 focus:border-morado focus:ring-[3px] focus:ring-morado/20";
const LARGO = 60;

/**
 * Registro de un docente nuevo: empieza sin cursos y en el panel crea los suyos.
 * Todavía sin cuentas reales: con Supabase Auth, este formulario creará la cuenta.
 */
export function RegistroDocente() {
  const router = useRouter();
  const id = useId();
  const [estadoGlobal, actualizar] = useEstadoLocal();
  const [enviando, setEnviando] = useState(false);
  const [datos, setDatos] = useState({ nombre: "", institucion: "", area: "Tecnología e informática", correo: "", clave: "" });

  useEffect(() => () => setEnviando(false), []);
  const [verClave, setVerClave] = useState(false);
  const puntaje = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(datos.clave)).length + (datos.clave.length >= 10 ? 1 : 0);
  const fuerza =
    datos.clave.length < 6
      ? { texto: "Muy corta: mínimo 6 caracteres.", clase: "font-semibold text-coral" }
      : puntaje >= 4
        ? { texto: "Contraseña segura.", clase: "font-semibold text-[#3F6B00]" }
        : { texto: "Puede ser más segura: mezclen mayúsculas, números y símbolos.", clase: "font-semibold text-[#7A5A0D]" };
  const funciones = useFunciones();
  if (!funciones.registroDocentes) {
    return (
      <p className="mt-6 rounded-2xl bg-perla p-4 text-[15px] text-[#3A3746]">
        El registro de docentes está cerrado por ahora. Escriban a soporte para pedir una cuenta.
      </p>
    );
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEnviando(true);
    actualizar((global) => ({
      ...global,
      sesion: undefined,
      docenteActivo: { iniciada: new Date().toISOString() },
      configDocente: {
        ayudasPorReto: leerConfigPlataforma().ayudasPorDefecto,
        cuenta: "nueva",
        clasesCreadas: [],
        perfil: {
          nombre: datos.nombre.trim().slice(0, LARGO),
          institucion: datos.institucion.trim().slice(0, LARGO),
          area: datos.area.trim().slice(0, LARGO),
        },
      },
    }));
    router.push("/docente");
  }

  const campo = (clave: keyof typeof datos, etiqueta: string, tipo = "text", extra: Record<string, unknown> = {}) => (
    <label className="block">
      <span className="sr-only">{etiqueta}</span>
      <input
        id={`${id}-${clave}`}
        type={tipo}
        required
        maxLength={LARGO}
        placeholder={etiqueta}
        value={datos[clave]}
        onChange={(e) => setDatos((actual) => ({ ...actual, [clave]: e.target.value }))}
        className={CAMPO}
        {...extra}
      />
    </label>
  );

  return (
    <form onSubmit={enviar} className="mt-6 space-y-3">
      {campo("nombre", "Nombre completo", "text", { autoComplete: "name" })}
      {campo("institucion", "Institución educativa", "text", { autoComplete: "organization", list: `${id}-colegios` })}
      <datalist id={`${id}-colegios`}>
        {(estadoGlobal.admin?.colegios ?? COLEGIOS).map((c) => (
          <option key={c.id} value={c.nombre} />
        ))}
      </datalist>
      {campo("area", "Área que enseña")}
      {campo("correo", "Correo del docente", "email", { autoComplete: "email" })}
      {campo("clave", "Contraseña (mínimo 6 caracteres)", verClave ? "text" : "password", { autoComplete: "new-password", minLength: 6 })}
      <div className="flex items-center justify-between px-2 text-[13px]">
        <span className={fuerza.clase}>{datos.clave ? fuerza.texto : "Usen letras, números y un símbolo."}</span>
        <button type="button" onClick={() => setVerClave((v) => !v)} className="font-semibold text-morado-2 underline underline-offset-4">
          {verClave ? "Ocultar" : "Ver"} contraseña
        </button>
      </div>
      <BotonPixi type="submit" tono="noche" className="h-12 w-full text-[15px]" disabled={enviando}>
        {enviando ? "Creando su cuenta…" : "Crear mi cuenta"}
      </BotonPixi>
    </form>
  );
}
