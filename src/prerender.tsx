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
  ...(["vital-rise", "night-glow", "kit"] as const).map((id) => ({
    path: id === "kit" ? "/kit-dia-e-noite" : `/${id}`,
    title: `${products[id].name} | Elunary`,
    description: `${products[id].title} ${products[id].description}`,
  })),
  {
    path: "/loja",
    title: "Escolha seu ritual | Elunary",
    description:
      "Vital Rise, Night Glow e Kit Dia & Noite. Conheça as opções de 1, 3 e 5 unidades ou kits Elunary.",
  },
  {
    path: "/sac",
    title: "Informações e cuidado | Elunary",
    description:
      "Informações dos rótulos Elunary, conservação e cuidados com os produtos.",
  },
  {
    path: "/privacidade",
    title: "Privacidade | Elunary",
    description: "Como esta versão do site Elunary trata os seus dados.",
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
