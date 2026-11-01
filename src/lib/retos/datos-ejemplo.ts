import { bandera, bloque, entrada, menu, sombrero } from "./bloques";
import type {
  Carpeta,
  Clase,
  Docente,
  Estudiante,
  ProgresoReto,
  ResumenProgreso,
  Reto,
} from "./types";

/*
 * Datos de ejemplo para ver la interfaz funcionando.
 * Cuando exista la base de datos (Supabase), el repositorio leerá de allí
 * y este archivo dejará de usarse.
 */

export const RETOS: Reto[] = [
  {
    slug: "tecla-f-aparece-el-animal",
    titulo: "Tecla F: aparece el animal",
    plataforma: "mblock",
    descripcion:
      "Cuando presiones la tecla F, el animal aparece en el escenario, saluda y vuelve a esconderse.",
    programa: [
      sombrero("eventos", "al presionar tecla", menu("F")),
      bloque("apariencia", "mostrar"),
      bloque("movimiento", "ir a x:", entrada("0"), "y:", entrada("0")),
      bloque("apariencia", "decir", entrada("¡Hola!"), "por", entrada("2"), "segundos"),
      bloque("control", "esperar", entrada("1"), "segundos"),
      bloque("apariencia", "esconder"),
    ],
    error: { indice: 4, bloque: bloque("control", "esperar", entrada("100"), "segundos") },
    tareasConstruir: [
      "Abre mBlock y crea un proyecto nuevo",
      "Elige el objeto del animal",
      "Agrega el bloque «al presionar tecla F»",
      "Arma el programa en el mismo orden del paso 2",
      "Prueba con la tecla F y guarda el proyecto",
    ],
    consignaModificar:
      "Cambia la tecla F por la tecla A y haz que el animal salude durante 4 segundos.",
    nivel: "basico",
    recuerda: {
      descomponer: "Un programa es una lista de órdenes en orden. Primero pasa lo primero.",
      ordenar: "El animal no puede saludar si todavía está escondido: «mostrar» va antes de «decir».",
      "encontrar-error": "Lee cada número: ¿2 segundos es razonable? ¿100 segundos lo es?",
      construir: "En mBlock, el bloque amarillo de evento siempre va arriba de todo.",
      modificar: "Cambia una sola cosa cada vez y prueba. Así sabes qué causó el cambio.",
    },
    pistas: {
      ordenar: [
        "Empieza por lo que ve la estudiante: primero el animal aparece.",
        "Después de aparecer, el animal se mueve a su lugar y saluda.",
        "El último bloque debe esconderlo otra vez; sobran dos bloques que no hablan del animal.",
      ],
      "encontrar-error": [
        "El programa espera demasiado tiempo. ¿Cuál bloque tiene el número raro?",
        "Mira el bloque naranja de «esperar».",
      ],
    },
    metas: {
      ordenar: { intentosObjetivo: 2, descripcion: "Armar el programa en dos intentos o menos." },
      "encontrar-error": { intentosObjetivo: 1, descripcion: "Señalar el bloque que falla a la primera." },
    },
    examen: [
      {
        pregunta: "¿Qué bloque hace que el programa empiece?",
        opciones: ["al presionar tecla F", "mostrar", "esconder"],
        correcta: 0,
      },
      {
        pregunta: "Si quieres que el animal salude más tiempo, ¿qué cambias?",
        opciones: ["El número de «decir ¡Hola! por 2 segundos»", "El bloque «mostrar»", "La tecla del evento"],
        correcta: 0,
      },
    ],
  },
  {
    slug: "gato-que-persigue",
    titulo: "Gato que persigue",
    plataforma: "mblock",
    descripcion:
      "El gato sigue al puntero del ratón por todo el escenario sin detenerse.",
    programa: [
      sombrero("eventos", "al presionar", bandera),
      bloque("control", "por siempre"),
      bloque("movimiento", "apuntar hacia", menu("puntero del ratón")),
      bloque("movimiento", "mover", entrada("5"), "pasos"),
      bloque("control", "esperar", entrada("0.1"), "segundos"),
    ],
    error: { indice: 3, bloque: bloque("movimiento", "mover", entrada("-5"), "pasos") },
    tareasConstruir: [
      "Abre mBlock y elige el objeto del gato",
      "Agrega «al presionar bandera verde» y «por siempre»",
      "Dentro del bucle, apunta hacia el puntero y mueve 5 pasos",
      "Prueba moviendo el ratón por el escenario",
    ],
    consignaModificar:
      "Haz que el gato persiga más rápido: prueba con 10 pasos y compara.",
    nivel: "dificil",
    recuerda: {
      descomponer: "«Por siempre» repite lo de adentro sin parar: lo que pongas ahí ocurre una y otra vez.",
      ordenar: "Apuntar hacia el puntero va antes de moverse; si no, el gato camina hacia cualquier lado.",
      "encontrar-error": "Un número negativo en «mover» hace que el gato retroceda.",
      construir: "Prueba moviendo el ratón despacio y luego rápido: ¿el gato alcanza?",
      modificar: "Más pasos por repetición = más velocidad. Compara 5 y 10.",
    },
    pistas: {
      ordenar: [
        "Dentro del bucle, el gato primero decide hacia dónde mirar.",
        "Después de apuntar, se mueve unos pasos y espera un instante.",
        "«Girar 15 grados» y «cambiar fondo» no sirven para perseguir.",
      ],
      "encontrar-error": [
        "El gato se aleja en vez de acercarse. ¿Qué bloque lo mueve?",
        "Mira el signo del número en «mover».",
      ],
    },
    metas: {
      ordenar: { intentosObjetivo: 3, descripcion: "Armar el bucle en tres intentos o menos." },
      "encontrar-error": { intentosObjetivo: 1, descripcion: "Encontrar el bloque que falla a la primera." },
    },
    examen: [
      {
        pregunta: "¿Qué pasa con los bloques que están dentro de «por siempre»?",
        opciones: ["Se ejecutan una vez", "Se repiten sin parar", "Se ejecutan al final"],
        correcta: 1,
      },
      {
        pregunta: "«mover -5 pasos» hace que el gato…",
        opciones: ["avance 5 pasos", "retroceda 5 pasos", "se detenga"],
        correcta: 1,
      },
    ],
  },
  {
    slug: "baile-con-musica",
    titulo: "Baile con música",
    plataforma: "mblock",
    descripcion:
      "El personaje cambia de disfraz al ritmo de un sonido, cuatro veces seguidas.",
    programa: [
      sombrero("eventos", "al presionar", bandera),
      bloque("sonido", "reproducir sonido", menu("Pop")),
      bloque("control", "repetir", entrada("4"), "veces"),
      bloque("apariencia", "siguiente disfraz"),
      bloque("control", "esperar", entrada("0.5"), "segundos"),
    ],
    error: { indice: 4, bloque: bloque("control", "esperar", entrada("50"), "segundos") },
    tareasConstruir: [
      "Abre mBlock y elige un personaje con varios disfraces",
      "Agrega el sonido Pop desde la pestaña Sonidos",
      "Arma el bucle de 4 repeticiones",
      "Prueba y guarda el proyecto",
    ],
    consignaModificar:
      "Agrega un giro de 15 grados en cada repetición y mira cómo cambia el baile.",
    nivel: "intermedio",
    recuerda: {
      descomponer: "«Repetir 4 veces» hace cuatro veces lo que lleva dentro, no lo que está fuera.",
      ordenar: "El sonido suena una vez al inicio; el cambio de disfraz y la espera van dentro del bucle.",
      "encontrar-error": "Una espera de 50 segundos entre disfraces no parece un baile.",
      construir: "Elige un personaje con varios disfraces o no verás el cambio.",
      modificar: "Un giro dentro del bucle se suma cada vez: 15, 30, 45…",
    },
    pistas: {
      ordenar: [
        "Primero suena el sonido, una sola vez.",
        "Luego el bucle de 4 repeticiones con el disfraz y la espera.",
        "Girar y cambiar el fondo no son parte de este baile.",
      ],
      "encontrar-error": [
        "¿Cuánto espera entre un disfraz y otro? Compara con un baile real.",
        "Revisa el bloque naranja de «esperar».",
      ],
    },
    metas: {
      ordenar: { intentosObjetivo: 2, descripcion: "Armar el baile en dos intentos o menos." },
      "encontrar-error": { intentosObjetivo: 1, descripcion: "Señalar el bloque que falla a la primera." },
    },
    examen: [
      {
        pregunta: "¿Cuántas veces cambia de disfraz el personaje con «repetir 4 veces»?",
        opciones: ["Una", "Cuatro", "Sin parar"],
        correcta: 1,
      },
      {
        pregunta: "¿Qué bloque hace que suene la música?",
        opciones: ["siguiente disfraz", "reproducir sonido Pop", "esperar 0.5 segundos"],
        correcta: 1,
      },
    ],
  },
  {
    slug: "barra-de-volumen",
    titulo: "Barra de volumen",
    plataforma: "microbit",
    descripcion:
      "La micro:bit muestra en sus LEDs una barra que sube y baja con el ruido del salón.",
    programa: [
      sombrero("eventos", "al iniciar"),
      bloque("control", "por siempre"),
      bloque("apariencia", "mostrar gráfico de barras de", menu("nivel de sonido")),
      bloque("control", "pausar (ms)", entrada("100")),
    ],
    error: {
      indice: 2,
      bloque: bloque("apariencia", "mostrar gráfico de barras de", menu("temperatura")),
    },
    tareasConstruir: [
      "Abre MakeCode y crea un proyecto nuevo",
      "Agrega «por siempre» dentro de «al iniciar»",
      "Muestra el gráfico de barras con el nivel de sonido",
      "Prueba en el simulador haciendo ruido",
    ],
    consignaModificar:
      "Muestra el gráfico solo cuando el sonido pase de 100.",
    nivel: "simple",
    recuerda: {
      descomponer: "La micro:bit solo hace lo que está dentro de un evento, como «al iniciar».",
      ordenar: "Para que la barra se actualice siempre, el gráfico va dentro de «por siempre».",
      "encontrar-error": "El gráfico debe mostrar el sonido, no otra medida.",
      construir: "En el simulador, haz ruido cerca del micrófono para ver la barra.",
      modificar: "Un «si … entonces» deja mostrar el gráfico solo cuando se cumple algo.",
    },
    pistas: {
      ordenar: [
        "Todo empieza con «al iniciar» y un bucle que no termina.",
        "Dentro del bucle: mostrar el gráfico y pausar un poquito.",
        "Girar y cambiar fondo son bloques de mBlock, no de micro:bit.",
      ],
      "encontrar-error": [
        "¿Qué está midiendo el gráfico? Debería ser el sonido.",
        "Mira el menú morado del bloque «mostrar gráfico».",
      ],
    },
    metas: {
      ordenar: { intentosObjetivo: 2, descripcion: "Armar el programa en dos intentos o menos." },
      "encontrar-error": { intentosObjetivo: 1, descripcion: "Encontrar el bloque que falla a la primera." },
    },
    examen: [
      {
        pregunta: "¿Para qué sirve «por siempre» en este programa?",
        opciones: ["Para que la barra se actualice todo el tiempo", "Para apagar la micro:bit", "Para medir temperatura"],
        correcta: 0,
      },
      {
        pregunta: "¿Qué mide el gráfico de barras en este reto?",
        opciones: ["La temperatura", "El nivel de sonido", "La luz"],
        correcta: 1,
      },
    ],
  },
  {
    slug: "semaforo-con-leds",
    titulo: "Semáforo con LEDs",
    plataforma: "microbit",
    descripcion:
      "Al presionar el botón A, tres LEDs se encienden uno tras otro como un semáforo.",
    programa: [
      sombrero("eventos", "al presionar botón", menu("A")),
      bloque("apariencia", "encender LED en x:", entrada("2"), "y:", entrada("0")),
      bloque("control", "pausar (ms)", entrada("1000")),
      bloque("apariencia", "encender LED en x:", entrada("2"), "y:", entrada("2")),
      bloque("control", "pausar (ms)", entrada("1000")),
      bloque("apariencia", "encender LED en x:", entrada("2"), "y:", entrada("4")),
    ],
    error: { indice: 4, bloque: bloque("control", "pausar (ms)", entrada("1")) },
    tareasConstruir: [
      "Abre MakeCode y agrega «al presionar botón A»",
      "Enciende el primer LED y pausa un segundo",
      "Repite con el segundo y el tercer LED",
      "Prueba en el simulador y descarga a la tarjeta",
    ],
    consignaModificar:
      "Haz que el semáforo se apague al presionar el botón B.",
    nivel: "medio",
    recuerda: {
      descomponer: "Un semáforo cambia de luz con pausas: encender, esperar, encender, esperar…",
      ordenar: "Después de cada LED va una pausa; si no, los tres se encienden a la vez.",
      "encontrar-error": "1000 ms es un segundo; 1 ms casi no se ve.",
      construir: "Las coordenadas x e y van de 0 a 4 en la pantalla de LEDs.",
      modificar: "Otro evento, como «al presionar botón B», puede apagar la pantalla.",
    },
    pistas: {
      ordenar: [
        "Primer LED arriba, pausa, segundo LED en el medio, pausa, tercer LED abajo.",
        "Las pausas van entre los LEDs, no al principio.",
        "Girar y cambiar el fondo no existen en la micro:bit.",
      ],
      "encontrar-error": [
        "Una de las pausas es muchísimo más corta que la otra.",
        "Compara los dos bloques «pausar».",
      ],
    },
    metas: {
      ordenar: { intentosObjetivo: 3, descripcion: "Armar el semáforo en tres intentos o menos." },
      "encontrar-error": { intentosObjetivo: 1, descripcion: "Señalar la pausa equivocada a la primera." },
    },
    examen: [
      {
        pregunta: "¿Cuántos milisegundos tiene un segundo?",
        opciones: ["10", "100", "1000"],
        correcta: 2,
      },
      {
        pregunta: "¿Qué pasa si quitas las pausas entre los LEDs?",
        opciones: ["Se encienden casi al mismo tiempo", "No se enciende ninguno", "Se apaga la micro:bit"],
        correcta: 0,
      },
    ],
  },
  {
    slug: "contador-de-pasos",
    titulo: "Contador de pasos",
    plataforma: "microbit",
    descripcion:
      "Cada vez que agitas la micro:bit, el contador suma uno y lo muestra en pantalla.",
    programa: [
      sombrero("eventos", "al agitar"),
      bloque("variables", "cambiar", menu("pasos"), "por", entrada("1")),
      bloque("apariencia", "mostrar número", entrada("pasos")),
    ],
    error: {
      indice: 1,
      bloque: bloque("variables", "cambiar", menu("pasos"), "por", entrada("-1")),
    },
    tareasConstruir: [
      "Abre MakeCode y crea la variable «pasos»",
      "Agrega el evento «al agitar»",
      "Suma 1 y muestra el número",
      "Prueba agitando el simulador",
    ],
    consignaModificar:
      "Reinicia el contador a 0 cuando presiones el botón A.",
    nivel: "basico-medio",
    recuerda: {
      descomponer: "Una variable guarda un número que puede cambiar: aquí, los pasos.",
      ordenar: "Primero sumas, después muestras; si muestras antes, verás el número viejo.",
      "encontrar-error": "Sumar -1 es restar: el contador bajaría en vez de subir.",
      construir: "Crea la variable «pasos» antes de usar el bloque «cambiar».",
      modificar: "«Fijar pasos a 0» vuelve a empezar la cuenta.",
    },
    pistas: {
      ordenar: [
        "El evento es agitar la tarjeta.",
        "Primero cambia la variable, luego muéstrala.",
        "Girar y cambiar el fondo no tienen que ver con contar.",
      ],
      "encontrar-error": [
        "El contador baja en vez de subir. ¿Qué bloque cambia el número?",
        "Mira el signo en el bloque naranja de «cambiar».",
      ],
    },
    metas: {
      ordenar: { intentosObjetivo: 2, descripcion: "Armar el contador en dos intentos o menos." },
      "encontrar-error": { intentosObjetivo: 1, descripcion: "Encontrar el signo equivocado a la primera." },
    },
    examen: [
      {
        pregunta: "«cambiar pasos por 1» hace que la variable…",
        opciones: ["valga siempre 1", "suba 1 cada vez", "se borre"],
        correcta: 1,
      },
      {
        pregunta: "¿Qué evento cuenta un paso en este reto?",
        opciones: ["al agitar", "al presionar botón A", "al iniciar"],
        correcta: 0,
      },
    ],
  },
];

