import type { Paso } from "./animar-icono";

/*
 * Íconos de Pixi Code: un solo juego de trazo redondo en una retícula de 24.
 * Son datos sin componentes para poder usarlos también en páginas del servidor.
 * Cada uno trae su propio movimiento, que corre al pasar el cursor por su botón o enlace.
 */

export interface IconoPixi {
  /** Trazos del dibujo en reposo. */
  t: readonly string[];
  /** Movimiento del ícono. */
  pasos: readonly Paso[];
  /** Se pinta relleno en lugar de con trazo. */
  lleno?: boolean;
  /** viewBox propio, si no es la retícula de 24. */
  caja?: string;
}

export const iFlecha: IconoPixi = {"t":["M5 12h14","M13 6l6 6-6 6"],"pasos":[{"en":"todo","x":[0,3,-0.6,0],"d":520}]};
export const iAtras: IconoPixi = {"t":["M19 12H5","M11 6l-6 6 6 6"],"pasos":[{"en":"todo","x":[0,-3,0.6,0],"d":520}]};
export const iMas: IconoPixi = {"t":["M12 5v14","M5 12h14"],"pasos":[{"en":"todo","rotar":[0,90],"o":[12,12],"d":480,"e":"cubic-bezier(.34,1.4,.64,1)"}]};
export const iCerrar: IconoPixi = {"t":["M6 6l12 12","M18 6L6 18"],"pasos":[{"en":"todo","rotar":[0,90],"o":[12,12],"d":480,"e":"cubic-bezier(.34,1.4,.64,1)"}]};
export const iCheck: IconoPixi = {"t":["M5 12.5l4.5 4.5L19 7"],"pasos":[{"en":[0],"trazo":true,"d":420}]};
export const iBasura: IconoPixi = {"t":["M4 7h16","M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2","M6 7l.8 11.2A2 2 0 0 0 8.8 20h6.4a2 2 0 0 0 2-1.8L18 7","M10 11v5","M14 11v5"],"pasos":[{"en":[0,1],"rotar":[0,-9,2,0],"o":[4,7],"d":520}]};
export const iSubir: IconoPixi = {"t":["M4 14v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3","M12 15V4","M8 8l4-4 4 4"],"pasos":[{"en":[1,2],"y":[0,-2.4,0.5,0],"d":620}]};
export const iDescargar: IconoPixi = {"t":["M4 14v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3","M12 4v11","M8 11l4 4 4-4"],"pasos":[{"en":[1,2],"y":[0,1.7,-0.7,0],"d":620}]};
export const iReloj: IconoPixi = {"t":["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z","M12 7v5l3 2"],"pasos":[{"en":[1],"rotar":[0,360],"o":[12,12],"d":900,"e":"cubic-bezier(.65,0,.2,1)"}]};
export const iDocente: IconoPixi = {"t":["M3 4h18","M5 4v10h14V4","M12 14v3","M8 20l4-3 4 3","M8.5 10.5l2-2 2 2 3-3"],"pasos":[{"en":[4],"trazo":true,"d":560}]};
export const iCorazon: IconoPixi = {"t":["M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"],"pasos":[{"en":"todo","escala":[1,1.13,0.97,1.09,1],"o":[12,13],"d":780}]};
export const iGrafica: IconoPixi = {"t":["M4 20h16","M4 16l5-5 4 3 7-7","M15 7h5v5"],"pasos":[{"en":[1],"trazo":true,"d":560},{"en":[2],"trazo":true,"d":260,"r":420}]};
export const iCuadricula: IconoPixi = {"t":["M5 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z","M17 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z","M15 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z","M5 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z"],"pasos":[{"en":[0],"escala":[1,0.76,1],"o":[7,7],"d":420},{"en":[1],"escala":[1,0.76,1],"o":[17,7],"d":420,"r":80},{"en":[2],"escala":[1,0.76,1],"o":[17,17],"d":420,"r":160},{"en":[3],"escala":[1,0.76,1],"o":[7,17],"d":420,"r":240}]};
export const iCasa: IconoPixi = {"t":["M3 11.5L12 4l9 7.5","M5.5 9.6V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.6","M10 20v-5.5h4V20"],"pasos":[{"en":"todo","y":[0,0.6,-1.7,0,0],"escalaY":[1,0.94,1.03,0.97,1],"o":[12,20],"d":620},{"en":[2],"trazo":true,"d":420,"r":140}]};
export const iCodigo: IconoPixi = {"t":["M8 7l-5 5 5 5","M16 7l5 5-5 5","M13.5 4l-3 16"],"pasos":[{"en":[0],"x":[0,-1.2,0],"d":480},{"en":[1],"x":[0,1.2,0],"d":480},{"en":[2],"trazo":true,"d":420}]};
export const iCarne: IconoPixi = {"t":["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z","M8.7 11.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z","M6 15.6c.3-1.4 1.4-2.2 2.7-2.2s2.4.8 2.7 2.2","M14.8 10h2.8","M14.8 14h2"],"pasos":[{"en":"todo","rotar":[0,-5,2,0],"o":[12,12],"d":560},{"en":[3],"trazo":true,"d":260,"r":160},{"en":[4],"trazo":true,"d":220,"r":320}]};
export const iBoletin: IconoPixi = {"t":["M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z","M9 7.5h6","M9 17v-2.5","M12 17v-5","M15 17v-3.5"],"pasos":[{"en":[2],"trazo":true,"d":260},{"en":[3],"trazo":true,"d":340,"r":90},{"en":[4],"trazo":true,"d":300,"r":180}]};
export const iOjo: IconoPixi = {"t":["M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z","M12 9.4a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2Z"],"pasos":[{"en":[1],"x":[0,-1.7,1.7,0],"d":760}]};
export const iAjustes: IconoPixi = {"t":["M4 7h9","M19 7h1","M16 4.6a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8Z","M4 17h1","M11 17h9","M8 14.6a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8Z"],"pasos":[{"en":[0],"trazo":true,"d":380},{"en":[4],"trazo":true,"d":380,"r":90}]};
export const iSalir: IconoPixi = {"t":["M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4","M10 12h10","M16 8l4 4-4 4"],"pasos":[{"en":[1,2],"x":[0,1.6,-0.4,0],"d":520}]};
export const iImprimir: IconoPixi = {"t":["M7 8V3h10v5","M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M7 14h10v7H7Z"],"pasos":[{"en":[2],"y":[0,1.3,-0.4,0],"d":560}]};
export const iBuscar: IconoPixi = {"t":["M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z","M16 16l4.5 4.5"],"pasos":[{"en":"todo","x":[0,-1.4,1.2,0],"y":[0,0.8,-0.8,0],"d":620}]};
export const iUsuario: IconoPixi = {"t":["M12 11.4a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4Z","M5 20.5c.6-3.5 3.5-5.7 7-5.7s6.4 2.2 7 5.7"],"pasos":[{"en":[0],"y":[0,-1.5,0.3,0],"d":520}]};
export const iExterno: IconoPixi = {"t":["M7 17L17 7","M8.5 7H17v8.5"],"pasos":[{"en":"todo","x":[0,2,-0.4,0],"y":[0,-2,0.4,0],"d":480}]};
export const iDiagnostico: IconoPixi = {"t":["M7 4h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z","M9 2.8v2.4","M15 2.8v2.4","M8.5 13l2.5 2.5 4.5-5"],"pasos":[{"en":[3],"trazo":true,"d":460}]};
export const iLista: IconoPixi = {"t":["M11 7h9","M11 12h9","M11 17h9","M4 7l1.5 1.5L8 6","M4 17l1.5 1.5L8 16"],"pasos":[{"en":[3],"trazo":true,"d":320},{"en":[4],"trazo":true,"d":320,"r":220}]};
/* Python: trazo de Font Awesome Free Brands, licencia CC BY 4.0, https://fontawesome.com */
export const iPython: IconoPixi = {"t":["M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2h-40.1v47.4c0 36.8-31.2 67.8-66.8 67.8H172.7c-29.2 0-53.4 25-53.4 54.3v101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3v-40.7H226.2v-13.6h160.2c31.1 0 42.6-21.7 53.4-54.2 11.2-33.5 10.7-65.7 0-108.6zM286.2 404c11.1 0 20.1 9.1 20.1 20.3 0 11.3-9 20.4-20.1 20.4-11 0-20.1-9.2-20.1-20.4.1-11.3 9.1-20.3 20.1-20.3zM167.8 248.1h106.8c29.7 0 53.4-24.5 53.4-54.3V91.9c0-29-24.4-50.7-53.4-55.6-35.8-5.9-74.7-5.6-106.8.1-45.2 8-53.4 24.7-53.4 55.6v40.7h106.9v13.6h-147c-31.1 0-58.3 18.7-66.8 54.2-9.8 40.7-10.2 66.1 0 108.6 7.6 31.6 25.7 54.2 56.8 54.2H101v-48.8c0-35.3 30.5-66.4 66.8-66.4zm-6.7-142.6c-11.1 0-20.1-9.1-20.1-20.3.1-11.3 9-20.4 20.1-20.4 11 0 20.1 9.2 20.1 20.4s-9 20.3-20.1 20.3z"],"lleno":true,"caja":"0 0 448 512","pasos":[{"en":"todo","y":[0,-1.8,0.4,0],"d":520}]};
export const iBloque: IconoPixi = {"t":["M4 6h3l1.5 2h3L13 6h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-5l-1.5 2h-3L7 17H6a2 2 0 0 1-2-2Z","M8 12.5h8"],"pasos":[{"en":"todo","y":[0,-1.8,0.4,0],"d":520}]};
export const iReto: IconoPixi = {"t":["M4 9a1 1 0 0 1 1-1h4a2.4 2.4 0 1 1 4 0h3a1 1 0 0 1 1 1v3a2.4 2.4 0 1 1 0 4v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"],"pasos":[{"en":"todo","rotar":[0,-10,6,0],"d":560}]};
export const iTrofeo: IconoPixi = {"t":["M7 4h10v6a5 5 0 0 1-10 0Z","M7 6H4v1.5A3.5 3.5 0 0 0 7.4 11","M17 6h3v1.5a3.5 3.5 0 0 1-3.4 3.5","M12 15v5","M8 20h8"],"pasos":[{"en":"todo","rotar":[0,-8,7,0],"o":[12,20],"d":640}]};
export const iNivel: IconoPixi = {"t":["M4 20v-4h4v-4h4V8h4V4h4"],"pasos":[{"en":[0],"trazo":true,"d":560}]};
export const iDiana: IconoPixi = {"t":["M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z","M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z","M12 12h.01"],"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iBombillo: IconoPixi = {"t":["M9 17.5h6","M10 21h4","M9 17.5c0-2.2-3.2-3.8-3.2-7.8a6.2 6.2 0 0 1 12.4 0c0 4-3.2 5.6-3.2 7.8"],"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iExamen: IconoPixi = {"t":["M13 21H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8l5 5v4","M14 3v5h5","M9 12h4","M14.5 18l2 2 4-4.5"],"pasos":[{"en":[3],"trazo":true,"d":420}]};
export const iExcel: IconoPixi = {"t":["M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z","M4 9.5h16","M4 14.5h16","M10 9.5V20"],"pasos":[{"en":[1],"trazo":true,"d":300},{"en":[2],"trazo":true,"d":300,"r":120},{"en":[3],"trazo":true,"d":300,"r":240}]};
export const iPareja: IconoPixi = {"t":["M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z","M2.5 20a6 6 0 0 1 12 0","M15.5 4.3a3.5 3.5 0 0 1 0 6.4","M17.5 14.5a6 6 0 0 1 4 5.5"],"pasos":[{"en":[0],"y":[0,-1.4,0.3,0],"d":480},{"en":[2],"y":[0,-1.4,0.3,0],"d":480,"r":140}]};
export const iColegio: IconoPixi = {"t":["M3 20h18","M5 20v-8h14v8","M12 12V4","M12 4h5v3.5h-5","M10 20v-4h4v4"],"pasos":[{"en":[3],"x":[0,1,-0.4,0],"d":560}]};
export const iHerramienta: IconoPixi = {"t":["M14.5 6.5a4 4 0 0 1 5-2.3l-2.6 2.6 .4 2 2 .4 2.2-2.4a4.2 4.2 0 0 1-5.8 4.8L8.6 18.7a2.2 2.2 0 0 1-3.1-3.1l7.1-7.1a4 4 0 0 1 1.9-2Z"],"pasos":[{"en":"todo","rotar":[0,-14,8,0],"o":[7,17],"d":620}]};
export const iMegafono: IconoPixi = {"t":["M4 10v4h3l9 4.5v-13L7 10Z","M8 14.5l1.3 5h2.4l-1.2-4","M19 9.5a4 4 0 0 1 0 5"],"pasos":[{"en":[2],"trazo":true,"d":420}]};
export const iVarita: IconoPixi = {"t":["M4 20L14.5 9.5","M17 3v4","M15 5h4","M20 11v3","M18.5 12.5h3","M9.5 4v3","M8 5.5h3"],"pasos":[{"en":[1,2,3,4,5,6],"escala":[1,1.25,1],"o":[16,8],"d":520}]};
export const iCopiar: IconoPixi = {"t":["M9 8h10a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z","M16 8V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h3"],"pasos":[{"en":[0],"x":[0,1.2,0],"y":[0,1.2,0],"d":420}]};
export const iCorona: IconoPixi = {"t":["M4 18L3 7l5 4 4-6 4 6 5-4-1 11Z","M5 21h14"],"pasos":[{"en":"todo","y":[0,-1.8,0.4,0],"d":520}]};
export const iComputador: IconoPixi = {"t":["M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z","M12 16v4","M8 20h8"],"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iCarpeta: IconoPixi = {"t":["M4 5h5l2 2.5h9a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"],"pasos":[{"en":"todo","y":[0,-1.8,0.4,0],"d":520}]};
export const iCarpetaAbierta: IconoPixi = {"t":["M3 17V6a1 1 0 0 1 1-1h5l2 2.5h7a1 1 0 0 1 1 1V11","M3.2 18.2L6 11h16l-2.8 8H4a1 1 0 0 1-.8-.8Z"],"pasos":[{"en":"todo","y":[0,-1.8,0.4,0],"d":520}]};
export const iLapiz: IconoPixi = {"t":["M4 20l1-4.5L16 4.5a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19Z","M14 6.5l3.5 3.5"],"pasos":[{"en":"todo","rotar":[0,-8,5,0],"o":[4,20],"d":520}]};
export const iAlerta: IconoPixi = {"t":["M12 4l9 16H3Z","M12 10v4.5","M12 17.2h.01"],"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iListo: IconoPixi = {"t":["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z","M8 12.5l2.8 2.8L16 9.5"],"pasos":[{"en":[1],"trazo":true,"d":420}]};
export const iOjoCerrado: IconoPixi = {"t":["M4 4l16 16","M9.5 6.2A9.6 9.6 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a16 16 0 0 1-3 3.6","M6 8.2A16 16 0 0 0 2.5 12S6 18.2 12 18.2a9.4 9.4 0 0 0 3.6-.7","M10 10.2a2.6 2.6 0 0 0 3.7 3.7"],"pasos":[{"en":[0],"trazo":true,"d":420}]};
export const iMenu: IconoPixi = {"t":["M4 7h16","M4 12h16","M4 17h16"],"pasos":[{"en":[0],"trazo":true,"d":260},{"en":[1],"trazo":true,"d":260,"r":80},{"en":[2],"trazo":true,"d":260,"r":160}]};
export const iVoz: IconoPixi = {"t":["M4 9.5v5h3.5L12 18.5v-13L7.500 9.5Z","M15.500 9a4.200 4.200 0 0 1 0 6","M18 6.500a7.800 7.800 0 0 1 0 11"],"pasos":[{"en":[1],"trazo":true,"d":300},{"en":[2],"trazo":true,"d":340,"r":140}]};
export const iSilencio: IconoPixi = {"t":["M4 9.5v5h3.500L12 18.500v-13L7.500 9.500Z","M16 10l5 5","M21 10l-5 5"],"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iRepetir: IconoPixi = {"t":["M20 5v5h-5","M19.500 10A8 8 0 1 0 20 13.500"],"pasos":[{"en":"todo","rotar":[0,360],"d":760,"e":"cubic-bezier(.65,0,.2,1)"}]};
export const iDeshacer: IconoPixi = {"t":["M4 5v5h5","M4.500 10A8 8 0 1 1 4 13.500"],"pasos":[{"en":"todo","rotar":[0,-360],"d":760,"e":"cubic-bezier(.65,0,.2,1)"}]};
export const iReproducir: IconoPixi = {"t":["M8 5l11 7-11 7Z"],"lleno":true,"pasos":[{"en":"todo","x":[0,1.6,-0.32000000000000006,0],"d":460}]};
export const iDetener: IconoPixi = {"t":["M7 7h10v10H7Z"],"lleno":true,"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iPausa: IconoPixi = {"t":["M9 6v12","M15 6v12"],"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iPunto: IconoPixi = {"t":["M12 5a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z"],"lleno":true,"pasos":[{"en":"todo","escala":[1,1.12,0.97,1],"d":520}]};
export const iArriba: IconoPixi = {"t":["M12 19V5","M6 11l6-6 6 6"],"pasos":[{"en":"todo","y":[0,-2.4,0.48,0],"d":460}]};
export const iAbajo: IconoPixi = {"t":["M12 5v14","M6 13l6 6 6-6"],"pasos":[{"en":"todo","y":[0,2.4,-0.48,0],"d":460}]};
export const iChevronAbajo: IconoPixi = {"t":["M6 9.500l6 6 6-6"],"pasos":[{"en":"todo","y":[0,1.6,-0.32000000000000006,0],"d":460}]};
export const iChevronArriba: IconoPixi = {"t":["M6 14.500l6-6 6 6"],"pasos":[{"en":"todo","y":[0,-1.6,0.32000000000000006,0],"d":460}]};
export const iChevronDerecha: IconoPixi = {"t":["M9.500 6l6 6-6 6"],"pasos":[{"en":"todo","x":[0,1.8,-0.36000000000000004,0],"d":460}]};
export const iChevronIzquierda: IconoPixi = {"t":["M14.500 6l-6 6 6 6"],"pasos":[{"en":"todo","x":[0,-1.8,0.36000000000000004,0],"d":460}]};
export const iPlegar: IconoPixi = {"t":["M12 6l-6 6 6 6","M18.500 6l-6 6 6 6"],"pasos":[{"en":"todo","x":[0,-1.8,0.36000000000000004,0],"d":460}]};
export const iDesplegar: IconoPixi = {"t":["M5.500 6l6 6-6 6","M12 6l6 6-6 6"],"pasos":[{"en":"todo","x":[0,1.8,-0.36000000000000004,0],"d":460}]};
