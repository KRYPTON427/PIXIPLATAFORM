/*
 * Voces femeninas latinoamericanas de ElevenLabs para Pixi, elegidas por ser jóvenes,
 * cálidas y claras para niñas y adolescentes. El administrador escoge una y la escucha antes.
 * La muestra es el audio público de ElevenLabs; para que Pixi hable con ella hace falta ELEVENLABS_API_KEY.
 */

export interface VozPixi {
  id: string;
  nombre: string;
  acento: string;
  descripcion: string;
  muestra: string;
}

const MUESTRAS = "https://storage.googleapis.com/eleven-public-prod/database";

export const VOCES_PIXI: VozPixi[] = [
  {
    id: "U9tZtg3uJtVgXPkvosWR",
    nombre: "Kate",
    acento: "Latinoamericana",
    descripcion: "Alegre y expresiva, hecha para contenido infantil y personajes.",
    muestra: `${MUESTRAS}/workspace/eea6d757febd4e59821a7303fc5c6780/voices/U9tZtg3uJtVgXPkvosWR/5tcMuYTevFAxmeyZcV0Q.mp3`,
  },
  {
    id: "n4GNpJP6Y2Nd09pDtetA",
    nombre: "Gaby",
    acento: "Latinoamericana",
    descripcion: "Dulce y juvenil, suave y cercana.",
    muestra: `${MUESTRAS}/user/user_0201kgaq3znvf2s9wcb60m76xj81/voices/n4GNpJP6Y2Nd09pDtetA/ly8r1FW6sIpKrMrIuCXM.mp3`,
  },
  {
    id: "KVJNlB9xei0FCE8ekWnI",
    nombre: "Ingrid",
    acento: "Mexicana",
    descripcion: "Joven, cálida y natural, con pronunciación muy clara.",
    muestra: `${MUESTRAS}/workspace/3e7e1d59e1a542858a7363ee4d7e197d/voices/KVJNlB9xei0FCE8ekWnI/6fe4702b-4db0-4708-a5b8-c6553b0cc85b.mp3`,
  },
  {
    id: "AwmgI32PB22lsT7wnBFH",
    nombre: "Liz",
    acento: "Latinoamericana",
    descripcion: "Joven y acogedora, tono amable de conversación.",
    muestra: `${MUESTRAS}/workspace/dd9bd1c368a641d29bfdc989de0a1842/voices/AwmgI32PB22lsT7wnBFH/aae64f41-8e7d-412f-bbd1-e428fe4597ff.mp3`,
  },
  {
    id: "2fzSNSOmb5nntInhUtfm",
    nombre: "Paloma",
    acento: "Latinoamericana",
    descripcion: "Gentil, clara y amigable.",
    muestra: `${MUESTRAS}/user/buKnuBvgfUSEvNNvLDWxPDSbjUA2/voices/2fzSNSOmb5nntInhUtfm/EVplDPsvYUUviso1WtPq.mp3`,
  },
  {
    id: "b2htR0pMe28pYwCY9gnP",
    nombre: "Sofía",
    acento: "Colombiana (Medellín)",
    descripcion: "Cálida y auténtica, acento suave paisa.",
    muestra: `${MUESTRAS}/user/fHOiFx8lXIazL4fNHvmcoBi71SK2/voices/b2htR0pMe28pYwCY9gnP/YqHhQtUxgVpJ7rXY5dmz.mp3`,
  },
  {
    id: "87bJkTOBRagtx7PAFZDB",
    nombre: "Jenny",
    acento: "Latinoamericana neutra",
    descripcion: "Suave y tranquila, acento neutro.",
    muestra: `${MUESTRAS}/workspace/23116a8039074450ac258d24ddf1c6f3/voices/87bJkTOBRagtx7PAFZDB/08a65e31-1cf0-4592-a7d3-d1676aec94d8.mp3`,
  },
  {
    id: "rLNAvPlbeeD0hXimOh7A",
    nombre: "Mónica",
    acento: "Latinoamericana neutra",
    descripcion: "Clara, amable y educada.",
    muestra: `${MUESTRAS}/user/user_8701kepshf93fw493mm3hs1vw2c2/voices/rLNAvPlbeeD0hXimOh7A/zD6DJi1Y14GFVcbcIriL.mp3`,
  },
];

export const VOZ_POR_DEFECTO = VOCES_PIXI[0].id;

export function esVozPermitida(id: unknown): id is string {
  return typeof id === "string" && VOCES_PIXI.some((v) => v.id === id);
}
