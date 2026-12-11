import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Leaf, Menu, X } from "lucide-react";
import { products } from "./data";
import { assetUrl } from "./paths";
import { SupportPage } from "./support-page";
import { BannerHero } from "./banner";
import {
  ProductChapter,
  ProductOffer,
  RelatedProducts,
  RitualCare,
  RitualFAQ,
} from "./product-experience";

const brandTitle = "Elunary — Dar luz ao que a vida precisa.";

function PageMeta({
  title = brandTitle,
  description,
  image = "/images/ritual-kit-1.webp",
}: {
  title?: string;
  description: string;
  image?: string;
}) {
  useEffect(() => {
    document.title = title;
    const update = (selector: string, attrs: Record<string, string>) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.append(el);
      }
      Object.entries(attrs).forEach(([key, value]) =>
        el!.setAttribute(key, value),
      );
    };
    update('meta[name="description"]', {
      name: "description",
      content: description,
    });
    update('meta[property="og:title"]', {
      property: "og:title",
      content: title,
    });
    update('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    update('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    update('meta[property="og:image"]', {
      property: "og:image",
      content: new URL(assetUrl(image), location.origin).href,
    });
  }, [title, description, image]);
  return null;
}

function NavigationEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  const links = (
    <>
      <NavLink to="/vital-rise">Vital Rise</NavLink>
      <NavLink to="/night-glow">Night Glow</NavLink>
      <Link
        to="/#duvidas"
        onClick={() => {
          if (pathname === "/" && hash === "#duvidas")
            document.getElementById("duvidas")?.scrollIntoView();
        }}
        className={
          pathname === "/" && hash === "#duvidas" ? "active" : undefined
        }
        aria-current={
          pathname === "/" && hash === "#duvidas" ? "location" : undefined
        }
      >
        Dúvidas
      </Link>
      <NavLink to="/sac">Atendimento</NavLink>
      <Link to="/#rituais" className="cta cta--small nav-cta">
        Conhecer o kit
      </Link>
    </>
  );
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="header">
        <div className="header-inner">
          <Link to="/" aria-label="Elunary, início" className="brand">
            <img
              src={assetUrl("/brand/logo-light.svg")}
              alt="Elunary"
              width="190"
              height="26"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {links}
          </nav>
          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Navegação de celular"
            onClick={() => setOpen(false)}
          >
            {links}
          </nav>
        )}
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Link to="/" className="footer-logo" aria-label="Elunary, início" />
        <p className="footer-lema">Dar luz ao que a vida precisa.</p>
        <nav className="footer-nav" aria-label="Rodapé">
          <Link to="/vital-rise">Vital Rise</Link>
          <Link to="/night-glow">Night Glow</Link>
          <Link to="/#rituais">Kit</Link>
          <Link to="/#duvidas">Dúvidas</Link>
          <Link to="/sac">Atendimento</Link>
        </nav>
        <p className="footer-warning">
          Não exceder a recomendação diária de consumo indicada na embalagem.
          Estes produtos não são medicamentos.
        </p>
        <p className="footer-copy">
          © 2026 Elunary. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <PageMeta description="Vital Rise pela manhã e Night Glow à noite. Conheça as fórmulas Elunary e o Kit Dia & Noite. Garantia de 7 dias e frete grátis nas opções de 3 e 5." />
      <BannerHero />
      <ProductChapter id="vital-rise" />
      <ProductChapter id="night-glow" />
      <ProductOffer id="kit" />
      <RitualCare />
      <RitualFAQ />
    </>
  );
}

function ProductPage({ id }: { id: "vital-rise" | "night-glow" }) {
  const product = products[id];
  return (
    <>
      <PageMeta
        title={`${product.name} | Elunary`}
        description={`${product.title} ${product.description}`}
        image={`/images/ritual-${id}-3.webp`}
      />
      <ProductChapter id={id} page />
      <ProductOffer id={id} productPage />
      <RelatedProducts id={id} />
    </>
  );
}

function NotFound() {
  return (
    <div className="not-found wrap">
      <PageMeta
        title="Página não encontrada | Elunary"
        description="Volte para a Elunary e conheça os produtos."
      />
      <Leaf size={40} strokeWidth={1} />
      <h1>Esta página não está por aqui.</h1>
      <Link to="/" className="cta">
        Voltar ao início
      </Link>
    </div>
  );
}

export function App() {
  return (
    <>
      <NavigationEffects />
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/vital-rise"
            element={<ProductPage key="vital-rise" id="vital-rise" />}
          />
          <Route
            path="/night-glow"
            element={<ProductPage key="night-glow" id="night-glow" />}
          />
          <Route
            path="/sac"
            element={
              <>
                <PageMeta
                  title="SAC e atendimento | Elunary"
                  description="Fale com a equipe Elunary. Abra um chamado sobre produtos, pedidos, entregas ou trocas e escolha como receber a resposta."
                />
                <SupportPage />
              </>
            }
          />
          <Route
            path="/kit-dia-e-noite"
            element={<Navigate to="/#rituais" replace />}
          />
          <Route path="/loja" element={<Navigate to="/#produtos" replace />} />
          <Route
            path="/privacidade"
            element={<Navigate to="/sac" replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
