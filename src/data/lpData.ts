export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  pdf: string;
  features: {
    title: string;
    text: string;
  }[];
};

export const landingPages: LandingPage[] = [
  {
    slug: "pravilnik-2025",
    title: "Pravilnik 2025 – preuzimanje",
    description: "Preuzmite zvanični pravilnik za 2025. godinu u PDF formatu.",
    heroTitle: "Zvanični pravilnik 2025",
    heroSubtitle: "Sve izmene i propisi na jednom mestu.",
    pdf: "/docs/pravilnik-2025.pdf",
    features: [
      { title: "Zvaničan dokument", text: "Objavljen od nadležnih organa." },
      { title: "Ažurirano", text: "Važi za 2025. godinu." },
      { title: "Besplatno", text: "Bez registracije." }
    ]
  },
  {
    slug: "akumulatori-za-auto",
    title: "Akumulatori za automobile",
    description: "Informacije i dokumentacija o auto akumulatorima.",
    heroTitle: "Akumulatori za auto",
    heroSubtitle: "Sve što treba da znate pre kupovine.",
    pdf: "/docs/akumulatori.pdf",
    features: [
      { title: "12V sistemi", text: "Standardni auto akumulatori." },
      { title: "Saveti", text: "Kako izabrati pravi model." }
    ]
  }
];
