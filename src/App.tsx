import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Check, Leaf, Menu, Moon, Plus, Sun, X } from "lucide-react";
import {
  canPurchase,
  formatPrice,
  offerContents,
  offers,
  quantities,
  type ProductId,
  type Quantity,
} from "./commerce";
import { faqs, products, type Product } from "./data";
import { assetUrl } from "./paths";
import {
  FormulaIngredients,
  IngredientGarden,
  HomeKit,
  LifeMosaic,
  ProductStandards,
} from "./brand-experience";
import { SupportPage, SupportPrompt } from "./support-page";
import { AtelierHero, AtelierCollection, AtelierMotion } from "./atelier-home";

const brandTitle = "Elunary — Dar luz ao que a vida precisa.";

function PageMeta({
  title = brandTitle,
  description,
}: {
  title?: string;
  description: string;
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
      content: new URL(assetUrl(products.kit.image), location.origin).href,
    });
  }, [title, description]);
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
        className={pathname === "/" && hash === "#duvidas" ? "active" : undefined}
        aria-current={pathname === "/" && hash === "#duvidas" ? "location" : undefined}
      >
        Dúvidas
      </Link>
      <NavLink to="/sac">Atendimento</NavLink>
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
      <div className="footer-top wrap">
        <div className="footer-brand">
          <Link to="/" aria-label="Elunary, início">
            <img
              src={assetUrl("/brand/logo-light.svg")}
              alt="Elunary"
              width="250"
              height="34"
            />
          </Link>
          <p>Dar luz ao que a vida precisa.</p>
        </div>
        <nav aria-label="Produtos">
          <p>Elunary</p>
          <Link to="/">Início</Link>
          <Link to="/vital-rise">Vital Rise</Link>
          <Link to="/night-glow">Night Glow</Link>
          <Link to="/#rituais">Adquirir Kit</Link>
        </nav>
        <nav aria-label="Atendimento">
          <p>Conte com a gente</p>
          <Link to="/sac">Falar com o SAC</Link>
          <Link to="/#duvidas">Dúvidas frequentes</Link>
          <Link to="/sac#privacidade">Seus dados e privacidade</Link>
        </nav>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} Elunary.</span>
        <p>
          Não exceder a recomendação diária indicada na embalagem. Estes
          produtos não são medicamentos.
        </p>
        <span>Luz. Natureza. Cuidado.</span>
      </div>
    </footer>
  );
}

function ProductImage({
  product,
  priority = false,
  packshot = false,
}: {
  product: Product;
  priority?: boolean;
  packshot?: boolean;
}) {
  return (
    <figure
      className={`product-figure${packshot ? " product-figure--packshot" : ""}`}
      data-product={product.id}
    >
      <img
        src={assetUrl(product.image)}
        srcSet={packshot ? undefined : `${assetUrl(product.image.replace('.webp', '-768.webp'))} 768w, ${assetUrl(product.image)} ${product.imageWidth}w`}
        sizes="(max-width: 700px) calc(100vw - 44px), (max-width: 1372px) calc((100vw - 172px) / 2), 600px"
        alt={product.imageAlt}
        width={packshot ? 1180 : product.imageWidth}
        height={packshot ? 1333 : product.imageHeight}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </figure>
  );
}

