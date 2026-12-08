import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";
import { products } from "./data";
import { basePath } from "./paths";

const homeDescription =
  "Vital Rise pela manhã e Night Glow à noite. Conheça as fórmulas Elunary e o Kit Dia & Noite. Garantia de 7 dias e frete grátis nas opções de 3 e 5.";
export const pages = [
  {
    path: "/",
    title: "Elunary — Dar luz ao que a vida precisa.",
    description: homeDescription,
  },
  ...(["vital-rise", "night-glow"] as const).map((id) => ({
    path: `/${id}`,
    title: `${products[id].name} | Elunary`,
    description: `${products[id].title} ${products[id].description}`,
    image: `/images/ritual-${id}-3.webp`,
  })),
  {
    path: "/sac",
    title: "SAC e atendimento | Elunary",
    description:
      "Fale com a equipe Elunary sobre produtos, pedidos, entregas ou trocas.",
  },
  {
    path: "/404",
    title: "Página não encontrada | Elunary",
    description: "Volte para a Elunary e encontre o seu ritual.",
  },
];

export function renderPage(path: string) {
  return renderToString(
    <MemoryRouter
      basename={basePath || "/"}
      initialEntries={[`${basePath}${path}`]}
    >
      <App />
    </MemoryRouter>,
  );
}
