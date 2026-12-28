import { sitePath } from "../../lib/site-path";
import { dictionaries, type Locale } from "../../features/i18n/dictionaries";

const mountainEchoPositions = [
  [43, 13, "sm"], [89, 11, "sm"],
  [13, 23, "md"], [34, 28, "sm"], [57, 22, "sm"], [81, 26, "md"], [93, 34, "sm"],
  [4, 42, "md"], [20, 38, "sm"], [47, 42, "md"], [74, 39, "sm"], [88, 48, "md"],
  [10, 59, "sm"], [29, 55, "md"], [61, 58, "sm"], [79, 63, "md"], [94, 68, "sm"],
  [5, 77, "md"], [19, 84, "sm"], [41, 72, "sm"], [54, 88, "md"], [71, 79, "sm"], [88, 86, "md"],
] as const;

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return <section id="hero" className="hero-stage section-shell" aria-labelledby="hero-title">
    <h1 id="hero-title" className="screen-reader-only">WPOYS — DIGITAL EXPERIENCE</h1>
    <div className="mountain-echo-field" aria-hidden="true">
      {mountainEchoPositions.map(([left, top, size], index) => <span className={`mountain-echo mountain-echo--${size}`} style={{ left: `${left}%`, top: `${top}%` }} key={index}><img src={sitePath("/images/wpoys-08-transparent.png")} alt="" decoding="async" /></span>)}
    </div>
    <div className="hero-art" aria-hidden="true">
      <div className="mountain-layer">
        <div className="mountain-image-clip">
          <img className="mountain-layer-base" src={sitePath("/images/wpoys-08-transparent.png")} alt="" decoding="async" fetchPriority="high" />
          <span className="mountain-layer-fill"><img src={sitePath("/images/wpoys-08-transparent.png")} alt="" decoding="async" /></span>
        </div>
        <span className="hero-trait trait-strength"><span className="hero-trait-label">{t.strength}</span></span>
        <span className="hero-trait trait-character"><span className="hero-trait-label">{t.character}</span></span>
        <span className="hero-trait trait-discipline"><span className="hero-trait-label">{t.discipline}</span></span>
      </div>
    </div>
    <div className="hero-bottom" data-reveal><p>{t.slogan}</p><a className="hero-cta" href="#shop">{t.heroAction}<svg className="action-arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10" /></svg></a></div>
  </section>;
}
