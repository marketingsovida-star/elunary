import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Leaf,
  Menu,
  Moon,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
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
      content: new URL(assetUrl("/images/kit.webp"), location.origin).href,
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
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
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
      <NavLink to="/kit-dia-e-noite">Kit Dia & Noite</NavLink>
      <Link to="/#essencia">A Elunary</Link>
    </>
  );
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="announcement">
        Da primeira luz ao seu momento de pausa.
      </div>
      <header className="header">
        <div className="header-inner">
          <Link to="/" aria-label="Elunary, início" className="brand">
            <img
              src={assetUrl("/brand/logo.svg")}
              alt="Elunary"
              width="226"
              height="30"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {links}
          </nav>
          <div className="header-actions">
            <Link to="/loja" className="shop-link">
              <span>Escolher meu ritual</span>
              <ShoppingBag size={19} strokeWidth={1.5} />
            </Link>
            <button
              ref={menuButton}
              className="menu-button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-controls="mobile-nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Navegação de celular"
            onClick={() => setOpen(false)}
          >
            {links}
            <NavLink to="/loja">Todos os rituais</NavLink>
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
              width="260"
              height="35"
            />
          </Link>
          <p>Dar luz ao que a vida precisa.</p>
        </div>
        <nav aria-label="Rituais">
          <p>Seu cuidado</p>
          <Link to="/vital-rise">Vital Rise</Link>
          <Link to="/night-glow">Night Glow</Link>
          <Link to="/kit-dia-e-noite">Kit Dia & Noite</Link>
          <Link to="/loja">Todos os rituais</Link>
        </nav>
        <nav aria-label="Informações">
          <p>Vamos conversar</p>
          <Link to="/#essencia">A Elunary</Link>
          <Link to="/#duvidas">Dúvidas frequentes</Link>
          <Link to="/sac">Informações e cuidado</Link>
          <Link to="/privacidade">Privacidade</Link>
        </nav>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} Elunary.</span>
        <p>
          Não exceder a recomendação diária de consumo indicada na embalagem.
          Estes produtos não são medicamentos.
        </p>
        <span>Luz. Natureza. Cuidado.</span>
      </div>
    </footer>
  );
}

function IllustrativeNote() {
  return (
    <figcaption className="image-note">
      Imagem ilustrativa. Embalagem em atualização.
    </figcaption>
  );
}

