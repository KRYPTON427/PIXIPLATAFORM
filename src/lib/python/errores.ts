/*
 * Convierte el traceback de Python en un mensaje claro para las estudiantes:
 * qué tipo de error es, en qué línea y qué pueden revisar para arreglarlo.
 */

export interface ErrorPython {
  tipo: string;
  /** Mensaje original de Python, por si quieren leerlo. */
  mensaje: string;
  linea: number | null;
  /** Explicación en español sencillo, con qué revisar. */
  explicacion: string;
  /** Traceback limpio: solo las líneas de su programa. */
  detalle: string;
}

const ARCHIVO = /File "<(?:exec|string|pixi)>", line (\d+)/g;

function explicar(tipo: string, mensaje: string): string {
  switch (tipo) {
    case "NameError": {
      const nombre = mensaje.match(/name '([^']+)'/)?.[1];
      return nombre
        ? `Python no conoce «${nombre}». Revisen que esté bien escrito, también las mayúsculas, y que la variable tenga un valor antes de usarla.`
        : "Python no conoce un nombre. Revisen cómo está escrito y que la variable exista antes de usarla.";
    }
    case "SyntaxError":
      if (/never closed/.test(mensaje)) return "Falta cerrar un paréntesis, corchete o llave.";
      if (/unterminated string/.test(mensaje)) return "Falta cerrar unas comillas. Todo texto va entre comillas que abren y cierran.";
      if (/expected ':'/.test(mensaje)) return "Falta : al final de la línea. Las líneas con for, if, while, else y def terminan en dos puntos.";
      if (/forgot a comma/.test(mensaje)) return "Parece que falta una coma entre dos valores.";
      if (/unmatched/.test(mensaje)) return "Sobra un paréntesis o corchete que no se abrió antes.";
      if (/'=' instead of '=='/.test(mensaje) || /Maybe you meant '=='/.test(mensaje))
        return "Para comparar se usan dos iguales (==). Un solo igual (=) es para guardar un valor.";
      return "Hay algo mal escrito en esta línea. Revisen paréntesis, comillas, comas y los dos puntos.";
    case "IndentationError":
    case "TabError":
      if (/expected an indented block/.test(mensaje))
        return "Después de los dos puntos, la línea siguiente va con 4 espacios al inicio para quedar dentro.";
      if (/unexpected indent/.test(mensaje)) return "Esta línea tiene espacios al inicio que sobran. Quítenlos o pónganla dentro de un for, if o def.";
      return "Los espacios al inicio de la línea no cuadran con las de arriba. Usen siempre 4 espacios.";
    case "TypeError":
      if (/can only concatenate str/.test(mensaje) || /unsupported operand type\(s\) for \+: 'int' and 'str'/.test(mensaje))
        return "Están uniendo texto con un número. Conviertan el número con str(...) o sepárenlos con comas en el print.";
      if (/unsupported operand/.test(mensaje)) return "Esa operación no se puede hacer con estos tipos de datos. Revisen si alguno es texto.";
      if (/positional argument/.test(mensaje)) return "La función recibió más o menos datos de los que espera. Cuenten los valores dentro del paréntesis.";
      if (/not callable/.test(mensaje)) return "Están usando como función algo que no es una función. ¿Le pusieron a una variable el mismo nombre de una función?";
      if (/not subscriptable/.test(mensaje)) return "Están usando corchetes en algo que no es una lista ni una tabla.";
      return "Están mezclando tipos de datos que no combinan, por ejemplo texto con números.";
    case "ZeroDivisionError":
      return "No se puede dividir por cero. Revisen el número que va abajo de la división.";
    case "ModuleNotFoundError":
    case "ImportError":
      return "Esa librería no está disponible aquí. Pueden usar math, random, statistics, numpy, pandas y matplotlib.";
    case "IndexError":
      return "Piden una posición que la lista no tiene. Las posiciones empiezan en 0 y la última es len(lista) - 1.";
    case "KeyError":
      return "Esa clave o columna no existe. Revisen cómo está escrita, con mayúsculas y tildes.";
    case "ValueError":
      return "Un valor no tiene la forma esperada. Por ejemplo, int(\"hola\") no se puede convertir a número.";
    case "AttributeError":
      return "Ese dato no tiene esa función. Revisen el nombre que escribieron después del punto.";
    case "EOFError":
      return "input() no funciona en este editor. Escriban el valor directamente en una variable, por ejemplo nombre = \"Ana\".";
    case "RecursionError":
      return "Una función se llama a sí misma sin parar. Revisen que tenga un caso en el que deje de llamarse.";
    case "Tiempo":
      return "El programa tardó demasiado y lo detuvimos. ¿Hay un while cuya condición nunca deja de cumplirse?";
    default:
      return "Python encontró un problema al ejecutar el programa. Lean la línea marcada y el mensaje de abajo.";
  }
}

export function interpretarError(traceback: string): ErrorPython {
  const lineas = traceback.trim().split("\n");
  const ultima = [...lineas].reverse().find((l) => /^\w+(Error|Exception|Interrupt)?\b.*:|^\w+Error$/.test(l.trim())) ?? lineas[lineas.length - 1];
  const [, tipo = "Error", mensaje = ""] = ultima.trim().match(/^([\w.]+)(?::\s*(.*))?$/) ?? [];

  const numeros = [...traceback.matchAll(ARCHIVO)].map((m) => Number(m[1]));
  const linea = numeros.length > 0 ? numeros[numeros.length - 1] : null;

  const inicio = lineas.findIndex((l) => ARCHIVO.test(l));
  ARCHIVO.lastIndex = 0;
  const propias = inicio >= 0 ? lineas.slice(inicio) : [ultima];
  const detalle = propias.join("\n").replace(/File "<(?:exec|string|pixi)>"/g, "Su programa");

  const tipoCorto = tipo.split(".").pop() ?? tipo;
  return { tipo: tipoCorto, mensaje: ultima.trim(), linea, explicacion: explicar(tipoCorto, mensaje), detalle };
}

export function errorDeTiempo(segundos: number): ErrorPython {
  return {
    tipo: "Tiempo",
    mensaje: `El programa siguió corriendo más de ${segundos} segundos.`,
    linea: null,
    explicacion: explicar("Tiempo", ""),
    detalle: "",
  };
}
