import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, MilkOff, WheatOff } from "lucide-react";
import { products } from "./data";
import { assetUrl } from "./paths";
import { CompositionButton } from "./composition-dialog";

type RitualId = "vital-rise" | "night-glow";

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
    >
      <div className="hero-scenery" key={ritual}>
        <img
          src={assetUrl(active.image)}
          alt={active.alt}
          width={ritual === "kit" ? 1536 : 1122}
          height={ritual === "kit" ? 1024 : 1402}
          fetchPriority="high"
        />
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
            <a
              href={ritual === "kit" ? "#produtos" : `#ingredients-${ritual}`}
              className="hero-secondary"
            >
              {ritual === "kit"
                ? "Conhecer as fórmulas"
                : "Conhecer a composição"}
            </a>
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

export function BotanicalIntro() {
  return (
    <section className="botanical-intro" id="produtos">
      <BotanicalSprig className="intro-sprig" />
      <div className="wrap">
        <p className="section-kicker">Elunary</p>
        <h2>Seu dia, em dois momentos.</h2>
        <p>Conheça as fórmulas para a sua manhã e a sua noite.</p>
        <div className="intro-moments">
          <a href="#ritual-manha">
            <Sun size={20} strokeWidth={1.2} />
            <span>
              Vital Rise<small>Pela manhã</small>
            </span>
          </a>
          <span className="intro-connecting-line" />
          <a href="#ritual-noite">
            <Moon size={19} strokeWidth={1.2} />
            <span>
              Night Glow<small>Antes de deitar</small>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export const ingredientStories = {
  "vital-rise": [
    {
      name: "Curcumina",
      image: "ingredient-curcuma",
      alt: "Raiz de cúrcuma cortada, pó dourado e folhas verdes sob a luz natural",
      description: "Ativo presente na cúrcuma.",
    },
    {
      name: "MAG TREO",
      image: "ingredient-mag-treo",
      alt: "Detalhe de cristais dourados como representação visual do ativo MAG TREO",
      description: "Um dos ingredientes de Vital Rise.",
    },
    {
      name: "Green coffee",
      image: "ingredient-green-coffee",
      alt: "Grãos de café verde e folhas de cafeeiro sobre pedra clara",
      description: "Grãos de café verde, antes da torra.",
    },
  ],
  "night-glow": [
    {
      name: "Melissa",
      image: "ingredient-melissa",
      alt: "Folhas delicadas e serrilhadas de Melissa officinalis",
      description: "Uma planta aromática na fórmula noturna.",
    },
    {
      name: "Passiflora",
      image: "ingredient-passiflora",
      alt: "Flor de passiflora com pétalas claras, filamentos lilases e uma delicada rama verde",
      description: "Conhecida como a flor do maracujá.",
    },
    {
      name: "L-teanina",
      image: "ingredient-l-theanine",
      alt: "Folhas de chá verde como representação botânica da L-teanina",
      description: "Um dos aminoácidos de Night Glow.",
    },
  ],
};

export function IngredientGarden({ id }: { id: RitualId }) {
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
      aria-labelledby={`ingredients-${id}`}
    >
      <div className="wrap">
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
              <div className="ingredient-image">
                <img
                  src={assetUrl(`/images/${item.image}.webp`)}
                  alt={item.alt}
                  width="720"
                  height="900"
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
              width="1122"
              height="1402"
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
          <h2 id="kit-title">Seu kit de cuidado diário.</h2>
          <p>Os dois produtos juntos, em opções de 1, 3 ou 5 kits.</p>
        </div>
        <div className="home-kit-layout">
          <div className="kit-art">
            <img
              src={assetUrl(products.kit.image)}
              alt={products.kit.imageAlt}
              width="1536"
              height="1024"
              loading="lazy"
            />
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
      <BotanicalSprig className="kit-sprig" />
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
          width="1600"
          height="900"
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
