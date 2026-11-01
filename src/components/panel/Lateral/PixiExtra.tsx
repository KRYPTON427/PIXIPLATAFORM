"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import { MASCOTAS } from "@/components/retos/mascotas";
import { usePerfil } from "@/lib/retos/estado-local";
import {
  abrirChatPixi,
  formatoBono,
  PUNTOS_DESAFIO,
  PUNTOS_RIESGO,
} from "@/lib/retos/puntos-extra";
import { useFunciones } from "@/lib/admin/admin";
import { cn } from "@/lib/utils";
import styles from "./Lateral.module.css";

const NOMBRE_MODO = { normal: "Actividad normal", riesgo: "Arriesgar nota", desafio: "Reto más difícil" } as const;

/**
 * Tarjeta de Pixi al final de la barra lateral: muestra cómo van con los puntos extra,
 * el resultado de la última actividad y avisa cuando hay una actividad nueva.
 * Con puntos negativos ofrece recuperar nota; con positivos, un reto más difícil.
 */
export function PixiExtra() {
  const { perfil, sesion } = usePerfil();
  const funciones = useFunciones();
  const puntos = perfil.puntos ?? 0;
  const ultima = perfil.ultimaActividad;

  /** Ánimo de Pixi: triste si perdieron puntos, alegre si van ganando. */
  const animo = !sesion ? "tranquila" : puntos < 0 ? "triste" : puntos > 0 || (ultima?.cambio ?? 0) > 0 ? "alegre" : "tranquila";
  const frase =
    animo === "triste"
      ? "Estoy triste. Completen la actividad para recuperar nota y me pondrán alegre."
      : animo === "alegre"
        ? "¡Estoy feliz! ¿Se atreven con algo más difícil?"
        : null;

  const aviso =
    !sesion || puntos === 0
      ? null
      : puntos < 0
        ? { texto: `Nueva actividad para recuperar nota: +${PUNTOS_RIESGO} o −${PUNTOS_RIESGO}`, clase: styles.avisoRecuperar, boton: "Recuperar nota" }
        : { texto: `Nuevo reto más difícil: +${PUNTOS_DESAFIO} o −${PUNTOS_DESAFIO}`, clase: styles.avisoDesafio, boton: "Aceptar el reto" };

  if (!funciones.chatPixi) return null;

  return (
    <div className={styles.promo}>
      <span className={cn(styles.pjCaja, styles[`animo_${animo}`])} aria-hidden="true">
        <Image className={styles.pj} src={MASCOTAS["encontrar-error"]} alt="" />
        {animo === "triste" && <i className={styles.lagrima} />}
        {animo === "alegre" && (
          <>
            <i className={styles.chispa} />
            <i className={styles.chispa} />
          </>
        )}
      </span>
      {sesion && (
        <span className={cn(styles.promoPuntos, puntos < 0 && styles.promoNegativo)} title="Lo que suman a la nota del próximo examen">
          {formatoBono(puntos)}
        </span>
      )}
      <h2>Actividades extra de Pixi</h2>
      {frase && <p className={styles.promoFrase}>{frase}</p>}

      {aviso ? (
        <p className={cn(styles.promoAviso, aviso.clase)} role="status">
          <i aria-hidden="true" />
          {aviso.texto}
        </p>
      ) : (
        <p>Encuentren bugs y ganen puntos extra para su próximo examen.</p>
      )}

      {ultima && (
        <p className={styles.promoUltima}>
          Última: {NOMBRE_MODO[ultima.modo]}, {ultima.cambio > 0 ? `+${ultima.cambio}` : `−${Math.abs(ultima.cambio)}`}{" "}
          {Math.abs(ultima.cambio) === 1 ? "punto" : "puntos"}.
        </p>
      )}

      <button type="button" className={styles.promoBoton} onClick={abrirChatPixi}>
        <FontAwesomeIcon icon={faWandMagicSparkles} />
        {aviso?.boton ?? "Jugar con Pixi"}
      </button>
    </div>
  );
}
