import { notFound } from "next/navigation";
import { TeaserStudy } from "../../../components/sections/teaser-study";
import { isLocale } from "../../../features/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "ru" }, { locale: "en" }];
}

export default async function TeaserLabPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <TeaserStudy locale={locale} />;
}
