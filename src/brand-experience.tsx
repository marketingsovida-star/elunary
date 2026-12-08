import { useRef, useState, type ReactNode, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, MilkOff, WheatOff } from "lucide-react";
import { products } from "./data";
import { assetUrl } from "./paths";
import { CompositionButton } from "./composition-dialog";
import { photoCredits } from "./photo-credits";

type RitualId = "vital-rise" | "night-glow";

export function BrandRibbon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`brand-ribbon ${className}`}
      viewBox="0 0 600 400"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M-35 365C96 292 113 54 306 64C414 70 474 223 636 22C531 310 393 183 293 160C158 128 128 360-35 365Z"
        fill="currentColor"
      />
      <path
        d="M-24 377C131 357 161 218 275 235C403 253 439 411 624 228C489 457 386 330 273 297C153 263 118 408-24 377Z"
        fill="currentColor"
        opacity=".38"
      />
    </svg>
  );
}

export function ProductStandards() {
  return (
    <div
      className="product-standards"
      aria-label="Características dos produtos"
    >
      <span>
        <WheatOff size={17} strokeWidth={1.35} />
        Zero glúten
      </span>
      <span>
        <MilkOff size={17} strokeWidth={1.35} />
        Zero lactose
      </span>
    </div>
  );
}

export function BotanicalSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`botanical-sprig ${className}`}
      viewBox="0 0 320 480"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="sprig-stem"
        d="M80 470C72 348 207 240 230 40"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M101 386C32 369 12 307 22 260C75 277 114 321 101 386Z"
        fill="currentColor"
        opacity=".5"
      />
      <path
        d="M127 333C132 266 200 250 284 230C248 299 188 341 127 333Z"
        fill="currentColor"
      />
      <path
        d="M168 259C102 234 91 174 100 130C157 153 185 202 168 259Z"
        fill="currentColor"
        opacity=".65"
      />
      <path
        d="M199 197C198 135 241 98 302 75C284 139 253 188 199 197Z"
        fill="currentColor"
        opacity=".8"
      />
      <path
        d="M222 103C177 78 181 32 201 7C231 38 238 70 222 103Z"
        fill="currentColor"
        opacity=".55"
      />
    </svg>
  );
}

export function Petal({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`petal ${className}`}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.1">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="36"
            cy="22"
            rx="7"
            ry="15"
            transform={`rotate(${angle} 36 36)`}
          />
        ))}
        <circle cx="36" cy="36" r="5" />
      </g>
    </svg>
  );
}

