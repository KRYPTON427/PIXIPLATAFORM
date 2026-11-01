interface ScribbleUnderlineProps {
  className?: string;
}

/** Garabato lila que subraya una palabra del título. */
export function ScribbleUnderline({ className }: ScribbleUnderlineProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 330 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M10 50 C80 20 160 60 230 30 C260 18 300 26 320 36 M40 62 C120 40 200 70 300 48"
        stroke="#AA86F9"
        strokeWidth="16"
        fill="none"
        strokeLinecap="round"
        opacity=".6"
      />
    </svg>
  );
}
