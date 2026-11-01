interface ProgresoCircularProps {
  valor: number;
}

/** Anillo de avance con el porcentaje al lado. */
export function ProgresoCircular({ valor }: ProgresoCircularProps) {
  const radio = 9;
  const circ = 2 * Math.PI * radio;
  return (
    <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-noche">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r={radio} fill="none" stroke="#E6E0FF" strokeWidth="3" />
        <circle
          cx="12"
          cy="12"
          r={radio}
          fill="none"
          stroke="#93B83A"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${(valor / 100) * circ} ${circ}`}
          transform="rotate(-90 12 12)"
        />
      </svg>
      {valor}%
    </span>
  );
}