export const PROGRESO: ProgresoReto[] = [
  {
    reto: "tecla-f-aparece-el-animal",
    pasoActual: 3,
    estado: "en-curso",
    completados: ["descomponer", "ordenar"],
    actualizado: "Hace 12 min",
  },
  {
    reto: "barra-de-volumen",
    pasoActual: 1,
    estado: "nuevo",
    completados: [],
    actualizado: "Hace 45 min",
  },
  {
    reto: "semaforo-con-leds",
    pasoActual: 5,
    estado: "listo",
    completados: ["descomponer", "ordenar", "encontrar-error", "construir", "modificar"],
    actualizado: "Ayer",
  },
  {
    reto: "gato-que-persigue",
    pasoActual: 5,
    estado: "en-curso",
    completados: ["descomponer", "ordenar", "encontrar-error", "construir"],
    actualizado: "Hace 2 días",
  },
  {
    reto: "baile-con-musica",
    pasoActual: 5,
    estado: "listo",
    completados: ["descomponer", "ordenar", "encontrar-error", "construir", "modificar"],
    actualizado: "La semana pasada",
  },
  {
    reto: "contador-de-pasos",
    pasoActual: 1,
    estado: "nuevo",
    completados: [],
    actualizado: "Sin empezar",
  },
];

export const CARPETAS: Carpeta[] = [
  {
    slug: "mblock",
    titulo: "Retos mBlock",
    detalle: "3 retos, 15 pasos",
    tono: "oscura",
    mascotas: ["descomponer", "ordenar", "encontrar-error"],
    cantidad: 3,
  },
  {
    slug: "microbit",
    titulo: "Retos micro:bit",
    detalle: "3 retos, 15 pasos",
    tono: "clara",
    mascotas: ["construir", "modificar"],
    cantidad: 3,
  },
  {
    slug: "encuentra-el-error",
    titulo: "Encuentra el error",
    detalle: "6 ejercicios de depuración",
    tono: "lima",
    mascotas: ["encontrar-error", "descomponer"],
    cantidad: 6,
  },
];

