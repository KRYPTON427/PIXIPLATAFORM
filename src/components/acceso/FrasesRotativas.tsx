"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Frase {
  inicio: string;
  destacado: string;
}

const FRASES: Frase[] = [
  { inicio: "Tú puedes", destacado: "crear cosas increíbles." },
  { inicio: "Cada error es una pista:", destacado: "estás aprendiendo." },
  { inicio: "Las grandes programadoras", destacado: "también empezaron aquí." },
  { inicio: "Piensa, prueba y", destacado: "vuelve a intentarlo." },
  { inicio: "Hoy das un paso más", destacado: "hacia tu meta." },
  { inicio: "No te rindas:", destacado: "el próximo intento es el bueno." },
  { inicio: "Tu idea importa.", destacado: "Conviértela en programa." },
];

const INTERVALO = 4500;

/** Frases motivadoras que rotan, con puntos para elegir una. */
export function FrasesRotativas() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndice((actual) => (actual + 1) % FRASES.length), INTERVALO);
    return () => window.clearInterval(id);
  }, [indice]);

  const frase = FRASES[indice];

  return (
    <div className="absolute top-9 right-10 left-10 flex flex-col items-center gap-4">
      <div className="relative h-[72px] w-full">
        <AnimatePresence mode="wait">
          <motion.p
            key={indice}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0 m-0 text-center font-heading text-[clamp(22px,2vw,28px)] leading-tight font-semibold text-noche"
          >
            {frase.inicio} <span className="text-morado">{frase.destacado}</span>
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="flex gap-1.5" role="tablist" aria-label="Frases">
        {FRASES.map((item, i) => (
          <button
            key={item.destacado}
            type="button"
            role="tab"
            aria-selected={i === indice}
            aria-label={`Frase ${i + 1}`}
            onClick={() => setIndice(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === indice ? "w-5 bg-noche" : "w-2 bg-noche/20 hover:bg-noche/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}
