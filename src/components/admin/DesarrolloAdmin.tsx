"use client";

import { iBasura, Icono, iDescargar, iSubir } from "@/components/ui/Icono";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useAdmin } from "@/lib/admin/admin";
import { useValorCliente } from "@/lib/hooks/useValorCliente";
import { useEstadoLocal, type FuncionesPlataforma } from "@/lib/retos/estado-local";
import { Interruptor } from "./Interruptor";

const FUNCIONES: { clave: keyof FuncionesPlataforma; titulo: string; detalle: string }[] = [
  { clave: "chatPixi", titulo: "Chat de Pixi y puntos extra", detalle: "Actividades extra que suman o restan a la nota del examen." },
  { clave: "python", titulo: "Entorno de Python", detalle: "Editor, actividades por niveles y librerías de datos." },
  { clave: "competencia", titulo: "Competencia de PixiPoints", detalle: "Ranking entre computadores y avisos de puesto." },
  { clave: "vozEleven", titulo: "Voz de ElevenLabs", detalle: "Si se apaga, Pixi habla con la voz del navegador (sin costo)." },
  { clave: "registroDocentes", titulo: "Registro de docentes nuevos", detalle: "Permite crear cuentas desde «Regístrate»." },
];

const CLAVE = "pixi-code:estado";

/** Funciones que se pueden encender o apagar, y herramientas de datos para pruebas. */
export function DesarrolloAdmin() {
  const { funciones, cambiarFuncion, bitacora } = useAdmin();
  const usado = useValorCliente(() => (window.localStorage.getItem(CLAVE) ?? "").length, 0);
  const archivo = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [aviso, setAviso] = useState("");
  const [estado, actualizar] = useEstadoLocal();
  const [confirmar, setConfirmar] = useState(false);

  function exportar() {
    const datos = window.localStorage.getItem(CLAVE) ?? "{}";
    const url = URL.createObjectURL(new Blob([datos], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `pixi-code-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setAviso("Respaldo descargado.");
  }

  async function importar(f: File) {
    try {
      if (f.size > 2 * 1024 * 1024) throw new Error("grande");
      const datos = JSON.parse(await f.text());
      if (typeof datos !== "object" || !datos || !("retos" in datos)) throw new Error("formato");
      window.localStorage.setItem(CLAVE, JSON.stringify(datos));
      window.location.reload();
    } catch {
      setAviso("Ese archivo no es un respaldo válido de Pixi Code.");
    }
  }

  function borrarTodo() {
    window.localStorage.removeItem(CLAVE);
    router.push("/");
    window.setTimeout(() => window.location.reload(), 100);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="space-y-3" aria-labelledby="funciones-titulo">
        <h2 id="funciones-titulo" className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">Funciones de la plataforma</h2>
        {FUNCIONES.map((f) => (
          <Interruptor key={f.clave} titulo={f.titulo} detalle={f.detalle} activo={funciones[f.clave]} alCambiar={(v) => cambiarFuncion(f.clave, v)} />
        ))}
      </section>

      <section className="space-y-3" aria-labelledby="datos-titulo">
        <h2 id="datos-titulo" className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">Datos y pruebas</h2>
        <div className="space-y-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
          <p className="m-0 text-[13.5px] text-[#3A3746]">
            Mientras no esté conectada la base de datos, todo se guarda en este navegador. Descarguen un respaldo antes de
            hacer pruebas.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={exportar} className="inline-flex items-center gap-2 rounded-full bg-lila-c px-4 py-2 text-[13.5px] font-semibold text-morado-2">
              <Icono icono={iDescargar} className="size-3.5" />
              Descargar respaldo
            </button>
            <button type="button" onClick={() => archivo.current?.click()} className="inline-flex items-center gap-2 rounded-full bg-perla px-4 py-2 text-[13.5px] font-semibold text-noche">
              <Icono icono={iSubir} className="size-3.5" />
              Restaurar respaldo
            </button>
            <input ref={archivo} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} onChange={(e) => e.target.files?.[0] && void importar(e.target.files[0])} />
          </div>
          {aviso && (
            <p role="status" className="m-0 text-[13.5px] font-semibold text-morado-2">
              {aviso}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
            <small className="block text-[13px] font-semibold text-gris">Espacio usado en este equipo</small>
            <b className="font-heading text-[22px] text-noche">{(usado / 1024).toFixed(1).replace(".", ",")} KB</b>
            <small className="block text-[13px] text-gris">de unos 5.000 KB que permite el navegador</small>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
            <small className="block text-[13px] font-semibold text-gris">Versión</small>
            <b className="font-heading text-[22px] text-noche">Pixi Code 0.9</b>
            <small className="block text-[13px] text-gris">Next.js 16, datos en el navegador</small>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
          <b className="block text-[15px] text-noche">Bitácora del administrador</b>
          {bitacora.length === 0 ? (
            <p className="m-0 mt-1 text-[13px] text-gris">Todavía no hay acciones registradas.</p>
          ) : (
            <ul className="m-0 mt-2 grid max-h-[220px] list-none gap-1 overflow-y-auto p-0 text-[13px]">
              {[...bitacora].reverse().map((b) => (
                <li key={b.fecha + b.accion} className="flex gap-3">
                  <span className="w-[120px] shrink-0 text-gris">
                    {new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(b.fecha))}
                  </span>
                  <span className="text-noche">{b.accion}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="space-y-2 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
          <b className="block text-[15px] text-noche">Contraseña del docente en este equipo</b>
          {estado.cuentaDocente ? (
            <>
              <p className="m-0 text-[13.5px] text-gris">
                Cuenta de {estado.cuentaDocente.correo}. Al restablecerla, el docente crea otra contraseña y conserva sus cursos.
              </p>
              <button
                type="button"
                onClick={() => {
                  actualizar(({ cuentaDocente: _fuera, docenteActivo: _cerrada, ...resto }) => {
                    void _fuera;
                    void _cerrada;
                    return resto;
                  });
                  setAviso("Contraseña restablecida. El docente ya puede crear una nueva.");
                }}
                className="text-[14px] font-semibold text-morado-2 underline underline-offset-4"
              >
                Restablecer contraseña
              </button>
            </>
          ) : (
            <p className="m-0 text-[13.5px] text-gris">Todavía no hay una cuenta de docente en este equipo.</p>
          )}
        </div>
        <div className="space-y-2 rounded-2xl bg-[#FFF1EC] p-4 shadow-[0_0_0_1px_rgba(229,72,77,0.2)]">
          <b className="block text-[15px] text-[#B5321F]">Borrar todos los datos de este equipo</b>
          <p className="m-0 text-[13px] text-[#7A3A2E]">Borra cursos, parejas, notas, exámenes y la sesión. No se puede deshacer.</p>
          {confirmar ? (
            <div className="flex gap-3 text-[13.5px] font-semibold">
              <button type="button" onClick={borrarTodo} className="rounded-full bg-[#B5321F] px-4 py-1.5 text-white">
                Sí, borrar todo
              </button>
              <button type="button" onClick={() => setConfirmar(false)} className="text-gris underline underline-offset-4">
                Cancelar
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirmar(true)} className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#B5321F]">
              <Icono icono={iBasura} className="size-3.5" />
              Borrar datos
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
