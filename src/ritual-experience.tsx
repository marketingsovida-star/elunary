import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Citrus,
  CreditCard,
  Droplets,
  Eye,
  Flower2,
  Headphones,
  HeartHandshake,
  Leaf,
  MilkOff,
  Moon,
  Plus,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Truck,
  Waves,
  WheatOff,
  X,
  type LucideIcon,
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
import { products } from "./data";
import { assetUrl } from "./paths";
import { CompositionButton, type FormulaId } from "./composition-dialog";

type Active = { name: string; text: string; Icon: LucideIcon };
const actives: Record<FormulaId, Active[]> = {
  "vital-rise": [
    {
      name: "Vitamina C",
      text: "Uma das vitaminas presentes na fórmula da manhã.",
      Icon: Citrus,
    },
    {
      name: "Curcumina",
      text: "O ingrediente da cúrcuma na composição de Vital Rise.",
      Icon: Leaf,
    },
    {
      name: "Coenzima Q10",
      text: "Parte da combinação de ativos do seu ritual matinal.",
      Icon: Sparkles,
    },
    {
      name: "Cafeína",
      text: "Presente na fórmula pensada para o início do dia.",
      Icon: Sun,
    },
    {
      name: "Zinco quelado",
      text: "Um dos minerais selecionados para esta composição.",
      Icon: ShieldCheck,
    },
  ],
  "night-glow": [
    {
      name: "Inositol",
      text: "Um dos ingredientes que compõem Night Glow.",
      Icon: Moon,
    },
    {
      name: "Melissa",
      text: "Uma planta aromática na sua fórmula da noite.",
      Icon: Leaf,
    },
    {
      name: "Passiflora",
      text: "O ingrediente botânico conhecido pela flor do maracujá.",
      Icon: Flower2,
    },
    {
      name: "L-teanina",
      text: "Parte da combinação de ativos do ritual noturno.",
      Icon: Sprout,
    },
    {
      name: "Magnésio quelado",
      text: "Um dos minerais presentes na composição de Night Glow.",
      Icon: Waves,
    },
  ],
};

