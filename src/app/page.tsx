import { ComoFunciona } from "@/components/home/ComoFunciona/ComoFunciona";
import { FloatingFigures } from "@/components/home/FloatingFigures/FloatingFigures";
import { Hero } from "@/components/home/Hero/Hero";
import { Sparkles } from "@/components/home/HeroDecor/Sparkles";
import { SideImages } from "@/components/home/SideImages/SideImages";
import { Testimonios } from "@/components/home/Testimonios/Testimonios";
import { Precarga } from "@/components/layout/Precarga/Precarga";
import { VolverArriba } from "@/components/home/VolverArriba";
import { Footer } from "@/components/layout/Footer/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader/SiteHeader";
import {
  floatingFigures,
  footer,
  header,
  hero,
  sideImages,
  sparkles,
} from "@/content/home";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.hoja}>
      <Precarga />
      <SiteHeader content={header} />
      <div id="contenido" className={styles.primera}>
        <Sparkles sparkles={sparkles} />
        <SideImages left={sideImages.left} right={sideImages.right} />
        <FloatingFigures figures={floatingFigures} />
        <Hero content={hero} />
      </div>
      <ComoFunciona />
      <Testimonios />
      <Footer content={footer} />
      <VolverArriba />
    </div>
  );
}
