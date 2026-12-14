import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Citrus,
  CreditCard,
  Droplets,
  Eye,
  Flower2,
  Headphones,
  HeartHandshake,
  Info,
  Leaf,
  ListChecks,
  Moon,
  MoonStar,
  Plus,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Truck,
  Waves,
  WheatOff,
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

const formulas: FormulaId[] = ["vital-rise", "night-glow"];

const chapters: Record<
  FormulaId,
  { anchor: string; title: ReactNode; text: string; line: string; actives: [string, LucideIcon][] }
> = {
  "vital-rise": {
    anchor: "produtos",
    title: (
      <>
        Mais disposição para <em>o que o dia pede</em>
      </>
    ),
    text: "Vitamina C, curcumina e coenzima Q10 em uma fórmula em pó com sabor natural de laranja.",
    line: "Para o seu ritual da manhã.",
    actives: [
      ["Vitamina C", Citrus],
      ["Curcumina", Leaf],
      ["Coenzima Q10", Sparkles],
      ["Cafeína", Sun],
      ["Zinco quelado", ShieldCheck],
    ],
  },
  "night-glow": {
    anchor: "night-glow-ativos",
    title: (
      <>
        Seu ritual para <em>noites mais tranquilas</em>
      </>
    ),
    text: "Inositol, melissa, passiflora e L-teanina em uma fórmula em pó com sabor natural de uva.",
    line: "Para o seu ritual da noite.",
    actives: [
      ["Inositol", Moon],
      ["Melissa", Leaf],
      ["Passiflora", Flower2],
      ["L-teanina", Sprout],
      ["Magnésio quelado", Waves],
      ["Melatonina", MoonStar],
    ],
  },
};

const cutSize = { "vital-rise": [798, 1135], "night-glow": [796, 1162] } as const;

/** Revela o bloco quando ele entra na tela. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal${visible ? " reveal-in" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}

/** Fio, broto da marca, fio. */
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <i />
    </span>
  );
}

