import styles from "./EscenaMantenimiento.module.css";

/** Engranaje dibujado: n dientes alrededor de un aro. */
function Engranaje({ x, y, r, dientes, color, clase }: { x: number; y: number; r: number; dientes: number; color: string; clase: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={clase}>
        {Array.from({ length: dientes }, (_, i) => (
          <rect key={i} x={-r * 0.16} y={-r - r * 0.22} width={r * 0.32} height={r * 0.4} rx={r * 0.06} fill={color} transform={`rotate(${(360 / dientes) * i})`} />
        ))}
        <circle r={r} fill={color} />
        <circle r={r * 0.38} fill="#fff" />
        <circle r={r * 0.16} fill={color} />
      </g>
    </g>
  );
}

function Cono({ x, retardo }: { x: number; retardo: string }) {
  return (
    <g transform={`translate(${x} 470)`}>
      <g className={styles.cono} style={{ animationDelay: retardo }}>
        <path d="M-16 0 L-5 -54 H5 L16 0 Z" fill="#FF7A45" />
        <path d="M-11.5 -22 H11.5 L13.4 -12 H-13.4 Z M-8 -40 H8 L9.6 -32 H-9.6 Z" fill="#fff" />
        <rect x="-22" y="-4" width="44" height="7" rx="3" fill="#0E0A18" />
      </g>
    </g>
  );
}

/** Ilustración animada de la página en mantenimiento: obra con máquinas trabajando. */
export function EscenaMantenimiento() {
  return (
    <svg viewBox="0 0 640 500" className={styles.escena} role="img" aria-label="Obra en construcción con máquinas trabajando">
      {/* Engranajes al fondo */}
      <Engranaje x={520} y={90} r={46} dientes={10} color="#0E0A18" clase={styles.giraDerecha} />
      <Engranaje x={588} y={162} r={28} dientes={8} color="#8652FD" clase={styles.giraIzquierda} />
      <Engranaje x={70} y={110} r={30} dientes={8} color="#8652FD" clase={styles.giraDerecha} />

      {/* Grúa con un bloque de mBlock colgando */}
      <g>
        <rect x="96" y="150" width="14" height="300" fill="#0E0A18" />
        <path d="M103 150 L103 130 L330 130 L330 142 L110 142 Z" fill="#0E0A18" />
        <path d="M110 142 L150 130 M150 142 L190 130 M190 142 L230 130 M230 142 L270 130 M270 142 L310 130" stroke="#D6F77A" strokeWidth="3" />
        <rect x="70" y="128" width="40" height="22" rx="4" fill="#8652FD" />
        <g className={styles.carro}>
          <rect x="-12" y="140" width="24" height="10" rx="3" fill="#8652FD" />
          <g className={styles.gancho}>
            <line x1="0" y1="150" x2="0" y2="230" stroke="#0E0A18" strokeWidth="2.5" />
            <path d="M-34 230 H34 V256 H-34 Z" fill="#9966FF" rx="6" />
            <path d="M-34 230 H-20 Q-17 236 -12 236 H-2 Q3 236 6 230 H34" fill="none" stroke="#774DCB" strokeWidth="2" />
            <text x="0" y="248" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="var(--font-pixi-text), sans-serif">mover 10</text>
          </g>
        </g>
      </g>

      {/* Señal 404 que se balancea */}
      <g transform="translate(330 300)">
        <rect x="-4" y="0" width="8" height="150" fill="#0E0A18" />
        <g className={styles.balanceo}>
          <circle r="44" cy="-30" fill="#FF5A4E" stroke="#fff" strokeWidth="6" />
          <text y="-20" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" fontFamily="var(--font-pixi-display), sans-serif">404</text>
        </g>
      </g>

      {/* Señal triangular con herramientas que giran */}
      <g transform="translate(470 300)">
        <rect x="-4" y="0" width="8" height="150" fill="#0E0A18" />
        <g className={styles.balanceoInverso}>
          <path d="M0 -92 L58 6 H-58 Z" fill="#fff" stroke="#FF5A4E" strokeWidth="8" strokeLinejoin="round" />
          <g transform="translate(0 -26)">
          <g className={styles.herramientas}>
            <rect x="-4" y="-22" width="8" height="44" rx="3" fill="#0E0A18" transform="rotate(45)" />
            <rect x="-4" y="-22" width="8" height="44" rx="3" fill="#0E0A18" transform="rotate(-45)" />
            <circle cx="-15" cy="-15" r="8" fill="#0E0A18" />
            <rect x="9" y="-21" width="14" height="10" rx="2" fill="#0E0A18" />
          </g>
          </g>
        </g>
      </g>

      {/* Barrera con luces que parpadean */}
      <g>
        <rect x="236" y="400" width="10" height="70" fill="#0E0A18" />
        <rect x="560" y="400" width="10" height="70" fill="#0E0A18" />
        <rect x="226" y="398" width="354" height="26" rx="6" fill="#fff" stroke="#0E0A18" strokeWidth="3" />
        <clipPath id="barra-mant">
          <rect x="226" y="398" width="354" height="26" rx="6" />
        </clipPath>
        <g clipPath="url(#barra-mant)">
          <g className={styles.rayas}>
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M${200 + i * 30} 424 L${216 + i * 30} 398 H${230 + i * 30} L${214 + i * 30} 424 Z`} fill="#FF7A45" />
            ))}
          </g>
        </g>
        <circle cx="241" cy="388" r="11" fill="#FFB800" className={styles.luz} />
        <circle cx="565" cy="388" r="11" fill="#FFB800" className={styles.luz} style={{ animationDelay: "0.5s" }} />
        <rect x="233" y="390" width="16" height="10" rx="2" fill="#0E0A18" />
        <rect x="557" y="390" width="16" height="10" rx="2" fill="#0E0A18" />
      </g>

      {/* Señales con flechas que se mueven */}
      {[{ x: 258, dir: -1 }, { x: 548, dir: 1 }].map((s) => (
        <g key={s.x} transform={`translate(${s.x} 448)`}>
          <circle r="22" fill="#2F6FE0" stroke="#fff" strokeWidth="3" />
          <g className={s.dir < 0 ? styles.flechaIzq : styles.flechaDer}>
            <path d={s.dir < 0 ? "M10 0 H-8 M-2 -7 L-9 0 L-2 7" : "M-10 0 H8 M2 -7 L9 0 L2 7"} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}

      {/* Conos */}
      <Cono x={196} retardo="0s" />
      <Cono x={300} retardo="0.3s" />
      <Cono x={410} retardo="0.6s" />
      <Cono x={506} retardo="0.15s" />
      <Cono x={610} retardo="0.45s" />

      {/* Suelo */}
      <rect x="0" y="472" width="640" height="6" rx="3" fill="#0E0A18" opacity="0.85" />
    </svg>
  );
}
