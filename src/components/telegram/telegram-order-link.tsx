"use client";

import type { MouseEvent, ReactNode } from "react";

type TelegramWebApp = {
  initData: string;
  openTelegramLink: (url: string) => void;
};

export function TelegramOrderLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  function openOrderChat(event: MouseEvent<HTMLAnchorElement>) {
    const telegram = (window as typeof window & { Telegram?: { WebApp?: TelegramWebApp } }).Telegram?.WebApp;
    if (!telegram?.initData || !telegram.openTelegramLink) return;
    event.preventDefault();
    telegram.openTelegramLink(href);
  }

  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={openOrderChat}>{children}</a>;
}
