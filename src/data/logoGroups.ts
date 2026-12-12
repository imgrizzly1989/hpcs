import { fleetGuides } from "./fleet";
import { getBrand } from "./brands";

export const logoGroups = [
  { label: "Poids lourds", items: [
    { slug: "shacman", name: "Shacman", logo: "/images/brands/shacman.webp" },
    { slug: "sinotruk", name: "Sinotruk", logo: "/images/brands/sinotruk.webp" },
    { slug: "howo", name: "HOWO", logo: "/images/brands/howo.webp" },
    { slug: "sitrak", name: "SITRAK", logo: "/images/brands/sitrak.webp" },
    { slug: "dongfeng", name: "Dongfeng", logo: "/images/brands/dongfeng.svg" },
    { slug: "foton", name: "Foton", logo: "/images/brands/foton.svg" },
    { slug: "faw", name: "FAW", logo: "/images/brands/faw.png" },
    { slug: "jac", name: "JAC", logo: "/images/brands/jac.svg" },
    { slug: "dayun", name: "Dayun", logo: "/images/brands/dayun.webp" },
    { slug: "weichai", name: "Weichai", logo: "/images/brands/weichai.webp" },
    { slug: "sany", name: "SANY", logo: "/images/brands/sany.svg" },
    { slug: "xcmg", name: "XCMG", logo: "/images/brands/xcmg.svg" },
  ] },
  { label: "Utilitaires et bus", items: [
    { slug: "dfsk", name: "DFSK", logo: "/images/brands/dfsk.svg" },
    { slug: "forland", name: "Forland", logo: "/images/brands/forland.webp" },
    { slug: "jmc", name: "JMC", logo: "/images/brands/jmc.webp" },
    { slug: "maxus", name: "Maxus", logo: "/images/brands/maxus.png" },
    { slug: "wuling", name: "Wuling", logo: "/images/brands/wuling.webp" },
    { slug: "yutong", name: "Yutong", logo: "/images/brands/yutong.webp" },
    { slug: "king-long", name: "King Long", logo: "/images/brands/king-long.webp" },
    { slug: "great-wall", name: "Great Wall", logo: "/images/brands/great-wall.png" },
    { slug: "dongfeng", name: "Dongfeng", logo: "/images/brands/dongfeng.svg" },
    { slug: "jac", name: "JAC", logo: "/images/brands/jac.svg" },
    { slug: "foton", name: "Foton", logo: "/images/brands/foton.svg" },
    { slug: "faw", name: "FAW", logo: "/images/brands/faw.png" },
  ] },
  { label: "Voitures et SUV", items: [
    { slug: "byd", name: "BYD", logo: "/images/brands/byd.svg" },
    { slug: "mg", name: "MG", logo: "/images/brands/mg.svg" },
    { slug: "chery", name: "Chery", logo: "/images/brands/chery.svg" },
    { slug: "geely", name: "Geely", logo: "/images/brands/geely.svg" },
    { slug: "haval", name: "Haval", logo: "/images/brands/haval.svg" },
    { slug: "changan", name: "Changan", logo: "/images/brands/changan.svg" },
    { slug: "jetour", name: "Jetour", logo: "/images/brands/jetour.svg" },
    { slug: "baic", name: "BAIC", logo: "/images/brands/baic.png" },
    { slug: "omoda", name: "Omoda", logo: "/images/brands/omoda.png" },
    { slug: "jaecoo", name: "Jaecoo", logo: "/images/brands/jaecoo.svg" },
    { slug: "gac", name: "GAC", logo: "/images/brands/gac.webp" },
    { slug: "leapmotor", name: "Leapmotor", logo: "/images/brands/leapmotor.png" },
    { slug: "tank", name: "Tank", logo: "/images/brands/tank.webp" },
    { slug: "exeed", name: "Exeed", logo: "/images/brands/exeed.webp" },
    { slug: "bestune", name: "Bestune", logo: "/images/brands/bestune.webp" },
    { slug: "soueast", name: "Soueast", logo: "/images/brands/soueast.webp" },
    { slug: "aion", name: "AION", logo: "/images/brands/aion.svg" },
    { slug: "avatr", name: "Avatr", logo: "/images/brands/avatr.svg" },
    { slug: "deepal", name: "Deepal", logo: "/images/brands/deepal.svg" },
    { slug: "denza", name: "Denza", logo: "/images/brands/denza.svg" },
    { slug: "hongqi", name: "Hongqi", logo: "/images/brands/hongqi.png" },
    { slug: "nio", name: "NIO", logo: "/images/brands/nio.png" },
    { slug: "ora", name: "Ora", logo: "/images/brands/ora.png" },
    { slug: "xpeng", name: "XPeng", logo: "/images/brands/xpeng.png" },
    { slug: "zeekr", name: "Zeekr", logo: "/images/brands/zeekr.png" },
  ] },
 ];

export function brandDestination(slug: string, group: number) {
  if (group === 0 && fleetGuides.some(g => g.slug === slug)) return "/poids-lourds/" + slug;
  if (group === 0 || (group === 1 && !getBrand(slug))) return "/poids-lourds#" + slug;
  if (getBrand(slug)) return "/marque/" + slug;
  if (["tank","omoda","jaecoo","gac","exeed","soueast","deepal","leapmotor","xpeng","zeekr"].includes(slug)) return "/marques-chinoises#" + slug;
  return "/verification-vin?marque=" + slug;
}