export const RESUMEN: ResumenProgreso = {
  completados: 2,
  total: 6,
  insignias: 3,
};

/* Trabajan de a dos por computador: la «estudiante» del panel es la pareja. */
export const ESTUDIANTE: Estudiante = {
  nombre: "Ana Pérez y Laura Gómez",
  clase: "701",
};

export const DOCENTE: Docente = {
  nombre: "Albeiro Ramos Saldaña",
  institucion: "Liceo Femenino Mercedes Nariño",
};

/* Parejas de muestra (dos estudiantes por computador): en la plataforma real vendrán del registro de cada clase. */
export const CLASES: Clase[] = [
  {
    codigo: "PIXI7A",
    nombre: "Clase 701",
    grado: "Grado séptimo, curso 701",
    estudiantes: [
      { id: "p1", nombre: "Ana Pérez y Laura Gómez", retoActual: "tecla-f-aparece-el-animal", pasoActual: 3, estado: "en-curso", retosCompletados: 2, ultimoAcceso: "Hace 12 min" },
      { id: "p2", nombre: "Valentina Ruiz y Sofía Castro", retoActual: "gato-que-persigue", pasoActual: 5, estado: "en-curso", retosCompletados: 2, ultimoAcceso: "Hace 20 min" },
      { id: "p3", nombre: "Isabella Mora y Mariana Díaz", retoActual: "semaforo-con-leds", pasoActual: 5, estado: "listo", retosCompletados: 3, ultimoAcceso: "Hace 1 h" },
      { id: "p4", nombre: "Camila Rojas y Gabriela Torres", retoActual: "barra-de-volumen", pasoActual: 1, estado: "nuevo", retosCompletados: 1, ultimoAcceso: "Ayer" },
      { id: "p5", nombre: "Daniela León y Juliana Vargas", retoActual: "tecla-f-aparece-el-animal", pasoActual: 2, estado: "en-curso", retosCompletados: 1, ultimoAcceso: "Ayer" },
      { id: "p6", nombre: "Salomé Ortiz y Emma Pardo", retoActual: "baile-con-musica", pasoActual: 4, estado: "en-curso", retosCompletados: 2, ultimoAcceso: "Hace 2 días" },
    ],
    avancePorReto: [
      { reto: "tecla-f-aparece-el-animal", listos: 3, enCurso: 2 },
      { reto: "gato-que-persigue", listos: 2, enCurso: 1 },
      { reto: "baile-con-musica", listos: 1, enCurso: 1 },
      { reto: "barra-de-volumen", listos: 2, enCurso: 1 },
      { reto: "semaforo-con-leds", listos: 3, enCurso: 1 },
      { reto: "contador-de-pasos", listos: 1, enCurso: 0 },
    ],
    computadores: [
      { numero: 1, estudiantes: ["Ana Pérez", "Laura Gómez"] },
      { numero: 2, estudiantes: ["Sara Camila García", "Danna Michell Perdomo"] },
      { numero: 3, estudiantes: ["Valentina Ruiz", "Sofía Castro"] },
      { numero: 4, estudiantes: ["Isabella Mora", "Mariana Díaz"] },
      { numero: 5, estudiantes: ["Camila Rojas", "Gabriela Torres"] },
      { numero: 6, estudiantes: ["Daniela León", "Juliana Vargas"] },
      { numero: 7, estudiantes: ["Salomé Ortiz", "Emma Pardo"] },
    ],
    ayudasPorReto: 3,
  },
  {
    codigo: "PIXI7B",
    nombre: "Clase 702",
    grado: "Grado séptimo, curso 702",
    estudiantes: [
      { id: "q1", nombre: "Antonella Ríos y Luciana Peña", retoActual: "tecla-f-aparece-el-animal", pasoActual: 4, estado: "en-curso", retosCompletados: 1, ultimoAcceso: "Hace 2 h" },
      { id: "q2", nombre: "Martina Silva y Renata Osorio", retoActual: "tecla-f-aparece-el-animal", pasoActual: 2, estado: "en-curso", retosCompletados: 0, ultimoAcceso: "Ayer" },
      { id: "q3", nombre: "Paula Herrera y Nicole Ramírez", retoActual: "barra-de-volumen", pasoActual: 1, estado: "nuevo", retosCompletados: 1, ultimoAcceso: "Hace 3 días" },
    ],
    avancePorReto: [
      { reto: "tecla-f-aparece-el-animal", listos: 1, enCurso: 2 },
      { reto: "gato-que-persigue", listos: 0, enCurso: 1 },
      { reto: "baile-con-musica", listos: 0, enCurso: 0 },
      { reto: "barra-de-volumen", listos: 1, enCurso: 1 },
      { reto: "semaforo-con-leds", listos: 1, enCurso: 0 },
      { reto: "contador-de-pasos", listos: 0, enCurso: 0 },
    ],
    computadores: [
      { numero: 1, estudiantes: ["Antonella Ríos", "Luciana Peña"] },
      { numero: 2, estudiantes: ["Martina Silva", "Renata Osorio"] },
      { numero: 3, estudiantes: ["Paula Herrera", "Nicole Ramírez"] },
    ],
    ayudasPorReto: 3,
  },
];

/** Fecha de referencia de los datos de ejemplo (hoy en la clase de muestra). */
export const FECHA_HOY = "2026-10-14";

/** Pasos completados por la clase cada día de la semana actual. */
export const ACTIVIDAD_SEMANA: { dia: string; pasos: number }[] = [
  { dia: "Lu", pasos: 9 },
  { dia: "Ma", pasos: 14 },
  { dia: "Mi", pasos: 18 },
  { dia: "Ju", pasos: 0 },
  { dia: "Vi", pasos: 0 },
];

