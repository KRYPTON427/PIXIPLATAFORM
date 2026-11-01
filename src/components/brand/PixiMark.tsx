interface PixiMarkProps {
  /** Identificador único del degradado, necesario cuando el logo aparece varias veces. */
  gradientId: string;
  className?: string;
}

const TRAZO = {
  stroke: "#0E0A18",
  strokeWidth: 24,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Isotipo de Pixi. */
export function PixiMark({ gradientId, className }: PixiMarkProps) {
  const relleno = `url(#${gradientId})`;
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 840 702"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0.2" x2="1" y2="0.9">
          <stop offset="0" stopColor="#7444D6" />
          <stop offset="0.55" stopColor="#8652FD" />
          <stop offset="1" stopColor="#AA86F9" />
        </linearGradient>
      </defs>
      <path
        d="M466 116 Q508 100 549 142 C598 194 636 256 646 306 L650 420 C636 505 545 562 462 580 L478 652 C420 652 330 600 281 539 C254 527 224 515 196 500 C175 485 160 465 155 425 C150 380 190 335 245 341 C300 328 360 316 398 294 L440 240 L462 186 Z"
        fill="#FFFFFF"
      />
      <path
        d="M478 150 C480 100 420 80 330 95 C200 120 110 250 115 400 C118 480 160 552 203 594 Q212 604 216 592 L221 571 Q223 563 232 561 L278 551 Q294 546 281 539 C254 527 224 515 196 500 C175 485 160 465 155 425 C150 380 190 335 245 345 C300 334 360 322 400 300 C450 270 476 220 478 150 Z"
        fill={relleno}
      />
      <path
        d="M548 140 C600 190 640 250 655 300 L663 364 Q666 376 679 381 L712 392 Q727 397 725 413 C716 515 650 600 520 648 L478 652 L455 568 C530 552 610 500 630 430 L634 330 C625 260 592 196 548 140 Z"
        fill={relleno}
      />
      <path d="M245 345 C190 335 150 380 155 425 C160 465 175 485 192 497" {...TRAZO} />
      <path d="M400 356 C396 292 470 286 470 352" {...TRAZO} />
      <path d="M510 272 L528 334" {...TRAZO} />
      <path d="M386 440 C402 460 432 470 460 465" {...TRAZO} />
      <path d="M632 330 C640 420 610 490 540 530 C500 552 450 558 395 556" {...TRAZO} />
      <path d="M450 562 L474 640" {...TRAZO} />
    </svg>
  );
}
