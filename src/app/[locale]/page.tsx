import { sitePath } from "../../lib/site-path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../components/layout/site-header";
import { Hero } from "../../components/sections/hero";
import { MotionBands } from "../../components/sections/motion-bands";
import { ScrollReveal } from "../../components/interaction/scroll-reveal";
import { trainingSocks } from "../../content/product";
import { dictionaries, isLocale } from "../../features/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "ru" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale];
  return { title: t.title, description: t.description };
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return <>
    <a className="skip-link" href="#main">{locale === "ru" ? "К содержанию" : "Skip to content"}</a>
    <SiteHeader locale={locale} />
    <ScrollReveal>
      <div className="home-canvas">
      <main id="main">
        <Hero locale={locale} />
        <MotionBands locale={locale} />

        <section id="shop" className="shop-section section-shell" aria-labelledby="shop-title">
          <div className="section-heading" data-reveal><p className="eyebrow">01 / {t.shop}</p><h2 id="shop-title">{trainingSocks.name}</h2></div>
          <div className="shop-grid">
            <div className="product-column">
              <a className="media-field product-media" href={sitePath(`/${locale}/shop/training-socks`)} aria-label={t.productAction} data-reveal>
                <img
                  className="product-photo"
                  src={sitePath("/images/training-socks-ice.jpg")}
                  alt={locale === "ru" ? "TRAINING SOCKS — предметная фотография" : "TRAINING SOCKS product photograph"}
                  decoding="async"
                />
              </a>
              <a className="hero-cta product-buy" href={sitePath(`/${locale}/shop/training-socks`)} data-reveal>
                {t.buyAction}
                <svg className="action-arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10" /></svg>
              </a>
            </div>
            <div className="product-summary" data-reveal>
              <p className="eyebrow">{t.productEyebrow}</p>
              <p className="product-count">{t.pairs}</p>
              <a className="text-action" href="#details">{t.productAction}<svg className="action-arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10" /></svg></a>
            </div>
          </div>
        </section>

        <section id="details" className="details-section section-shell" aria-labelledby="details-title">
          <div className="section-heading" data-reveal><p className="eyebrow">02 / {t.details}</p><h2 id="details-title">{t.details}</h2></div>
          <div className="details-grid">
            <div className="detail-cell" data-reveal><h3>{t.composition}</h3><ul>
              <li><span>{t.cotton}</span><strong>{trainingSocks.composition[0].percent}%</strong></li>
              <li><span>{t.polyamide}</span><strong>{trainingSocks.composition[1].percent}%</strong></li>
              <li><span>{t.lycra}</span><strong>{trainingSocks.composition[2].percent}%</strong></li>
            </ul></div>
            <div className="detail-cell" data-reveal><h3>{t.set}</h3><ul>
              <li>{t.pairs}</li><li>{t.card}</li><li>{t.sticker}</li>
            </ul></div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell" data-reveal><p>{t.kindness}</p><a href="#main" aria-label={locale === "ru" ? "Наверх" : "Back to top"}>↑</a></footer>
      <section id="teaser" className="teaser-section section-shell" data-reveal aria-labelledby="teaser-title">
        <div className="teaser-stage">
          <div className="teaser-copy">
            <p id="teaser-title" className="teaser-line">{t.teaser}</p>
          </div>
          <div className="teaser-page" aria-hidden="true">
            <span className="teaser-logo-crop">
              <img src={sitePath("/images/wpoys-02.png")} alt="" decoding="async" />
            </span>
          </div>
          <nav className="teaser-socials" aria-label={t.socialLinks}>
              <a className="teaser-social-link teaser-social-link--instagram" href="https://www.instagram.com/wpoys?cnvx=OHF2OHl2bXhzNHdp" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="instagram-dot" cx="17.7" cy="6.7" r="1" /></svg>
              </a>
              <a className="teaser-social-link teaser-social-link--tiktok" href="https://www.tiktok.com/@wpoys.com?_r=1&_t=ZS-9CIqKQF4AUP" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.425V2h-3.527v13.67a2.896 2.896 0 0 1-2.888 2.9 2.896 2.896 0 0 1-2.888-2.9 2.896 2.896 0 0 1 2.888-2.9c.307 0 .602.05.88.14V9.31a6.48 6.48 0 0 0-.88-.061 6.43 6.43 0 0 0-6.415 6.42 6.43 6.43 0 0 0 6.415 6.42 6.43 6.43 0 0 0 6.415-6.42V8.674a8.26 8.26 0 0 0 4.83 1.55V6.7a4.83 4.83 0 0 1-1.06-.014Z" /></svg>
              </a>
              <a className="teaser-social-link teaser-social-link--telegram" href="https://t.me/wpoys" target="_blank" rel="noopener noreferrer" aria-label="Telegram" title="Telegram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18.7 6.2-2.5 11.4c-.2.8-.7 1-1.4.6l-3.9-2.9-1.9 1.8c-.2.2-.4.4-.8.4l.3-4.2 7.6-6.9c.3-.3-.1-.5-.5-.2L6.2 12.3l-3.8-1.2c-.8-.3-.8-.8.2-1.2L17.6 4c.7-.3 1.4.2 1.1 2.2Z" fill="currentColor" /></svg>
              </a>
          </nav>
        </div>
      </section>
      </div>
    </ScrollReveal>
  </>;
}
