"use client";

import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { Esqueleto } from "@/components/ui/Esqueleto/Esqueleto";

/**
 * Pantalla de carga al cambiar de clase: cubre el contenido con el nombre de la clase nueva
 * y bloques grises con brillo, para que se note que todo el panel cambió.
 */
export function CambioClase({ nombre }: { nombre: string | null }) {
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {nombre && (
        <motion.div
          key={nombre}
          role="status"
          aria-live="assertive"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-[#F6F6F8]/90 backdrop-blur-sm lg:left-[328px]"
        >
          <div className="w-[min(560px,90vw)] space-y-4 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(14,10,24,0.45),0_0_0_1px_rgba(14,10,24,0.06)]">
            <p className="m-0 text-[14px] font-semibold text-morado-2">Cambiando de clase</p>
            <p className="m-0 font-heading text-[30px] leading-none font-semibold tracking-tight text-noche">{nombre}</p>
            <div className="grid grid-cols-3 gap-3">
              <Esqueleto alto={70} />
              <Esqueleto alto={70} />
              <Esqueleto alto={70} />
            </div>
            <Esqueleto alto={14} ancho="80%" />
            <Esqueleto alto={14} ancho="60%" />
            <div className="h-1.5 overflow-hidden rounded-full bg-lila-c">
              <motion.i
                className="block h-full rounded-full bg-morado"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
