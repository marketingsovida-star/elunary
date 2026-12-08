import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { products } from "./data";
import { assetUrl } from "./paths";
import { ProductStandards } from "./brand-experience";

export function AtelierMotion() {
  useEffect(() => {
    let disposed = false;
    const cleanups: Array<() => void> = [];
    const hosts = [...document.querySelectorAll<HTMLElement>("[data-moment]")];
    Promise.all([
      import(/* @vite-ignore */ assetUrl("/assets/taste/motion/motion.js")),
      import(/* @vite-ignore */ assetUrl("/assets/taste/moments/moments.js")),
    ]).then(async ([motion, moments]) => {
      if (disposed) return;
      motion.refresh();
      for (const host of hosts) {
        const api = await moments.mount(host);
        if (disposed) api?.destroy?.();
        else if (api?.destroy) cleanups.push(() => api.destroy());
      }
    }).catch(() => document.documentElement.classList.add("m-enter-done", "mo-safe"));
    return () => { disposed = true; cleanups.forEach((cleanup) => cleanup()); };
  }, []);
  return null;
}

function HeroWave() {
  return (
    <svg className="atelier-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
      <defs><clipPath id="atelier-stage-curve" clipPathUnits="objectBoundingBox"><path d="M0 .12C.172 -.02 .274 .07 .46 .11S.784 .23 1 .08V1H0Z" /></clipPath></defs>
      <path d="M0 48C232-25 341 29 548 63S1080 126 1440 46V110H0Z" fill="var(--light-olive)" />
    </svg>
  );
}

export function AtelierHero() {
  return (
    <section className="atelier-hero hero" data-enter aria-labelledby="atelier-title">
      <div className="atelier-light">
        <img className="atelier-light-photo" src={assetUrl("/images/atelier-light.webp")} srcSet={`${assetUrl('/images/atelier-light-1152.webp')} 1152w, ${assetUrl('/images/atelier-light.webp')} 1536w`} sizes="(max-width: 700px) 150vw, 100vw" alt="" width="1536" height="1024" fetchPriority="high" />
        <div className="atelier-hero-copy wrap"><div>
          <h1 id="atelier-title">Dar luz ao que<br />a vida precisa.</h1>
          <p className="hero__lead">Vital Rise pela manhã. Night Glow à noite.<br />Dois rituais Elunary para o seu dia.</p>
          <Link className="button btn" to="/#rituais">Adquirir Kit</Link>
        </div></div>
        <HeroWave />
      </div>
      <div className="atelier-stage">
        <div className="atelier-stage-picture" data-enter-media>
          <img src={assetUrl(products.kit.image)} srcSet={`${assetUrl('/images/atelier-kit-768.webp')} 768w, ${assetUrl(products.kit.image)} 1536w`} sizes="(max-width: 700px) 100vw, 70vw" alt={products.kit.imageAlt} width="1536" height="1024" fetchPriority="high" data-source="Elunary campaign" data-subject="Vital Rise e Night Glow" />
        </div>
        <div className="atelier-stage-content wrap"><div>
          <img src={assetUrl("/brand/logo-light.svg")} alt="" width="172" height="24" className="atelier-stage-mark" />
          <p className="atelier-stage-names">Vital Rise<br />e Night Glow</p>
          <p className="atelier-stage-fact">30 doses de cada fórmula.</p>
          <a href="#produtos" className="atelier-text-link">Conhecer os produtos</a>
        </div></div>
      </div>
    </section>
  );
}

export function AtelierCollection() {
  return (
    <section className="atelier-collection" id="produtos" aria-labelledby="atelier-products-title"><div className="wrap">
      <div className="atelier-collection-head">
        <h2 id="atelier-products-title">Um ritual para<br />cada momento.</h2>
        <p>Conheça Vital Rise e Night Glow.<br />Separados ou juntos no Kit Dia & Noite.</p>
      </div>
      <div className="atelier-product-pair">
        {(["vital-rise", "night-glow"] as const).map((id) => {
          const product = products[id];
          const day = id === "vital-rise";
          return (
            <article key={id} className={`atelier-product ${day ? "atelier-product--day" : "atelier-product--night"}`} aria-labelledby={`atelier-${id}`}>
              <Link className="atelier-product-picture m-zoom" to={`/${id}`} aria-label={`Conhecer ${product.name}`}>
                <img src={assetUrl(product.image)} srcSet={`${assetUrl(`/images/atelier-${id}-768.webp`)} 768w, ${assetUrl(product.image)} 1122w`} sizes="(max-width: 700px) calc(100vw - 44px), (max-width: 1372px) calc((100vw - 144px) / 2), 614px" alt={product.imageAlt} width="1122" height="1402" loading="lazy" data-source="Elunary campaign" data-subject={product.name} />
                <span className="atelier-product-moment">{day ? <Sun size={17} strokeWidth={1.4} /> : <Moon size={17} strokeWidth={1.4} />}{day ? "Pela manhã" : "Antes de deitar"}</span>
              </Link>
              <div className="atelier-product-content">
                <div className="atelier-product-heading"><h3 id={`atelier-${id}`}>{product.name}</h3><span>{product.size} · 30 doses</span></div>
                <p className="atelier-product-tagline">{product.title}</p>
                <div className="atelier-product-details"><span>Sabor natural de {product.flavor?.toLowerCase()}</span><span>{product.dose} em 100 ml de água</span></div>
                <div className="atelier-product-foot"><ProductStandards /><Link className="button btn" to={`/${id}`}>Adquirir só {product.name}</Link></div>
              </div>
            </article>
          );
        })}
      </div>
    </div></section>
  );
}