export function RitualProductSection({ id }: { id: FormulaId }) {
  const product = products[id];
  const day = id === "vital-rise";
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const move = (index: number) => {
    const element = track.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    element.scrollTo({
      left: Math.max(0, Math.min(4, index)) * (card.offsetWidth + 16),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <section
      className={`ritual-product-intro ritual-product-intro--${day ? "day" : "night"}`}
      id={day ? "produtos" : "night-glow-ativos"}
      data-product={id}
      aria-labelledby={`${id}-intro-title`}
    >
      <div className="ritual-intro-inner">
        <div className="ritual-intro-main">
          <div className="ritual-intro-copy">
            <p className="ritual-product-meta">
              {day ? <Sun size={16} /> : <Moon size={16} />}
              {product.moment}
            </p>
            <h2 id={`${id}-intro-title`}>{product.name}</h2>
            <p className="ritual-intro-tagline">{product.title}</p>
            <p className="ritual-intro-description">
              {day
                ? "Vitamina C, curcumina e coenzima Q10 em uma fórmula em pó com sabor natural de laranja."
                : "Inositol, melissa, passiflora e L-teanina em uma fórmula em pó com sabor natural de uva."}
            </p>
            <dl className="ritual-intro-facts">
              <div>
                <dt>Sabor natural</dt>
                <dd>{product.flavor}</dd>
              </div>
              <div>
                <dt>Conteúdo</dt>
                <dd>{product.size}</dd>
              </div>
              <div>
                <dt>Rendimento</dt>
                <dd>30 doses</dd>
              </div>
            </dl>
            <Link to={`/${id}`} className="ritual-action">
              Adquirir {product.name}
            </Link>
          </div>
          <Link
            to={`/${id}`}
            className="ritual-intro-product m-zoom"
            aria-label={`Conhecer ${product.name}`}
          >
            <img
              src={assetUrl(`/images/intro-${id}-v2.webp`)}
              srcSet={`${assetUrl(`/images/intro-${id}-v2-560.webp`)} 560w, ${assetUrl(`/images/intro-${id}-v2.webp`)} 1120w`}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 520px, 600px"
              alt={
                day
                  ? "Vital Rise sobre pedra clara, com laranja e luz natural da manhã"
                  : "Night Glow sobre pedra clara, com melissa, linho e fundo verde musgo"
              }
              width="1120"
              height="1120"
              loading="lazy"
            />
          </Link>
        </div>
        <div className="ritual-ingredients-heading">
          <p>Ingredientes em destaque</p>
          <CompositionButton id={id} />
        </div>
        <div
          className="ritual-active-track"
          ref={track}
          role="region"
          tabIndex={0}
          aria-label={`Ingredientes de ${product.name}`}
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            move(current + (event.key === "ArrowRight" ? 1 : -1));
          }}
          onScroll={() => {
            const el = track.current;
            const first = el?.firstElementChild as HTMLElement | null;
            if (el && first)
              setCurrent(
                Math.max(
                  0,
                  Math.min(
                    4,
                    Math.round(el.scrollLeft / (first.offsetWidth + 16)),
                  ),
                ),
              );
          }}
        >
          {actives[id].map(({ name, text, Icon }) => (
            <article className="ritual-active-card" key={name}>
              <Icon size={28} strokeWidth={1.35} aria-hidden="true" />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div
          className="ritual-active-pages"
          aria-label={`Navegar pelos ingredientes de ${product.name}`}
        >
          {actives[id].map(({ name }, index) => (
            <button
              type="button"
              key={name}
              aria-label={`Ver ${name}`}
              aria-pressed={current === index}
              onClick={() => move(index)}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export const commercialInfo = [
  {
    id: "garantia",
    label: "Garantia",
    Icon: HeartHandshake,
    text: "Você tem 7 dias de garantia a partir do recebimento do pedido. Para solicitar uma troca ou devolução, fale com o atendimento Elunary pelo SAC.",
  },
  {
    id: "pagamento",
    label: "Pagamento",
    Icon: CreditCard,
    text: "Parcele em até 12x. Os meios de pagamento, valores das parcelas e condições são apresentados no checkout antes da conclusão da compra.",
  },
  {
    id: "envio",
    label: "Entrega",
    Icon: Truck,
    text: "Entregamos para todo o Brasil. As opções de 3 e 5 unidades ou kits têm frete grátis. Na opção de 1, o frete e o prazo são calculados pelo CEP no checkout.",
  },
] as const;

function CommercialTabs() {
  const [active, setActive] = useState(0);
  const prefix = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const navigate = (event: KeyboardEvent, index: number) => {
    let target = index;
    if (event.key === "ArrowRight") target = (index + 1) % 3;
    else if (event.key === "ArrowLeft") target = (index + 2) % 3;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = 2;
    else return;
    event.preventDefault();
    setActive(target);
    buttons.current[target]?.focus();
  };
  return (
    <div className="ritual-commercial-tabs">
      <div role="tablist" aria-label="Informações de compra">
        {commercialInfo.map(({ id, label, Icon }, index) => (
          <button
            type="button"
            key={id}
            id={`${prefix}-${id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`${prefix}-${id}-panel`}
            tabIndex={active === index ? 0 : -1}
            ref={(el) => {
              buttons.current[index] = el;
            }}
            onClick={() => setActive(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            <Icon size={17} strokeWidth={1.6} />
            {label}
          </button>
        ))}
      </div>
      <div className="ritual-tab-panels">
        {commercialInfo.map(({ id, text }, index) => (
          <div
            key={id}
            id={`${prefix}-${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${prefix}-${id}`}
            hidden={active !== index}
            tabIndex={0}
          >
            {text}
            {index === 0 && (
              <>
                {" "}
                <Link to="/sac">Falar com a equipe</Link>.
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function OfferTrust() {
  return (
    <ul className="ritual-offer-trust">
      <li>
        <ShieldCheck size={17} strokeWidth={1.5} />
        Compra segura
      </li>
      <li>
        <Truck size={17} strokeWidth={1.5} />
        Entrega nacional
      </li>
      <li>
        <Link to="/sac">
          <Headphones size={17} strokeWidth={1.5} />
          Atendimento
        </Link>
      </li>
    </ul>
  );
}

const photoFor = (id: ProductId, quantity: Quantity) =>
  id === "kit"
    ? `/images/ritual-kit-${quantity}.webp`
    : quantity === 1
      ? `/images/ritual-${id}-cutout.webp`
      : `/images/ritual-${id}-${quantity}.webp`;
const galleryItems = (id: ProductId) => [
  ...quantities.map((q) => ({
    key: String(q),
    quantity: q,
    label: offerContents(id, q).label,
    src: photoFor(id, q),
    alt:
      id !== "kit" && q === 1
        ? `Embalagem de ${products[id].name}, ${products[id].size}, com selos zero glúten e zero lactose`
        : `${offerContents(id, q).description}, sobre pedra clara sob luz natural`,
  })),
  ...(id === "kit"
    ? []
    : [{
        key: "rotina",
        quantity: null,
        label: "Na rotina",
        src: products[id].image,
        alt: products[id].imageAlt,
      }]),
];

export function RitualOffer({
  id,
  productPage = false,
}: {
  id: ProductId;
  productPage?: boolean;
}) {
  const product = products[id];
  const [quantity, setQuantity] = useState<Quantity>(3);
  const [view, setView] = useState("3");
  const touch = useRef<{ x: number; y: number } | null>(null);
  const gallery = galleryItems(id);
  const selectedImage = gallery.find((item) => item.key === view) ?? gallery[1];
  const offer = offers[id][quantity];
  const available = canPurchase(offer);
  const contents = offerContents(id, quantity);
  const choose = (q: Quantity) => {
    setQuantity(q);
    setView(String(q));
  };
  const changeImage = (offset: number) => {
    const index = gallery.findIndex((item) => item.key === view);
    const next = gallery[index + offset];
    if (next) setView(next.key);
  };
  const titleId = useId();
  const Heading = productPage ? "h1" : "h2";
  return (
    <section
      className={`ritual-offer-shell ${productPage ? "ritual-offer-shell--product" : ""}`}
      id={id === "kit" ? "rituais" : "escolher"}
      aria-labelledby={titleId}
    >
      <div className="ritual-offer-grid">
        <div className="ritual-gallery">
          <div
            className="ritual-gallery-photo"
            data-moment="picture-develops"
            data-moment-opts='{"look":"film","duration":1600}'
            data-packshot={(id !== "kit" && view === "1") || undefined}
            tabIndex={0}
            role="region"
            aria-label={`Galeria de ${product.name}`}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                changeImage(event.key === "ArrowRight" ? 1 : -1);
              }
            }}
            onTouchStart={(event) => {
              const point = event.touches[0];
              if (point) touch.current = { x: point.clientX, y: point.clientY };
            }}
            onTouchEnd={(event) => {
              const start = touch.current,
                point = event.changedTouches[0];
              touch.current = null;
              if (!start || !point) return;
              const dx = point.clientX - start.x,
                dy = point.clientY - start.y;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy))
                changeImage(dx < 0 ? 1 : -1);
            }}
          >
            <span className="ritual-gallery-label">
              {id === "kit"
                ? "Vital Rise 90 g + Night Glow 150 g"
                : `${product.size} · 30 doses por pote`}
            </span>
            <img
              key={selectedImage.key}
              src={assetUrl(selectedImage.src)}
              {...(selectedImage.src.includes("/ritual-")
                ? {
                    srcSet: `${assetUrl(selectedImage.src.replace(".webp", "-560.webp"))} 560w, ${assetUrl(selectedImage.src)} 1120w`,
                    sizes: "(max-width: 1023px) calc(100vw - 88px), 520px",
                  }
                : {})}
              width="1120"
              height="1120"
              alt={selectedImage.alt}
              loading={productPage ? "eager" : "lazy"}
              fetchPriority={productPage ? "high" : "auto"}
            />
          </div>
          <div
            className="ritual-gallery-thumbs"
            data-count={gallery.length}
            role="group"
            aria-label={`Imagens de ${product.name}`}
          >
            {gallery.map((item) => (
              <button
                type="button"
                key={item.key}
                aria-label={`Ver imagem: ${item.label}`}
                aria-pressed={view === item.key}
                onClick={() => setView(item.key)}
              >
                <img
                  src={assetUrl(
                    item.src.includes("/ritual-")
                      ? item.src.replace(".webp", "-180.webp")
                      : item.src,
                  )}
                  alt=""
                  width="180"
                  height="180"
                  loading="lazy"
                />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="ritual-buy-panel">
          <div className="ritual-buy-heading">
            <Heading id={titleId}>{product.name}</Heading>
            <p>
              {id === "kit" ? "Seu cuidado da manhã à noite." : product.title}
            </p>
          </div>
          <fieldset className="ritual-quantity-options">
            <legend>
              Escolha a quantidade {id === "kit" ? "de kits" : "de unidades"}
            </legend>
            {quantities.map((q) => {
              const content = offerContents(id, q),
                option = offers[id][q];
              return (
                <label
                  key={q}
                  className={`ritual-quantity-option ${quantity === q ? "is-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name={`offer-${id}`}
                    value={q}
                    checked={quantity === q}
                    onChange={() => choose(q)}
                  />
                  <span className="ritual-radio" aria-hidden="true">
                    {quantity === q && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="ritual-option-copy">
                    <strong>{content.label}</strong>
                    <span>
                      {content.dosesPerProduct} doses
                      {id === "kit" ? " de cada" : " do produto"}
                    </span>
                  </span>
                  <span className="ritual-option-price">
                    {q >= 3 && (
                      <span className="ritual-free-shipping">Frete grátis</span>
                    )}
                    <strong>
                      {option.priceInCents !== null && option.priceInCents > 0
                        ? formatPrice(option.priceInCents)
                        : "Em breve"}
                    </strong>
                    <small>
                      {q === 1 ? "Frete por CEP" : "Para sua rotina"}
                    </small>
                  </span>
                </label>
              );
            })}
          </fieldset>
          <p
            className="ritual-selection-summary"
            aria-live="polite"
            aria-atomic="true"
          >
            {contents.description} · {contents.jars}{" "}
            {contents.jars === 1 ? "pote" : "potes"} no total
          </p>
          {available ? (
            <a
              href={offer.checkoutUrl!}
              className="ritual-action ritual-purchase"
            >
              Comprar {contents.label} — {formatPrice(offer.priceInCents!)}
            </a>
          ) : (
            <button
              className="ritual-action ritual-purchase"
              type="button"
              disabled
            >
              Vendas em breve
            </button>
          )}
          {!available && (
            <p className="ritual-launch-note">
              Preços e compra serão disponibilizados no lançamento.
            </p>
          )}
          <OfferTrust />
          <CommercialTabs />
        </div>
      </div>
      {id === "kit" && (
        <div className="ritual-separate">
          <span>Prefere adquirir apenas um produto?</span>
          <div>
            <Link to="/vital-rise">Adquirir Vital Rise</Link>
            <Link to="/night-glow">Adquirir Night Glow</Link>
          </div>
        </div>
      )}
    </section>
  );
}

const careItems = [
  {
    title: "Você conhece cada ingrediente",
    text: "Composição completa e quantidades acessíveis, para entender o que faz parte do seu cuidado.",
    Icon: Eye,
  },
  {
    title: "Um ritual para cada momento",
    text: "Vital Rise pela manhã e Night Glow à noite. Duas fórmulas, cada uma com seu modo de uso.",
    Icon: Sun,
  },
  {
    title: "Ingredientes selecionados",
    text: "Vitaminas, minerais e ingredientes botânicos reunidos nas fórmulas da Elunary.",
    Icon: Leaf,
  },
  {
    title: "Sem glúten e sem lactose",
    text: "Os dois produtos trazem os selos zero glúten e zero lactose nas embalagens.",
    Icon: WheatOff,
  },
  {
    title: "7 dias de garantia",
    text: "Após receber seu pedido, conte com a garantia e com a equipe para orientar sua solicitação.",
    Icon: HeartHandshake,
  },
  {
    title: "Estamos perto de você",
    text: "Um atendimento para dúvidas sobre os produtos, seu pedido, entrega, troca ou devolução.",
    Icon: Headphones,
  },
];

export function RitualCare() {
  return (
    <section className="ritual-care" aria-labelledby="ritual-care-title">
      <div className="ritual-care-inner">
        <div className="ritual-care-heading">
          <h2 id="ritual-care-title">Cuidado em cada escolha.</h2>
          <p>Na fórmula, nos detalhes e na forma de estar perto.</p>
        </div>
        <ul>
          {careItems.map(({ title, text, Icon }) => (
            <li key={title}>
              <span className="ritual-care-icon">
                <Icon size={24} strokeWidth={1.45} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const questions = [
  [
    "Como usar Vital Rise e Night Glow?",
    "Vital Rise: dilua 3 g em 100 ml de água pela manhã, ou conforme orientação profissional. Night Glow: dilua 5 g em 100 ml de água, 30 minutos antes de deitar. Siga as orientações de cada embalagem e do profissional que acompanha você.",
  ],
  [
    "O que vem no Kit Dia & Noite?",
    "Cada kit contém 1 Vital Rise de 90 g e 1 Night Glow de 150 g. São 30 doses de cada produto. Nas opções de 3 e 5 kits, você recebe, respectivamente, 3 ou 5 potes de cada fórmula.",
  ],
  [
    "Quanto rende cada embalagem?",
    "Cada pote rende 30 doses. Ao escolher 3 ou 5 unidades de um produto, você recebe 90 ou 150 doses. No kit, essa quantidade vale para cada uma das fórmulas.",
  ],
  [
    "Quais opções têm frete grátis?",
    "As opções de 3 e 5 unidades de Vital Rise ou Night Glow, e de 3 e 5 kits, têm frete grátis para todo o Brasil. Na opção de 1 unidade ou 1 kit, o frete é calculado pelo CEP no checkout.",
  ],
  [
    "Como funciona a garantia?",
    "Você tem 7 dias de garantia após receber o pedido. Para falar sobre troca ou devolução, abra uma solicitação no SAC. A equipe vai orientar os próximos passos pelo canal que você escolher.",
  ],
  [
    "Qual é o prazo de entrega?",
    "O prazo é calculado de acordo com seu CEP e informado no checkout antes da finalização. Depois do envio, acompanhe as informações de rastreamento disponibilizadas para seu pedido. As entregas são feitas em território nacional.",
  ],
  [
    "As compras já estão disponíveis?",
    "Estamos preparando o lançamento. Você já pode conhecer as fórmulas e as opções de quantidade. Os preços e os links de compra serão disponibilizados em breve.",
  ],
] as const;

export function RitualFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      className="ritual-faq"
      id="duvidas"
      aria-labelledby="ritual-faq-title"
    >
      <div className="ritual-faq-inner">
        <h2 id="ritual-faq-title">Perguntas frequentes</h2>
        <div className="ritual-faq-list">
          {questions.map(([question, answer], index) => (
            <details key={question} open={open === index}>
              <summary
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(open === index ? null : index);
                }}
              >
                {question}
                <span>
                  {open === index ? <X size={16} /> : <Plus size={16} />}
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <Link to="/sac" className="ritual-help-link button">
          <Headphones size={18} />
          Ainda tem dúvidas? Fale com a nossa equipe
        </Link>
      </div>
    </section>
  );
}

export function ProductAssurances() {
  return (
    <div className="ritual-product-assurances">
      <span>
        <HeartHandshake size={18} />7 dias de garantia
      </span>
      <span>
        <Truck size={18} />
        Frete grátis a partir de 3 unidades
      </span>
      <span>
        <WheatOff size={18} />
        Zero glúten
      </span>
      <span>
        <MilkOff size={18} />
        Zero lactose
      </span>
    </div>
  );
}

export function RitualProductDetails({ id }: { id: FormulaId }) {
  const product = products[id];
  const day = id === "vital-rise";
  return (
    <section
      className="ritual-product-details"
      aria-label={`Como usar ${product.name}`}
    >
      <div className="ritual-use-row">
        <span className="ritual-detail-icon">
          {day ? <Sun size={24} /> : <Moon size={24} />}
        </span>
        <div>
          <h2>Modo de uso</h2>
          <p>{product.preparation}</p>
        </div>
      </div>
      <div className="ritual-composition-row">
        <span className="ritual-detail-icon">
          <Leaf size={24} />
        </span>
        <div>
          <h2>Conheça a composição</h2>
          <p>
            Todos os ingredientes e quantidades de {product.name}, em um só
            lugar.
          </p>
        </div>
        <CompositionButton id={id} />
      </div>
      <p className="ritual-use-note">
        Conserve em local seco, fresco e protegido da luz. Não exceda a
        recomendação diária indicada na embalagem. Este produto não é um
        medicamento.
      </p>
      <div className="ritual-complete">
        <h2>O cuidado continua.</h2>
        <p>
          {day
            ? "Conheça Night Glow para o seu ritual da noite."
            : "Conheça Vital Rise para o seu ritual da manhã."}
        </p>
        <div>
          <Link
            to={day ? "/night-glow" : "/vital-rise"}
            className="ritual-secondary"
          >
            Conhecer {day ? "Night Glow" : "Vital Rise"}
          </Link>
          <Link to="/#rituais" className="ritual-action">
            Adquirir Kit Dia & Noite
          </Link>
        </div>
      </div>
    </section>
  );
}
