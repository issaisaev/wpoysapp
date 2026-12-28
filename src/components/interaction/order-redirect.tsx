"use client";

import Link from "next/link";
import { sitePath } from "../../lib/site-path";
import { useEffect } from "react";
import type { Locale } from "../../features/i18n/dictionaries";

export function OrderRedirect({ locale }: { locale: Locale }) {
  const href = `/${locale}/shop/training-socks/`;

  useEffect(() => {
    window.location.replace(sitePath(href));
  }, [href]);

  return <main className="locale-entry"><Link href={href}>{locale === "ru" ? "Открыть товар" : "Open product"}</Link></main>;
}
