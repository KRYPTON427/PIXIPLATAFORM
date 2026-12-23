"use client";

import { iAjustes, iBoletin, iCarne, iCasa, iCodigo, iColegio, Icono, iDesplegar, iDiagnostico, iDocente, iExamen, iExterno, iGrafica, iHerramienta, iPareja, iNivel, iPython, iReto, iSalir, iTrofeo, type IconoPixi } from "@/components/ui/Icono";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/animate-ui/components/radix/tooltip";
import { BotonMenu, useMarcoPanel } from "@/components/panel/MarcoPanel/MarcoPanel";
import { useEstadoLocal, useSesion, useSesionDocente } from "@/lib/retos/estado-local";
import { useAdmin, useFunciones } from "@/lib/admin/admin";
import { cn } from "@/lib/utils";
import { IndicadorLiquido } from "./IndicadorLiquido";
import { Notificaciones } from "./Notificaciones";
import styles from "./Riel.module.css";

export interface Seccion {
  id: string;
  etiqueta: string;
  /** Nombre breve que se lee debajo del ícono. */
  corto: string;
  icono: IconoPixi;
  href?: string;
}

/** Secciones del administrador. */
export const SECCIONES_ADMIN: Seccion[] = [
  { id: "resumen", corto: "Actividad", etiqueta: "Actividad", icono: iGrafica, href: "/admin" },
  { id: "docentes", corto: "Docentes", etiqueta: "Docentes", icono: iDocente, href: "/admin/docentes" },
  { id: "colegios", corto: "Colegios", etiqueta: "Colegios vinculados", icono: iColegio, href: "/admin/colegios" },
  { id: "desarrollo", corto: "Desarrollo", etiqueta: "Opciones de desarrollo", icono: iCodigo, href: "/admin/desarrollo" },
  { id: "configuracion", corto: "Ajustes", etiqueta: "Configuración", icono: iAjustes, href: "/admin/configuracion" },
  { id: "mantenimiento", corto: "Mantenimiento", etiqueta: "Mantenimiento", icono: iHerramienta, href: "/admin/mantenimiento" },
];

/** Secciones del espacio del docente. */
export const SECCIONES_DOCENTE: Seccion[] = [
  { id: "panel", corto: "Inicio", etiqueta: "Panel docente", icono: iCasa, href: "/docente" },
  { id: "estudiantes", corto: "Perfiles", etiqueta: "Perfiles de las estudiantes", icono: iCarne, href: "/docente/estudiantes" },
  { id: "parejas", corto: "Parejas", etiqueta: "Parejas por computador", icono: iPareja, href: "/docente/parejas" },
  { id: "examenes", corto: "Exámenes", etiqueta: "Exámenes", icono: iExamen, href: "/docente/examenes" },
  { id: "notas", corto: "Notas", etiqueta: "Notas", icono: iBoletin, href: "/docente/notas" },
  { id: "retos", corto: "Retos", etiqueta: "Retos", icono: iReto, href: "/docente/retos" },
  { id: "diagnostico", corto: "Diagnóstico", etiqueta: "Diagnóstico", icono: iDiagnostico, href: "https://diagnostico-liceo-femenino.vercel.app/" },
];

/** Secciones del espacio de las estudiantes. */
export const SECCIONES_ESTUDIANTE: Seccion[] = [
  { id: "panel", corto: "Inicio", etiqueta: "Panel", icono: iCasa, href: "/retos" },
  { id: "python", corto: "Python", etiqueta: "Python", icono: iPython, href: "/retos/python" },
  { id: "competencia", corto: "Competencia", etiqueta: "Competencia", icono: iTrofeo, href: "/retos/competencia" },
  { id: "nivel", corto: "Mi nivel", etiqueta: "Mi nivel", icono: iNivel, href: "/retos/nivel" },
];

/** Alto de cada botón con su nombre más la separación. */
const PASO = 62;

const EN_AJUSTES = -1;

interface RielProps {
  /** Página de ajustes; si no hay, el botón de ajustes no aparece. */
  ajustesHref?: string;
  /** «Salir» cierra la sesión de la pareja o la del docente, y vuelve al inicio. */
  rol?: "estudiante" | "docente" | "admin";
  secciones?: Seccion[];
  /** Índice de la sección activa. */
  activo?: number;
}

function BotonRiel({
  seccion,
  activo,
  bloqueado,
}: {
  seccion: Seccion;
  activo: boolean;
  /** Sin curso elegido, las secciones del docente no se pueden abrir. */
  bloqueado?: boolean;
}) {
  const clase = cn(styles.boton, activo && styles.activo, bloqueado && styles.bloqueado);
  const externo = seccion.href?.startsWith("http");
  const contenido = (
    <>
      <span className={styles.rb}>
        <Icono icono={seccion.icono} />
        {externo && (
          <span className={styles.externo}>
            <Icono icono={iExterno} />
          </span>
        )}
      </span>
      <span className={styles.nombre}>{seccion.corto}</span>
    </>
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {bloqueado || !seccion.href ? (
          <button type="button" className={clase} aria-label={`${seccion.corto}: primero elijan un curso`} aria-disabled="true">
            {contenido}
          </button>
        ) : externo ? (
          <a href={seccion.href} target="_blank" rel="noreferrer" className={clase} aria-label={`${seccion.corto}, se abre en otra pestaña`}>
            {contenido}
          </a>
        ) : (
          <Link href={seccion.href} className={clase} aria-current={activo ? "page" : undefined}>
            {contenido}
          </Link>
        )}
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={14}>
        {bloqueado ? `${seccion.etiqueta}: primero elijan un curso` : externo ? `${seccion.etiqueta}, se abre en otra pestaña` : seccion.etiqueta}
      </TooltipContent>
    </Tooltip>
  );
}

