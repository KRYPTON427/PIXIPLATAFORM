"use client";

import { python } from "@codemirror/lang-python";
import { lintGutter, setDiagnostics } from "@codemirror/lint";
import { Prec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import CodeMirror from "@uiw/react-codemirror";
import { useEffect, useMemo, useRef } from "react";

interface EditorPythonProps {
  codigo: string;
  alCambiar: (codigo: string) => void;
  /** Ctrl + Enter (o Cmd + Enter) ejecuta el programa. Debe ser estable (useCallback). */
  alEjecutar: () => void;
  /** Línea con error para marcarla en rojo, con su explicación. */
  error?: { linea: number; mensaje: string } | null;
  alto?: string;
  /** Tamaño de letra en píxeles. */
  tamano?: number;
}

const tema = EditorView.theme({
  "&": { backgroundColor: "#fff" },
  ".cm-content": { fontFamily: "var(--font-pixi-mono), monospace", padding: "12px 0" },
  ".cm-gutters": {
    backgroundColor: "#F7F6FA",
    color: "#A9A4B8",
    border: "none",
    fontFamily: "var(--font-pixi-mono), monospace",
  },
  ".cm-activeLine": { backgroundColor: "rgba(134, 82, 253, 0.06)" },
  ".cm-activeLineGutter": { backgroundColor: "rgba(134, 82, 253, 0.1)", color: "#6A3FD4" },
  "&.cm-focused": { outline: "none" },
  ".cm-cursor": { borderLeftColor: "#8652FD", borderLeftWidth: "2px" },
  ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": { backgroundColor: "rgba(134, 82, 253, 0.18) !important" },
  ".cm-lintRange-error": { backgroundImage: "none", textDecoration: "underline wavy #E5484D", textUnderlineOffset: "4px" },
  ".cm-tooltip-lint": { fontFamily: "var(--font-pixi-text), sans-serif", fontSize: "13px", borderRadius: "10px" },
});

/** Editor de código Python con colores, números de línea y la línea del error marcada. */
export function EditorPython({ codigo, alCambiar, alEjecutar, error, alto = "320px", tamano = 14.5 }: EditorPythonProps) {
  const vista = useRef<EditorView | null>(null);
  const extensiones = useMemo(
    () => [
      python(),
      tema,
      lintGutter(),
      EditorView.lineWrapping,
      Prec.highest(
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              alEjecutar();
              return true;
            },
          },
        ]),
      ),
    ],
    [alEjecutar],
  );

  useEffect(() => {
    const v = vista.current;
    if (!v) return;
    if (!error || error.linea < 1 || error.linea > v.state.doc.lines) {
      v.dispatch(setDiagnostics(v.state, []));
      return;
    }
    const linea = v.state.doc.line(error.linea);
    v.dispatch(
      setDiagnostics(v.state, [
        { from: linea.from, to: Math.max(linea.to, linea.from + 1), severity: "error", message: error.mensaje },
      ]),
    );
  }, [error, codigo]);

  return (
    <CodeMirror
      style={{ fontSize: `${tamano}px` }}
      value={codigo}
      height={alto}
      extensions={extensiones}
      onChange={alCambiar}
      onCreateEditor={(v) => {
        vista.current = v;
      }}
      basicSetup={{ foldGutter: false, highlightActiveLine: true, autocompletion: true, tabSize: 4 }}
      indentWithTab
      aria-label="Editor de Python"
    />
  );
}
