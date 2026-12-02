import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";
import { products } from "./data";
import { basePath } from "./paths";

const homeDescription =
  "Conheça Vital Rise e Night Glow. Dois rituais Elunary, do amanhecer ao seu momento de pausa. Avulsos e kits com 1, 3 ou 5 opções.";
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
