"use client";

import { usePathname } from "next/navigation";
import { stripBasePath } from "../../lib/site-path";
import { useEffect, useRef } from "react";

export function LocaleDocument() {
  const pathname = stripBasePath(usePathname());
  const firstPathname = useRef(pathname);

  useEffect(() => {
    if (pathname !== firstPathname.current) {
      document.documentElement.classList.remove("intro-first-visit");
    }
    const locale = pathname.split("/")[1];
    if (locale !== "ru" && locale !== "en") return;
    document.documentElement.lang = locale;
    document.cookie = `wpoys-locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [pathname]);

  return null;
}
