import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GuardiaAdmin, LateralAdmin } from "@/components/admin/LateralAdmin";
import { MarcoPanel } from "@/components/panel/MarcoPanel/MarcoPanel";
import { Riel, SECCIONES_ADMIN } from "@/components/panel/Riel/Riel";
import styles from "../retos/retos.module.css";

export const metadata: Metadata = {
  title: { default: "Administración", template: "%s | Administración Pixi Code" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <MarcoPanel className={styles.app}>
      <Riel secciones={SECCIONES_ADMIN} rol="admin" />
      <LateralAdmin />
      <main id="contenido" className={styles.principal}>
        <GuardiaAdmin />
        <div className="px-[clamp(16px,3vw,40px)] py-7">{children}</div>
      </main>
    </MarcoPanel>
  );
}
