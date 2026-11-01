@AGENTS.md

# Pixi Code: reglas de diseño

Plataforma para que las estudiantes de grado séptimo del Liceo Femenino Mercedes Nariño
planeen antes de programar con bloques (mBlock y micro:bit). Estas reglas son obligatorias
en cualquier pantalla nueva o cambio de diseño.

## Prohibido: clichés de diseño hecho con IA

- **Nada de separadores con punto medio ni viñetas en línea** (`·`, `•`, `|` entre datos).
  Escribe frases normales con coma o punto, o usa una lista de verdad, una línea por dato.
  Mal: `Clase 701 · Grado séptimo · 6 parejas`. Bien: `Grado séptimo, curso 701. 6 parejas.`
- Nada de etiquetas en mayúsculas con letra espaciada encima de cada título ("EYEBROW").
- Nada de orbes difusos, degradados de burbujas ni brillos decorativos sin función.
- Nada de barras de navegación en píldora flotante ni logotipos de fichas copiados de otras marcas.
- Nada de rejillas de tarjetas con cifras grandes si no ayudan a decidir algo.
- Nada de botones con efecto de relleno líquido. Los botones usan el relieve de
  `Boton-aprender (1).html`: base de color más oscuro, suben al pasar el cursor y se hunden al pulsar
  (`src/components/retos/BotonPixi.tsx`).
- Nada de texto de relleno genérico ("Potencia tu aprendizaje", "Lleva tu experiencia al siguiente nivel").

## Tipografía: dos familias, siempre las mismas

| Uso | Familia | Variable |
|---|---|---|
| Marca «Pixi Code», titulares y títulos de sección | Clash Display | `--font-pixi-display` (`font-heading`) |
| Texto, subtítulos, botones, formularios, bloques | Satoshi | `--font-pixi-text` (`font-sans`) |
| Códigos de clase y código Python | JetBrains Mono | `--font-pixi-mono` (`font-mono`) |

- El logotipo, el titular y los títulos comparten Clash Display. No se mezcla una tercera familia en la marca.
- Los subtítulos y párrafos van siempre en Satoshi.
- No uses Inter, Poppins, Geist ni fuentes del sistema en pantallas nuevas.

## Identidad

- Paleta: noche `#0E0A18`, morado `#8652FD`, lila `#AA86F9`, lila claro `#E6E0FF`, lima `#D6F77A`, perla `#F6F6F4`.
- Logotipo: solo texto. «Pixi» con píxeles en lugar de puntos y «Code» con cursor. La mascota no forma parte del logo.
- La Home se mantiene como está: título, mascotas flotantes, las dos chicas y los dos programas animados.
- Las dos chicas de la Home no se mueven ni cambian de tamaño (`SideImages`). Si algo choca con ellas,
  se ajusta lo otro, nunca a ellas.
- Los programas del hero son cortos (tres o cuatro bloques, tres o cuatro líneas de Python) para no saturar la pantalla
  ni tapar la cara de las chicas. A la izquierda van bloques y a la derecha Python, y muestran programas distintos.
- Todo código Python que se muestre debe funcionar de verdad al copiarlo y ser fácil de leer para niñas pequeñas:
  solo `print`, variables, `for` e `if`, sin `import`. Nada de funciones inventadas como `decir()` o `mover()`.
- Los bloques de programación siempre tienen la forma real de mBlock (`src/components/retos/Bloques/BloquesSVG.tsx`),
  nunca aproximaciones con CSS.
- Las guías de diseño están en `Downloads`: `Interfaz-Pixi.html` (paneles), `Carpetas-Pixi.html`, `Boton-aprender (1).html`.

## Principios de interfaz (claridad, coherencia, simplicidad, accesibilidad, retroalimentación)

- **Siempre se ve dónde está la persona:** la sección abierta del riel, el reto o la tarjeta elegida y el paso actual
  se marcan con un cambio claro (fondo oscuro, etiqueta o «Están aquí»), no solo con un borde fino.
- **Una acción principal por pantalla** con el botón relleno (lima o el degradado oscuro); las secundarias son texto o borde.
- **Todo control tiene diseño propio:** nada de `<select>` nativo; se usa `Selector` (`src/components/ui/Selector`).
- **Retroalimentación inmediata:** cada acción muestra un cambio visible, un mensaje o un sonido corto. Los errores dicen
  qué pasó y qué hacer, con palabras sencillas, y marcan dónde está el problema.
- **Cada cosa en su lugar:** el panel inicial solo resume. Configurar parejas, ajustes, exámenes, notas y perfiles
  tienen su propia página en el riel.
- **Accesible:** contraste suficiente, navegación con teclado, `aria-label` en botones de solo icono y movimiento
  reducido con `prefers-reduced-motion`.
- **Sin botones muertos:** si un control no hace nada todavía, no se muestra.

## Distribución

- Los paneles de estudiantes y docentes ocupan toda la pantalla: riel y barra lateral fijos, solo el contenido hace scroll.
- Las pantallas de acceso caben en un portátil al 125 % sin scroll.
- Revisa cada cambio con capturas a 1366×768, a 1536×730 (portátil al 125 %), a 1920 y a 390 px de ancho antes de darlo por terminado.
- **Portátil al 125 % es obligatorio:** muchos docentes usan Windows con escalado al 125 % (unos 1536 × 730 px útiles).
  Toda pantalla nueva se revisa a ese tamaño. No se reduce el tamaño del contenido con zoom (se ve muy pequeño):
  el contenido se organiza para que quepa, con rejillas que aprovechan el ancho y listas cortas con «Ver todo». En pantallas bajas la barra lateral además se compacta para que la tarjeta de Pixi se vea completa.
- El panel inicial del docente cabe en una sola pantalla sin scroll: solo resumen y lo que pide una acción.
  Las listas largas van en su propia página (notas, perfiles, parejas).

## Pedagogía

- Antes de programar se piensa: predicción, cinco preguntas e instrucciones escritas.
- Después de actuar se reflexiona: ¿funcionó?, ¿por qué?, y se compara el plan con los bloques.
- Solo el docente cambia las parejas de cada computador. El progreso se guarda por pareja.
