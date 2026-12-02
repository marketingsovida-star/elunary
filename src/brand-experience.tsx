import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";
import { products } from "./data";
import { assetUrl } from "./paths";

type RitualId = "vital-rise" | "night-glow";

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

function NatureSeal({ id }: { id: string }) {
  return (
    <svg className="nature-seal" viewBox="0 0 150 150" aria-hidden="true">
      <defs>
        <path
          id={`${id}-seal`}
          d="M75,75m-53,0a53,53 0 1,1 106,0a53,53 0 1,1 -106,0"
        />
      </defs>
      <text>
        <textPath href={`#${id}-seal`} textLength="329">
          luz · natureza · cuidado · luz · natureza · cuidado ·{" "}
        </textPath>
      </text>
      <path
        d="M73 103C72 79 81 66 91 49M75 86C57 85 52 71 52 63C68 65 77 75 75 86ZM82 67C82 51 97 44 106 43C103 56 94 66 82 67Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

export function BotanicalHero() {
  const [ritual, setRitual] = useState<"kit" | RitualId>("kit");
  const scenes = {
    kit: {
      image: "/images/hero-garden-v2.webp",
      alt: "Vital Rise e Night Glow entre folhas e luz natural, sobre uma base de pedra",
      title: "Dar luz ao que a vida precisa.",
      text: "Da primeira luz ao seu momento de pausa. Dois rituais, uma forma delicada de cuidar de você.",
      link: "/#rituais",
      cta: "Encontre o seu ritual",
    },
    "vital-rise": {
      image: products["vital-rise"].image,
      alt: products["vital-rise"].imageAlt,
      title: "Dê vida aos seus planos.",
      text: "Um novo dia, um novo começo. Conheça Vital Rise e faça do cuidado o seu primeiro gesto da manhã.",
      link: "/vital-rise",
      cta: "Conhecer Vital Rise",
    },
    "night-glow": {
      image: products["night-glow"].image,
      alt: products["night-glow"].imageAlt,
      title: "Deixe a calma encontrar você.",
      text: "Quando o mundo baixa o volume, é a sua vez de se escutar. Seu momento com Night Glow.",
      link: "/night-glow",
      cta: "Conhecer Night Glow",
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
          width="1659"
          height="948"
          fetchPriority="high"
        />
      </div>
      <div className="hero-content wrap">
        <div className="hero-text">
          <p className="hero-intro">
            <span />
            Cuidado que floresce com você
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
          <Link to={active.link} className="button">
            {active.cta}
            <ArrowUpRight size={17} />
          </Link>
          <Link to="/#produtos" className="hero-discover">
            Conheça a Elunary
            <ArrowDown size={14} />
          </Link>
        </div>
      </div>
      <div
        className="hero-ritual-switch wrap"
        role="group"
        aria-label="Descubra os rituais Elunary"
      >
        <span>O cuidado acompanha o seu tempo</span>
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
      <span className="hero-image-note">
        Imagem ilustrativa · embalagens em atualização
      </span>
      <CurvedEdge />
    </section>
  );
}

export function BotanicalIntro() {
  return (
    <section className="botanical-intro" id="produtos">
      <BotanicalSprig className="intro-sprig" />
      <div className="wrap">
        <Petal />
        <p className="section-kicker">Luz, natureza e um olhar para você.</p>
        <h2>
          A vida tem seus ritmos.
          <br />O cuidado também.
        </h2>
        <p>
          Há um tempo de colocar os planos em movimento.
          <br className="desktop-break" /> E outro de acolher a pausa. A Elunary
          acompanha os dois.
        </p>
        <div className="intro-moments">
          <a href="#ritual-manha">
            <Sun size={20} strokeWidth={1.2} />
            <span>Começar com presença</span>
          </a>
          <span className="intro-connecting-line" />
          <a href="#ritual-noite">
            <Moon size={19} strokeWidth={1.2} />
            <span>Desacelerar com carinho</span>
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
      dose: "200 mg",
      image: "ingredient-curcuma",
      alt: "Raiz de cúrcuma cortada, pó dourado e folhas verdes sob a luz natural",
      description:
        "A intensidade dourada da cúrcuma, presente na composição do seu ritual da manhã.",
    },
    {
      name: "MAG TREO",
      dose: "250 mg",
      image: "ingredient-mag-treo",
      alt: "Detalhe de cristais dourados como representação visual do ativo MAG TREO",
      description:
        "Um dos ingredientes que compõem a fórmula de Vital Rise, junto de vitaminas e outros ativos.",
    },
    {
      name: "Green coffee",
      dose: "10 mg",
      image: "ingredient-green-coffee",
      alt: "Grãos de café verde e folhas de cafeeiro sobre pedra clara",
      description:
        "O café em sua forma verde. Um detalhe da natureza na composição de Vital Rise.",
    },
  ],
  "night-glow": [
    {
      name: "Melissa",
      dose: "250 mg",
      image: "ingredient-melissa",
      alt: "Folhas delicadas e serrilhadas de Melissa officinalis",
      description:
        "Folhas delicadas e uma presença botânica na fórmula que acompanha a sua noite.",
    },
    {
      name: "Passiflora",
      dose: "200 mg",
      image: "ingredient-passiflora",
      alt: "Flor de passiflora com pétalas claras, filamentos lilases e uma delicada rama verde",
      description:
        "A beleza da flor de maracujá traduz o encontro entre natureza e o ritual noturno.",
    },
    {
      name: "L-teanina",
      dose: "200 mg",
      image: "ingredient-l-theanine",
      alt: "Folhas de chá verde como representação botânica da L-teanina",
      description:
        "Um dos aminoácidos selecionados para a composição de Night Glow.",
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
          {items.map((item, i) => (
            <article className="ingredient-card" key={item.name}>
              <div className="ingredient-image">
                <img
                  src={assetUrl(`/images/${item.image}.webp`)}
                  alt={item.alt}
                  width="720"
                  height="900"
                  loading="lazy"
                />
                <span className="ingredient-dose">{item.dose} por dose</span>
                {i === 1 && <Petal />}
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="ingredient-bottom">
          <Link to={`/${id}`} className="text-link">
            Ver a composição completa
            <ArrowUpRight size={16} />
          </Link>
          <span className="ingredient-note">
            Imagens ilustrativas dos ingredientes.
          </span>
          <div className="ingredient-controls">
            <button
              aria-label={`Ingrediente anterior de ${products[id].name}`}
              onClick={() => go(-1)}
              disabled={position === 0}
            >
              <ChevronLeft size={18} />
            </button>
            <span aria-live="polite">{Math.min(position + 1, 3)} / 3</span>
            <button
              aria-label={`Próximo ingrediente de ${products[id].name}`}
              onClick={() => go(1)}
              disabled={position >= 2}
            >
              <ChevronRight size={18} />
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
              width="1200"
              height="800"
              loading="lazy"
            />
          </div>
          <div className="ritual-inset">
            <img
              src={assetUrl(
                `/images/ingredient-${day ? "curcuma" : "passiflora"}.webp`,
              )}
              alt={
                day
                  ? "Um detalhe dourado da cúrcuma"
                  : "A delicadeza da flor de passiflora"
              }
              width="230"
              height="280"
              loading="lazy"
            />
          </div>
          <NatureSeal id={id} />
          <p className="ritual-photo-note">
            Imagem ilustrativa · embalagem em atualização
          </p>
        </div>
        <div className="ritual-copy">
          <p className="moment">
            {day ? (
              <Sun size={22} strokeWidth={1.15} />
            ) : (
              <Moon size={21} strokeWidth={1.15} />
            )}
            Seu ritual da {day ? "manhã" : "noite"}
          </p>
          <span className="ritual-name">{product.name}</span>
          <h2 id={`${id}-story`}>
            {day
              ? "Mais disposição para o que o dia pede."
              : "Deixe a calma encontrar você."}
          </h2>
          <p>
            {day
              ? "O dia ganha outra força quando você entra nele por inteiro. Um gesto de cuidado para começar a manhã e dar vida aos seus planos."
              : "Quando o mundo baixa o volume, é a sua vez de se escutar. Um momento para acolher a pausa e transformar o fim do dia em um ritual seu."}
          </p>
          <div className="ritual-facts">
            <span>{day ? "Pela manhã" : "Antes de deitar"}</span>
            <span>{product.size}</span>
            <span>30 doses</span>
          </div>
          <Link className={`button ${day ? "" : "button-light"}`} to={`/${id}`}>
            Conhecer {product.name}
            <ArrowUpRight size={17} />
          </Link>
          <a href={`#ingredients-${id}`} className="ritual-small-link">
            O que faz parte da fórmula
            <ArrowDown size={13} />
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
          <Petal />
          <p className="section-kicker">
            Um cuidado que acompanha o dia inteiro
          </p>
          <h2 id="kit-title">
            Dois momentos.
            <br />
            Uma só essência.
          </h2>
          <p>
            Vital Rise pela manhã. Night Glow ao anoitecer.
            <br className="desktop-break" /> Juntos no seu ritual, cada um no
            seu tempo.
          </p>
        </div>
        <div className="home-kit-layout">
          <div className="kit-art">
            <img
              src={assetUrl("/images/hero-garden-v2.webp")}
              alt="Kit Elunary com Vital Rise e Night Glow, entre folhas e luz natural"
              width="1659"
              height="948"
              loading="lazy"
            />
            <NatureSeal id="kit" />
            <span className="image-note">
              Imagem ilustrativa · embalagens em atualização
            </span>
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
            {children}
            <div className="kit-product-links">
              <Link to="/vital-rise">
                Sobre Vital Rise
                <ArrowUpRight size={14} />
              </Link>
              <Link to="/night-glow">
                Sobre Night Glow
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
        <p className="kit-separate">
          Prefere começar com um só?{" "}
          <Link to="/loja">
            Conheça os produtos avulsos
            <ArrowRight size={15} />
          </Link>
        </p>
      </div>
      <BotanicalSprig className="kit-sprig" />
    </section>
  );
}

export function BrandStory() {
  return (
    <section
      id="essencia"
      className="brand-garden section"
      aria-labelledby="brand-title"
    >
      <div className="wrap brand-garden-layout">
        <div className="brand-garden-art">
          <img
            className="brand-garden-portrait"
            src={assetUrl("/images/botanical.webp")}
            alt="Folhas se encontram com a luz em um jardim de tons marfim"
            width="750"
            height="1100"
            loading="lazy"
          />
          <div className="brand-garden-detail">
            <img
              src={assetUrl("/images/ingredient-melissa.webp")}
              alt="A textura de uma folha de melissa iluminada pelo sol"
              width="720"
              height="900"
              loading="lazy"
            />
          </div>
          <span>Florescer no seu próprio tempo.</span>
        </div>
        <div className="brand-garden-copy">
          <img
            className="brand-symbol"
            src={assetUrl("/brand/symbol.svg")}
            alt=""
            width="42"
            height="47"
          />
          <p className="section-kicker">A essência Elunary</p>
          <h2 id="brand-title">
            Entre luz e natureza,
            <br />
            um olhar para você.
          </h2>
          <p>
            Elunary contém lunary: palavra ligada à Lua e também nome de uma
            planta. É desse encontro que nasce a nossa forma de cuidar.
          </p>
          <p>
            Perceber necessidades diferentes e responder com conhecimento e
            sensibilidade. Cada solução tem sua forma. O cuidado mantém a mesma
            essência.
          </p>
          <p className="brand-signature">Dar luz ao que a vida precisa.</p>
          <Link to="/#rituais" className="text-link">
            Encontre o seu ritual
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LifeMosaic() {
  return (
    <section className="life-mosaic" aria-labelledby="life-title">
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
        <p className="section-kicker">Pequenos gestos. Mais presença.</p>
        <h2 id="life-title">
          A vida tem muitas formas.
          <br />O cuidado também.
        </h2>
        <p>
          Uma manhã que começa com você.
          <br />
          Uma noite que termina com calma.
          <br />
          E, no meio, a vida acontecendo.
        </p>
        <Link to="/#rituais" className="button button-light">
          Escolher meu ritual
          <ArrowUpRight size={17} />
        </Link>
      </div>
      <CurvedEdge />
    </section>
  );
}
