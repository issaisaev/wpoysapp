import { notFound } from "next/navigation";
import { OrderRedirect } from "../../../components/interaction/order-redirect";
import { isLocale } from "../../../features/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "ru" }, { locale: "en" }];
}

export default async function OrderPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <OrderRedirect locale={locale} />;
}
