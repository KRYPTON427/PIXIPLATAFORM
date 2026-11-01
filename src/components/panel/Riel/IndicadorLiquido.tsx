interface IndicadorLiquidoProps {
  /** Posición (índice) del botón resaltado. */
  indice: number;
  /** Distancia vertical entre botones. */
  paso: number;
}

/** Pastilla oscura que se desliza con un leve rebote hasta el botón resaltado del riel. */
export function IndicadorLiquido({ indice, paso }: IndicadorLiquidoProps) {
  return (
    <div
      className="absolute top-0 left-0 size-10 rounded-[12px] bg-noche shadow-[0_10px_20px_-8px_rgba(14,10,24,0.6)] transition-transform duration-300 ease-[cubic-bezier(.3,1.3,.5,1)] motion-reduce:transition-none"
      style={{ transform: `translateY(${indice * paso}px)` }}
    />
  );
}