export function CurvedEdge({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`curved-edge ${className}`}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 46C270 130 382 0 710 43S1173 121 1440 29V100H0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BotanicalHero() {
  const [ritual, setRitual] = useState<"kit" | RitualId>("kit");
  const scenes = {
    kit: {
      image: products.kit.image,
      alt: products.kit.imageAlt,
      title: "Dar luz ao que a vida precisa.",
      text: "Do primeiro cuidado da manhã à pausa antes de deitar. Conheça Vital Rise e Night Glow.",
      link: "/#rituais",
      cta: "Adquirir Kit",
    },
    "vital-rise": {
      image: products["vital-rise"].image,
      alt: products["vital-rise"].imageAlt,
      title: "Dê vida aos seus planos.",
      text: "Vital Rise. Sabor natural de laranja e um preparo simples para a sua manhã.",
      link: "/vital-rise",
      cta: "Adquirir Vital Rise",
    },
    "night-glow": {
      image: products["night-glow"].image,
      alt: products["night-glow"].imageAlt,
      title: "Deixe a calma encontrar você.",
      text: "Night Glow. Sabor natural de uva para o seu ritual, 30 minutos antes de deitar.",
      link: "/night-glow",
      cta: "Adquirir Night Glow",
    },
  };
  const active = scenes[ritual];
  return (
    <section
      className={`garden-hero garden-hero--${ritual}`}
      aria-labelledby="hero-title"
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--look-x",
          `${(event.clientX - bounds.left - bounds.width / 2) * 0.008}px`,
        );
        event.currentTarget.style.setProperty(
          "--look-y",
          `${(event.clientY - bounds.top - bounds.height / 2) * 0.008}px`,
        );
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--look-x", "0px");
        event.currentTarget.style.setProperty("--look-y", "0px");
      }}
    >
      <div className="hero-scenery" key={ritual}>
        <picture>
          {ritual === "kit" && (
            <source
              media="(max-width: 700px)"
              srcSet={assetUrl(products.kit.imageMobile!)}
              width="1536"
              height="1024"
            />
          )}
          <img
            src={assetUrl(active.image)}
            alt={active.alt}
            width="1536"
            height="1024"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="hero-content wrap">
        <div className="hero-text">
          <p className="hero-intro">
            {ritual === "kit"
              ? "Vital Rise + Night Glow"
              : products[ritual].moment}
          </p>
          <h1 id="hero-title" key={active.title} aria-label={active.title}>
            {ritual === "kit" ? (
              <>
                Dar luz ao que
                <br />a vida precisa.
              </>
            ) : (
              active.title
            )}
          </h1>
          <p className="hero-description">{active.text}</p>
          <div className="hero-links">
            <Link to={active.link} className="button">
              {active.cta}
            </Link>
            {ritual === "kit" ? (
              <a href="#produtos" className="hero-secondary">
                Conhecer as fórmulas
              </a>
            ) : (
              <CompositionButton id={ritual} />
            )}
          </div>
        </div>
      </div>
      <div
        className="hero-ritual-switch wrap"
        role="group"
        aria-label="Descubra os rituais Elunary"
      >
        <div>
          {(
            [
              ["kit", "Dia & noite"],
              ["vital-rise", "Sua manhã"],
              ["night-glow", "Sua noite"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setRitual(id)}
              aria-pressed={ritual === id}
            >
              {id === "vital-rise" ? (
                <Sun size={15} />
              ) : id === "night-glow" ? (
                <Moon size={14} />
              ) : (
                <Petal />
              )}
              {label}
            </button>
          ))}
        </div>
      </div>
      <CurvedEdge />
    </section>
  );
}

