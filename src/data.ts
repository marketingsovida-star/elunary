import type { ProductId } from "./commerce";

export type Product = {
  id: ProductId;
  name: string;
  moment: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageMobile?: string;
  packshot?: string;
  flavor?: string;
  dose?: string;
  size: string;
  preparation: string;
  ingredients: [string, string][];
};

export const products: Record<ProductId, Product> = {
  "vital-rise": {
    id: "vital-rise",
    name: "Vital Rise",
    moment: "Seu ritual da manhã",
    title: "Mais disposição para o que o dia pede.",
    description:
      "Fórmula em pó para o seu cuidado pela manhã. Cada pote contém 30 doses.",
    image: "/images/atelier-vital-rise.webp",
    imageWidth: 1122,
    imageHeight: 1402,
    imageAlt:
      "Vital Rise com laranja e cúrcuma sobre pedra clara, sob luz e sombras de folhas",
    packshot: "/images/vital-rise-official.webp",
    flavor: "Laranja",
    dose: "3 g",
    size: "90 g",
    preparation:
      "Ingerir 3 g diluído em 100 ml de água pela manhã, ou conforme orientação profissional.",
    ingredients: [
      ["Vitamina C", "500 mg"],
      ["MAG TREO", "250 mg"],
      ["Curcumina", "200 mg"],
      ["Alfa tocoferol", "100 mg"],
      ["Coenzima Q10", "100 mg"],
      ["Cafeína", "50 mg"],
      ["Taurina", "50 mg"],
      ["Zinco quelado", "30 mg"],
      ["Green coffee", "10 mg"],
      ["Piperina", "9 mg"],
      ["Ioimbina", "2 mg"],
      ["Picolinato de cromo", "200 mcg"],
      ["Selênio bisglicinato", "100 mcg"],
      ["Vitamina K2 (menaquinona-7)", "100 mcg"],
      ["Sabor natural de laranja", "Q.S."],
      ["Excipiente q.s.p.", "1 dose"],
    ],
  },
  "night-glow": {
    id: "night-glow",
    name: "Night Glow",
    moment: "Seu ritual da noite",
    title: "Seu ritual para noites mais tranquilas.",
    description:
      "Fórmula em pó para o seu cuidado à noite. Cada pote contém 30 doses.",
    image: "/images/atelier-night-glow.webp",
    imageWidth: 1122,
    imageHeight: 1402,
    imageAlt:
      "Night Glow com melissa e passiflora, sobre pedra clara e fundo musgo",
    packshot: "/images/night-glow-official.webp",
    flavor: "Uva",
    dose: "5 g",
    size: "150 g",
    preparation:
      "Ingerir 5 g diluído em 100 ml de água, 30 minutos antes de deitar.",
    ingredients: [
      ["Inositol", "2.000 mg"],
      ["GABA", "300 mg"],
      ["Melissa", "250 mg"],
      ["Passiflora", "200 mg"],
      ["Triptofano", "200 mg"],
      ["L-teanina", "200 mg"],
      ["Magnésio quelado", "150 mg"],
      ["Siliciumax", "150 mg"],
      ["5-HTP", "50 mg"],
      ["Ácido pantotênico", "5,6 mg"],
      ["Vitamina B6", "4 mg"],
      ["Vitamina B2", "2,5 mg"],
      ["Melatonina", "2 mg"],
      ["Vitamina B1", "2 mg"],
      ["Vitamina A", "600 mcg"],
      ["Metilfolato", "200 mcg"],
      ["Vitamina D3", "50 mcg"],
      ["Biotina", "45 mcg"],
      ["Vitamina B12", "9,9 mcg"],
      ["Taumatina", "0,1%"],
      ["Sabor natural de uva", "Q.S."],
      ["Excipiente q.s.p.", "1 dose"],
    ],
  },
  kit: {
    id: "kit",
    name: "Kit Dia & Noite",
    moment: "Dois momentos. O mesmo cuidado.",
    title: "Um cuidado que acompanha o seu dia.",
    description:
      "Vital Rise pela manhã. Night Glow à noite. As duas fórmulas Elunary juntas, em um kit que respeita cada momento da sua rotina.",
    image: "/images/atelier-kit.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageMobile: "/images/atelier-kit-offer.webp",
    imageAlt:
      "Vital Rise e Night Glow sobre pedra clara, com folhagem e luz sobre um fundo musgo",
    size: "90 g + 150 g",
    preparation:
      "Siga o modo de uso de cada produto e a orientação do profissional que acompanha você.",
    ingredients: [],
  },
};

export const faqs = [
  [
    "Quais são os produtos da Elunary?",
    "A linha tem duas fórmulas em pó: Vital Rise, para o ritual da manhã, e Night Glow, para o ritual da noite. Você pode conhecer cada uma separadamente ou escolher o Kit Dia & Noite, com os dois produtos.",
  ],
  [
    "O que vem em cada kit?",
    "Cada kit contém 1 pote de Vital Rise (90 g, 30 doses) e 1 pote de Night Glow (150 g, 30 doses). A opção de 3 kits contém 3 potes de cada produto; a de 5 kits, 5 potes de cada.",
  ],
  [
    "Posso escolher os produtos separadamente?",
    "Sim. Vital Rise e Night Glow têm opções de 1, 3 e 5 unidades cada. Os kits também têm opções de 1, 3 e 5, sempre com os dois produtos juntos.",
  ],
  [
    "Quanto rende cada pote?",
    "Cada pote contém 30 doses. As opções de 3 e 5 unidades correspondem a 90 e 150 doses do produto escolhido. Nos kits, essa quantidade vale para cada fórmula.",
  ],
  [
    "As compras já estão disponíveis?",
    "A linha está em preparação para o lançamento. As opções já podem ser consultadas, mas os preços e a compra serão disponibilizados em breve.",
  ],
  [
    "Onde encontro a composição e o modo de uso?",
    "O botão Ver composição completa abre a lista de ingredientes e as orientações de uso, sem sair da página. Siga a recomendação da embalagem e a orientação profissional.",
  ],
];