/** Sección que corresponde a la ruta abierta: la de href más largo que sea prefijo de la ruta. */
function seccionActiva(secciones: Seccion[], ruta: string): number {
  let mejor = 0;
  let largo = -1;
  secciones.forEach((seccion, i) => {
    const href = seccion.href?.split("#")[0];
    if (!href || href.startsWith("http")) return;
    const coincide = ruta === href || ruta.startsWith(`${href}/`);
    if (coincide && href.length > largo) {
      mejor = i;
      largo = href.length;
    }
  });
  return mejor;
}

function RielConRuta(props: RielProps) {
  const ruta = usePathname();
  const secciones = props.secciones ?? SECCIONES_ESTUDIANTE;
  /* En «Ajustes» se marca su botón de abajo y ninguna sección. */
  const activo = ruta === props.ajustesHref ? EN_AJUSTES : seccionActiva(secciones, ruta);
  return <RielBase {...props} activo={activo} />;
}

/** Riel de secciones. Marca la sección de la página abierta; mientras lee la ruta usa la primera. */
export function Riel(props: RielProps) {
  return (
    <Suspense fallback={<RielBase {...props} />}>
      <RielConRuta {...props} />
    </Suspense>
  );
}

function RielBase({ secciones: todas = SECCIONES_ESTUDIANTE, activo = 0, rol = "estudiante", ajustesHref }: RielProps) {
  const router = useRouter();
  const { cerrar } = useSesion();
  const { salir: salirDocente } = useSesionDocente();
  const { salir: salirAdmin } = useAdmin();
  const [estadoGlobal, , cargadoGlobal] = useEstadoLocal();
  /* Para el docente: mientras no elija un curso, solo queda activo el panel (donde lo elige). */
  const sinCurso = rol === "docente" && cargadoGlobal && !estadoGlobal.configDocente.claseActiva;
  const marco = useMarcoPanel();
  const funciones = useFunciones();
  /* Secciones que el administrador apagó no aparecen. */
  const secciones = todas.filter((s) => (s.id !== "python" || funciones.python) && (s.id !== "competencia" || funciones.competencia));

  function salir() {
    /* Primero va al inicio y después cierra la sesión: así la guardia del panel no la manda al acceso. */
    router.push("/");
    window.setTimeout(() => (rol === "admin" ? salirAdmin() : rol === "docente" ? salirDocente() : cerrar()), 400);
  }

  return (
    <TooltipProvider>
      <nav className={styles.riel} aria-label="Secciones">
        <BotonMenu className={cn(styles.rb, styles.menuMovil)} />

        <div
          className={styles.pista}
          style={{ height: secciones.length * PASO - 6 }}
        >
          <div className={styles.indicador} aria-hidden="true">
            {activo !== EN_AJUSTES && <IndicadorLiquido indice={activo} paso={PASO} />}
          </div>
          {activo !== EN_AJUSTES && (
            <span className={styles.activoBarra} style={{ top: activo * PASO + 10 }} aria-hidden="true" />
          )}
          <ul className={styles.lista}>
            {secciones.map((seccion, posicion) => (
              <li key={seccion.id}>
                <BotonRiel
                  seccion={seccion}
                  activo={posicion === activo}
                  bloqueado={sinCurso && posicion !== 0}
                />
              </li>
            ))}
          </ul>
        </div>

        {marco?.plegada && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={marco.alternar}
                className={cn(styles.rb, styles.desplegar)}
                aria-label="Mostrar la barra lateral"
                aria-expanded={false}
              >
                <Icono icono={iDesplegar} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={14}>
              Mostrar la barra
            </TooltipContent>
          </Tooltip>
        )}

        <div className={styles.abajo}>
          {rol === "estudiante" && (
            <div className={styles.boton}>
              <Notificaciones />
              <span className={styles.nombre} aria-hidden="true">
                Avisos
              </span>
            </div>
          )}
          {ajustesHref && !sinCurso && (
            <Link
              href={ajustesHref}
              className={cn(styles.boton, styles.fantasma, activo === EN_AJUSTES && styles.fantasmaOn)}
              aria-current={activo === EN_AJUSTES ? "page" : undefined}
            >
              <span className={styles.rb}>
                <Icono icono={iAjustes} />
              </span>
              <span className={styles.nombre}>Ajustes</span>
            </Link>
          )}
          <button type="button" onClick={salir} className={cn(styles.boton, styles.fantasma)}>
            <span className={styles.rb}>
              <Icono icono={iSalir} />
            </span>
            <span className={styles.nombre}>Salir</span>
          </button>
        </div>
      </nav>
    </TooltipProvider>
  );
}
