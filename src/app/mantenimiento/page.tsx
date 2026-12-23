import type { Metadata } from "next";
import { PaginaMantenimiento } from "@/components/admin/Mantenimiento";

export const metadata: Metadata = {
  title: "En mantenimiento",
};

/** Lo que el proxy entrega en lugar de cualquier página mientras la plataforma está cerrada. */
export default function MantenimientoPage() {
  return <PaginaMantenimiento />;
}
