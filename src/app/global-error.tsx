"use client";

/** Último recurso si falla el diseño general: una página mínima que deja recargar. */
export default function ErrorGlobal({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="es">
      <body
        style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#fff" }}
      >
        <div style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ color: "#0E0A18" }}>Pixi Code tuvo un problema</h1>
          <p style={{ color: "#3A3746" }}>Su progreso está guardado. Recarguen la página.</p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: 12, padding: "10px 20px", borderRadius: 999, border: 0, background: "#0E0A18", color: "#fff", fontWeight: 600 }}
          >
            Recargar
          </button>
        </div>
      </body>
    </html>
  );
}
