import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../../components/layout/site-header";
import { ScrollReveal } from "../../../components/interaction/scroll-reveal";
import { philosophy } from "../../../content/philosophy";
import { dictionaries, isLocale } from "../../../features/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "ru" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: `${dictionaries[locale].philosophy} — WPOYS`,
    description: philosophy[locale][0],
  };
}

export default async function PhilosophyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return <>
    <a className="skip-link" href="#main">{locale === "ru" ? "К содержанию" : "Skip to content"}</a>
    <SiteHeader locale={locale} />
    <ScrollReveal>
      <main id="main" className="philosophy-page">
        <section className="philosophy-intro section-shell" aria-labelledby="philosophy-title">
          <h1 id="philosophy-title">{t.philosophy}</h1>
        </section>
        <article className="philosophy-body section-shell" aria-label={t.philosophy}>
          {philosophy[locale].map((paragraph) => <p key={paragraph} data-reveal>{paragraph}</p>)}
        </article>
        <footer className="philosophy-end section-shell">
          <Link href={`/${locale}#hero`}><span aria-hidden="true">↖</span> {t.backHome}</Link>
          <span>WPOYS</span>
        </footer>
      </main>
    </ScrollReveal>
  </>;
}
