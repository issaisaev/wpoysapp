import { sitePath } from "../../../../lib/site-path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "../../../../components/product/product-gallery";
import { TelegramOrderLink } from "../../../../components/telegram/telegram-order-link";
import { trainingSocks } from "../../../../content/product";
import { dictionaries, isLocale } from "../../../../features/i18n/dictionaries";
import { productPageCopy } from "../../../../features/i18n/product-page";
import styles from "../../../../components/product/product-page.module.css";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "ru" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: `${trainingSocks.name} — WPOYS`, description: `${trainingSocks.name} · ${dictionaries[locale].pairs}` };
}

export default async function TrainingSocksPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const p = productPageCopy[locale];
  const other = locale === "ru" ? "en" : "ru";

  return <main className={styles.page} data-product>
    <div className={styles.shell}>
      <header className={styles.topline}>
        <div className={styles.brandLine}>
          <Link className={styles.brandMark} href={`/${locale}`} aria-label="WPOYS"><img src={sitePath("/images/wpoys-02.png")} alt="" /></Link>
          <span>/ 01</span>
        </div>
        <div className={styles.topActions}>
          <Link className="locale-switch" href={`/${other}/shop/training-socks`} hrefLang={other} aria-label={locale === "ru" ? "Переключить на английский" : "Switch to Russian"}>{locale.toUpperCase()}</Link>
          <Link className={styles.close} href={`/${locale}#shop`} aria-label={p.close} title={p.close}>×</Link>
        </div>
      </header>

      <p className={styles.eyebrow}>{p.label}</p>
      <h1 className={styles.title}>{trainingSocks.name}</h1>

      <div className={styles.layout}>
        <ProductGallery locale={locale} />
        <div className={styles.details}>
          <div className={styles.purchase}>
            <p className={styles.micro}>{p.price}</p>
            <p className={styles.price}>{trainingSocks.price.amount.toLocaleString(locale === "ru" ? "ru-RU" : "en-US")} ₽</p>
            <p className={styles.pairs}>{t.pairs}</p>
            <TelegramOrderLink className={styles.orderButton} href={trainingSocks.orderUrl}>
              {p.order}<svg className={styles.orderArrow} aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10" /></svg>
            </TelegramOrderLink>
          </div>

          <section className={styles.info} aria-labelledby="product-composition">
            <h2 id="product-composition">{p.composition}</h2>
            <dl>
              <div><dt>{t.cotton}</dt><dd>{trainingSocks.composition[0].percent}%</dd></div>
              <div><dt>{t.polyamide}</dt><dd>{trainingSocks.composition[1].percent}%</dd></div>
              <div><dt>{t.lycra}</dt><dd>{trainingSocks.composition[2].percent}%</dd></div>
            </dl>
          </section>
          <section className={styles.info} aria-labelledby="product-contents">
            <h2 id="product-contents">{p.contents}</h2>
            <ul><li>{t.pairs}</li><li>{t.card}</li><li>{t.sticker}</li></ul>
          </section>
        </div>
      </div>
    </div>
  </main>;
}