function ProductImage({
  product,
  className = "",
  priority = false,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`product-figure ${className}`}>
      <img
        src={assetUrl(product.image)}
        alt={product.imageAlt}
        width="1200"
        height="800"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
      <IllustrativeNote />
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
          <ArrowUpRight size={18} />
        </a>
      ) : (
        <button className="button purchase-button" disabled>
          Vendas em breve
          <ShoppingBag size={17} />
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

function RitualShop({ fullPage = false }: { fullPage?: boolean }) {
  const [active, setActive] = useState<ProductId>("kit");
  const product = products[active];
  const tabIds: ProductId[] = ["kit", "vital-rise", "night-glow"];
  return (
    <section
      id="rituais"
      className={`ritual-shop section ${fullPage ? "shop-page" : ""}`}
      aria-labelledby="shop-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="section-kicker">O seu tempo de cuidar</p>
            {fullPage ? (
              <h1 id="shop-title">Encontre o seu ritual.</h1>
            ) : (
              <h2 id="shop-title">Um novo olhar para a sua rotina.</h2>
            )}
          </div>
          <p>
            Escolha um momento ou viva os dois.
            <br />
            Encontre a combinação que faz sentido para você.
          </p>
        </div>
        <div className="shop-tabs" role="tablist" aria-label="Escolha o ritual">
          {tabIds.map((id) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls="ritual-panel"
              tabIndex={active === id ? 0 : -1}
              onClick={() => setActive(id)}
              onKeyDown={(e) => {
                if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key))
                  return;
                e.preventDefault();
                const index = tabIds.indexOf(active);
                const next =
                  e.key === "Home"
                    ? tabIds[0]
                    : e.key === "End"
                      ? tabIds[2]
                      : tabIds[
                          (index + (e.key === "ArrowRight" ? 1 : -1) + 3) % 3
                        ];
                setActive(next);
                document.getElementById(`tab-${next}`)?.focus();
              }}
            >
              {id === "kit" ? (
                <Leaf size={17} />
              ) : id === "vital-rise" ? (
                <Sun size={17} />
              ) : (
                <Moon size={17} />
              )}
              {products[id].name}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="ritual-panel"
          aria-labelledby={`tab-${active}`}
          className={`shop-panel theme-${active}`}
        >
          <ProductImage product={product} priority={fullPage} />
          <div className="shop-panel-content">
            <p className="moment">{product.moment}</p>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <Link
              className="text-link"
              to={active === "kit" ? "/kit-dia-e-noite" : `/${active}`}
            >
              Conhecer a fórmula{active === "kit" ? " do kit" : ""}
              <ArrowUpRight size={16} />
            </Link>
            <OfferSelector key={active} productId={active} compact />
          </div>
        </div>
      </div>
    </section>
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
        <p className="section-kicker">Pode perguntar</p>
        <h2 id="faq-title">
          Cuidar também é<br />
          entender.
        </h2>
        <p>
          Algumas respostas para conhecer
          <br />
          melhor o seu próximo ritual.
        </p>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <PageMeta description="Conheça Vital Rise e Night Glow. Dois rituais Elunary, do amanhecer ao seu momento de pausa. Avulsos e kits com 1, 3 ou 5 opções." />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-copy-inner">
            <p className="hero-moment">
              <Sun size={16} strokeWidth={1.2} />
              Do amanhecer ao anoitecer
              <Moon size={14} strokeWidth={1.2} />
            </p>
            <h1 id="hero-title">
              Dar luz ao que
              <br />a vida precisa.
            </h1>
            <p className="hero-description">
              O cuidado tem o seu tempo.
              <br />
              Dois rituais para acompanhar o seu.
            </p>
            <Link to="/#rituais" className="button">
              Conheça os rituais
              <ArrowRight size={18} />
            </Link>
            <div className="hero-products">
              <Link to="/vital-rise">
                <Sun size={15} />
                Vital Rise
              </Link>
              <span aria-hidden="true" />
              <Link to="/night-glow">
                <Moon size={14} />
                Night Glow
              </Link>
            </div>
          </div>
          <span className="hero-caption">
            Luz e natureza. A mesma essência.
          </span>
        </div>
        <div className="hero-photo">
          <ProductImage product={products.kit} priority />
          <span className="photo-label">Vital Rise + Night Glow</span>
        </div>
      </section>
      <div className="rhythm-strip">
        <span>
          <Sun size={19} strokeWidth={1.3} />
          Um ritual para começar
        </span>
        <span className="strip-line" aria-hidden="true" />
        <img
          src={assetUrl("/brand/symbol.svg")}
          alt=""
          width="29"
          height="32"
        />
        <span className="strip-line" aria-hidden="true" />
        <span>
          <Moon size={18} strokeWidth={1.3} />
          Um ritual para desacelerar
        </span>
      </div>
      <section className="introduction section wrap">
        <p className="section-kicker">Dois momentos. O mesmo cuidado.</p>
        <h2>
          A vida tem muitos ritmos.
          <br />O cuidado acompanha.
        </h2>
        <p>
          Há um tempo para colocar os planos em movimento.
          <br className="desktop-break" /> E outro para fazer uma pausa. A
          Elunary nasce desse olhar:
          <br className="desktop-break" /> perceber o que cada momento da vida
          pede.
        </p>
      </section>
      <section className="product-story day-story" aria-labelledby="day-title">
        <ProductImage product={products["vital-rise"]} />
        <div className="story-copy">
          <p className="moment">
            <Sun size={19} strokeWidth={1.3} />
            Seu ritual da manhã
          </p>
          <h2 id="day-title">
            Mais disposição
            <br />
            para o que
            <br />o dia pede.
          </h2>
          <p>
            O dia ganha outra força quando você entra nele por inteiro. Vital
            Rise: energia para dar vida aos seus planos.
          </p>
          <div className="product-facts">
            <span>Vital Rise</span>
            <span>90 g</span>
            <span>30 doses</span>
          </div>
          <Link to="/vital-rise" className="button">
            Conhecer Vital Rise
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section
        className="product-story night-story"
        aria-labelledby="night-title"
      >
        <div className="story-copy">
          <p className="moment">
            <Moon size={19} strokeWidth={1.3} />
            Seu ritual da noite
          </p>
          <h2 id="night-title">
            Quando o mundo
            <br />
            baixa o volume,
            <br />
            escute você.
          </h2>
          <p>
            Seu ritual para noites mais tranquilas. Night Glow: deixe a calma
            encontrar você.
          </p>
          <div className="product-facts">
            <span>Night Glow</span>
            <span>150 g</span>
            <span>30 doses</span>
          </div>
          <Link to="/night-glow" className="button button-light">
            Conhecer Night Glow
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <ProductImage product={products["night-glow"]} />
      </section>
      <section
        id="essencia"
        className="brand-story section wrap"
        aria-labelledby="brand-title"
      >
        <div className="botanical-frame">
          <img
            src={assetUrl("/images/botanical.webp")}
            alt="Folhas verdes encontram a luz em uma arquitetura de tons marfim"
            width="750"
            height="1100"
            loading="lazy"
          />
        </div>
        <div className="brand-story-copy">
          <img
            className="brand-symbol"
            src={assetUrl("/brand/symbol.svg")}
            width="49"
            height="55"
            alt=""
          />
          <p className="section-kicker">A essência Elunary</p>
          <h2 id="brand-title">
            Entre luz
            <br />e natureza,
            <br />o seu cuidado.
          </h2>
          <p>
            Elunary contém lunary: palavra ligada à Lua e também nome de uma
            planta. É desse encontro que nasce a nossa forma de olhar para você.
          </p>
          <p>
            Perceber necessidades diferentes e responder com conhecimento e
            sensibilidade. Cada solução tem sua forma. O cuidado mantém a mesma
            essência.
          </p>
          <Link to="/#rituais" className="text-link">
            Encontre o seu ritual
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <RitualShop />
      <section className="life-banner" aria-labelledby="life-title">
        <img
          src={assetUrl("/images/lifestyle.webp")}
          alt="Um momento de pausa em um jardim banhado pela luz"
          width="1600"
          height="900"
          loading="lazy"
        />
        <div className="life-banner-copy">
          <p>Elunary, na vida real.</p>
          <h2 id="life-title">
            A vida tem muitas formas.
            <br />O cuidado também.
          </h2>
          <Link to="/loja" className="button button-light">
            Escolher meu ritual
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <FAQ />
    </>
  );
}

function IngredientTable({ product }: { product: Product }) {
  return (
    <div className="ingredient-table">
      <table>
        <caption>
          Composição de {product.name}, conforme o rótulo de referência.
        </caption>
        <thead>
          <tr>
            <th scope="col">Ingrediente</th>
            <th scope="col">Quantidade por dose</th>
          </tr>
        </thead>
        <tbody>
          {product.ingredients.map(([name, dose]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{dose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductPage({ id }: { id: ProductId }) {
  const product = products[id];
  const [image, setImage] = useState(0);
  const photo =
    image === 0 ? product : products[id === "kit" ? "vital-rise" : "kit"];
  return (
    <>
      <PageMeta
        title={`${product.name} | Elunary`}
        description={`${product.title} ${product.description}`}
      />
      <div className="breadcrumb wrap">
        <Link to="/">Início</Link>
        <span>/</span>
        <Link to="/loja">Rituais</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>
      <section
        className={`product-detail wrap theme-${id}`}
        aria-labelledby="product-title"
      >
        <div className="product-gallery">
          <ProductImage product={photo} priority />
          <div className="gallery-thumbs" aria-label="Imagens do produto">
            {[product, products[id === "kit" ? "vital-rise" : "kit"]].map(
              (p, i) => (
                <button
                  key={i}
                  aria-label={`Ver imagem ${i + 1} de ${product.name}`}
                  aria-pressed={image === i}
                  onClick={() => setImage(i)}
                >
                  <img src={assetUrl(p.image)} alt="" width="100" height="75" />
                </button>
              ),
            )}
          </div>
        </div>
        <div className="detail-copy">
          <p className="moment">
            {id === "night-glow" ? (
              <Moon size={18} />
            ) : id === "vital-rise" ? (
              <Sun size={18} />
            ) : (
              <Leaf size={18} />
            )}
            {product.moment}
          </p>
          <h1 id="product-title">{product.name}</h1>
          <p className="detail-tagline">{product.title}</p>
          <p>{product.description}</p>
          <div className="detail-facts">
            <span>{product.size}</span>
            <span>
              {id === "kit" ? "30 doses de cada" : "30 doses por pote"}
            </span>
            {id === "vital-rise" && <span>Sabor laranja</span>}
          </div>
          <div id="escolher">
            <OfferSelector productId={id} />
          </div>
        </div>
      </section>
      <section
        className="product-information wrap section"
        aria-labelledby="information-title"
      >
        <div>
          <p className="section-kicker">Conheça o seu cuidado</p>
          <h2 id="information-title">
            Clareza em
            <br />
            cada escolha.
          </h2>
          <p>Informações para você conhecer o que faz parte do seu ritual.</p>
        </div>
        <div className="information-accordions">
          <details open>
            <summary>
              Como preparar
              <ChevronDown size={18} />
            </summary>
            <div className="details-content">
              {id === "kit" ? (
                <>
                  <h3>Pela manhã · Vital Rise</h3>
                  <p>{products["vital-rise"].preparation}</p>
                  <h3>À noite · Night Glow</h3>
                  <p>{products["night-glow"].preparation}</p>
                </>
              ) : (
                <p>{product.preparation}</p>
              )}
            </div>
          </details>
          {id === "kit" ? (
            <>
              <details>
                <summary>
                  Composição · Vital Rise
                  <ChevronDown size={18} />
                </summary>
                <IngredientTable product={products["vital-rise"]} />
              </details>
              <details>
                <summary>
                  Composição · Night Glow
                  <ChevronDown size={18} />
                </summary>
                <IngredientTable product={products["night-glow"]} />
              </details>
            </>
          ) : (
            <details>
              <summary>
                Composição completa
                <ChevronDown size={18} />
              </summary>
              <IngredientTable product={product} />
            </details>
          )}
          <details>
            <summary>
              Conservação e cuidados
              <ChevronDown size={18} />
            </summary>
            <div className="details-content">
              <p>
                Conservar em local seco, fresco e ao abrigo da luz e da umidade.
              </p>
              <p>
                Não exceder a recomendação diária de consumo indicada na
                embalagem. Este produto não é um medicamento.
              </p>
              <p>
                Use conforme a orientação profissional e as informações da
                embalagem que acompanha o produto.
              </p>
            </div>
          </details>
        </div>
      </section>
      <section className="related section">
        <div className="wrap">
          <div className="section-heading">
            <h2>O cuidado continua.</h2>
            <Link to="/loja" className="text-link">
              Ver todos os rituais
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="related-grid">
            {(Object.keys(products) as ProductId[])
              .filter((key) => key !== id)
              .map((key) => (
                <Link
                  to={key === "kit" ? "/kit-dia-e-noite" : `/${key}`}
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
                    <span>
                      <h3>{products[key].name}</h3>
                      <p>{products[key].moment}</p>
                    </span>
                    <ArrowUpRight size={23} />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <div className="mobile-product-bar">
        <span>
          {product.name}
          <small>Vendas em breve</small>
        </span>
        <a href="#escolher" className="button">
          Ver opções
          <ArrowRight size={16} />
        </a>
      </div>
    </>
  );
}

function Support() {
  return (
    <article className="text-page wrap section">
      <PageMeta
        title="Informações e cuidado | Elunary"
        description="Informações dos rótulos Elunary, conservação e cuidados com os produtos."
      />
      <p className="section-kicker">Informações e cuidado</p>
      <h1>
        Estamos do seu lado
        <br />
        em cada escolha.
      </h1>
      <p>
        Conhecer o seu produto também faz parte do cuidado. Consulte a
        composição, o modo de uso e as orientações nas páginas dos nossos
        rituais.
      </p>
      <h2>Antes de começar</h2>
      <p>
        Leve a composição ao profissional que acompanha você. Siga as
        orientações da embalagem e não exceda a recomendação diária de consumo.
      </p>
      <h2>Sobre o lançamento</h2>
      <p>
        As vendas ainda não estão disponíveis. Os preços e as condições de
        compra serão apresentados no lançamento.
      </p>
      <h2>Informações de produção</h2>
      <p>
        Conforme os rótulos de referência: Farmácia de Manipulação, Rua Caju,
        22, loja 03, Porto Alegre/RS. CNPJ 03.002.672/0005-58. Farmacêutica
        responsável: Sandra R. S. Rocha, CRF/RS 17054.
      </p>
      <p>
        Telefone do fabricante indicado nos rótulos:{" "}
        <a href="tel:+555130760101">(51) 3076-0101</a>.
      </p>
      <Link to="/loja" className="button">
        Conhecer os rituais
        <ArrowRight size={18} />
      </Link>
    </article>
  );
}

function Privacy() {
  return (
    <article className="text-page wrap section">
      <PageMeta
        title="Privacidade | Elunary"
        description="Como esta versão do site Elunary trata os seus dados."
      />
      <p className="section-kicker">Privacidade</p>
      <h1>
        O cuidado começa
        <br />
        com respeito.
      </h1>
      <p>
        Esta versão do site apresenta a marca e seus produtos. Não possui
        cadastro, formulário de contato ou pagamento e não coleta nome, e-mail
        ou dados de cartão.
      </p>
      <h2>Navegação</h2>
      <p>
        O site não utiliza cookies de publicidade, ferramentas de análise ou
        rastreadores de terceiros. As fontes e imagens são servidas junto com o
        próprio site.
      </p>
      <h2>Quando as compras estiverem disponíveis</h2>
      <p>
        As informações de privacidade serão atualizadas para descrever o
        processamento de pedidos e os serviços de pagamento utilizados. Você
        poderá consultar essas condições antes de comprar.
      </p>
      <Link to="/" className="text-link">
        Voltar para a Elunary
        <ArrowRight size={17} />
      </Link>
    </article>
  );
}

function NotFound() {
  return (
    <div className="not-found wrap section">
      <PageMeta
        title="Página não encontrada | Elunary"
        description="Volte para a Elunary e encontre o seu ritual."
      />
      <Leaf size={45} strokeWidth={1} />
      <p>Essa página não está por aqui.</p>
      <h1>
        Vamos encontrar
        <br />o seu caminho?
      </h1>
      <Link to="/" className="button">
        Voltar ao início
        <ArrowRight size={18} />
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
            path="/kit-dia-e-noite"
            element={<ProductPage key="kit" id="kit" />}
          />
          <Route
            path="/loja"
            element={
              <>
                <PageMeta
                  title="Escolha seu ritual | Elunary"
                  description="Vital Rise, Night Glow e Kit Dia & Noite. Conheça as opções de 1, 3 e 5 unidades ou kits Elunary."
                />
                <RitualShop fullPage />
                <FAQ />
              </>
            }
          />
          <Route path="/sac" element={<Support />} />
          <Route path="/privacidade" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
