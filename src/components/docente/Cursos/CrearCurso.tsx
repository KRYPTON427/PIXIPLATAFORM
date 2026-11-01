"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useState, type FormEvent } from "react";
import { BotonPixi } from "@/components/retos/BotonPixi";
import { Selector } from "@/components/ui/Selector/Selector";
import { useConfigPlataforma } from "@/lib/admin/admin";
import { useCursos } from "@/lib/retos/clases-docente";
import { GRADOS, infoGrado } from "@/lib/retos/grados";

interface CrearCursoProps {
  /** Códigos que ya existen, para no repetir. */
  usados: string[];
  alCrear: (curso: { codigo: string; nombre: string }) => void;
  alCancelar?: () => void;
}

/** Crear un curso: nombre y grado. El código de seis caracteres se genera solo. */
export function CrearCurso({ usados, alCrear, alCancelar }: CrearCursoProps) {
  const { crear } = useCursos();
  const [nombre, setNombre] = useState("");
  const config = useConfigPlataforma();
  const [grado, setGrado] = useState(() => (config.gradosHabilitados.includes(7) ? 7 : config.gradosHabilitados[0]));

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!nombre.trim()) return;
    const curso = crear({ nombre, grado }, usados);
    alCrear({ codigo: curso.codigo, nombre: `Clase ${curso.nombre}` });
  }

  return (
    <form
      onSubmit={enviar}
      className="space-y-4 rounded-3xl bg-white p-6 shadow-[0_18px_36px_-26px_rgba(14,10,24,0.5),0_0_0_1px_rgba(14,10,24,0.06)]"
    >
      <h3 className="m-0 font-heading text-[22px] font-semibold tracking-tight text-noche">Nuevo curso</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-[14px] font-semibold text-noche">Nombre del curso</span>
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            maxLength={20}
            required
            autoFocus
            placeholder="Por ejemplo: 701"
            className="h-11 w-full rounded-xl bg-white px-3 text-[14px] text-noche shadow-[0_0_0_1px_rgba(14,10,24,0.12)] outline-none focus:shadow-[0_0_0_2px_var(--morado)]"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[14px] font-semibold text-noche">Grado</span>
          <Selector
            etiqueta="Grado"
            valor={String(grado)}
            alCambiar={(v) => setGrado(Number(v))}
            opciones={GRADOS.filter((g) => config.gradosHabilitados.includes(g.numero)).map((g) => ({ valor: String(g.numero), etiqueta: `${g.numero}°, ${g.nombre}`, detalle: g.temas }))}
          />
        </label>
      </div>
      <p className="m-0 text-[13.5px] text-gris">
        En grado {infoGrado(grado).nombre} se trabaja {infoGrado(grado).temas}. El código para las estudiantes se crea
        solo y después suben el listado por computador.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <BotonPixi type="submit" tono="lima" className="h-11 text-[15px]" disabled={!nombre.trim()}>
          <FontAwesomeIcon icon={faPlus} className="size-3.5" />
          Crear curso
        </BotonPixi>
        {alCancelar && (
          <button type="button" onClick={alCancelar} className="text-[14px] font-semibold text-gris underline underline-offset-4">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
