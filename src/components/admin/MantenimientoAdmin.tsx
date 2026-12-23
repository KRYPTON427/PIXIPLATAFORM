"use client";

import { useState } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { useAdmin } from "@/lib/admin/admin";
import { LARGO_MENSAJE, type Mantenimiento } from "@/lib/admin/mantenimiento";
import { cambiarMantenimiento, useMantenimiento } from "@/lib/admin/useMantenimiento";
import { useAhora } from "@/lib/hooks/useAhora";
import { EscenaMantenimiento } from "./EscenaMantenimiento";
import { Interruptor } from "./Interruptor";

const campo =
  "w-full rounded-xl bg-white px-3 py-2.5 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]";

const MENSAJE = "Estamos actualizando Pixi Code. Su progreso está guardado.";

/** Cerrar la plataforma para todos, con un mensaje y una hora aproximada de regreso. */
export function MantenimientoAdmin() {
  const actual = useMantenimiento();
  if (!actual.cargado) return <p className="m-0 text-[14px] text-gris">Consultando el estado de la plataforma…</p>;
  return <FormularioMantenimiento actual={actual} />;
}

function FormularioMantenimiento({ actual: mantenimiento }: { actual: Mantenimiento }) {
  const { anotar } = useAdmin();
  const [mensaje, setMensaje] = useState(mantenimiento.mensaje || MENSAJE);
  const [hasta, setHasta] = useState(mantenimiento.hasta ?? "");
  const [guardado, setGuardado] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [confirmar, setConfirmar] = useState(false);

  async function guardar(activo: boolean, accion: string) {
    setGuardando(true);
    const fallo = await cambiarMantenimiento({ activo, mensaje: mensaje.trim(), hasta: hasta || undefined });
    setGuardando(false);
    setError(fallo ?? "");
    setConfirmar(false);
    setGuardado(!fallo);
    if (!fallo) anotar(accion);
  }

  const [vista, setVista] = useState(false);
  const ahora = useAhora();
  const vencida = (() => {
    if (!mantenimiento.activo || !mantenimiento.hasta || ahora === null) return false;
    const [h, m] = mantenimiento.hasta.split(":").map(Number);
    const fin = new Date(ahora);
    fin.setHours(h, m, 0, 0);
    return fin.getTime() < ahora;
  })();

  return (
    <div className="max-w-[720px] space-y-4">
      <Interruptor
        titulo="Plataforma en mantenimiento"
        detalle={
          mantenimiento.activo
            ? "Está cerrada en todos los computadores. Docentes y estudiantes ven el aviso; tú sí puedes entrar."
            : "Todo funciona normal. Al encenderlo, se cierra en todos los computadores."
        }
        activo={mantenimiento.activo}
        alCambiar={(activo) => (activo ? setConfirmar(true) : void guardar(false, "Apagó el mantenimiento"))}
      />
      {confirmar && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#FFF1EC] p-4 text-[14px] text-[#7A3A2E] shadow-[0_0_0_1px_rgba(229,72,77,0.2)]">
          Docentes y estudiantes dejarán de entrar. ¿Encender el mantenimiento?
          <button
            type="button"
            className="rounded-full bg-[#B5321F] px-4 py-1.5 font-semibold text-white"
            disabled={guardando}
            onClick={() => void guardar(true, "Encendió el mantenimiento")}
          >
            {guardando ? "Encendiendo…" : "Sí, encender"}
          </button>
          <button type="button" className="font-semibold text-gris underline underline-offset-4" onClick={() => setConfirmar(false)}>
            Cancelar
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="m-0 rounded-2xl bg-[#FFF1EC] px-4 py-3 text-[14px] font-semibold text-[#B5321F]">
          {error}
        </p>
      )}
      {vencida && (
        <p role="alert" className="m-0 rounded-2xl bg-[#FFF1C9] px-4 py-3 text-[14px] text-[#7A5A0D]">
          Ya pasó la hora de regreso ({mantenimiento.hasta}) y la plataforma sigue cerrada. Apaguen el mantenimiento o cambien la hora.
        </p>
      )}
      <div className="space-y-3 rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]">
        <label className="block space-y-1.5">
          <span className="text-[14px] font-semibold text-noche">Mensaje para docentes y estudiantes</span>
          <textarea rows={3} maxLength={LARGO_MENSAJE} className={campo} value={mensaje} onChange={(e) => (setMensaje(e.target.value), setGuardado(false))} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[14px] font-semibold text-noche">Hora aproximada de regreso</span>
          <input type="time" className={`${campo} block max-w-[200px]`} value={hasta} onChange={(e) => (setHasta(e.target.value), setGuardado(false))} />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <BotonPixi
            type="button"
            tono="morado"
            className="h-10 text-[14px]"
            disabled={guardando}
            onClick={() => void guardar(mantenimiento.activo, "Cambió el mensaje de mantenimiento")}
          >
            Guardar mensaje
          </BotonPixi>
          {guardado && <span className="text-[13.5px] font-semibold text-[#3F6B00]">Guardado.</span>}
          <button type="button" onClick={() => setVista((v) => !v)} className="text-[13.5px] font-semibold text-morado-2 underline underline-offset-4">
            {vista ? "Ocultar vista previa" : "Ver cómo se ve"}
          </button>
        </div>
      </div>
      {vista && (
        <div className="overflow-hidden rounded-3xl bg-white p-6 shadow-[0_0_0_1px_rgba(14,10,24,0.08)]">
          <p className="m-0 inline-block bg-lima px-3 py-2 font-heading text-[26px] leading-none font-semibold text-noche shadow-[5px_5px_0_#0E0A18]">
            Mantenimiento de Pixi Code
          </p>
          <p className="m-0 mt-4 text-[14px] text-noche">{mensaje}</p>
          {hasta && <p className="m-0 mt-2 inline-block rounded-full bg-noche px-3 py-1 text-[13px] font-semibold text-lima">Volvemos aproximadamente a las {hasta}</p>}
          <div className="mt-4 max-w-[420px]">
            <EscenaMantenimiento />
          </div>
        </div>
      )}
      <p className="m-0 text-[13px] text-gris">
        Vale para todos los computadores. Las páginas que ya estén abiertas se cierran solas en unos 20 segundos y no
        pierden lo que estaban haciendo.
      </p>
    </div>
  );
}
