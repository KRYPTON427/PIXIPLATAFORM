"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { Selector } from "@/components/ui/Selector/Selector";
import { useAdmin } from "@/lib/admin/admin";
import { GRADOS } from "@/lib/retos/grados";
import { formatoNota } from "@/lib/retos/puntos-extra";
import { cn } from "@/lib/utils";
import { VOCES_PIXI } from "@/lib/voces-pixi";

const tarjeta = "rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(14,10,24,0.06)]";
const campo =
  "w-full rounded-xl bg-white px-3 py-2.5 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]";

function Fila({ titulo, detalle, children }: { titulo: string; detalle: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-[rgba(14,10,24,0.06)] py-3 first:border-0 first:pt-0">
      <span className="min-w-[220px] flex-1">
        <b className="block text-[14.5px] text-noche">{titulo}</b>
        <small className="text-[12.5px] text-gris">{detalle}</small>
      </span>
      <span className="w-[200px]">{children}</span>
    </div>
  );
}

/** Voz de Pixi: muestras de voces latinoamericanas de ElevenLabs para escuchar y elegir. */
function VozPixi() {
  const { config, guardarConfig } = useAdmin();
  const [sonando, setSonando] = useState<string | null>(null);
  const [eleven, setEleven] = useState<boolean | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch("/api/voz")
      .then((r) => r.json())
      .then((d: { disponible?: boolean }) => setEleven(Boolean(d.disponible)))
      .catch(() => setEleven(false));
    return () => audio.current?.pause();
  }, []);

  function escuchar(id: string, url: string) {
    audio.current?.pause();
    if (sonando === id) {
      setSonando(null);
      return;
    }
    const a = new Audio(url);
    audio.current = a;
    a.onended = () => setSonando(null);
    void a.play();
    setSonando(id);
  }

  return (
    <section className={tarjeta} aria-labelledby="voz-titulo">
      <h2 id="voz-titulo" className="m-0 font-heading text-[19px] font-semibold tracking-tight text-noche">Voz de Pixi</h2>
      <p className="m-0 mt-1 text-[13.5px] text-[#3A3746]">
        Voces femeninas latinoamericanas de ElevenLabs. Escuchen la muestra y elijan la que más les guste.
      </p>
      {eleven === false && (
        <p className="m-0 mt-2 rounded-xl bg-[#FFF1C9] px-3 py-2 text-[13px] text-[#7A5A0D]">
          Falta la clave de ElevenLabs en el servidor (ELEVENLABS_API_KEY). Mientras tanto Pixi usa la voz del navegador.
        </p>
      )}
      <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
        {VOCES_PIXI.map((v) => {
          const elegida = config.vozPixi === v.id;
          return (
            <li key={v.id} className={cn("flex items-center gap-3 rounded-xl p-3", elegida ? "bg-lila-c shadow-[0_0_0_2px_var(--morado)]" : "bg-perla")}>
              <button
                type="button"
                onClick={() => escuchar(v.id, v.muestra)}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-noche text-lima"
                aria-label={sonando === v.id ? `Detener la muestra de ${v.nombre}` : `Escuchar a ${v.nombre}`}
              >
                <FontAwesomeIcon icon={sonando === v.id ? faPause : faPlay} className="size-3.5" />
              </button>
              <span className="min-w-0 flex-1">
                <b className="block text-[14px] text-noche">
                  {v.nombre} <small className="font-normal text-gris">{v.acento}</small>
                </b>
                <small className="block text-[12.5px] leading-snug text-gris">{v.descripcion}</small>
              </span>
              <button
                type="button"
                onClick={() => guardarConfig({ vozPixi: v.id })}
                aria-pressed={elegida}
                className={cn("shrink-0 rounded-full px-3 py-1 text-[12.5px] font-semibold", elegida ? "bg-morado text-white" : "bg-white text-noche")}
              >
                {elegida ? (
                  <>
                    <FontAwesomeIcon icon={faCheck} className="mr-1 size-3" />
                    Elegida
                  </>
                ) : (
                  "Elegir"
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Configuración general de la plataforma. Cada cambio se guarda solo. */
export function ConfiguracionAdmin() {
  const { config, guardarConfig, restablecerConfig } = useAdmin();
  const [confirmar, setConfirmar] = useState(false);
  const numeros = (desde: number, hasta: number, paso = 1) =>
    Array.from({ length: Math.floor((hasta - desde) / paso) + 1 }, (_, i) => desde + i * paso);

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <div className="space-y-5">
        <section className={tarjeta} aria-labelledby="acad-titulo">
          <h2 id="acad-titulo" className="m-0 mb-3 font-heading text-[19px] font-semibold tracking-tight text-noche">Académico</h2>
          <Fila titulo="Nota mínima para aprobar" detalle="Por debajo, el panel del docente la marca como nota baja.">
            <Selector
              etiqueta="Nota mínima"
              valor={String(config.notaAprobacion)}
              alCambiar={(v) => guardarConfig({ notaAprobacion: Number(v) })}
              opciones={numeros(25, 40, 5).map((n) => ({ valor: String(n / 10), etiqueta: formatoNota(n / 10) }))}
            />
          </Fila>
          <Fila titulo="Ayudas por reto" detalle="Con cuántas ayudas empieza cada curso nuevo.">
            <Selector
              etiqueta="Ayudas por reto"
              valor={String(config.ayudasPorDefecto)}
              alCambiar={(v) => guardarConfig({ ayudasPorDefecto: Number(v) })}
              opciones={numeros(1, 6).map((n) => ({ valor: String(n), etiqueta: n === 1 ? "1 ayuda" : `${n} ayudas` }))}
            />
          </Fila>
          <Fila titulo="Duración máxima de un examen" detalle="Los docentes no pueden programar exámenes más largos.">
            <Selector
              etiqueta="Duración máxima"
              valor={String(config.duracionMaximaExamen)}
              alCambiar={(v) => guardarConfig({ duracionMaximaExamen: Number(v) })}
              opciones={[20, 30, 45, 60, 90].map((n) => ({ valor: String(n), etiqueta: `${n} minutos` }))}
            />
          </Fila>
          <Fila titulo="Tiempo máximo de un programa en Python" detalle="Después se detiene, para cortar ciclos infinitos.">
            <Selector
              etiqueta="Tiempo de Python"
              valor={String(config.limitePython)}
              alCambiar={(v) => guardarConfig({ limitePython: Number(v) })}
              opciones={[5, 10, 20, 30].map((n) => ({ valor: String(n), etiqueta: `${n} segundos` }))}
            />
          </Fila>
          <div className="border-t border-[rgba(14,10,24,0.06)] pt-3">
            <b className="block text-[14.5px] text-noche">Grados habilitados</b>
            <small className="text-[12.5px] text-gris">Solo en estos grados se pueden crear cursos.</small>
            <div className="mt-2 flex flex-wrap gap-2">
              {GRADOS.map((g) => {
                const activo = config.gradosHabilitados.includes(g.numero);
                return (
                  <button
                    key={g.numero}
                    type="button"
                    aria-pressed={activo}
                    onClick={() =>
                      guardarConfig({
                        gradosHabilitados: activo
                          ? config.gradosHabilitados.filter((n) => n !== g.numero)
                          : [...config.gradosHabilitados, g.numero].sort((a, b) => a - b),
                      })
                    }
                    disabled={activo && config.gradosHabilitados.length === 1}
                    className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold", activo ? "bg-noche text-white" : "bg-perla text-gris")}
                  >
                    {g.numero}°
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className={tarjeta} aria-labelledby="com-titulo">
          <h2 id="com-titulo" className="m-0 mb-3 font-heading text-[19px] font-semibold tracking-tight text-noche">Comunicación</h2>
          <label className="block space-y-1.5">
            <span className="text-[14px] font-semibold text-noche">Anuncio para todos los paneles</span>
            <small className="block text-[12.5px] text-gris">Lo ven docentes y estudiantes arriba de su panel. Vacío no se muestra.</small>
            <textarea rows={2} maxLength={180} className={campo} value={config.anuncio} onChange={(e) => guardarConfig({ anuncio: e.target.value })} placeholder="Por ejemplo: El viernes hay feria de proyectos de programación." />
          </label>
          <label className="mt-3 block space-y-1.5">
            <span className="text-[14px] font-semibold text-noche">Correo de soporte</span>
            <input type="email" maxLength={80} className={campo} value={config.correoSoporte} onChange={(e) => guardarConfig({ correoSoporte: e.target.value })} />
          </label>
          {config.anuncio.trim() && (
            <div className="mt-3">
              <small className="mb-1 block text-[12px] font-semibold text-gris">Así lo verán:</small>
              <p className="m-0 rounded-xl bg-lila-c px-4 py-2 text-center text-[13.5px] font-semibold text-morado-2">{config.anuncio}</p>
            </div>
          )}
        </section>

        <div className="flex flex-wrap items-center gap-3">
          {confirmar ? (
            <>
              <span className="text-[13.5px] text-noche">¿Volver a todos los valores de fábrica?</span>
              <button
                type="button"
                onClick={() => {
                  restablecerConfig();
                  setConfirmar(false);
                }}
                className="rounded-full bg-noche px-4 py-1.5 text-[13.5px] font-semibold text-white"
              >
                Sí, restablecer
              </button>
              <button type="button" onClick={() => setConfirmar(false)} className="text-[13.5px] font-semibold text-gris underline underline-offset-4">
                Cancelar
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setConfirmar(true)} className="text-[13.5px] font-semibold text-morado-2 underline underline-offset-4">
              Restablecer valores por defecto
            </button>
          )}
        </div>
      </div>
      <VozPixi />
    </div>
  );
}
