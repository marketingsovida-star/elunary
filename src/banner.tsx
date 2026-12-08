import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, GlassWater, MilkOff, SunMoon, WheatOff } from "lucide-react";
import { assetUrl } from "./paths";

const benefits = [
  { text: "Zero glúten", Icon: WheatOff },
  { text: "Zero lactose", Icon: MilkOff },
  { text: "30 doses por pote", Icon: CalendarDays },
  { text: "Preparo prático", Icon: GlassWater },
  { text: "Cuidado de manhã à noite", Icon: SunMoon },
];

function BenefitsRibbon() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="banner-benefits" data-paused={paused || undefined}>
      <div className="banner-benefits-window" role="region" aria-label="Diferenciais Elunary" tabIndex={0}>
        <div className="banner-benefits-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className="banner-benefits-group" aria-hidden={duplicate || undefined}>
              {benefits.map(({ text, Icon }) => (
                <li key={text}><Icon size={22} strokeWidth={1.35} aria-hidden="true" /><span>{text}</span></li>
              ))}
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
            <p className="elunary-banner-intro">Vital Rise + Night Glow</p>
            <h1 id="banner-title">Dar luz ao que<br />a vida precisa.</h1>
            <p className="elunary-banner-description hero__lead">Um cuidado pela manhã.{" "}<br />Uma pausa antes de deitar.<br />Conheça o Kit Dia & Noite Elunary.</p>
            <Link className="button btn elunary-banner-cta" to="/#rituais">Adquirir Kit<SunMoon size={23} strokeWidth={1.35} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <BenefitsRibbon />
    </section>
  );
}