function Jar({ id, eager = false }: { id: FormulaId; eager?: boolean }) {
  const p = products[id];
  return (
    <img
      className="bottle"
      src={assetUrl(`/images/${id}-cut.webp`)}
      width={cutSize[id][0]}
      height={cutSize[id][1]}
      alt={`Pote de ${p.name}, ${p.size}, 30 doses`}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

export function ProductChapter({ id, page = false }: { id: FormulaId; page?: boolean }) {
  const p = products[id],
    chapter = chapters[id],
    day = id === "vital-rise";
  const Heading = page ? "h1" : "h2";
  const dose = (name: string) => p.ingredients.find(([n]) => n === name)?.[1];
  return (
    <section className={`produto produto--${id}`} id={chapter.anchor} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="produto-grid">
          <Reveal className="produto-copy">
            <p className="eyebrow">
              {p.name} · {p.moment.replace("Seu ritual", "ritual")}
            </p>
            <Heading id={`${id}-title`}>{chapter.title}</Heading>
            <Ornament />
            <p className="produto-text">{chapter.text}</p>
            <ul className="produto-fatos">
              <li>
                {day ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                {day ? "Pela manhã" : "Antes de deitar"}
              </li>
              <li>Sabor natural de {p.flavor?.toLowerCase()}</li>
              <li>
                {p.size} · 30 doses
              </li>
            </ul>
            <div className="produto-actions">
              {page ? (
                <a href="#escolher" className="cta">
                  Escolher quantidade
                  <ArrowRight size={20} aria-hidden="true" />
                </a>
              ) : (
                <Link to={`/${id}`} className="cta">
                  Quero o {p.name}
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              )}
              <CompositionButton id={id} />
            </div>
          </Reveal>
          <Reveal className="produto-figure">
            <div className="halo">
              <Jar id={id} eager={page} />
            </div>
          </Reveal>
        </div>
        <Reveal>
          <ul className="ativos" aria-label={`Na fórmula de ${p.name}`}>
            {chapter.actives.map(([name, Icon]) => (
              <li className="joia" key={name}>
                <span className="medalha">
                  <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <p className="ativo-nome">{name}</p>
                <p className="ativo-dose">{dose(name)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const info = [
  {
    title: "Garantia",
    Icon: HeartHandshake,
    text: "Você tem 7 dias de garantia a partir do recebimento do pedido. Para solicitar uma troca ou devolução, fale com o atendimento Elunary pelo SAC.",
  },
  {
    title: "Meios de pagamento",
    Icon: CreditCard,
    text: "Parcele em até 12x. Os meios de pagamento, valores das parcelas e condições são apresentados no checkout antes da conclusão da compra.",
  },
  {
    title: "Meios de envio",
    Icon: Truck,
    text: "Entregamos para todo o Brasil. As opções de 3 e 5 unidades ou kits têm frete grátis. Na opção de 1, o frete e o prazo são calculados pelo CEP no checkout.",
  },
];

const details = [
  ["Composição", ListChecks],
  ["Modo de uso", Droplets],
  ["Conservação", Info],
] as const;

type Shot = { key: string; label: string; src: string; small: string; alt: string; jar: boolean };
const gallery = (id: ProductId): Shot[] => [
  ...quantities.map((q) => {
    const jar = id !== "kit" && q === 1;
    const src = jar ? `/images/${id}-cut.webp` : `/images/ritual-${id}-${q}.webp`;
    return {
      key: String(q),
      label: offerContents(id, q).label,
      src,
      small: jar ? src : src.replace(".webp", "-180.webp"),
      alt: jar
        ? `Pote de ${products[id].name}, ${products[id].size}, 30 doses`
        : `${offerContents(id, q).description}, sobre pedra clara sob luz natural`,
      jar,
    };
  }),
  ...(id === "kit"
    ? []
    : [
        {
          key: "rotina",
          label: "Na rotina",
          src: products[id].image,
          small: `/images/atelier-${id}-768.webp`,
          alt: products[id].imageAlt,
          jar: false,
        },
      ]),
];

function CompositionList({ id }: { id: FormulaId }) {
  const p = products[id];
  return (
    <div className="composicao">
      <h3>
        {p.name} <span>· dose de {p.dose}</span>
      </h3>
      <dl>
        {p.ingredients.map(([name, amount]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{amount}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ProductOffer({ id, productPage = false }: { id: ProductId; productPage?: boolean }) {
  const p = products[id],
    [quantity, setQuantity] = useState<Quantity>(3),
    [view, setView] = useState("3"),
    [tab, setTab] = useState(0),
    [detail, setDetail] = useState<number | null>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]),
    titleId = useId(),
    tabId = useId();
  const shots = gallery(id),
    shot = shots.find((item) => item.key === view) ?? shots[1]!;
  const contents = offerContents(id, quantity),
    offer = offers[id][quantity],
    available = canPurchase(offer);
  const ids: FormulaId[] = id === "kit" ? formulas : [id];
  return (
    <section className={`compra compra--${id}`} id={id === "kit" ? "rituais" : "escolher"} aria-labelledby={titleId}>
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">{id === "kit" ? "Kit Dia & Noite" : "Escolha a sua quantidade"}</p>
          <h2 id={titleId}>
            {id === "kit" ? (
              <>
                Do amanhecer à noite, <em>em um só kit</em>
              </>
            ) : (
              <>
                {p.name} para a <em>sua rotina</em>
              </>
            )}
          </h2>
          <Ornament />
        </Reveal>
        <Reveal className="compra-grid">
          <div className="joia compra-card compra-galeria">
            <div className={`palco${shot.jar ? "" : " palco--foto"}`} role="region" aria-label={`Galeria de ${p.name}`}>
              <span className="palco-selo">
                {id === "kit" ? "Vital Rise 90 g + Night Glow 150 g" : `${p.size} · 30 doses por pote`}
              </span>
              <img
                key={shot.key}
                className={`sobe ${shot.jar ? "palco-pote" : "palco-foto"}`}
                src={assetUrl(shot.src)}
                {...(shot.src.includes("/ritual-")
                  ? {
                      srcSet: `${assetUrl(shot.src.replace(".webp", "-560.webp"))} 560w, ${assetUrl(shot.src)} 1120w`,
                      sizes: "(max-width: 1080px) calc(100vw - 72px), 540px",
                    }
                  : {})}
                width="1120"
                height="1120"
                alt={shot.alt}
                loading={productPage ? "eager" : "lazy"}
              />
            </div>
            <div
              className="miniaturas"
              style={{ gridTemplateColumns: `repeat(${shots.length}, 1fr)` }}
              role="group"
              aria-label={`Imagens de ${p.name}`}
            >
              {shots.map((item) => (
                <button
                  type="button"
                  key={item.key}
                  aria-label={`Ver imagem: ${item.label}`}
                  aria-pressed={view === item.key}
                  onClick={() => setView(item.key)}
                >
                  <img
                    className={item.jar ? "is-pote" : undefined}
                    src={assetUrl(item.small)}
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

          <div className="joia compra-card compra-opcoes">
            <div className="compra-nome">
              <p className="eyebrow">Elunary</p>
              <h3>{p.name}</h3>
              <p>
                {id === "kit"
                  ? "1 Vital Rise de 90 g + 1 Night Glow de 150 g em cada kit."
                  : `${p.moment} · ${p.size} · 30 doses`}
              </p>
            </div>
            <fieldset className="opcoes">
              <legend>Escolha a quantidade {id === "kit" ? "de kits" : "de unidades"}</legend>
              {quantities.map((q) => {
                const o = offers[id][q],
                  c = offerContents(id, q);
                return (
                  <label className={quantity === q ? "is-selected" : ""} key={q}>
                    <input
                      type="radio"
                      name={`offer-${id}`}
                      value={q}
                      checked={quantity === q}
                      onChange={() => {
                        setQuantity(q);
                        setView(String(q));
                      }}
                    />
                    <span className="opcao-radio" aria-hidden="true" />
                    <span className="opcao-texto">
                      <strong>{c.label}</strong>
                      <small>
                        {c.dosesPerProduct} doses{id === "kit" ? " de cada" : ""}
                      </small>
                    </span>
                    <span className="opcao-preco">
                      {q >= 3 && <span className="opcao-frete">Frete grátis</span>}
                      {canPurchase(o) ? formatPrice(o.priceInCents!) : "Em breve"}
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <p className="resumo" aria-live="polite" aria-atomic="true">
              {contents.description} · {contents.jars} {contents.jars === 1 ? "pote" : "potes"} no total
            </p>
            {available ? (
              <a href={offer.checkoutUrl!} className="cta cta--wide">
                Comprar {contents.label} · {formatPrice(offer.priceInCents!)}
              </a>
            ) : (
              <button type="button" className="cta cta--wide cta--soon" disabled>
                Disponível em breve
              </button>
            )}
            <ul className="selos">
              <li>
                <ShieldCheck size={19} aria-hidden="true" />
                Compra segura
              </li>
              <li>
                <WheatOff size={19} aria-hidden="true" />
                Zero glúten e lactose
              </li>
              <li>
                <Link to="/sac">
                  <Headphones size={19} aria-hidden="true" />
                  Atendimento
                </Link>
              </li>
            </ul>
            <div className="abas">
              <div role="tablist" aria-label="Informações de compra">
                {info.map((item, i) => (
                  <button
                    key={item.title}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${tabId}-${i}`}
                    aria-selected={tab === i}
                    aria-controls={`${tabId}-${i}-panel`}
                    tabIndex={tab === i ? 0 : -1}
                    onClick={() => setTab(i)}
                    onKeyDown={(e) => {
                      let next = i;
                      if (e.key === "ArrowRight") next = (i + 1) % 3;
                      else if (e.key === "ArrowLeft") next = (i + 2) % 3;
                      else if (e.key === "Home") next = 0;
                      else if (e.key === "End") next = 2;
                      else return;
                      e.preventDefault();
                      setTab(next);
                      tabs.current[next]?.focus();
                    }}
                  >
                    <item.Icon size={19} aria-hidden="true" />
                    {item.title}
                  </button>
                ))}
              </div>
              <div className="abas-paineis">
                {info.map((item, i) => (
                  <div
                    id={`${tabId}-${i}-panel`}
                    role="tabpanel"
                    aria-labelledby={`${tabId}-${i}`}
                    hidden={tab !== i}
                    key={item.title}
                    tabIndex={0}
                  >
                    <p>
                      {item.text}
                      {i === 0 && (
                        <>
                          {" "}
                          <Link to="/sac">Falar com a equipe</Link>.
                        </>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="detalhes">
          <div className="detalhes-botoes">
            {details.map(([label, Icon], i) => {
              const on = detail === i;
              return (
                <button
                  type="button"
                  key={label}
                  aria-expanded={on}
                  aria-controls={`${tabId}-detalhe`}
                  className={on ? "is-open" : ""}
                  onClick={() => setDetail(on ? null : i)}
                >
                  <Icon size={22} aria-hidden="true" />
                  {label}
                  <ChevronDown size={22} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          {detail !== null && (
            <div id={`${tabId}-detalhe`} key={detail} className="joia detalhes-painel sobe">
              {detail === 0 && (
                <div className="composicoes">
                  {ids.map((pid) => (
                    <CompositionList id={pid} key={pid} />
                  ))}
                </div>
              )}
              {detail === 1 &&
                ids.map((pid) => (
                  <p key={pid}>
                    {ids.length > 1 && <strong>{products[pid].name}: </strong>}
                    {products[pid].preparation}
                  </p>
                ))}
              {detail === 2 && (
                <p>
                  Conserve em local seco, fresco e protegido da luz. Não exceda a recomendação diária indicada na
                  embalagem. Este produto não é um medicamento.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function RelatedProducts({ id }: { id: FormulaId }) {
  const other = id === "vital-rise" ? "night-glow" : "vital-rise";
  return (
    <section className="linha" aria-labelledby="related-title">
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">Explore a linha</p>
          <h2 id="related-title">
            O cuidado <em>continua</em>
          </h2>
          <Ornament />
        </Reveal>
        <Reveal>
          <div className="linha-grid">
            <Link to={`/${other}`} className="joia linha-card">
              <span className="halo">
                <Jar id={other} />
              </span>
              <span className="linha-card-texto">
                <strong>{products[other].name}</strong>
                <span>
                  {products[other].size} · 30 doses
                </span>
                <small>{chapters[other].line}</small>
                <b>
                  Conhecer {products[other].name}
                  <ArrowRight size={19} aria-hidden="true" />
                </b>
              </span>
            </Link>
            <Link to="/#rituais" className="joia linha-card linha-card--kit">
              <span className="halo">
                <span className="linha-card-par">
                  <Jar id="vital-rise" />
                  <Jar id="night-glow" />
                </span>
              </span>
              <span className="linha-card-texto">
                <strong>Kit Dia & Noite</strong>
                <span>Vital Rise 90 g + Night Glow 150 g</span>
                <small>As duas fórmulas juntas, da manhã à noite.</small>
                <b>
                  Conhecer o kit
                  <ArrowRight size={19} aria-hidden="true" />
                </b>
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const careItems = [
  { title: "Você conhece cada ingrediente", text: "Composição completa, com as quantidades de cada dose.", Icon: Eye },
  { title: "Um ritual para cada momento", text: "Vital Rise pela manhã. Night Glow à noite.", Icon: Sun },
  { title: "Ingredientes selecionados", text: "Vitaminas, minerais e botânicos nas duas fórmulas.", Icon: Leaf },
  { title: "Sem glúten e sem lactose", text: "Os dois selos estão nas embalagens.", Icon: WheatOff },
  { title: "7 dias de garantia", text: "A partir do recebimento do seu pedido.", Icon: HeartHandshake },
  { title: "Estamos perto de você", text: "Atendimento para dúvidas, pedidos e trocas.", Icon: Headphones },
];

export function RitualCare() {
  return (
    <section className="assinatura" aria-labelledby="care-title">
      <span className="assinatura-flor" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">A assinatura Elunary</p>
          <h2 id="care-title">
            Cuidado em <em>cada escolha</em>
          </h2>
          <Ornament />
          <p>Na fórmula, nos detalhes e na forma de estar perto.</p>
        </Reveal>
        <Reveal>
          <ul className="assinatura-grid">
            {careItems.map(({ title, text, Icon }) => (
              <li className="joia" key={title}>
                <span className="medalha">
                  <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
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
    <section className="faq" id="duvidas" aria-labelledby="faq-title">
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">Dúvidas</p>
          <h2 id="faq-title">
            Perguntas <em>frequentes</em>
          </h2>
          <Ornament />
        </Reveal>
        <div className="faq-list">
          {questions.map(([question, answer], index) => {
            const on = open === index;
            return (
              <div className={`faq-item${on ? " is-open" : ""}`} key={question}>
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : index)}>
                  {question}
                  <span aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </button>
                <div className="faq-answer" inert={!on}>
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <Link to="/sac" className="faq-contato">
          <Headphones size={20} aria-hidden="true" />
          Ainda tem dúvidas? Fale com a nossa equipe
        </Link>
      </div>
    </section>
  );
}
