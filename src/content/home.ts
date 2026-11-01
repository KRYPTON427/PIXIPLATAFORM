import fig1 from "@/assets/images/fig-1.png";
import fig2 from "@/assets/images/fig-2.png";
import fig3 from "@/assets/images/fig-3.png";
import fig4 from "@/assets/images/fig-4.png";
import fig5 from "@/assets/images/fig-5.png";
import fig6 from "@/assets/images/fig-6.png";
import fig7 from "@/assets/images/fig-7.png";
import ladoDer from "@/assets/images/lado-der.png";
import ladoIzq from "@/assets/images/lado-izq.png";
import type {
  FloatingFigure,
  FooterContent,
  HeaderContent,
  HeroContent,
  Sparkle,
} from "@/types/home";

export const siteMeta = {
  title: "Pixi Code",
  description:
    "Pixi Code ayuda a las estudiantes de grado séptimo a pensar como programadoras antes de construir sus programas en mBlock y micro:bit.",
};

export const DIAGNOSTICO_URL = "https://diagnostico-liceo-femenino.vercel.app/";

export const header: HeaderContent = {
  entries: [
    {
      kind: "menu",
      label: "Aprender",
      items: [
        { label: "Descubre tu nivel", href: "/retos/nivel", description: "Una prueba corta te recomienda por dónde empezar" },
        { label: "Programar con bloques", href: "/retos", description: "Eventos, secuencias, bucles y condicionales" },
        { label: "Del bloque a Python", href: "#como-funciona", description: "Mira cada bloque escrito como código" },
        { label: "Pensar antes de programar", href: "#como-funciona", description: "Predicción, cinco preguntas e instrucciones" },
      ],
    },
    {
      kind: "menu",
      label: "Retos",
      items: [
        { label: "Retos mBlock", href: "/retos", description: "Tres retos de cinco pasos" },
        { label: "Retos micro:bit", href: "/retos", description: "Programa la tarjeta paso a paso" },
        { label: "Encuentra el error", href: "/retos", description: "Seis ejercicios de depuración" },
      ],
    },
    {
      kind: "menu",
      label: "Para docentes",
      items: [
        { label: "Crear una clase", href: "/entrar/docente", description: "Genera el código para tus estudiantes" },
        { label: "Panel del docente", href: "/docente", description: "Avance por reto y por paso" },
        { label: "Diagnóstico", href: DIAGNOSTICO_URL, description: "Prueba inicial de programación por bloques" },
      ],
    },
    {
      kind: "menu",
      label: "Recursos",
      items: [
        { label: "mBlock", href: "https://mblock.cc/", external: true, description: "El editor de bloques que usamos en clase" },
        { label: "MakeCode micro:bit", href: "https://makecode.microbit.org/", external: true, description: "Programa la tarjeta micro:bit en línea" },
        { label: "Tutorial de Python", href: "https://docs.python.org/es/3/tutorial/", external: true, description: "La guía oficial de Python en español" },
      ],
    },
    { kind: "link", label: "Cómo funciona", href: "#como-funciona" },
  ],
  signIn: { label: "Entrar", href: "/entrar" },
  cta: { label: "Unirse a una clase", href: "/unirse" },
};

export const hero: HeroContent = {
  subtitle:
    "Antes de tocar los bloques, Pixi te ayuda a descomponer el reto en cinco preguntas. Luego ordenas, encuentras el error y lo construyes tú misma.",
  cta: { label: "¡Presiona y aprende!", href: "/entrar" },
};

export const sparkles: Sparkle[] = [
  { size: 30, position: { right: "31%", top: "16%" } },
  { size: 22, position: { left: "30%", top: "66%" }, delay: "1.2s" },
];

export const sideImages = { left: ladoIzq, right: ladoDer };

export const floatingFigures: FloatingFigure[] = [
  {
    id: "f1",
    image: fig1,
    position: { left: "6%", top: "13%" },
    rotation: "-8deg",
    delay: "0s",
    duration: "6s",
    width: "150px",
    parallax: "0.60",
  },
  {
    id: "f2",
    image: fig2,
    position: { left: "9%", top: "36%" },
    rotation: "6deg",
    delay: ".12s",
    duration: "7s",
    width: "160px",
    parallax: "0.75",
  },
  {
    id: "f3",
    image: fig3,
    position: { right: "27%", top: "9%" },
    rotation: "-4deg",
    delay: ".24s",
    duration: "6.5s",
    width: "150px",
    parallax: "0.90",
    mediumScreen: "hide",
  },
  {
    id: "f4",
    image: fig4,
    position: { left: "26%", top: "17%" },
    rotation: "10deg",
    delay: ".36s",
    duration: "8s",
    width: "100px",
    parallax: "1.05",
    mediumScreen: "hide",
  },
  {
    id: "f5",
    image: fig5,
    position: { right: "7%", top: "13%" },
    rotation: "8deg",
    delay: ".18s",
    duration: "6.2s",
    width: "140px",
    parallax: "1.20",
  },
  {
    id: "f6",
    image: fig6,
    position: { right: "16%", top: "22%" },
    rotation: "-6deg",
    delay: ".3s",
    duration: "7.4s",
    width: "170px",
    parallax: "1.35",
    mediumScreen: "shift",
  },
  {
    id: "f7",
    image: fig7,
    position: { right: "19%", top: "42%" },
    rotation: "5deg",
    delay: ".42s",
    duration: "6.8s",
    width: "140px",
    parallax: "1.50",
    mediumScreen: "hide",
  },
];

export const footer: FooterContent = {
  tagline:
    "Pixi te ayuda a comprender el problema, organizar tus ideas y encontrar errores antes de construir tu programa.",
  logoSlots: ["Universidad Pedagógica Nacional", "Liceo Femenino Mercedes Nariño"],
  explore: {
    title: "Explora",
    links: [
      { label: "Retos", href: "/retos" },
      { label: "Unirse a una clase", href: "/unirse" },
      { label: "Para docentes", href: "/entrar/docente" },
      { label: "Diagnóstico", href: DIAGNOSTICO_URL },
    ],
  },
  method: {
    title: "Metodología",
    links: [
      { label: "Descubre tu nivel", href: "/retos/nivel" },
      { label: "Retos de la clase", href: "/retos" },
      { label: "Manual", href: "#manual" },
    ],
  },
  practice: {
    title: "Práctica educativa",
    name: "Albeiro Ramos Saldaña",
    lines: [
      "Práctica Educativa II",
      "Licenciatura en Diseño Tecnológico",
      "Universidad Pedagógica Nacional",
      "Liceo Femenino Mercedes Nariño",
    ],
  },
  motto: "Primero piensa, luego programa.",
  mottoNote: "Hecho para las estudiantes de grado séptimo.",
  copyright: "© 2026 Pixi Code. Albeiro Ramos Saldaña.",
  credits: [
    { label: "Rare UI", href: "https://rareui.com" },
    { label: "Animate UI", href: "https://animate-ui.com" },
  ],
};