export function ProductCollection() {
  return (
    <section
      className="formula-collection ritual-stories"
      id="produtos"
      aria-labelledby="collection-title"
    >
      <header className="collection-heading wrap">
        <h2 id="collection-title">Seu dia, em dois momentos.</h2>
        <p>
          Uma fórmula para a manhã.
          <br /> Outra para o seu momento antes de deitar.
        </p>
      </header>
      <div className="formula-pair">
        {(["vital-rise", "night-glow"] as const).map((id) => {
          const product = products[id];
          const day = id === "vital-rise";
          return (
            <article
              className={`formula-card ritual-story ${day ? "formula-card--day" : "formula-card--night"}`}
              id={day ? "ritual-manha" : "ritual-noite"}
              key={id}
              aria-labelledby={`${id}-story`}
            >
              <Link
                to={`/${id}`}
                className="formula-card-photo"
                aria-label={`Conhecer ${product.name}`}
              >
                <img
                  src={assetUrl(product.image)}
                  alt={product.imageAlt}
                  width="1536"
                  height="1024"
                  loading="lazy"
                />
              </Link>
              <div className="formula-card-copy">
                <div className="formula-card-moment">
                  <span>
                    {day ? (
                      <Sun size={18} strokeWidth={1.3} />
                    ) : (
                      <Moon size={18} strokeWidth={1.3} />
                    )}
                    {day ? "Pela manhã" : "Antes de deitar"}
                  </span>
                  <span>{product.size} · 30 doses</span>
                </div>
                <h3 id={`${id}-story`}>{product.name}</h3>
                <p className="formula-card-tagline">{product.title}</p>
                <div className="formula-card-preparation">
                  <span>Sabor natural de {product.flavor?.toLowerCase()}</span>
                  <span>{product.dose} em 100 ml de água</span>
                </div>
                <div className="formula-card-bottom">
                  <ProductStandards />
                  <Link
                    to={`/${id}`}
                    className={`button ${day ? "" : "button-light"}`}
                  >
                    Adquirir só {product.name}
                  </Link>
                </div>
              </div>
              <CurvedEdge className="ritual-story-edge" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

export const ingredientStories = {
  "vital-rise": [
    {
      name: "Curcumina",
      image: "photo-ingredient-curcuma",
      alt: "Fotografia de raízes, fatias e pó de cúrcuma",
      description: "Ativo presente na cúrcuma.",
    },
    {
      name: "Vitamina C",
      image: "photo-ingredient-vitamin-c",
      alt: "Fotografia de laranjas, uma delas cortada, como representação da vitamina C",
      description: "Laranja como representação da vitamina C.",
    },
    {
      name: "Green coffee",
      image: "photo-ingredient-green-coffee",
      alt: "Fotografia em detalhe de grãos de café verde antes da torra",
      description: "Grãos de café verde, antes da torra.",
    },
  ],
  "night-glow": [
    {
      name: "Melissa",
      image: "photo-ingredient-melissa",
      alt: "Folhas delicadas e serrilhadas de Melissa officinalis",
      description: "Uma planta aromática na fórmula noturna.",
    },
    {
      name: "Passiflora",
      image: "photo-ingredient-passiflora",
      alt: "Flor de passiflora com pétalas claras, filamentos lilases e uma delicada rama verde",
      description: "Conhecida como a flor do maracujá.",
    },
    {
      name: "L-teanina",
      image: "photo-ingredient-l-theanine",
      alt: "Folhas de chá verde como representação botânica da L-teanina",
      description: "Um dos aminoácidos de Night Glow.",
    },
  ],
};

export function IngredientGarden({
  id,
  showHeading = true,
}: {
  id: RitualId;
  showHeading?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const items = ingredientStories[id];
  const go = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const width = el.firstElementChild?.getBoundingClientRect().width ?? 250;
    el.scrollBy({
      left: direction * (width + 24),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <section
      className={`ingredient-garden ingredient-garden--${id}`}
      aria-labelledby={showHeading ? `ingredients-${id}` : undefined}
      aria-label={
        showHeading
          ? undefined
          : `Seleção de ingredientes de ${products[id].name}`
      }
    >
      <div className="wrap">
        {showHeading && (
          <div className="ingredient-heading">
            <div>
              <p className="section-kicker">Um olhar mais de perto</p>
              <h2 id={`ingredients-${id}`}>
                {id === "vital-rise"
                  ? "A natureza dá o tom."
                  : "Delicadeza em cada escolha."}
              </h2>
            </div>
            <p>
              Conheça alguns dos ingredientes
              <br className="desktop-break" /> que fazem parte de{" "}
              {products[id].name}.
            </p>
          </div>
        )}
        <div
          className="ingredient-track"
          ref={track}
          tabIndex={0}
          role="region"
          aria-label={`Ingredientes de ${products[id].name}`}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              go(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
          onScroll={() => {
            const el = track.current;
            if (el) {
              const width =
                el.firstElementChild?.getBoundingClientRect().width ?? 250;
              setPosition(Math.round(el.scrollLeft / (width + 24)));
            }
          }}
        >
          {items.map((item) => (
            <article className="ingredient-card" key={item.name}>
              <div className={`ingredient-image ingredient-image--${item.image}`}>
                <img
                  src={assetUrl(`/images/${item.image}.webp`)}
                  srcSet={`${assetUrl(`/images/${item.image}-640.webp`)} 640w, ${assetUrl(`/images/${item.image}.webp`)} ${photoCredits.find((photo) => photo.image === item.image)?.width}w`}
                  sizes="(max-width: 700px) 78vw, (max-width: 820px) 28vw, (max-width: 1100px) 23vw, 400px"
                  alt={item.alt}
                  width={photoCredits.find((photo) => photo.image === item.image)?.width}
                  height={photoCredits.find((photo) => photo.image === item.image)?.height}
                  loading="lazy"
                />
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="ingredient-bottom">
          <CompositionButton id={id} />
          <span className="ingredient-note">
            Imagens ilustrativas dos ingredientes.
          </span>
          <div className="ingredient-controls">
            <button
              aria-label={`Ingrediente anterior de ${products[id].name}`}
              onClick={() => go(-1)}
              disabled={position === 0}
            >
              Anterior
            </button>
            <span aria-live="polite">{Math.min(position + 1, 3)} / 3</span>
            <button
              aria-label={`Próximo ingrediente de ${products[id].name}`}
              onClick={() => go(1)}
              disabled={position >= 2}
            >
              Próximo
            </button>
          </div>
        </div>
        <details className="photo-credits">
          <summary>Créditos das fotografias</summary>
          <ul>
            {items.map((item) => {
              const credit = photoCredits.find((photo) => photo.image === item.image)!;
              return (
                <li key={item.image}>
                  {item.name}: <a href={credit.source} target="_blank" rel="noreferrer">{credit.author}</a>
                  {" · "}<a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license === "Public domain" ? "Domínio público" : credit.license}</a>.
                </li>
              );
            })}
          </ul>
          <p>Fotografias via Wikimedia Commons. Redução e conversão para WebP; enquadramento adaptado. Licenças originais preservadas.</p>
        </details>
      </div>
    </section>
  );
}

export function FormulaIngredients() {
  const [active, setActive] = useState<RitualId>("vital-rise");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const ids = ["vital-rise", "night-glow"] as const;
  const switchWithKeyboard = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft")
      next = 1 - index;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 1;
    else return;
    event.preventDefault();
    setActive(ids[next]);
    tabs.current[next]?.focus();
  };
  return (
    <section
      className="formula-botanicals"
      id="formulas"
      aria-labelledby="formula-botanicals-title"
    >
      <div className="formula-shell wrap">
        <header className="botanicals-heading">
          <h2 id="formula-botanicals-title">Por dentro das fórmulas.</h2>
          <p>Conheça alguns dos ingredientes e veja a composição completa.</p>
        </header>
        <div className="formula-body">
        <div
          className="formula-tabs"
          role="tablist"
          aria-label="Escolha a fórmula"
        >
          {ids.map((id, index) => (
            <button
              key={id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              id={`formula-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={active === id}
              aria-controls={`formula-panel-${id}`}
              tabIndex={active === id ? 0 : -1}
              onClick={() => setActive(id)}
              onKeyDown={(event) => switchWithKeyboard(event, index)}
            >
              {products[id].name}
            </button>
          ))}
        </div>
      {ids.map((id) => (
        <div
          key={id}
          id={`formula-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`formula-tab-${id}`}
          hidden={active !== id}
        >
          <IngredientGarden id={id} showHeading={false} />
        </div>
      ))}
        </div>
      </div>
    </section>
  );
}

export function ProductRitual({ id }: { id: RitualId }) {
  const day = id === "vital-rise";
  const product = products[id];
  return (
    <section
      className={`living-ritual ${day ? "living-ritual--day" : "living-ritual--night"}`}
      id={day ? "ritual-manha" : "ritual-noite"}
      aria-labelledby={`${id}-story`}
    >
      <BotanicalSprig className="ritual-sprig" />
      <div className="wrap ritual-layout">
        <div className="ritual-art">
          <div className="ritual-photo">
            <img
              src={assetUrl(product.image)}
              alt={product.imageAlt}
              width="1536"
              height="1024"
              loading="lazy"
            />
          </div>

          <div className="ritual-photo-caption">
            <span>Sabor natural de {product.flavor?.toLowerCase()}</span>
            <span>{product.size} · 30 doses</span>
          </div>
        </div>
        <div className="ritual-copy">
          <p className="moment">
            {day ? (
              <Sun size={22} strokeWidth={1.15} />
            ) : (
              <Moon size={21} strokeWidth={1.15} />
            )}
            {day ? "Pela manhã" : "À noite"}
          </p>

          <h2 id={`${id}-story`}>{product.name}</h2>
          <p className="ritual-tagline">{product.title}</p>
          <p>
            {day
              ? "O primeiro cuidado do dia pode ser simples. Uma fórmula em pó que acompanha a sua manhã."
              : "Um momento seu, antes de deitar. Uma fórmula em pó para acompanhar o fim do dia."}
          </p>
          <div className="ritual-recipe">
            <p>
              <strong>{product.dose}</strong>
              <span>em</span>
              <strong>100 ml</strong>
              <span>de água</span>
            </p>
            <span>
              {day
                ? "Pela manhã, ou conforme orientação profissional."
                : "30 minutos antes de deitar."}
            </span>
          </div>
          <ProductStandards />
          <Link className={`button ${day ? "" : "button-light"}`} to={`/${id}`}>
            Adquirir {product.name}
          </Link>
          <a href={`#ingredients-${id}`} className="ritual-small-link">
            O que faz parte da fórmula
          </a>
        </div>
      </div>
      <CurvedEdge />
    </section>
  );
}

export function HomeKit({ children }: { children: ReactNode }) {
  return (
    <section
      className="home-kit section"
      id="rituais"
      aria-labelledby="kit-title"
    >
      <div className="wrap">
        <div className="kit-intro">
          <p className="section-kicker">Vital Rise + Night Glow</p>
          <h2 id="kit-title">O cuidado completo, em um kit.</h2>
          <p>
            Vital Rise e Night Glow juntos.
            <br />
            Escolha 1, 3 ou 5 kits para a sua rotina.
          </p>
        </div>
        <div className="home-kit-layout">
          <div className="kit-art kit-art--campaign" data-moment="picture-develops" data-moment-opts='{"look":"film","duration":1600}'>
            <img
              src={assetUrl(products.kit.imageMobile!)}
              srcSet={`${assetUrl('/images/atelier-kit-offer-768.webp')} 768w, ${assetUrl(products.kit.imageMobile!)} 1122w`}
              sizes="(max-width: 700px) calc(100vw - 44px), (max-width: 1372px) calc((100vw - 172px) / 2), 600px"
              alt={products.kit.imageAlt}
              width="1122"
              height="1402"
              loading="lazy"
            />
            <CurvedEdge className="kit-art-wave" />
          </div>
          <div className="kit-offer">
            <p className="moment">
              <Sun size={17} />
              <span>Manhã</span>
              <span className="moment-thread" />
              <Moon size={16} />
              <span>Noite</span>
            </p>
            <h3>Kit Dia & Noite</h3>
            <p>
              Os dois rituais Elunary juntos.
              <br />
              Cada kit contém 1 Vital Rise + 1 Night Glow.
            </p>
            <ProductStandards />
            {children}
          </div>
        </div>
        <div className="kit-separate">
          <p>Prefere adquirir um só?</p>
          <div>
            <Link to="/night-glow" className="button button-outline">
              Adquirir só Night Glow
            </Link>
            <Link to="/vital-rise" className="button button-outline">
              Adquirir só Vital Rise
            </Link>
          </div>
        </div>
      </div>
      <BrandRibbon className="kit-ribbon" />
    </section>
  );
}

export function LifeMosaic() {
  return (
    <section id="essencia" className="life-mosaic" aria-labelledby="life-title">
      <div className="life-mosaic-photo">
        <img
          src={assetUrl("/images/lifestyle.webp")}
          alt="Uma pausa tranquila em um jardim com luz e natureza"
          width="1491"
          height="1055"
          loading="lazy"
        />
      </div>
      <div className="life-mosaic-copy">
        <Petal />
        <p className="section-kicker">Elunary: luz e natureza.</p>
        <h2 id="life-title">
          A vida tem muitas formas.
          <br />O cuidado também.
        </h2>
        <p>
          O nome une a lua e uma planta.
          <br />
          Nas formas, a leveza da natureza.
          <br />
          No cuidado, o ritmo da vida.
        </p>
        <Link to="/#rituais" className="button button-light">
          Adquirir Kit
        </Link>
      </div>
      <CurvedEdge />
    </section>
  );
}
