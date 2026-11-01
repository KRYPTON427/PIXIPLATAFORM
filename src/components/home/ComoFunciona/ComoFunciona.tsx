"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BloquesSVG } from "@/components/retos/Bloques/BloquesSVG";
import { CodigoPython } from "@/components/retos/Codigo/CodigoPython";
import { PIXI_CARA } from "@/components/retos/mascotas";
import { bloque, bloqueC, entrada, menu, sombrero } from "@/lib/retos/bloques";
import { cn } from "@/lib/utils";
import styles from "./ComoFunciona.module.css";

const PROGRAMA_CON_ERROR = [
  sombrero("eventos", "al presionar tecla", menu("F")),
  bloque("apariencia", "mostrar"),
  bloque("apariencia", "decir", entrada("¡Hola!"), "por", entrada("2"), "segundos"),
  bloque("control", "esperar", entrada("100"), "segundos"),
  bloque("apariencia", "esconder"),
];

function Ventana({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn(styles.ventana, className)}>
      <div className={styles.barra} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className={styles.pantalla}>{children}</div>
    </div>
  );
}

function VistaPlan() {
  return (
    <Ventana>
      <div className={styles.pixi}>
        <Image src={PIXI_CARA} alt="" />
        <p>
          <b>Pixi:</b> antes de tocar un bloque, cuéntame qué debe pasar.
        </p>
      </div>
      <ol className={styles.preguntas}>
        <li>
          <span>1</span>
          <div>
            <b>¿Qué debe pasar?</b>
            <p>Al presionar F, el animal aparece, saluda y se esconde.</p>
          </div>
        </li>
        <li>
          <span>2</span>
          <div>
            <b>¿Qué lo hace empezar?</b>
            <p>La tecla F.</p>
          </div>
        </li>
        <li>
          <span>3</span>
          <div>
            <b>¿Qué va primero y qué después?</b>
            <p>Mostrar, saludar, esperar y esconder.</p>
          </div>
        </li>
      </ol>
    </Ventana>
  );
}

function VistaBloques() {
  return (
    <Ventana>
      <div className={styles.bloques}>
        <BloquesSVG
          programa={PROGRAMA_CON_ERROR}
          marcas={{ 3: "incorrecto" }}
          escala={0.78}
          etiqueta="Programa con un bloque equivocado marcado en rojo"
        />
        <p className={styles.globo}>
          ¡Ahí está! 100 segundos es demasiado: debía ser 1.
        </p>
      </div>
    </Ventana>
  );
}

const PROGRAMA_BIEN = [
  sombrero("eventos", "al presionar tecla", menu("F")),
  bloque("variables", "fijar", menu("puntos"), "a", entrada("0")),
  bloqueC("control", ["repetir", entrada("3"), "veces"], [
    bloque("variables", "cambiar", menu("puntos"), "por", entrada("1")),
  ]),
  bloque("apariencia", "decir", entrada("puntos")),
];

const PYTHON_BIEN = `puntos = 0
for vez in range(3):
    puntos = puntos + 1
print(puntos)`;

function VistaPython() {
  return (
    <Ventana>
      <div className={styles.traduccion}>
        <BloquesSVG programa={PROGRAMA_BIEN} escala={0.62} etiqueta="Programa en bloques" />
        <CodigoPython codigo={PYTHON_BIEN} className={styles.pythonVista} etiqueta="El mismo programa en Python" />
      </div>
    </Ventana>
  );
}

const PAREJAS = [
  { inicial: "A", nombre: "Ana y Laura", paso: "Paso 3 de 5", avance: 40 },
  { inicial: "V", nombre: "Valentina y Sofía", paso: "Paso 5 de 5", avance: 80 },
  { inicial: "I", nombre: "Isabella y Mariana", paso: "Completo", avance: 100 },
];

function VistaDocente() {
  return (
    <Ventana>
      <div className={styles.docente}>
        <p className={styles.docenteTitulo}>Parejas de la clase 701</p>
        <ul>
          {PAREJAS.map((p) => (
            <li key={p.nombre}>
              <span className={styles.inicial}>{p.inicial}</span>
              <span className={styles.docenteNombre}>
                <b>{p.nombre}</b>
                <small>{p.paso}</small>
              </span>
              <span className={styles.barraAvance}>
                <i style={{ width: `${p.avance}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.codigo}>
          Código de la clase <b>PIXI7A</b>
        </p>
      </div>
    </Ventana>
  );
}

interface Fila {
  titulo: string;
  texto: string;
  enlace: { texto: string; href: string };
  vista: ReactNode;
}

const FILAS: Fila[] = [
  {
    titulo: "Piensa antes de programar",
    texto:
      "Cada reto empieza con un plan: la pareja predice la solución, responde cinco preguntas y escribe las instrucciones con sus palabras. Así el programa tiene sentido antes de existir.",
    enlace: { texto: "Probar el primer paso", href: "/retos/tecla-f-aparece-el-animal/descomponer" },
    vista: <VistaPlan />,
  },
  {
    titulo: "Bloques reales, errores reales",
    texto:
      "Ordenan bloques idénticos a los de mBlock, encuentran el que falla y luego lo construyen en mBlock o MakeCode. Al final comparan su plan con lo que armaron y explican por qué funcionó.",
    enlace: { texto: "Buscar el error", href: "/retos/tecla-f-aparece-el-animal/encontrar-error" },
    vista: <VistaBloques />,
  },
  {
    titulo: "Del bloque al código",
    texto:
      "Cuando el programa en bloques funciona, lo ven escrito en Python, línea por línea. Cada bloque tiene su instrucción, así el salto a escribir código no da miedo.",
    enlace: { texto: "Ver un reto completo", href: "/retos" },
    vista: <VistaPython />,
  },
  {
    titulo: "El docente ve cada paso",
    texto:
      "El docente comparte un código, organiza las parejas por computador y sigue en qué paso va cada una. Decide cuántas ayudas tienen y a quién acercarse primero.",
    enlace: { texto: "Ver el panel del docente", href: "/entrar/docente" },
    vista: <VistaDocente />,
  },
];

/** «Así funciona Pixi Code»: filas alternadas con una vista real de cada parte de la plataforma. */
export function ComoFunciona() {
  const sinMovimiento = useReducedMotion();
  const aparecer = (desdeIzquierda: boolean) =>
    sinMovimiento
      ? {}
      : {
          initial: { opacity: 0, x: desdeIzquierda ? -32 : 32 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="como-funciona" className={styles.seccion} aria-labelledby="como-funciona-titulo">
      <h2 id="como-funciona-titulo" className={styles.titulo}>
        Así funciona <span className={styles.resalte}>Pixi Code</span>
      </h2>
      <p className={styles.sub}>Pensar, ordenar, depurar, construir y pasar a Python, con tu docente al lado.</p>

      <div className={styles.filas}>
        {FILAS.map((fila, i) => {
          const invertida = i % 2 === 1;
          return (
            <div key={fila.titulo} className={cn(styles.fila, invertida && styles.invertida)}>
              <motion.div className={styles.visual} {...aparecer(!invertida)}>
                {fila.vista}
              </motion.div>
              <motion.div className={styles.texto} {...aparecer(invertida)}>
                <span className={styles.numero}>{i + 1}</span>
                <h3>{fila.titulo}</h3>
                <p>{fila.texto}</p>
                <Link href={fila.enlace.href} className={styles.enlace}>
                  {fila.enlace.texto}
                  <FontAwesomeIcon icon={faChevronRight} />
                </Link>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
