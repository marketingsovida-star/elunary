import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CreditCard, MilkOff, ShieldCheck, Sprout, WheatOff } from "lucide-react";
import { assetUrl } from "./paths";

const benefits = [
  { text: "7 dias de garantia", Icon: ShieldCheck },
  { text: "Ingredientes selecionados", Icon: Sprout },
  { text: "Parcele até 12x", Icon: CreditCard },
  { text: "Zero glúten", Icon: WheatOff },
  { text: "Zero Lactose", Icon: MilkOff },
];

function BenefitsRibbon() {
  const [paused, setPaused] = useState(false);
  const group = useRef<HTMLUListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = group.current;
    if (!element) return;
    const size = () => track.current?.style.setProperty("--benefit-duration", `${element.getBoundingClientRect().width / 46}s`);
    const observer = new ResizeObserver(size);
    observer.observe(element);
    size();
    return () => observer.disconnect();
  }, []);
  return (
    <div className="banner-benefits" data-paused={paused || undefined}>
      <div className="banner-benefits-window" role="region" aria-label="Diferenciais Elunary" tabIndex={0}>
        <div className="banner-benefits-track" ref={track}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} ref={duplicate ? undefined : group} className="banner-benefits-group" aria-hidden={duplicate || undefined}>
              {[0, 1, 2, 3].flatMap((repeat) => benefits.map(({ text, Icon }) => (
                <li key={`${repeat}-${text}`} aria-hidden={repeat > 0 || undefined}><Icon size={25} strokeWidth={1.45} aria-hidden="true" /><span>{text}</span></li>
              )))}
            </ul>
          ))}
        </div>
      </div>
      <button
        className="banner-benefits-toggle"
        type="button"
        aria-label={paused ? "Retomar faixa de benefícios" : "Pausar faixa de benefícios"}
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >{paused ? "Retomar" : "Pausar"}</button>
    </div>
  );
}

export function BannerHero() {
  return (
    <section className="elunary-banner hero" data-enter aria-labelledby="banner-title">
      <div className="elunary-banner-scene">
        <div className="elunary-banner-ambient" aria-hidden="true" style={{ backgroundImage: `url("${assetUrl('/images/banner-kit-elunary.webp')}")` }} />
        <img
          className="elunary-banner-image"
          src={assetUrl("/images/banner-kit-elunary.webp")}
          srcSet={`${assetUrl("/images/banner-kit-elunary-1024.webp")} 1024w, ${assetUrl("/images/banner-kit-elunary.webp")} 1672w`}
          sizes="(max-width: 900px) 115vw, 100vw"
          width="1672"
          height="941"
          alt="Vital Rise e Night Glow entre folhas iluminadas, sobre pedra natural"
          fetchPriority="high"
        />
        <div className="elunary-banner-copy wrap">
          <div className="elunary-banner-message">
            <h1 id="banner-title">Viva o seu ritmo.</h1>
            <p className="elunary-banner-description hero__lead"><span className="elunary-banner-description-full">Mais disposição de dia e tranquilidade à noite com <strong>Vital Rise</strong> e <strong>Night Glow.</strong> Um só kit com 30 doses de cada para seu ritual de cuidado.</span><span className="elunary-banner-description-medium">Mais disposição de dia e tranquilidade à noite com <strong>Vital Rise</strong> e <strong>Night Glow.</strong> Um só kit com 30 doses de cada para sua rotina.</span><span className="elunary-banner-description-compact">Disposição de dia, calma à noite com <strong>Vital Rise</strong> e <strong>Night Glow.</strong> 30 doses de cada no kit.</span></p>
            <Link className="button btn elunary-banner-cta" to="/#rituais">Adquirir Kit</Link>
          </div>
        </div>
      </div>
      <BenefitsRibbon />
    </section>
  );
}
