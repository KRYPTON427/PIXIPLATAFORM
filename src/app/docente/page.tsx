import Image from "next/image";
import chicaDulce from "@/assets/images/chica-dulce.png";
import { BuscadorDocente } from "@/components/docente/BuscadorDocente";
import { SaludoDocente } from "@/components/docente/Perfil/PerfilDocente";
import { CompetenciaMini, TarjetasResumen } from "@/components/docente/Dashboard/ResumenClase";
import { ParaRevisar, SubtituloClase } from "@/components/docente/Dashboard/VistaClase";
import { RetosDeLaClase } from "@/components/docente/Dashboard/RetosDeLaClase";
import { DIAGNOSTICO_URL } from "@/content/home";
import { listarClases, listarRetos, obtenerDocente } from "@/lib/retos/repositorio";
import styles from "./page.module.css";


export default async function PanelDocentePage() {
  const [docente, retos, clases] = await Promise.all([obtenerDocente(), listarRetos(), listarClases()]);
  const titulos = Object.fromEntries(retos.map(({ reto }) => [reto.slug, reto.titulo]));

  return (
    <>
      <header className={styles.cabecera}>
        <div className={styles.saludo}>
          <h1>
            <SaludoDocente docente={docente} />
          </h1>
          <SubtituloClase clases={clases} />
        </div>
        <div className={styles.herramientas}>
          <BuscadorDocente
            className="w-[300px] max-w-full"
            placeholder="Buscar pareja o reto"
            clases={clases}
            extra={[
              ...retos.map(({ reto }) => ({ etiqueta: reto.titulo, detalle: "Reto", href: `/retos/${reto.slug}` })),
            ]}
          />
        </div>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 px-[clamp(16px,2.4vw,32px)] pt-4 pb-6">
        <TarjetasResumen clases={clases} />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
          <RetosDeLaClase
            clases={clases}
            retos={retos.map(({ reto }) => ({
              slug: reto.slug,
              titulo: reto.titulo,
              nivel: reto.nivel,
              plataforma: reto.plataforma,
            }))}
          />
          <aside className="grid grid-cols-[minmax(0,1fr)] content-start gap-4 md:max-xl:grid-cols-2" aria-label="Resumen">
            <CompetenciaMini clases={clases} />
            <ParaRevisar clases={clases} titulos={titulos} />
            <a
              href={DIAGNOSTICO_URL}
              target="_blank"
              rel="noreferrer"
              className="relative flex min-h-[112px] items-center overflow-hidden rounded-2xl bg-noche p-4 pr-[104px] text-white transition-transform hover:-translate-y-0.5"
            >
              <span>
                <b className="block font-heading text-[17px] font-semibold">Diagnóstico de la clase</b>
                <small className="block text-[13px] text-[#CFC9DE]">Mide el punto de partida de cada pareja.</small>
                <span className="mt-2 inline-block rounded-full bg-lima px-3 py-1 text-[13px] font-bold text-noche">
                  Abrir diagnóstico
                </span>
              </span>
              <Image src={chicaDulce} alt="" className="absolute right-1 bottom-0 h-[104px] w-auto" />
            </a>
          </aside>
        </div>
      </div>
    </>
  );
}
