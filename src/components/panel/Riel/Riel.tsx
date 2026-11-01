"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAnglesRight,
  faBullseye,
  faFileCircleCheck,
  faIdBadge,
  faRankingStar,
  faChalkboardUser,
  faClipboardCheck,
  faGear,
  faRightFromBracket,
  faTableCellsLarge,
  faChartLine,
  faSchool,
  faSliders,
  faCode,
  faScrewdriverWrench,
  faTrophy,
  faUserGroup,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { faPython } from "@fortawesome/free-brands-svg-icons";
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
  icono: IconDefinition;
  href?: string;
}

/** Secciones del administrador. */
export const SECCIONES_ADMIN: Seccion[] = [
  { id: "resumen", etiqueta: "Actividad", icono: faChartLine, href: "/admin" },
  { id: "docentes", etiqueta: "Docentes", icono: faChalkboardUser, href: "/admin/docentes" },
  { id: "colegios", etiqueta: "Colegios vinculados", icono: faSchool, href: "/admin/colegios" },
  { id: "desarrollo", etiqueta: "Opciones de desarrollo", icono: faCode, href: "/admin/desarrollo" },
  { id: "configuracion", etiqueta: "Configuración", icono: faSliders, href: "/admin/configuracion" },
  { id: "mantenimiento", etiqueta: "Mantenimiento", icono: faScrewdriverWrench, href: "/admin/mantenimiento" },
];

/** Secciones del espacio de las estudiantes. */
/** Secciones del espacio del docente. */
export const SECCIONES_DOCENTE: Seccion[] = [
  { id: "panel", etiqueta: "Panel docente", icono: faTableCellsLarge, href: "/docente" },
  { id: "estudiantes", etiqueta: "Perfiles de las estudiantes", icono: faIdBadge, href: "/docente/estudiantes" },
  { id: "parejas", etiqueta: "Parejas por computador", icono: faUserGroup, href: "/docente/parejas" },
  { id: "examenes", etiqueta: "Exámenes", icono: faFileCircleCheck, href: "/docente/examenes" },
  { id: "notas", etiqueta: "Notas", icono: faRankingStar, href: "/docente/notas" },
  { id: "retos", etiqueta: "Retos", icono: faChalkboardUser, href: "/docente/retos" },
  { id: "diagnostico", etiqueta: "Diagnóstico", icono: faClipboardCheck, href: "https://diagnostico-liceo-femenino.vercel.app/" },
];

export const SECCIONES_ESTUDIANTE: Seccion[] = [
  { id: "panel", etiqueta: "Panel", icono: faTableCellsLarge, href: "/retos" },
  { id: "python", etiqueta: "Python", icono: faPython, href: "/retos/python" },
  { id: "competencia", etiqueta: "Competencia", icono: faTrophy, href: "/retos/competencia" },
  { id: "nivel", etiqueta: "Mi nivel", icono: faBullseye, href: "/retos/nivel" },
];

/** Alto de cada botón más la separación. */
const PASO = 50;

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
  resaltado,
  activo,
  onResaltar,
  bloqueado,
}: {
  seccion: Seccion;
  resaltado: boolean;
  activo: boolean;
  onResaltar: () => void;
  /** Sin curso elegido, las secciones del docente no se pueden abrir. */
  bloqueado?: boolean;
}) {
  const clase = cn(styles.rb, resaltado && styles.rbOn, bloqueado && styles.rbBloqueado);
  const icono = <FontAwesomeIcon icon={seccion.icono} />;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {bloqueado ? (
          <button type="button" className={clase} aria-label={`${seccion.etiqueta}: primero elijan un curso`} aria-disabled="true">
            {icono}
          </button>
        ) : seccion.href ? (
          <Link
            href={seccion.href}
            className={clase}
            aria-label={seccion.etiqueta}
            aria-current={activo ? "page" : undefined}
            onMouseEnter={onResaltar}
            onFocus={onResaltar}
          >
            {icono}
          </Link>
        ) : (
          <button
            type="button"
            className={clase}
            aria-label={seccion.etiqueta}
            onMouseEnter={onResaltar}
            onFocus={onResaltar}
          >
            {icono}
          </button>
        )}
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={14}>
        {bloqueado ? `${seccion.etiqueta}: primero elijan un curso` : seccion.etiqueta}
      </TooltipContent>
    </Tooltip>
  );
}

/** Riel de secciones: el indicador líquido sigue al botón bajo el cursor. */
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
  return <RielBase {...props} activo={seccionActiva(secciones, ruta)} />;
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
  /* La pastilla oscura marca solo la sección abierta; al pasar el cursor el botón se aclara. */
  const indice = activo;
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
          style={{ height: secciones.length * PASO - 10 }}
        >
          <div className={styles.indicador} aria-hidden="true">
            <IndicadorLiquido indice={indice} paso={PASO} />
          </div>
          <span
            className={styles.activoBarra}
            style={{ top: activo * PASO + 10 }}
            aria-hidden="true"
          />
          <ul className={styles.lista}>
            {secciones.map((seccion, posicion) => (
              <li key={seccion.id}>
                <BotonRiel
                  seccion={seccion}
                  resaltado={posicion === indice}
                  activo={posicion === activo}
                  onResaltar={() => {}}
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
                <FontAwesomeIcon icon={faAnglesRight} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={14}>
              Mostrar la barra
            </TooltipContent>
          </Tooltip>
        )}

        <div className={styles.abajo}>
          {rol === "estudiante" && <Notificaciones />}
          {ajustesHref && !sinCurso && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href={ajustesHref} className={cn(styles.rb, styles.fantasma)} aria-label="Ajustes">
                  <FontAwesomeIcon icon={faGear} />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={14}>
                Ajustes
              </TooltipContent>
            </Tooltip>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={salir}
                className={cn(styles.rb, styles.fantasma)}
                aria-label={rol === "docente" ? "Salir del panel docente" : "Salir y cerrar la sesión de la pareja"}
              >
                <FontAwesomeIcon icon={faRightFromBracket} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={14}>
              Salir
            </TooltipContent>
          </Tooltip>
        </div>
      </nav>
    </TooltipProvider>
  );
}
