"use client";

import { sitePath, stripBasePath } from "../../lib/site-path";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { dictionaries, type Locale } from "../../features/i18n/dictionaries";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const pathname = stripBasePath(usePathname());
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [solidOverContent, setSolidOverContent] = useState(false);
  const other: Locale = locale === "ru" ? "en" : "ru";
  const otherPath = pathname.replace(/^\/(ru|en)(?=\/|$)/, `/${other}`);
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero-stage");
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!hero || !header) return;
    const syncHeader = () => setSolidOverContent(hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    window.addEventListener("resize", syncHeader);
    return () => {
      window.removeEventListener("scroll", syncHeader);
      window.removeEventListener("resize", syncHeader);
    };
  }, [pathname]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (menuRef.current?.open) {
          menuRef.current.open = false;
          menuRef.current.querySelector("summary")?.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return <header className={`site-header${solidOverContent ? " site-header--solid" : ""}`}>
    <div className="header-inner">
      <div className="header-brand">
        <details ref={menuRef} className="menu-details">
          <summary className="menu-toggle" aria-label={t.menu} aria-controls="mobile-menu">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className="menu-icon-lines" d="M3 6h18M3 12h18M3 18h18" /><path className="menu-icon-cross" d="M4 4 20 20M20 4 4 20" /></svg>
          </summary>
          <button className="menu-backdrop" type="button" aria-label={t.close} onClick={() => { if (menuRef.current) menuRef.current.open = false; }} />
          <div id="mobile-menu" className="mobile-menu">
            <nav aria-label={t.menu}>
              {isHome
                ? <a href="#shop" onClick={() => { if (menuRef.current) menuRef.current.open = false; }}>{t.shop}</a>
                : <Link href={`/${locale}#hero`} onClick={() => { if (menuRef.current) menuRef.current.open = false; }}>{t.shop}</Link>}
              <Link href={`/${locale}/philosophy`} onClick={() => { if (menuRef.current) menuRef.current.open = false; }} aria-current={pathname === `/${locale}/philosophy` ? "page" : undefined}>{t.philosophy}</Link>
            </nav>
          </div>
        </details>
        <Link className="home-link" href={`/${locale}#hero`} aria-label={`WPOYS — ${t.home}`}><span className="header-wordmark brand-image-crop"><img src={sitePath("/images/wpoys-02-transparent.png")} alt="" decoding="async" /></span></Link>
      </div>
      <div className="header-actions">
        <Link className="locale-switch" href={otherPath} hrefLang={other} aria-label={locale === "ru" ? "Переключить на английский" : "Switch to Russian"}>{locale.toUpperCase()}</Link>
      </div>
    </div>
  </header>;
}