function OfferSelector({
  productId,
  compact = false,
}: {
  productId: ProductId;
  compact?: boolean;
}) {
  const [quantity, setQuantity] = useState<Quantity>(1);
  const product = products[productId];
  const selected = offers[productId][quantity];
  const contents = offerContents(productId, quantity);
  const available = canPurchase(selected);
  return (
    <div className={`offer-selector ${compact ? "compact" : ""}`}>
      <fieldset>
        <legend>Escolha a quantidade</legend>
        <div className="quantity-options">
          {quantities.map((q) => {
            const option = offerContents(productId, q);
            return (
              <label
                key={q}
                className={`quantity-option ${q === quantity ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name={`quantity-${productId}`}
                  value={q}
                  checked={quantity === q}
                  onChange={() => setQuantity(q)}
                />
                <span className="option-title">
                  {option.label}
                  <span className="radio-dot">
                    {q === quantity && <Check size={10} strokeWidth={3} />}
                  </span>
                </span>
                <span className="option-dose">
                  {option.dosesPerProduct} doses
                  {productId === "kit" ? " de cada" : ""}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="selection-summary" aria-live="polite" aria-atomic="true">
        <span>{contents.description}</span>
        <span>
          {contents.jars} {contents.jars === 1 ? "pote" : "potes"} no total
        </span>
      </div>
      <div className="price-row">
        <div>
          {selected.priceInCents !== null && selected.priceInCents > 0 ? (
            <strong className="price">
              {formatPrice(selected.priceInCents)}
            </strong>
          ) : (
            <strong className="launch-status">Em breve</strong>
          )}
          <p>
            {available
              ? "Valor total da opção escolhida"
              : "Estamos preparando o lançamento."}
          </p>
        </div>
        <Leaf size={25} strokeWidth={1} />
      </div>
      {available ? (
        <a className="button purchase-button" href={selected.checkoutUrl!}>
          Comprar {contents.label}
        </a>
      ) : (
        <button className="button purchase-button" disabled>
          Vendas em breve
        </button>
      )}
      <p className="offer-help">
        {available
          ? "Confira as condições de pagamento e entrega ao finalizar a compra."
          : "Preços e disponibilidade serão apresentados no lançamento."}
      </p>
      {!compact && (
        <p className="small product-use-note">
          {productId === "kit"
            ? "Cada kit contém os dois produtos, com 30 doses de cada."
            : `${product.name} · ${product.size} por pote · 30 doses por unidade.`}
        </p>
      )}
    </div>
  );
}

function FAQ() {
  return (
    <section
      className="faq section wrap"
      id="duvidas"
      aria-labelledby="faq-title"
    >
      <div className="faq-heading">
        <p className="section-kicker">Dúvidas frequentes</p>
        <h2 id="faq-title">Antes de escolher.</h2>
        <p>Respostas para conhecer melhor os produtos e o kit.</p>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <Plus size={17} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <PageMeta description="Vital Rise pela manhã e Night Glow à noite. Conheça a Elunary e escolha 1, 3 ou 5 unidades de cada produto ou do kit." />
      <AtelierMotion />
      <AtelierHero />
      <AtelierCollection />
      <FormulaIngredients />
      <HomeKit>
        <OfferSelector productId="kit" />
      </HomeKit>
      <LifeMosaic />
      <FAQ />
      <SupportPrompt />
    </>
  );
}

function ProductPage({ id }: { id: "vital-rise" | "night-glow" }) {
  const product = products[id];
  const [image, setImage] = useState(0);
  const photos = [
    { product, label: "Seu ritual", packshot: false },
    {
      product: {
        ...product,
        image: product.packshot ?? product.image,
        imageAlt: `Embalagem oficial de ${product.name}, ${product.size}, com selos zero glúten e zero lactose`,
      },
      label: "Embalagem",
      packshot: true,
    },
    { product: products.kit, label: "Kit", packshot: false },
  ];
  const other: "night-glow" | "vital-rise" =
    id === "vital-rise" ? "night-glow" : "vital-rise";
  return (
    <>
      <PageMeta
        title={`${product.name} | Elunary`}
        description={`${product.title} ${product.description}`}
      />
      <div className="breadcrumb wrap">
        <Link to="/">Início</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>
      <section
        className={`product-detail wrap theme-${id}`}
        aria-labelledby="product-title"
      >
        <div className="product-gallery">
          <ProductImage
            product={photos[image].product}
            packshot={photos[image].packshot}
            priority
          />
          <div className="gallery-thumbs" aria-label="Imagens do produto">
            {photos.map((photo, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Ver imagem ${index + 1} de ${product.name}`}
                aria-pressed={image === index}
                className={photo.packshot ? "thumb-packshot" : undefined}
                onClick={() => setImage(index)}
              >
                <img
                  src={assetUrl(photo.product.image)}
                  alt=""
                  width="100"
                  height="75"
                />
                <span>{photo.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <p className="moment">
            {id === "vital-rise" ? <Sun size={18} /> : <Moon size={18} />}
            {product.moment}
          </p>
          <h1 id="product-title">{product.name}</h1>
          <p className="detail-tagline">{product.title}</p>
          <p>{product.description}</p>
          <div className="detail-facts">
            <span>{product.size}</span>
            <span>30 doses por pote</span>
            <span>Sabor natural de {product.flavor?.toLowerCase()}</span>
          </div>
          <ProductStandards />
          <div id="escolher">
            <OfferSelector productId={id} />
          </div>
        </div>
      </section>
      <IngredientGarden id={id} />
      <section
        className="product-information wrap section"
        aria-labelledby="information-title"
      >
        <div>
          <p className="section-kicker">No dia a dia</p>
          <h2 id="information-title">Como usar.</h2>
          <p>
            Consulte as orientações do rótulo e do profissional que acompanha
            você.
          </p>
        </div>
        <div className="information-accordions">
          <details open>
            <summary>
              Preparo e consumo
              <Plus size={17} />
            </summary>
            <div className="details-content">
              <p>{product.preparation}</p>
            </div>
          </details>
          <details>
            <summary>
              Conservação e cuidados
              <Plus size={17} />
            </summary>
            <div className="details-content">
              <p>
                Conservar em local seco, fresco e ao abrigo da luz e da umidade.
              </p>
              <p>
                Não exceder a recomendação diária de consumo indicada na
                embalagem. Este produto não é um medicamento.
              </p>
            </div>
          </details>
        </div>
      </section>
      <section className="related section">
        <div className="wrap">
          <div className="section-heading">
            <h2>Conheça também.</h2>
          </div>
          <div className="related-grid">
            {[other, "kit" as const].map((key) => (
              <Link
                to={key === "kit" ? "/#rituais" : `/${key}`}
                className="related-card"
                key={key}
              >
                <img
                  src={assetUrl(products[key].image)}
                  alt={products[key].imageAlt}
                  width="600"
                  height="400"
                  loading="lazy"
                />
                <div>
                  <div>
                    <h3>{products[key].name}</h3>
                    <p>
                      {key === "kit"
                        ? "Vital Rise e Night Glow juntos."
                        : products[key].moment}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SupportPrompt />
      <div className="mobile-product-bar">
        <span>
          {product.name}
          <small>Vendas em breve</small>
        </span>
        <a href="#escolher" className="button">
          Ver opções
        </a>
      </div>
    </>
  );
}

function NotFound() {
  return (
    <div className="not-found wrap section">
      <PageMeta
        title="Página não encontrada | Elunary"
        description="Volte para a Elunary e conheça os produtos."
      />
      <Leaf size={40} strokeWidth={1} />
      <h1>Esta página não está por aqui.</h1>
      <Link to="/" className="button">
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
            element={<Navigate to="/sac#privacidade" replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
