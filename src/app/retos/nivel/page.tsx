import type { Metadata } from "next";
import { Migas } from "@/components/panel/Migas/Migas";
import { Autoevaluacion } from "@/components/retos/Autoevaluacion/Autoevaluacion";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Tu nivel",
};

export default function NivelPage() {
  return (
    <>
      <Migas items={[{ label: "Mis retos", href: "/retos" }, { label: "Tu nivel" }]} />
      <div className={styles.contenido}>
        <Autoevaluacion />
      </div>
    </>
  );
}
