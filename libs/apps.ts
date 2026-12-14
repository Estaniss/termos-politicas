export const DEV_NAME = process.env.NEXT_PUBLIC_DEV_NAME ?? "Estanis";
export const DEV_EMAIL =
  process.env.NEXT_PUBLIC_DEV_EMAIL ?? "estanislauthomas@gmail.com";

export const APPS = {
  combustivel: {
    slug: "combustivel",
    name: "Combustível — Calculadora e Controle",
    shortName: "Combustível",
  },
  doseCerta: {
    slug: "dose-certa",
    name: "Dose Certa — Saúde & Família",
    shortName: "Dose Certa",
  },
  numeroFacil: {
  slug: "numero-facil-loteria",
  name: "Número Fácil Loteria",
  shortName: "Número Fácil",
},
} as const;